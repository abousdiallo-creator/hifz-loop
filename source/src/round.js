// One pass through the range: which words are showing, which were missed.
const NEAR = 3; // how many words ahead a normal update may move
const LEAP = 6; // how many words may be left out at once. Further ahead is another place: the round never goes there
const RUN = 5; // how many words in a row must be heard before a far jump is believed
export const VOWEL = new Set(["short_vowel", "long_vowel", "vowel_length", "consonant_other"]); // right word, wrong vowel
/** A w or y sound added or dropped, like "safw" for "safa". Other letter swaps are too shaky to show. */
const glide = (e) => { const n = (t) => (t || "").replace(/[^\u0648\u064a]/g, "").length; return n(e.expected) !== n(e.observed); };
export const bare = (t) => t.replace(/[^\u0621-\u064a\u0671]/g, "").replace(/[\u0622\u0623\u0625\u0671]/g, "\u0627");
/** How much two sounds have in common, 0 to 1. */
const alike = (a = "", b = "") => { if (!a || !b) return 0; let p = Array.from({ length: b.length + 1 }, (_, j) => j); for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = q; } return 1 - p[b.length] / Math.max(a.length, b.length); };
export class Round {
  /** ends: where the reader may stop. The first is this round's goal; reciting on past it moves the goal to the next. */
  constructor(words, onChange, ends = [words.length - 1]) {
    this.ends = ends; this.goal = ends[0];
    this.words = words; this.at = new Map(words.map((w, i) => [w.s + ":" + w.a + ":" + w.w, i])); this.bare = words.map((w) => bare(w.text));
    this.st = words.map(() => "hid"); this.miss = new Map(); this.maybe = new Map(); this.fixed = new Set(); this.backs = []; this.n = 0; this.hints = new Set(); this.given = 0; this.events = new Map();
    this.strays = new Map(); this.run = 0; this.from = null; this.again = new Map(); this.passes = new Map(); this.offRun = new Map(); // going back: see retake()
    this.cur = -1; this.pos = -1; this.back = null; this.far = null; this.t = new Map(); this.offs = new Map(); this.sup = new Map(); this.away = null; this.onChange = onChange; this.done = false; this.settled = false; this.atEnd = 0; this.last = words.length - 1;
  }
  idx(r) { return r ? this.at.get(r.surah + ":" + r.ayah + ":" + r.word) : undefined; }
  reveal(from, to) { for (let k = Math.max(0, from); k <= to; k++) if (this.st[k] === "hid") { this.st[k] = "show"; this.onChange(k); } }
  /** Fill up to word i and stand there. */
  show(i) { this.reveal(this.cur + 1, i); if (i > this.cur) this.cur = i; this.stand(this.cur); this.far = null; }
  /** The word the voice is on right now. It can be behind the furthest word when the reader goes back. */
  stand(i) { const old = this.pos; this.back = null; if (old === i) return; if (i >= 0 && i < old) this.backs.push([i, this.n]); this.pos = i; if (old >= 0) this.onChange(old); if (i >= 0) this.onChange(i); }
  hint() { const i = this.st.indexOf("hid", this.cur + 1); if (i < 0) return; this.hints.add(i); this.st[i] = "hint"; this.cur = i; this.stand(i); this.onChange(i); }
  mark(i, why) { this.miss.set(i, why); this.onChange(i); }
  unmark(i) { this.miss.delete(i); this.onChange(i); }
  /** The same words said near where the reader already is, e.g. two ayahs with the same opening. */
  echo(s, i) {
    const n = i - s; let best = -1;
    for (let b = Math.max(0, this.cur - 40); b + n <= Math.min(this.last, this.cur + NEAR); b++) { let k = 0; while (k <= n && this.bare[b + k] === this.bare[s + k]) k++; if (k > n) best = b + n; }
    return best;
  }
  move(o, i, full) {
    const to = full ? i : i - 1, s = this.idx(o.span.start) ?? i, sure = o.per === undefined || o.per <= 0.34;
    if (i <= this.cur) {
      this.far = null;
      // Going back: a few words is believed at once, further back needs two updates in a row there.
      if (Math.abs(i - this.pos) <= NEAR || (this.back !== null && i >= this.back && i - this.back <= 2)) { if (full && this.st[i] === "hid") this.reveal(i, i); this.stand(i); } else this.back = i;
      return true;
    }
    if (to <= this.cur + NEAR) { this.show(to); return true; }
    // One update can cover several words, as long as it carries on from where we are.
    if (s <= this.cur + 1 && to - this.cur <= 12 && sure) { this.show(to); return true; }
    // A far jump. Never fill what was not recited; wait until a real run of words is heard there.
    if (!this.far || i < this.far.i || i > this.far.i + 2) this.far = { start: s > this.cur + 1 ? Math.max(s, i - 2) : i, i, n: 0 };
    this.far.i = i;
    const e = this.echo(this.far.start, i);
    if (e >= 0) { if (e > this.cur) { const f = this.far; this.show(e); this.far = f; } return false; }
    if (!sure || i - this.far.start + 1 < RUN) return false;
    // Further on, like the same words ten ayahs later: stay where they were, and say where they are reading.
    if (this.far.start - this.cur - 1 > LEAP) { const w = this.words[this.far.start]; this.off({ surah: w.s, ayah: w.a, word: w.w }); return false; }
    // They really went on from here. What was left out shows in red now. Only a jump far down the page stays hidden until the end.
    const from = this.cur + 1, till = this.far.start - 1; this.reveal(this.far.start, to); this.cur = to; this.stand(to); this.far = null;
    const A = this.words[this.cur < 0 ? 0 : Math.max(0, from - 1)], Z = this.words[Math.max(0, till + 1)];
    if (till >= from && (till - from < 40 || (A.s === Z.s && Z.a - A.a <= 1))) { for (let k = from; k <= till; k++) if (this.st[k] === "hid") { this.offs.set(k, "skipped_passage"); this.offRun.set(k, this.run); } this.reveal(from, till); }
    return true;
  }
  /** The reader is saying something else: show the word that should have come next, in red. */
  off(where, from = where) { // from: where the other words began
    const i = this.cur + 1; if (i > this.last || this.cur < this.given) return; // nothing of their own said yet
    if (where) { this.where = where; if (!this.strays.has(i)) this.strays.set(i, from); }
    if (!this.offs.has(i)) { this.offs.set(i, "off"); this.offRun.set(i, this.run); this.reveal(i, i); this.where = where || null; }
    this.away = i; this.stand(i);
  }
  /** A run is one unbroken stretch of recitation; a new one starts when the reader goes back, or picks up after a slip.
   *  A word said in a later run than the one it went wrong in was said again. s: where the run began, i: the word it has reached. */
  retake(s, i, full) {
    if (s !== this.from) { this.from = s; this.run++; }
    for (let k = Math.max(0, s, i - 60); k <= (full ? i : i - 1); k++) if (this.again.get(k) !== this.run) { this.again.set(k, this.run); this.passes.set(k, (this.passes.get(k) || 0) + 1); }
    for (const [k, n] of this.offRun) if ((this.again.get(k) ?? 0) > n) { this.offRun.delete(k); if (this.offs.delete(k)) this.fixed.add(k); }
  }
  /** This mistake is from an earlier try, and the word was said again after it. */
  stale(e, i) {
    const again = this.again.get(i) ?? 0; if (again <= e.run && !(e.occurrence && e.gen === (this.gen || 0) && e.occurrence < (this.passes.get(i) ?? 0))) return false;
    // An extra word just before the right one is only a fixed slip if it sounded like a try at that word, or the reader really went back.
    return e.errorClass !== "added_word" || this.backs.some(([b, n]) => b <= i && n >= e.since) || alike(e.expected, e.observed) >= 0.4;
  }
  /** Returns true when the last word of the range has been recited. */
  event(e) {
    if (e.type === "position") for (const x of [e.observed[0], e.previousWordSupport]) {
      const i = this.idx(x?.word); if (i !== undefined && x.support?.length) this.sup.set(i, Math.max(this.sup.get(i) ?? 0, x.support.matched / x.support.length));
    }
    if (e.type === "position" && !this.done) {
      const o = e.observed[0], here = this.idx(o?.word) ?? this.idx(o?.span.start), t = e.speechMs ?? e.timeMs;
      if (e.state === "locked" && here !== undefined) { if (this.idx(o.word) <= this.cur + NEAR) { this.strayAt = null; this.away = null; } }
      else {
        // Locked on another ayah for 3+ words, or lost while speech goes on for 3 seconds.
        this.strayAt ??= t; const run = e.state === "locked" && o ? (o.span.start.ayah === o.word.ayah ? o.word.word - o.span.start.word + 1 : 3) : 0;
        if (this.cur < this.last - 1 && (run >= 3 || t - this.strayAt > 3000)) { this.off(run >= 3 ? o.word : null, run >= 3 && run < 6 && o.span.start.ayah === o.word.ayah ? o.span.start : o?.word); this.recheck(); }
      }
    }
    if (e.type === "position" && e.state === "locked" && e.observed[0]) {
      const o = e.observed[0], i = this.idx(o.word), last = this.last;
      if (i === undefined) { if (this.idx(o.span.start) !== undefined && this.cur >= last - 1) { this.show(last); return true; } return false; }
      // Show a word as soon as its first sound is heard. Judge the last word only once most of it is in.
      const p = o.support, begun = !p || !p.length || p.matched >= 1, full = !p || !p.length || p.covered / p.length >= 0.5;
      const at = this.pos, here = this.move(o, i, begun); if (here) this.retake(this.idx(o.span.start) ?? i, i, full);
      if (this.pos !== at && this.pos >= 0) this.t.set(this.pos, e.timeMs); // when each word was said, to play it back
      // Two words into the next ayah means the reader kept going, so keep going too.
      // Once the round is over the goal stays put, so late words never turn a finished ayah into an unfinished one.
      while (!this.done && this.goal < last && this.cur >= this.goal + 2) { this.goal = this.ends.find((x) => x > this.goal) ?? last; this.atEnd = 0; }
      this.recheck(); const goal = this.goal;
      if (here && i >= goal && this.cur >= goal - 1) { if (!this.atEnd || this.pos !== at) this.atEnd = Date.now(); if (full && e.audioMs - e.speechMs > (goal < last ? 1300 : 450)) return true; }
      else if (i < goal - 1) this.atEnd = 0;
    }
    if (e.type === "checker" && this.gen && this.idx(e.location) <= this.judged) return false; // replayed sound, already judged
    if (e.type === "checker") {
      const key = (this.gen || 0) + e.id, old = this.events.get(key), since = old?.since ?? this.n++, i = this.idx(e.location);
      // "Resolved" can also mean the listener changed its mind. It is a fixed slip only if it was red already, or the reader went back over it.
      if (e.state === "resolved" && old && i !== undefined && (this.miss.get(i) === e.errorClass || this.backs.some(([b, n]) => b <= i && n > since))) this.fixed.add(i);
      this.events.set(key, { ...e, since, run: old?.run ?? this.run, gen: this.gen || 0 }); this.recheck();
    }
    return false;
  }
  /** Red words come only from places the reader has really reached. */
  recheck() {
    const want = new Map(), maybe = new Map();
    for (const e of this.events.values()) {
      const i = this.idx(e.location); if (i === undefined || i < this.given || (i > this.cur && this.st[i] === "hid")) continue;
      if (this.stale(e, i)) { if (this.miss.get(i) === e.errorClass || e.state === "confirmed" || e.due) this.fixed.add(i); continue; }
      if (e.errorClass === "missing_shadda") { if (e.state === "confirmed" && this.st[i] !== "hid") maybe.set(i, e.errorClass); continue; } // the listener is shaky on these, so only orange
      if (VOWEL.has(e.errorClass)) { // sure: red. Not sure: orange, never silent.
        if (this.st[i] === "hid" || (e.errorClass === "consonant_other" && !glide(e))) continue;
        if (e.state === "confirmed" && /^(short|long)_vowel$/.test(e.errorClass)) { if (!want.has(i)) want.set(i, e.errorClass); } else if (e.state === "confirmed" || e.state === "uncertain") maybe.set(i, e.errorClass);
        continue;
      }
      if (e.state !== "confirmed" && !(e.state === "suspected" && e.due)) { // Not sure yet, or never sure: orange, as soon as the reader has moved on.
        if ((e.state === "uncertain" || (e.state === "suspected" && i < this.cur)) && e.errorClass !== "skipped_passage" && this.st[i] !== "hid") maybe.set(i, e.errorClass); continue; }
      if (e.errorClass === "skipped_passage") { for (let k = i; k < this.cur && this.st[k] === "hid"; k++) want.set(k, e.errorClass); }
      else { if (this.st[i] === "hid") { if (e.errorClass !== "omitted_word") continue; this.reveal(i, i); } want.set(i, e.errorClass); }
    }
    for (const [k, why] of this.offs) want.set(k, why);
    if (this.settled) this.st.forEach((s, k) => { if (this.gap?.has(k)) want.set(k, "skipped_passage"); });
    for (const [k, why] of this.miss) if (why !== "self" && !want.has(k)) this.unmark(k);
    for (const [k, why] of want) if (!this.miss.has(k) && !this.cleared?.has(k)) this.mark(k, why);
    // A word we moved past without hearing most of its sounds.
    for (const [k, v] of this.sup) if (v < 0.5 && k >= this.given && (k < this.cur - 1 || (this.settled && !this.stopped)) && this.st[k] === "show" && !maybe.has(k) && !this.miss.has(k - 1) && !this.miss.has(k + 1)) maybe.set(k, "unclear");
    // The end of the range has no next word to confirm it, so be strict there.
    if (this.settled && !this.stopped && !this.sup.has(this.goal) && this.sup.size && this.st[this.goal] === "show" && !this.miss.has(this.goal)) maybe.set(this.goal, "unclear");
    const old = this.maybe; this.maybe = new Map([...maybe].filter(([k]) => !this.miss.has(k) && !this.cleared?.has(k)));
    for (const k of new Set([...old.keys(), ...this.maybe.keys()])) this.onChange(k);
  }
  /** Where word i sits in the recording, with a word on each side: [from, to] in ms. */
  clip(i) {
    const near = (k, step) => { for (; k >= 0 && k <= this.last; k += step) if (this.t.has(k)) return this.t.get(k); };
    const a = near(i - 1, -1) ?? 0, b = near(i + 1, 1); return [Math.max(0, a - 500), Math.min((b ?? a + 2500) + 1100, a + 9000)];
  }
  clear(i) { (this.cleared ??= new Set()).add(i); this.fixed.delete(i); this.maybe.delete(i); this.unmark(i); }
  /** The listener was started again from this spot: keep what is settled, forget its half-made guesses. */
  fresh() {
    this.far = null; this.back = null; this.away = null; this.strayAt = null; this.atEnd = 0; this.gen = (this.gen || 0) + 1; this.judged = this.cur;
    for (const [id, e] of this.events) if (e.state !== "confirmed" && e.state !== "uncertain" && !e.due) this.events.delete(id);
  }
  /** A test shows the first n words as the question. */
  give(n) { this.given = n; this.st.fill("show", 0, n); this.cur = n - 1; }
  finish() { this.done = true; this.stand(-1); }
  /** After the engine's last word: anything still hidden before the furthest word was skipped. */
  settle() {
    if (this.atEnd) this.show(this.goal); this.stand(-1);
    for (let k = this.goal + 1; k <= this.last; k++) if (this.st[k] !== "hid") { this.st[k] = "hid"; this.miss.delete(k); this.offs.delete(k); this.hints.delete(k); this.sup.delete(k); this.onChange(k); }
    this.cur = Math.min(this.cur, this.goal);
    let top = this.goal; while (top >= 0 && this.st[top] === "hid") top--;
    this.gap = new Set(); for (let k = 0; k < top; k++) if (this.st[k] === "hid") this.gap.add(k);
    this.settled = true; this.reveal(0, top); this.reached = top + 1; this.stopped = top < this.goal; this.recheck();
  }
  get clean() { return !this.miss.size && !this.hints.size; }
}
