// One pass through the range: which words are showing, which were missed.
const NEAR = 3; // how many words ahead a normal update may move
const RUN = 5; // how many words in a row must be heard before a far jump is believed
const bare = (t) => t.replace(/[^\u0621-\u064a\u0671]/g, "").replace(/[\u0622\u0623\u0625\u0671]/g, "\u0627");
export class Round {
  constructor(words, onChange) {
    this.words = words; this.at = new Map(words.map((w, i) => [w.s + ":" + w.a + ":" + w.w, i])); this.bare = words.map((w) => bare(w.text));
    this.st = words.map(() => "hid"); this.miss = new Map(); this.hints = new Set(); this.events = new Map();
    this.cur = -1; this.far = null; this.onChange = onChange; this.done = false; this.settled = false; this.atEnd = 0; this.last = words.length - 1;
  }
  idx(r) { return r ? this.at.get(r.surah + ":" + r.ayah + ":" + r.word) : undefined; }
  reveal(from, to) { for (let k = Math.max(0, from); k <= to; k++) if (this.st[k] === "hid") { this.st[k] = "show"; this.onChange(k); } }
  /** Fill up to word i and stand there. */
  show(i) { this.reveal(this.cur + 1, i); if (i > this.cur) this.cur = i; this.far = null; }
  hint() { const i = this.st.indexOf("hid", this.cur + 1); if (i < 0) return; this.hints.add(i); this.st[i] = "hint"; this.cur = i; this.onChange(i); }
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
    if (i <= this.cur) { this.far = null; return true; }
    if (to <= this.cur + NEAR) { this.show(to); return true; }
    // One update can cover several words, as long as it carries on from where we are.
    if (s <= this.cur + 1 && to - this.cur <= 12 && sure) { this.show(to); return true; }
    // A far jump. Never fill what was not recited; wait until a real run of words is heard there.
    if (!this.far || i < this.far.i || i > this.far.i + 2) this.far = { start: s > this.cur + 1 ? Math.max(s, i - 2) : i, i, n: 0 };
    this.far.i = i;
    const e = this.echo(this.far.start, i);
    if (e >= 0) { if (e > this.cur) { const f = this.far; this.show(e); this.far = f; } return false; }
    if (!sure || i - this.far.start + 1 < RUN) return false;
    this.reveal(this.far.start, to); this.cur = to; this.far = null; return true;
  }
  /** Returns true when the last word of the range has been recited. */
  event(e) {
    if (e.type === "position" && e.state === "locked" && e.observed[0]) {
      const o = e.observed[0], i = this.idx(o.word), last = this.last;
      if (i === undefined) { if (this.idx(o.span.start) !== undefined && this.cur >= last - 1) { this.show(last); return true; } return false; }
      const full = !o.support || !o.support.length || o.support.covered / o.support.length >= 0.5;
      const here = this.move(o, i, full); this.recheck();
      if (here && i === last && this.cur >= last - 1) { this.atEnd ||= Date.now(); if (full && e.audioMs - e.speechMs > 1100) return true; }
      else if (i < last - 1) this.atEnd = 0;
    }
    if (e.type === "checker") { this.events.set(e.id, e); this.recheck(); }
    return false;
  }
  /** Red words come only from places the reader has really reached. */
  recheck() {
    const want = new Map();
    for (const e of this.events.values()) {
      if (e.state !== "confirmed" && !(e.state === "suspected" && e.due)) continue;
      const i = this.idx(e.location); if (i === undefined || i > this.cur) continue;
      if (e.errorClass === "skipped_passage") { for (let k = i; k < this.cur && this.st[k] === "hid"; k++) want.set(k, e.errorClass); }
      else { if (this.st[i] === "hid") { if (e.errorClass !== "omitted_word") continue; this.reveal(i, i); } want.set(i, e.errorClass); }
    }
    if (this.settled) this.st.forEach((s, k) => { if (this.gap?.has(k)) want.set(k, "skipped_passage"); });
    for (const [k, why] of this.miss) if (why !== "self" && !want.has(k)) this.unmark(k);
    for (const [k, why] of want) if (!this.miss.has(k) && !this.cleared?.has(k)) this.mark(k, why);
  }
  clear(i) { (this.cleared ??= new Set()).add(i); this.unmark(i); }
  finish() { this.done = true; }
  /** After the engine's last word: anything still hidden before the furthest word was skipped. */
  settle() {
    if (this.atEnd) this.show(this.last);
    let top = this.last; while (top >= 0 && this.st[top] === "hid") top--;
    this.gap = new Set(); for (let k = 0; k < top; k++) if (this.st[k] === "hid") this.gap.add(k);
    this.settled = true; this.reveal(0, top); this.reached = top + 1; this.stopped = top < this.last; this.recheck();
  }
  get clean() { return !this.miss.size && !this.hints.size; }
}
