import {
  ayahWords,
  counts,
  flat,
  juz,
  lines,
  loadData,
  names,
  pageOf,
  pageRange,
  pageWord,
  rangeName,
  rangeWords,
  wordAt
} from "./chunk-TNTZ2YIF.js";

// src/store.js
var KEY = "hifzloop.v1", GAPS = [1, 1, 3, 7, 14, 30], db = { prefs: { by: "ayah", surah: 5, from: 1, to: 1, page: 106, first: "1", reciter: "Husary_128kbps" }, ranges: {} };
try {
  let d = JSON.parse(localStorage.getItem(KEY));
  d && (Object.assign(db.prefs, d.prefs), db.ranges = d.ranges || {});
} catch {
}
var save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(db));
  } catch {
  }
}, day = (plus = 0) => {
  let d = /* @__PURE__ */ new Date();
  return d.setDate(d.getDate() + plus), d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}, id = (r) => [r.from.surah, r.from.ayah, r.to.surah, r.to.ayah].join("-");
function logRound(range2, clean, misses) {
  let k = id(range2), old = db.ranges[k] || { range: range2, step: -1, due: day(1) }, e = { ...old, range: range2, last: day(), misses };
  return clean && old.cleanOn !== day() ? (e.step = Math.min(old.step + 1, GAPS.length - 1), e.cleanOn = day(), e.due = day(GAPS[e.step])) : !clean && old.cleanOn !== day() && (e.step = -1, e.due = day(1)), db.ranges[k] = e, save(), e;
}
function logFirst(range2, misses) {
  let k = id(range2), old = db.ranges[k];
  return db.ranges[k] = old ? { ...old, last: day(), misses } : { range: range2, step: -1, due: day(1), last: day(), misses }, save(), db.ranges[k];
}
var forget = (range2) => {
  delete db.ranges[id(range2)], save();
};

// src/round.js
var VOWEL = /* @__PURE__ */ new Set(["short_vowel", "long_vowel", "vowel_length", "consonant_other"]), glide = (e) => {
  let n = (t) => (t || "").replace(/[^\u0648\u064a]/g, "").length;
  return n(e.expected) !== n(e.observed);
}, bare = (t) => t.replace(/[^\u0621-\u064a\u0671]/g, "").replace(/[\u0622\u0623\u0625\u0671]/g, "\u0627"), Round = class {
  /** ends: where the reader may stop. The first is this round's goal; reciting on past it moves the goal to the next. */
  constructor(words, onChange, ends = [words.length - 1]) {
    this.ends = ends, this.goal = ends[0], this.words = words, this.at = new Map(words.map((w, i) => [w.s + ":" + w.a + ":" + w.w, i])), this.bare = words.map((w) => bare(w.text)), this.st = words.map(() => "hid"), this.miss = /* @__PURE__ */ new Map(), this.maybe = /* @__PURE__ */ new Map(), this.fixed = /* @__PURE__ */ new Set(), this.backs = [], this.n = 0, this.hints = /* @__PURE__ */ new Set(), this.given = 0, this.events = /* @__PURE__ */ new Map(), this.cur = -1, this.pos = -1, this.back = null, this.far = null, this.t = /* @__PURE__ */ new Map(), this.offs = /* @__PURE__ */ new Map(), this.sup = /* @__PURE__ */ new Map(), this.away = null, this.onChange = onChange, this.done = !1, this.settled = !1, this.atEnd = 0, this.last = words.length - 1;
  }
  idx(r) {
    return r ? this.at.get(r.surah + ":" + r.ayah + ":" + r.word) : void 0;
  }
  reveal(from, to) {
    for (let k = Math.max(0, from); k <= to; k++) this.st[k] === "hid" && (this.st[k] = "show", this.onChange(k));
  }
  /** Fill up to word i and stand there. */
  show(i) {
    this.reveal(this.cur + 1, i), i > this.cur && (this.cur = i), this.stand(this.cur), this.far = null;
  }
  /** The word the voice is on right now. It can be behind the furthest word when the reader goes back. */
  stand(i) {
    let old = this.pos;
    this.back = null, old !== i && (i >= 0 && i < old && this.backs.push([i, this.n]), this.pos = i, old >= 0 && this.onChange(old), i >= 0 && this.onChange(i));
  }
  hint() {
    let i = this.st.indexOf("hid", this.cur + 1);
    i < 0 || (this.hints.add(i), this.st[i] = "hint", this.cur = i, this.stand(i), this.onChange(i));
  }
  mark(i, why) {
    this.miss.set(i, why), this.onChange(i);
  }
  unmark(i) {
    this.miss.delete(i), this.onChange(i);
  }
  /** The same words said near where the reader already is, e.g. two ayahs with the same opening. */
  echo(s, i) {
    let n = i - s, best = -1;
    for (let b = Math.max(0, this.cur - 40); b + n <= Math.min(this.last, this.cur + 3); b++) {
      let k = 0;
      for (; k <= n && this.bare[b + k] === this.bare[s + k]; ) k++;
      k > n && (best = b + n);
    }
    return best;
  }
  move(o, i, full) {
    let to = full ? i : i - 1, s = this.idx(o.span.start) ?? i, sure = o.per === void 0 || o.per <= 0.34;
    if (i <= this.cur)
      return this.far = null, Math.abs(i - this.pos) <= 3 || this.back !== null && i >= this.back && i - this.back <= 2 ? (full && this.st[i] === "hid" && this.reveal(i, i), this.stand(i)) : this.back = i, !0;
    if (to <= this.cur + 3)
      return this.show(to), !0;
    if (s <= this.cur + 1 && to - this.cur <= 12 && sure)
      return this.show(to), !0;
    (!this.far || i < this.far.i || i > this.far.i + 2) && (this.far = { start: s > this.cur + 1 ? Math.max(s, i - 2) : i, i, n: 0 }), this.far.i = i;
    let e = this.echo(this.far.start, i);
    if (e >= 0) {
      if (e > this.cur) {
        let f = this.far;
        this.show(e), this.far = f;
      }
      return !1;
    }
    if (!sure || i - this.far.start + 1 < 5) return !1;
    let from = this.cur + 1, till = this.far.start - 1;
    if (this.reveal(this.far.start, to), this.cur = to, this.stand(to), this.far = null, till >= from && till - from < 12) {
      for (let k = from; k <= till; k++) this.st[k] === "hid" && this.offs.set(k, "skipped_passage");
      this.reveal(from, till);
    }
    return !0;
  }
  /** The reader is saying something else: show the word that should have come next, in red. */
  off(where2) {
    let i = this.cur + 1;
    i > this.last || this.cur < this.given || (where2 && (this.where = where2), this.offs.has(i) || (this.offs.set(i, "off"), this.reveal(i, i), this.where = where2 || null), this.away = i, this.stand(i));
  }
  /** Returns true when the last word of the range has been recited. */
  event(e) {
    if (e.type === "position") for (let x of [e.observed[0], e.previousWordSupport]) {
      let i = this.idx(x?.word);
      i !== void 0 && x.support?.length && this.sup.set(i, Math.max(this.sup.get(i) ?? 0, x.support.matched / x.support.length));
    }
    if (e.type === "position" && !this.done) {
      let o = e.observed[0], here = this.idx(o?.word) ?? this.idx(o?.span.start), t = e.speechMs ?? e.timeMs;
      if (e.state === "locked" && here !== void 0)
        this.idx(o.word) <= this.cur + 3 && (this.strayAt = null, this.away = null);
      else {
        this.strayAt ??= t;
        let run = e.state === "locked" && o ? o.span.start.ayah === o.word.ayah ? o.word.word - o.span.start.word + 1 : 3 : 0;
        this.cur < this.last - 1 && (run >= 3 || t - this.strayAt > 3e3) && (this.off(run >= 3 ? o.word : null), this.recheck());
      }
    }
    if (e.type === "position" && e.state === "locked" && e.observed[0]) {
      let o = e.observed[0], i = this.idx(o.word), last = this.last;
      if (i === void 0)
        return this.idx(o.span.start) !== void 0 && this.cur >= last - 1 ? (this.show(last), !0) : !1;
      let p = o.support, begun = !p || !p.length || p.matched >= 1, full = !p || !p.length || p.covered / p.length >= 0.5, at = this.pos, here = this.move(o, i, begun);
      for (this.pos !== at && this.pos >= 0 && this.t.set(this.pos, e.timeMs); !this.done && this.goal < last && this.cur >= this.goal + 2; )
        this.goal = this.ends.find((x) => x > this.goal) ?? last, this.atEnd = 0;
      this.recheck();
      let goal = this.goal;
      if (here && i >= goal && this.cur >= goal - 1) {
        if ((!this.atEnd || this.pos !== at) && (this.atEnd = Date.now()), full && e.audioMs - e.speechMs > (goal < last ? 1300 : 450)) return !0;
      } else i < goal - 1 && (this.atEnd = 0);
    }
    if (e.type === "checker" && this.gen && this.idx(e.location) <= this.judged) return !1;
    if (e.type === "checker") {
      let key = (this.gen || 0) + e.id, old = this.events.get(key), since = old?.since ?? this.n++, i = this.idx(e.location);
      e.state === "resolved" && old && i !== void 0 && (this.miss.get(i) === e.errorClass || this.backs.some(([b, n]) => b <= i && n > since)) && this.fixed.add(i), this.events.set(key, { ...e, since }), this.recheck();
    }
    return !1;
  }
  /** Red words come only from places the reader has really reached. */
  recheck() {
    let want = /* @__PURE__ */ new Map(), maybe = /* @__PURE__ */ new Map();
    for (let e of this.events.values()) {
      let i = this.idx(e.location);
      if (!(i === void 0 || i < this.given || i > this.cur && this.st[i] === "hid")) {
        if (e.errorClass === "missing_shadda") {
          e.state === "confirmed" && this.st[i] !== "hid" && maybe.set(i, e.errorClass);
          continue;
        }
        if (VOWEL.has(e.errorClass)) {
          if (this.st[i] === "hid" || e.errorClass === "consonant_other" && !glide(e)) continue;
          e.state === "confirmed" && /^(short|long)_vowel$/.test(e.errorClass) ? want.has(i) || want.set(i, e.errorClass) : (e.state === "confirmed" || e.state === "uncertain") && maybe.set(i, e.errorClass);
          continue;
        }
        if (e.state !== "confirmed" && !(e.state === "suspected" && e.due)) {
          (e.state === "uncertain" || e.state === "suspected" && i < this.cur) && e.errorClass !== "skipped_passage" && this.st[i] !== "hid" && maybe.set(i, e.errorClass);
          continue;
        }
        if (e.errorClass === "skipped_passage")
          for (let k = i; k < this.cur && this.st[k] === "hid"; k++) want.set(k, e.errorClass);
        else {
          if (this.st[i] === "hid") {
            if (e.errorClass !== "omitted_word") continue;
            this.reveal(i, i);
          }
          want.set(i, e.errorClass);
        }
      }
    }
    for (let [k, why] of this.offs) want.set(k, why);
    this.settled && this.st.forEach((s, k) => {
      this.gap?.has(k) && want.set(k, "skipped_passage");
    });
    for (let [k, why] of this.miss) why !== "self" && !want.has(k) && this.unmark(k);
    for (let [k, why] of want) !this.miss.has(k) && !this.cleared?.has(k) && this.mark(k, why);
    for (let [k, v] of this.sup) v < 0.5 && k >= this.given && (k < this.cur - 1 || this.settled && !this.stopped) && this.st[k] === "show" && !maybe.has(k) && !this.miss.has(k - 1) && !this.miss.has(k + 1) && maybe.set(k, "unclear");
    this.settled && !this.stopped && !this.sup.has(this.goal) && this.sup.size && this.st[this.goal] === "show" && !this.miss.has(this.goal) && maybe.set(this.goal, "unclear");
    let old = this.maybe;
    this.maybe = new Map([...maybe].filter(([k]) => !this.miss.has(k) && !this.cleared?.has(k)));
    for (let k of /* @__PURE__ */ new Set([...old.keys(), ...this.maybe.keys()])) this.onChange(k);
  }
  /** Where word i sits in the recording, with a word on each side: [from, to] in ms. */
  clip(i) {
    let near = (k, step) => {
      for (; k >= 0 && k <= this.last; k += step) if (this.t.has(k)) return this.t.get(k);
    }, a = near(i - 1, -1) ?? 0, b = near(i + 1, 1);
    return [Math.max(0, a - 500), Math.min((b ?? a + 2500) + 1100, a + 9e3)];
  }
  clear(i) {
    (this.cleared ??= /* @__PURE__ */ new Set()).add(i), this.fixed.delete(i), this.maybe.delete(i), this.unmark(i);
  }
  /** The listener was started again from this spot: keep what is settled, forget its half-made guesses. */
  fresh() {
    this.far = null, this.back = null, this.away = null, this.strayAt = null, this.atEnd = 0, this.gen = (this.gen || 0) + 1, this.judged = this.cur;
    for (let [id2, e] of this.events) e.state !== "confirmed" && e.state !== "uncertain" && !e.due && this.events.delete(id2);
  }
  /** A test shows the first n words as the question. */
  give(n) {
    this.given = n, this.st.fill("show", 0, n), this.cur = n - 1;
  }
  finish() {
    this.done = !0, this.stand(-1);
  }
  /** After the engine's last word: anything still hidden before the furthest word was skipped. */
  settle() {
    this.atEnd && this.show(this.goal), this.stand(-1);
    for (let k = this.goal + 1; k <= this.last; k++) this.st[k] !== "hid" && (this.st[k] = "hid", this.miss.delete(k), this.offs.delete(k), this.hints.delete(k), this.sup.delete(k), this.onChange(k));
    this.cur = Math.min(this.cur, this.goal);
    let top = this.goal;
    for (; top >= 0 && this.st[top] === "hid"; ) top--;
    this.gap = /* @__PURE__ */ new Set();
    for (let k = 0; k < top; k++) this.st[k] === "hid" && this.gap.add(k);
    this.settled = !0, this.reveal(0, top), this.reached = top + 1, this.stopped = top < this.goal, this.recheck();
  }
  get clean() {
    return !this.miss.size && !this.hints.size;
  }
};

// src/app.js
var $ = (i) => document.getElementById(i), P = db.prefs, audio = $("audio"), RECITERS = [["Husary_128kbps", "Al-Husary (slow, clear)"], ["Husary_Muallim_128kbps", "Al-Husary, teaching style"], ["Minshawy_Murattal_128kbps", "Al-Minshawi"], ["Alafasy_128kbps", "Mishary Alafasy"], ["Abdul_Basit_Murattal_192kbps", "Abdul Basit"]], SOUND = { a: "fatha (a)", i: "kasra (i)", u: "damma (u)", \u0101: "long aa", \u012B: "long ee", \u016B: "long oo" };
function vowelWhy(r, i) {
  let e = [...r.events.values()].find((x) => r.idx(x.location) === i && x.errorClass === (r.miss.get(i) ?? r.maybe.get(i)) && (x.state === "confirmed" || x.state === "uncertain")), a = [...e?.expected || ""], b = [...e?.observed || ""], k = a.length === b.length ? a.findIndex((c, j) => c !== b[j]) : -1, want = SOUND[a[k]], got = SOUND[b[k]];
  return want && got ? "Check the vowel. It should be " + want + ". It heard " + got + "." : "Check the vowels in this word. One sounded different.";
}
var WHY = { wrong_word: "It heard a different word here.", omitted_word: "This word was missed.", added_word: "It heard an extra word here.", skipped_passage: "This part was skipped.", off: "You said something else here.", self: "You marked this one." }, plural = (n, w) => n + " " + w + (n === 1 ? "" : "s"), el = (t, p = {}, ...k) => {
  let e = Object.assign(document.createElement(t), p);
  return e.append(...k), e;
}, range = () => P.by === "page" ? pageRange(P.page) : { from: { surah: P.surah, ayah: P.from }, to: { surah: P.surah, ayah: P.to } };
function fillAyahs() {
  let n = counts[P.surah], opts = (from) => Array.from({ length: n - from + 1 }, (_, i) => new Option(from + i, from + i));
  P.from = Math.min(P.from, n), P.to = Math.min(Math.max(P.to, P.from), n), $("from").replaceChildren(...opts(1)), $("to").replaceChildren(...opts(P.from)), $("from").value = P.from, $("to").value = P.to;
}
var NAV = { pg: 1, juz: 1, next: el("button", { id: "next", ariaLabel: "Next page", textContent: "\u2039 Next", onclick: () => turn(1) }), prev: el("button", { id: "prev", ariaLabel: "Page before", textContent: "Back \u203A", onclick: () => turn(-1) }), mid: el("button", { id: "goto", className: "mid", ariaLabel: "Go to a page or juz", onclick: () => goCard() }) };
NAV.box = el("div", { className: "nav" }, NAV.next, NAV.mid, NAV.prev);
function goCard() {
  let j = el("select", { id: "juz" }), p = el("input", { id: "page", type: "number", inputMode: "numeric", min: 1, max: 604, value: NAV.pg }), go = () => goPage(+p.value || NAV.pg);
  j.replaceChildren(...juz.map((_, i) => new Option("Juz " + (i + 1), i + 1))), j.value = NAV.juz, j.onchange = () => {
    let w = juz[j.value - 1];
    shut(), goPage(pageWord.findLastIndex((x) => x <= w) + 1);
  }, p.onfocus = () => p.select(), p.onkeydown = (e) => {
    e.key === "Enter" && (p.blur(), shut(), go());
  }, ask("Go to", "", [["Go", go, 1], ["Close"]]), $("card").querySelector("p").replaceWith(el("label", { className: "go" }, "Juz", j), el("label", { className: "go" }, "Or type a page, 1 to 604", p));
}
var theme = () => {
  document.documentElement.dataset.theme = P.dark === "1" ? "dark" : "light";
};
function paintBar() {
  let { from: f, to: t } = range(), pg = P.by === "page" ? P.page : pageOf(f.surah, f.ayah);
  P.by === "page" && (P.surah = f.surah, P.from = f.ayah, P.to = t.surah === f.surah ? t.ayah : counts[f.surah], $("surah").value = P.surah, fillAyahs(), t.surah !== f.surah && ($("to").append(new Option("end", "end")), $("to").value = "end"));
  let last = pageWord[pg] ?? flat.length;
  NAV.pg = pg, NAV.juz = juz.filter((x) => x < last).length, NAV.next.disabled = pg >= 604, NAV.prev.disabled = pg <= 1, NAV.mid.replaceChildren("Page " + pg, el("span", { textContent: " \xB7 Juz " + NAV.juz }), " \u25BE"), save(), $("tFirst").setAttribute("aria-checked", P.first === "1"), $("tLoop").setAttribute("aria-checked", P.loop === "1");
}
function goPage(n, dir = 0) {
  if (busy())
    return status("Finish or stop this round first"), paintBar();
  P.by = "page", P.page = Math.min(604, Math.max(1, Math.round(n) || 1)), home(), scrollTo(0, 0), dir && !matchMedia("(prefers-reduced-motion: reduce)").matches && $("mushaf").animate([{ transform: "translateX(" + -40 * dir + "px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 180, easing: "ease-out" });
}
var busy = () => S?.mic || S?.round && !S.round.done || S?.test && !S.test.over, turn = (d) => {
  let p = NAV.pg + d;
  p >= 1 && p <= 604 && goPage(p, d);
}, MIC = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/></svg>';
function home() {
  open("mic"), paintBar(), requestAnimationFrame(() => spans.length && follow(0, { base: 0 })), $("foot").hidden = !1, status(plural(S.words.length, "word"));
  let due = Object.values(db.ranges).filter((e) => e.due <= day());
  $("rounds").replaceChildren(...due.map((e) => el("button", { textContent: "Today: " + rangeName(e.range), onclick: () => {
    pick(e.range), home();
  } })));
  let b = el("button", { textContent: "Hear reciter", onclick: (e) => play(ayahUrls(), e.target, "Hear reciter") });
  dock(row(b, el("button", { id: "start", className: "fill", textContent: "Start", onclick: () => begin("mic") }), el("button", { id: "find", title: "Recite from anywhere", ariaLabel: "Recite from anywhere", innerHTML: MIC, onclick: () => begin("mic", !0) })), el("div", { className: "two" }, el("button", { id: "test", textContent: "Test me", onclick: testCard }), small(P.dark === "1" ? "Light page" : "Dark page", (e) => {
    P.dark = P.dark === "1" ? "0" : "1", save(), theme(), e.target.textContent = P.dark === "1" ? "Light page" : "Dark page";
  })));
}
var when = (d) => d === day(1) ? "Tomorrow" : (/* @__PURE__ */ new Date(d + "T12:00")).toLocaleDateString(void 0, { month: "short", day: "numeric" });
function pick(r) {
  r.page ? (P.by = "page", P.page = r.page) : (P.by = "ayah", P.surah = r.from.surah, P.from = r.from.ayah, P.to = r.to.ayah, $("surah").value = P.surah, fillAyahs());
}
function ask(title, text, buttons, extra) {
  let c = $("card");
  c.replaceChildren(...extra ? [extra] : [], el("h2", { textContent: title }), el("p", { textContent: text }));
  for (let [label, fn, main] of buttons) c.append(el("button", { className: main ? "big" : "plain", textContent: label, onclick: () => {
    shut(), fn?.();
  } }));
  $("veil").hidden = !1, c.querySelector("button")?.focus();
}
var onShut = null;
function shut() {
  $("veil").hidden = !0;
  let f = onShut;
  onShut = null, f?.();
}
$("veil").onclick = (e) => {
  e.target === $("veil") && !$("card").querySelector("progress") && shut();
};
var S = null, spans = [], groups = /* @__PURE__ */ new Map(), lock;
function stopAll() {
  stopAudio(), S && (clearInterval(S.timer), S.mic?.close(), S.session?.dispose(), S.rec && URL.revokeObjectURL(S.rec), lock?.release?.().catch(() => {
  }), lock = null, S = null);
}
var digits = (n) => String(n).replace(/\d/g, (d) => "\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[d]);
function draw() {
  let box = $("mushaf"), f = S.range.from, t = S.range.to, start = wordAt(f.surah, f.ayah), end = start + S.words.length;
  box.replaceChildren(), spans = [], groups = /* @__PURE__ */ new Map();
  for (let p = pageOf(f.surah, f.ayah); p <= pageOf(t.surah, t.ayah); p++) {
    let at = pageWord[p - 1], frame = el("div", { className: "frame" }), top = flat[at];
    for (let l of lines[p - 1]) {
      if (l === "b") {
        frame.append(el("div", { className: "ln mid", textContent: ayahWords(1, 1).join(" ") }));
        continue;
      }
      if (typeof l == "string") {
        frame.append(el("div", { className: "ln sname" }, el("b", { textContent: names[+l.slice(1) - 1][1] })));
        continue;
      }
      let [n, kind] = Array.isArray(l) ? l : [l, 0], ln = el("div", { className: "ln" + (kind === 1 ? " mid" : "") });
      kind > 1 && ln.style.setProperty("--k", kind);
      for (let stop = at + n; at < stop; at++) {
        let w = flat[at], i = at - start, on = at >= start && at < end, sp = el("span", { className: on ? "w" : "o", textContent: w.text });
        if (w.pre && ln.append(el("span", { className: "gem", textContent: w.pre }), " "), w.stop && sp.append(el("i", { className: "st", textContent: "\xA0" + w.stop })), ln.append(sp, " "), w.sajda && ln.append(el("span", { className: "gem", title: "Sajdah", textContent: "\u06E9" }), " "), on) {
          sp.dataset.i = i, spans.push(sp);
          let k = w.s + ":" + w.a;
          groups.has(k) || groups.set(k, group()), groups.get(k).list.push(sp);
        }
        w.end && ln.append(el("span", { className: on ? "n" : "n o" }, el("b", { textContent: digits(w.a) })), " ");
      }
      frame.append(ln);
    }
    box.append(el("section", { className: "pg" + (p < 3 ? " open" : "") }, el("div", { className: "ph" }, el("span", { textContent: names[top.s - 1][1] }), el("span", { textContent: "\u0627\u0644\u062C\u064F\u0632\u06E1\u0621\u064F " + digits(juz.filter((x) => x <= pageWord[p - 1]).length) })), frame, el("div", { className: "pn" }, el("b", { textContent: digits(p) }))));
  }
}
var group = () => {
  let list2 = [];
  return { list: list2, classList: { add: (c) => list2.forEach((x) => x.classList.add(c)), remove: (c) => list2.forEach((x) => x.classList.remove(c)) }, scrollIntoView: () => list2[0].scrollIntoView({ block: "center", behavior: "smooth" }) };
}, fixed = (r, i) => r.fixed.has(i) && !r.miss.has(i) && !r.maybe.has(i), nFixed = (r) => [...r.fixed].filter((i) => fixed(r, i)).length, paint = (r, i) => {
  let c = spans[i + r.base].classList;
  c.toggle("hid", r.st[i] === "hid"), c.toggle("hint", r.st[i] === "hint" && !r.miss.has(i)), c.toggle("here", !r.done && r.pos === i), c.toggle("miss", r.miss.has(i)), c.toggle("maybe", r.maybe.has(i) && !r.miss.has(i)), c.toggle("fixed", fixed(r, i)), c.toggle("given", i < r.given);
}, paintAll = (r) => r.words.forEach((_, i) => paint(r, i)), status = (t) => {
  $("status").textContent = t;
};
function follow(i, r = S.view || S.round) {
  let b = spans[i + (r?.base || 0)].getBoundingClientRect();
  (b.bottom > innerHeight - $("dock").offsetHeight - 50 || b.top < $("bar").offsetHeight + 8) && scrollBy({ top: b.top - innerHeight * 0.35, behavior: "smooth" });
}
function open(input) {
  stopAll(), $("foot").hidden = !0;
  let r = range();
  S = { session: null, range: r, words: rangeWords(r), rounds: [], input, streak: 0, view: null }, $("rounds").replaceChildren(), $("mushaf").classList.remove("test"), draw(), scrollTo(0, 0);
}
async function begin(input, find = !1) {
  let mic;
  if (input === "mic")
    try {
      mic = await0().openMic(P.mic);
    } catch (e) {
      return micFail(e);
    }
  open(input), S.mic = mic;
  let step = mic && !find && P.first === "1";
  if (step && unlock(), !(mic && !await getReady(S))) {
    if (find) return finding();
    if (step)
      return S.step = steps(), S.k = 0, S.slips = 0, stepListen();
    newRound();
  }
}
var L = null, lib = import("./listen-RUYYDULP.js").then((m) => L = m, () => {
}), await0 = () => {
  if (!L) throw new Error("loading");
  return L;
};
async function getReady(me) {
  spans.forEach((s) => s.classList.add("hid")), live(el("p", { textContent: "Getting ready\u2026" }), bigStop(home));
  let bar = el("progress", { max: 1, value: 0 }), shown = !1, box = setTimeout(() => {
    shown = !0, ask("Getting the listener ready", "First time only: about 55 MB, so use Wi-Fi. After that it stays on your phone.", [["Cancel", home]], bar);
  }, 600);
  try {
    await me.mic.ready, S === me && (me.engine = await L.loadEngine((p) => {
      Number.isFinite(p.fraction) && (bar.value = p.fraction);
    }));
  } catch (e) {
    return clearTimeout(box), S === me && (home(), micFail(e)), !1;
  }
  return clearTimeout(box), shown && ($("veil").hidden = !0), S !== me ? !1 : (navigator.wakeLock?.request("screen").then((l) => lock = l, () => {
  }), !0);
}
function micFail(e) {
  console.error(e);
  let denied = e?.name === "NotAllowedError", none = e?.message === "nomic" || e?.name === "NotFoundError", early = e?.message === "loading";
  ask(
    denied ? "The microphone is blocked" : none ? "No microphone here" : early ? "Still loading" : "The listener didn't start",
    denied ? "Allow the microphone for this site in your phone's settings, then try again." : none ? "Open this page in Safari from its https link." : early ? "Give it a few seconds and tap Start again." : "Check your internet and try again. (" + (e?.message || e) + ")",
    [["Close"]]
  );
}
function newRound() {
  S.halt = !1, stopAudio(), clearInterval(S.timer);
  let me = S, part = S.step ? S.step[S.k] : S.from || { words: S.words, off: 0, range: S.range }, r = new Round(part.words, (i) => {
    S === me && S.round === r && paint(r, i);
  }, part.ends);
  if (r.base = part.off, r.name = S.step ? "Ayah " + part.words[0].a : "", part.given && r.give(part.given), S.round = r, S.view = null, S.chunks = [], S.rounds.push(r), chips(), paintAll(r), follow(0, r), status(S.test ? testName() : S.step ? "Your turn. " + r.name : (P.loop === "1" ? "Round " + S.rounds.length + ". " : "") + "Listening, go ahead"), S.input === "mic") {
    me.wait = 0, me.dbg = { sec: 0, peak: 0, lag: 0, ev: {}, think: [], late: [] }, me.ring = [], me.ringMs = 0, me.pcm = 0, hear(me, r, part), S.mic.onAudio = (d, rate) => {
      if (S !== me || S.round !== r || r.done || me.hold) return;
      let ms = d.length / rate * 1e3;
      for (me.ring.push([d, rate, ms]), me.ringMs += ms; me.ringMs > 5e3; ) me.ringMs -= me.ring.shift()[2];
      me.dbg.sec += ms / 1e3, feed(me, r, d, rate, ms);
    }, me.lastWord = me.loudAt = me.t0 = Date.now();
    let meter = el("i"), say = el("small", { textContent: "Go ahead, I'm listening." }), pickMic = el("button", { textContent: "Pick another mic", hidden: !0, onclick: micCard });
    S.mic.onLevel = (v) => {
      let db2 = Math.max(0, Math.min(1, (20 * Math.log10(v + 1e-6) + 65) / 50));
      meter.style.width = db2 * 100 + "%", me.dbg.peak = Math.max(me.dbg.peak, v), me.floor = Math.min(v, (me.floor ?? v) * 1.003 + 1e-6), v > Math.max(3e-3, me.floor * 3) && (me.loudAt = Date.now(), me.talk = (me.talk || 0) + 1);
    }, me.talk = 0, me.floor = void 0, S.timer = setInterval(() => {
      if (me.hold) return;
      let now = Date.now(), still = now - me.loudAt > 500;
      if (r.atEnd && now - r.atEnd > (r.goal === r.last ? 1400 : 2200) + me.wait && (still || now - r.atEnd > 6e3)) return finish();
      !r.atEnd && me.talk > 100 && now - me.lastWord > 4e3 && unstick(me, r, part), me.dbg.lag = Math.max(me.dbg.lag, me.wait);
      let quiet = now - me.loudAt > 4e3, t = me.dbg.peak < 3e-3 && quiet ? "I can't hear anything. Try another mic." : me.wait > 2500 ? "I'm " + Math.round(me.wait / 1e3) + " seconds behind. Slow down a little." : r.away !== null ? (r.where ? "That sounds like " + names[r.where.surah - 1][0] + " " + r.where.ayah + ". " : "That doesn't match. ") + "Go back to the red word." : quiet ? "Waiting for you. Stuck? Double-tap the page." : r.cur < 0 && now - me.t0 > 6e3 ? "I hear you. Start from the first word." : now - me.lastWord > 8e3 ? "I hear you, but I lost your place. Go back a few words." : "I hear you. Keep going.";
      say.textContent !== t && (say.textContent = t), pickMic.hidden = !(me.dbg.peak < 3e-3 && quiet);
    }, 200), me.heard = el("div", { className: "heard" }, el("div", { className: "meter" }, meter), say, pickMic);
  }
  S.test ? live(S.heard, row(el("button", { textContent: "I don't know this one", onclick: finish })), bigStop(endTest)) : live(S.heard, bigStop(halt));
}
function finding() {
  let me = S, meter = el("i"), say = el("small", { textContent: "Recite from anywhere." }), t0 = Date.now(), ring = [], ms = 0, found = !1;
  $("mushaf").replaceChildren(), $("rounds").replaceChildren(), status("Listening"), me.free = !0, me.wait = 0, me.dbg = { sec: 0, peak: 0, lag: 0, ev: {}, think: [], late: [] };
  let ses = me.session = me.engine.startFreeRecitation();
  ses.subscribe((e) => {
    if (S !== me || found || e.type !== "position" || e.state !== "locked" || e.spanHold) return;
    let o = e.observed[0];
    if (!o) return;
    let a = o.span.start, b = o.span.end;
    if ((a.surah === b.surah && a.ayah === b.ayah ? b.word - a.word + 1 : 9) < 4 || o.per > 0.3) return;
    found = !0;
    let heard2 = ring;
    setTimeout(() => S === me && goTo(me, a, heard2), 0);
  }), me.mic.onAudio = (d, rate) => {
    if (S !== me || found || me.hold) return;
    let m = d.length / rate * 1e3;
    for (ring.push([d, rate, m]), ms += m; ms > 2e4; ) ms -= ring.shift()[2];
    ses.pushAudio(d, rate).catch(() => {
    });
  }, me.mic.onLevel = (v) => {
    meter.style.width = Math.max(0, Math.min(1, (20 * Math.log10(v + 1e-6) + 65) / 50)) * 100 + "%";
  }, me.timer = setInterval(() => {
    Date.now() - t0 > 12e3 && (say.textContent = "Keep reciting, I'm finding the page.");
  }, 1e3), live(el("div", { className: "heard" }, el("div", { className: "meter" }, meter), say), bigStop(home));
}
function goTo(me, at, heard2) {
  let pg = pageOf(at.surah, at.ayah), a = pageRange(pg), z = pageRange(Math.min(604, pg + 9)), old = me.session;
  me.session = null, me.mic.onAudio = null, old?.dispose(), clearInterval(me.timer), me.range = { from: a.from, to: z.to }, me.words = rangeWords(me.range), draw();
  let off = me.words.findIndex((w) => w.s === at.surah && w.a === at.ayah && w.w === at.word), words = me.words.slice(off);
  me.from = { words, off, range: { from: { surah: at.surah, ayah: at.ayah }, to: z.to }, ends: [words.length - 1] }, P.by = "ayah", P.surah = at.surah, P.from = at.ayah, P.to = a.to.surah === at.surah ? a.to.ayah : counts[at.surah], $("surah").value = P.surah, fillAyahs(), paintBar(), newRound(), status("Page " + pg + ", " + names[at.surah - 1][0] + " " + at.ayah), follow(0, S.round);
  for (let [d, rate, m] of heard2)
    me.dbg.sec += m / 1e3, feed(me, S.round, d, rate, m);
}
function hear(me, r, part, from = null, replay = 0) {
  let start = from === null ? part.range.from : { surah: r.words[from].s, ayah: r.words[from].a }, ses = me.session = me.engine.startMemorization({ from: start, to: part.range.to }, { confirm: { after: "next-word" }, minConfidence: 0.6, pronunciation: { classes: ["short_vowel", "long_vowel", "vowel_length", "consonant_other", "missing_shadda"] } }), pcm = me.chunks, base = me.pcm / 16 - replay, skip = replay * 16;
  ses.onAudio((x) => {
    if (skip > 0) {
      skip -= x.length;
      return;
    }
    let o = new Int16Array(x.length);
    for (let i = 0; i < x.length; i++) o[i] = Math.max(-1, Math.min(1, x[i])) * 32767;
    pcm.push(o), me.pcm += o.length;
  }), ses.subscribe((e) => {
    if (me.session !== ses) return;
    let kind = e.type === "position" ? e.state : e.type;
    me.dbg.ev[kind] = (me.dbg.ev[kind] || 0) + 1, base && e.timeMs !== void 0 && (e = { ...e, timeMs: e.timeMs + base });
    let before = r.cur, was = r.pos, end = r.event(e);
    if (!(S !== me || S.round !== r)) {
      if (r.done) return refresh(r);
      r.cur > before && e.timeMs && me.dbg.late.push(me.dbg.sec * 1e3 - e.timeMs), r.pos !== was && r.pos >= 0 && (me.lastWord = Date.now(), me.talk = 0, follow(r.pos)), end && (r.goal === r.last || Date.now() - me.loudAt > 500) && finish();
    }
  });
}
function feed(me, r, d, rate, ms) {
  let ses = me.session, t = performance.now(), alone = me.wait <= 1;
  me.wait += ms, ses.pushAudio(d, rate).then(() => {
    if (me.session !== ses) return;
    me.wait -= ms;
    let took = performance.now() - t;
    alone && took > 4 && me.dbg.think.push(took);
  }).catch((e) => {
    S === me && me.session === ses && !r.done && (home(), micFail(e));
  });
}
function unstick(me, r, part) {
  let old = me.session, ring = me.ring.slice(), ms = ring.reduce((a, x) => a + x[2], 0);
  me.dbg.fresh = (me.dbg.fresh || 0) + 1, me.talk = 0, me.lastWord = Date.now(), me.wait = 0, r.fresh(), hear(me, r, part, Math.max(0, r.cur), ms), old?.dispose();
  for (let [d, rate, m] of ring) feed(me, r, d, rate, m);
}
function giveHint() {
  !S?.round || S.round.done || (S.round.hint(), follow(S.round.cur));
}
async function finish() {
  let me = S, r = S?.round;
  if (!(!r || r.done)) {
    if (r.finish(), clearInterval(S.timer), S.mic && (S.mic.onAudio = null), S.session) {
      status("Checking\u2026"), live(el("p", { textContent: "Checking your recitation\u2026" }));
      try {
        await S.session.end();
      } catch {
      }
      if (S !== me) return;
      S.session = null;
    }
    if (r.settle(), S.test) return testReview(r);
    if (r.cur < 0)
      return S.rounds.pop(), chips(), closeMic(), status("Nothing heard yet"), dock(el("p", {}, "I didn't hear any words from this range."), row(el("button", { className: "fill", textContent: "Try again", onclick: () => again() }), S.step ? el("button", { textContent: "Hear reciter", onclick: () => again(stepListen) }) : el("button", { textContent: "Stop", onclick: home })));
    if (r.graded = !0, S.streak = r.clean && !r.stopped ? S.streak + 1 : 0, S.free && (r.stopped = !1), S.step) return stepReview(r);
    S.free ? S.log = null : S.from ? S.from = null : r.stopped || (S.log = logRound(S.range, r.clean, r.miss.size + r.hints.size)), review(r);
  }
}
function closeMic() {
  S.mic?.close(), S.mic = null;
}
async function again(then = newRound) {
  if (!S) return;
  let me = S;
  if (S.input === "mic" && !S.mic) {
    try {
      S.mic = L.openMic(P.mic), await S.mic.ready;
    } catch (e) {
      return home(), micFail(e);
    }
    if (S !== me) return;
  }
  then();
}
var sum = (r) => {
  let p = [];
  return r.miss.size && p.push(plural(r.miss.size, "red word")), r.hints.size && p.push(plural(r.hints.size, "hint")), r.maybe.size && p.push(plural(r.maybe.size, "maybe")), nFixed(r) && p.push(nFixed(r) + " fixed"), p.join(", ") || "No mistakes caught";
};
function chips() {
  if (S.test) return $("rounds").replaceChildren();
  let done = S.rounds.filter((r) => r.graded);
  $("rounds").replaceChildren(...(done.length < 2 ? [] : done).map((r, i) => el("button", { className: ((S.view || S.round) === r ? "on " : "") + (r.clean ? "" : "bad"), textContent: (r.name || "Round " + (i + 1)) + ": " + (r.clean ? "clean" : r.miss.size + r.hints.size), onclick: () => {
    if (!(S.round && !S.round.done)) {
      if (S.step) {
        if (!S.round) return;
        paintAll(S.round), clearInterval(S.timer), S.mic && stepPause();
      } else pause();
      S.view = r, paintAll(r), chips(), status((r.name || "Round " + (i + 1)) + ". " + sum(r));
    }
  } })));
}
function refresh(r) {
  S.session === null && (S.view || S.round) === r && (status(sum(r)), chips());
}
function review(r) {
  if (S.view = r, status(sum(r)), chips(), r.miss.size && follow(Math.min(...r.miss.keys())), P.loop === "1" && !r.stopped && !S.free && !S.halt) {
    let n = r.clean ? 3 : 6, small2 = el("small"), tick = () => {
      S.hold || (small2.textContent = "Hiding it again in " + n, n-- <= 0 && (clearInterval(S.timer), S.view = null, again()));
    };
    live(verdict(r, small2, S.streak), row(el("button", { className: "fill", textContent: "Go now", onclick: () => {
      clearInterval(S.timer), again();
    } }), el("button", { textContent: r.clean ? "Stop" : "Hear reciter", onclick: () => {
      pause(), r.clean || $("hear").click();
    } })), ...r.clean ? [] : [bigStop(pause)]), tick(), S.timer = setInterval(tick, 1e3);
    return;
  }
  pause();
}
function pause() {
  if (S.test) return testPause();
  if (S.step) return stepPause();
  clearInterval(S.timer), closeMic();
  let r = S.round;
  keepRec(r);
  let clean = r.clean && !r.stopped, msg = verdict(r, clean && !r.maybe.size ? S.log ? "Best next step: rest it and come back " + when(S.log.due).toLowerCase() + "." : S.free ? "From " + where(r.words[0]) + " to " + where(r.words[Math.max(0, r.reached - 1)]) + "." : "Now say the whole range from the start." : r.stopped ? "You stopped early, so this one isn't saved." : clean ? "Tap an orange word if you said it right." : "Tap a red word to hear yourself."), more = el("button", { className: "fill", textContent: "Say it again", onclick: () => again() });
  dock(msg, row(el("button", { id: "hear", textContent: "Hear reciter", onclick: (e) => play(slipUrls(r), e.target, "Hear reciter") }), more), foot2(r));
}
function verdict(r, note, streak = 0) {
  let bad = r.miss.size, n = r.maybe.size, [cls, big] = bad ? ["no", plural(bad, "mistake")] : r.hints.size ? ["ask", plural(r.hints.size, "hint") + " used"] : r.stopped ? ["ask", "Not finished"] : n ? ["ask", "Check " + plural(n, "word")] : ["yes", streak > 1 ? "Clean! " + streak + " in a row" : "Clean!"], more = [bad && r.hints.size ? plural(r.hints.size, "hint") : "", (bad || r.hints.size) && n ? plural(n, "word") + " to check" : "", nFixed(r) ? "you slipped and fixed " + plural(nFixed(r), "word") : ""].filter(Boolean).join(", ").replace(/^y/, "Y");
  return el("div", { className: "verdict " + cls }, el("b", { textContent: big }), ...more ? [el("small", { textContent: more })] : [], typeof note == "string" ? el("small", { textContent: note }) : note);
}
var where = (w) => names[w.s - 1][0] + " " + w.a, row = (...b) => el("div", { className: "btns" }, ...b), dock = (...k) => {
  mode(!1), $("dock").replaceChildren(NAV.box, ...k);
}, live = (...k) => {
  mode(!0), $("dock").replaceChildren(...k);
};
function mode(on) {
  let c = document.body.classList;
  if (c.contains("live") === on) return;
  let m = $("mushaf"), y = m.getBoundingClientRect().top, down = scrollY > 0;
  c.toggle("live", on), down && scrollBy(0, m.getBoundingClientRect().top - y);
}
var bigStop = (fn) => el("button", { className: "stop", textContent: "Stop", onclick: fn });
function halt() {
  S.halt = !0, finish();
}
var keepRec = (r) => {
  S.input === "mic" && S.chunks?.length && S.recFor !== r && (S.rec && URL.revokeObjectURL(S.rec), S.rec = L.wav(S.chunks), S.recFor = r);
};
function steps() {
  let out = [];
  S.words.forEach((w, i) => {
    w.w === 1 && out.push({ words: [], off: i, range: { from: { surah: w.s, ayah: w.a }, to: { surah: w.s, ayah: w.a } } });
  });
  let stops = [...out.slice(1).map((x) => x.off - 1), S.words.length - 1];
  return out.forEach((x, k) => {
    x.words = S.words.slice(x.off), x.len = stops[k] - x.off + 1, x.ends = stops.slice(k).map((e) => e - x.off), x.range.to = S.range.to;
  }), out;
}
var SPOTS = 5, ayahOf = (w) => ({ surah: w.s, ayah: w.a });
function testCard() {
  let cur = range(), pg = NAV.pg, T = { by: "juz", juz: [NAV.juz], s1: cur.from.surah, s2: cur.from.surah, p1: pg, p2: pg, ...P.test, s: P.surah, a1: P.from, a2: P.to }, list2 = (n, f = (i) => i) => Array.from({ length: n }, (_, i) => new Option(f(i + 1), i + 1)), surahs = () => list2(114, (i) => i + ". " + names[i - 1][0]), picker = (label, opts, key, set) => {
    let e = el("select", { ariaLabel: label });
    return e.replaceChildren(...opts), e.value = T[key], e.onchange = () => {
      T[key] = +e.value, set?.(), show();
    }, e;
  }, page = (label, key) => el("input", { type: "number", inputMode: "numeric", min: 1, max: 604, ariaLabel: label, value: T[key], onfocus: (e) => e.target.select(), oninput: (e) => {
    T[key] = Math.min(604, Math.max(1, Math.round(+e.target.value) || 1)), note();
  } }), tabs = el("div", { className: "tabs" }), body = el("div", { className: "tbody" }), said = el("p", { className: "said" }), go = el("button", { className: "big", textContent: "Start test" }), chosen = () => {
    if (T.by === "juz") return [T.juz.map((j) => ({ from: ayahOf(flat[juz[j - 1]]), to: ayahOf(flat[(juz[j] ?? flat.length) - 1]) })), "Juz " + runs(T.juz)];
    if (T.by === "surah") {
      let [x, y] = [T.s1, T.s2].sort((p, q) => p - q);
      return [[{ from: { surah: x, ayah: 1 }, to: { surah: y, ayah: counts[y] } }], names[x - 1][0] + (x === y ? "" : " to " + names[y - 1][0])];
    }
    if (T.by === "page") {
      let [x, y] = [T.p1, T.p2].sort((p, q) => p - q);
      return [[{ from: pageRange(x).from, to: pageRange(y).to }], x === y ? "Page " + x : "Pages " + x + " to " + y];
    }
    let r = { from: { surah: T.s, ayah: T.a1 }, to: { surah: T.s, ayah: T.a2 } };
    return [[r], rangeName(r)];
  }, note = () => {
    let none = T.by === "juz" && !T.juz.length;
    go.disabled = none, said.textContent = none ? "Tap at least one juz." : "Testing you on: " + chosen()[1];
  };
  function show() {
    if (tabs.replaceChildren(...[["juz", "Juz"], ["surah", "Surah"], ["ayah", "Ayahs"], ["page", "Pages"]].map(([k, t]) => el("button", { className: T.by === k ? "on" : "", ariaPressed: String(T.by === k), textContent: t, onclick: () => {
      T.by = k, show();
    } }))), T.by === "juz") body.replaceChildren(el("div", { className: "juzes" }, ...Array.from({ length: 30 }, (_, i) => i + 1).map((j) => el("button", { className: T.juz.includes(j) ? "on" : "", ariaLabel: "Juz " + j, ariaPressed: String(T.juz.includes(j)), textContent: j, onclick: () => {
      T.juz = T.juz.includes(j) ? T.juz.filter((x) => x !== j) : [...T.juz, j].sort((x, y) => x - y), show();
    } }))));
    else if (T.by === "surah") body.replaceChildren(el("label", { className: "go" }, "From", picker("From surah", surahs(), "s1", () => {
      T.s2 < T.s1 && (T.s2 = T.s1);
    })), el("label", { className: "go" }, "To", picker("To surah", surahs(), "s2", () => {
      T.s2 < T.s1 && (T.s1 = T.s2);
    })));
    else if (T.by === "ayah") {
      let n = counts[T.s];
      body.replaceChildren(el("label", { className: "go" }, "Surah", picker("Surah", surahs(), "s", () => {
        T.a1 = 1, T.a2 = counts[T.s];
      })), el("div", { className: "pages" }, "Ayah", picker("From ayah", list2(n), "a1", () => {
        T.a2 < T.a1 && (T.a2 = T.a1);
      }), "to", picker("To ayah", list2(n), "a2", () => {
        T.a2 < T.a1 && (T.a1 = T.a2);
      })));
    } else body.replaceChildren(el("div", { className: "pages" }, "Page", page("From page", "p1"), "to", page("To page", "p2")));
    note();
  }
  ask("Test me", "Pick what to test. You get " + SPOTS + " random spots from it.", [["Close"]]), $("card").querySelector("p").after(tabs, body, said, go), show(), go.onclick = () => {
    let [rs, name] = chosen();
    P.test = { by: T.by, juz: T.juz, s1: T.s1, s2: T.s2, p1: T.p1, p2: T.p2 }, save(), shut(), startTest(rs, name);
  };
}
function runs(a) {
  let o = [];
  for (let x of a) {
    let l = o.at(-1);
    l && l[1] === x - 1 ? l[1] = x : o.push([x, x]);
  }
  return o.map(([x, y]) => x === y ? x : y === x + 1 ? x + ", " + y : x + " to " + y).join(", ");
}
function spots(words, n, used) {
  let starts = [];
  words.forEach((w, i) => {
    w.w === 1 && starts.push(i);
  });
  let plain = words.map((w) => bare(w.text)), make = (i, strict) => {
    let end = i, tail = (k) => {
      for (; k + 1 < words.length && words[k + 1].w !== 1; ) k++;
      return k;
    };
    end = tail(i);
    for (let n2 = 1; n2 < 6 && end - i < 29; n2++) {
      let x = words[end + 1];
      if (!x || x.s !== words[end].s || x.a !== words[end].a + 1) break;
      let to = tail(end + 1);
      if (to - i > 64 && end - i > 14) break;
      end = to;
    }
    let q = words.slice(i, end + 1), last = q.length - 1;
    if (q.length < 4) return null;
    let g = Math.min(3, q.length - 3), same = (g2) => starts.some((o) => o !== i && plain.slice(o, o + g2).join(" ") === plain.slice(i, i + g2).join(" "));
    for (; same(g); ) if (++g > Math.min(8, q.length - 3)) {
      if (strict) return null;
      g = Math.min(3, q.length - 3);
      break;
    }
    let at = wordAt(q[0].s, q[0].a), cut = -1;
    if (q.length > 55) {
      for (let k = g + 34; k < last - 5; k++) if (flat[at + k].stop) {
        cut = k;
        break;
      }
    }
    return { key: q[0].s + ":" + q[0].a, words: q, given: g, ends: cut > 0 ? [cut, last] : [last], range: { from: ayahOf(q[0]), to: ayahOf(q[last]) } };
  }, mix = (a) => {
    for (let i = a.length - 1; i > 0; i--) {
      let j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }, out = [];
  for (let strict of [!0, !1]) for (let old of [!1, !0]) {
    if (out.length >= n) break;
    let left = starts.filter((i) => used.has(words[i].s + ":" + words[i].a) === old), want = n - out.length, size = left.length / want, order = [];
    for (let k = 0; k < want; k++) order.push(mix(left.slice(Math.floor(k * size), Math.floor((k + 1) * size))));
    let picks = [];
    for (let d = 0; order.some((o) => o.length > d); d++) for (let o of order) o.length > d && picks.push(o[d]);
    for (let i of picks) {
      if (out.length >= n) break;
      if (out.some((q2) => q2.key === words[i].s + ":" + words[i].a)) continue;
      let q = make(i, strict);
      q && out.push(q);
    }
  }
  return mix(out);
}
async function startTest(rs, label, used = /* @__PURE__ */ new Set()) {
  let words = rs.flatMap(rangeWords), qs = spots(words, SPOTS, used);
  if (!qs.length) return ask("That's too short to test", "Pick a few more ayahs, or test the whole surah.", [["Close", null, 1]]);
  let mic;
  try {
    mic = await0().openMic(P.mic);
  } catch (e) {
    return micFail(e);
  }
  qs.forEach((q) => used.add(q.key)), open("mic"), S.mic = mic, S.test = { rs, label, used, qs, i: 0, over: !1 }, await getReady(S) && askSpot();
}
var testName = () => {
  let t = S.test, q = t.qs[t.i];
  return t.label + ". " + (q.first === void 0 ? "Spot " + (t.i + 1) + " of " + new Set(t.qs).size : "Once more") + ". Carry on from here";
};
function askSpot() {
  let q = S.test.qs[S.test.i];
  S.range = q.range, S.words = q.words, S.from = { words: q.words, off: 0, range: q.range, ends: q.ends, given: q.given }, $("mushaf").classList.add("test"), draw(), scrollTo(0, 0), newRound();
}
var spotOk = (r) => r.clean && !r.stopped;
function testReview(r) {
  if ($("mushaf").classList.remove("test"), r.graded = !0, S.view = r, r.reveal(0, r.last), status(where(r.words[0])), r.miss.size && follow(Math.min(...r.miss.keys())), !spotOk(r)) return testPause();
  live(verdict(r, r.maybe.size ? "Tap an orange word if you said it right." : "Next spot coming up."), bigStop(endTest));
  let me = S;
  S.timer = setInterval(() => {
    me.hold || (clearInterval(me.timer), S === me && !me.test.over && nextSpot());
  }, r.maybe.size ? 5e3 : 1800);
}
function testPause() {
  if (S.test.over) return testDone();
  clearInterval(S.timer), stopAudio(), closeMic();
  let r = S.round;
  keepRec(r);
  let ok = spotOk(r);
  live(
    el("div", { className: "verdict " + (ok ? "yes" : "no") }, el("b", { textContent: ok ? "Right" : "Missed it" }), el("small", { textContent: ok ? "Ready for the next one." : "Look at the answer. This one comes back at the end." })),
    row(el("button", { id: "hear", textContent: "Hear reciter", onclick: (e) => play(ayahUrls(), e.target, "Hear reciter") }), el("button", { className: "fill", textContent: "Next", onclick: nextSpot })),
    el("div", { className: "two" }, small("Stop", endTest), heard(r))
  );
}
function noteSpot() {
  let t = S.test, q = t.qs[t.i], r = S.round;
  if (!q || !r?.graded) return !0;
  let ok = spotOk(r);
  return q.first ??= ok, ok;
}
function nextSpot() {
  let t = S.test;
  if (stopAudio(), noteSpot() || t.qs.push(t.qs[t.i]), t.i++, t.i >= t.qs.length) return endTest(!0);
  again(askSpot);
}
function endTest(done) {
  let t = S.test;
  done !== !0 && noteSpot(), clearInterval(S.timer), stopAudio(), S.mic && (S.mic.onAudio = null);
  let old = S.session;
  if (S.session = null, S.round?.finish(), old?.dispose(), closeMic(), t.over = !0, ![...t.qs].some((q) => q.first !== void 0)) return home();
  testDone();
}
function testDone() {
  let t = S.test, asked = [...new Set(t.qs)].filter((q) => q.first !== void 0), good = asked.filter((q) => q.first).length, bad = asked.filter((q) => !q.first);
  $("mushaf").classList.remove("test"), status("Test on " + t.label), dock(
    el("div", { className: "verdict " + (bad.length ? "ask" : "yes") }, el("b", { textContent: good + " of " + asked.length }), el("small", { textContent: bad.length ? "right the first time. Tap one you missed to revise it:" : "All right the first time." })),
    ...bad.length ? [el("div", { className: "spots" }, ...bad.map((q) => el("button", { textContent: rangeName(q.range), onclick: () => {
      pick(q.range), home();
    } })))] : [],
    row(el("button", { textContent: "Close", onclick: home }), el("button", { className: "fill", textContent: "New spots", onclick: () => startTest(t.rs, t.label, t.used) }))
  );
}
function flipLoop() {
  P.loop = P.loop === "1" ? "0" : "1", paintBar();
}
function flipFirst() {
  P.first = P.first === "1" ? "0" : "1", paintBar(), (S?.round || S?.step) && home();
}
var list = () => Object.values(db.ranges).sort((a, b) => a.due < b.due ? -1 : 1);
function saved() {
  if (!list().length) return ask("My saved ranges", "Nothing here yet. When you finish a range, it gets saved here with the day to do it again.", [["Close", null, 1]]);
  ask("My saved ranges", "Tap one to open it.", [...list().map((e) => [rangeName(e.range) + ", " + (e.due <= day() ? "today" : when(e.due)), () => ask(rangeName(e.range), e.misses ? "Last time: " + plural(e.misses, "word") + " to fix." : "Last time: clean.", [["Open", () => {
    pick(e.range), home();
  }, 1], ["Take it off my list", () => {
    forget(e.range), home();
  }], ["Close"]])]), ["Close", null, 1]]);
}
function unlock() {
  audio.src = "data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAgD4AAAB9AAACABAAZGF0YQIAAAAAAA==", audio.play().catch(() => {
  });
}
var stepUrl = () => {
  let w = S.step[S.k].words[0];
  return [url(w.s, w.a), groups.get(w.s + ":" + w.a)];
};
function stepListen() {
  S.halt = !1;
  let me = S, k = S.k, st = S.step[k];
  clearInterval(S.timer), S.mic && (S.mic.onAudio = null), S.round = S.view = null, chips();
  for (let i = st.off; i < spans.length; i++) spans[i].className = i < st.off + st.len ? "w" : "w hid";
  let here = () => S === me && S.step && S.k === k && !S.round, turn2 = () => {
    stopAudio(), here() && again();
  };
  status("Listen. Ayah " + st.words[0].a + (S.step.length > 1 ? " (" + (k + 1) + " of " + S.step.length + ")" : ""));
  let b = el("button", { textContent: "Play again", onclick: () => go() }), go = () => play([stepUrl()], b, "Play again", () => setTimeout(() => here() && !playing && turn2(), 350));
  live(el("p", {}, el("b", { textContent: "Listen first, then it's your turn." })), row(b, el("button", { textContent: "My turn now", onclick: turn2 })), bigStop(stepPause)), go();
}
function stepReview(r) {
  if (S.view = r, chips(), status(sum(r)), S.slips += r.clean ? 0 : 1, r.miss.size && follow(Math.min(...r.miss.keys())), r.kEnd = S.k + Math.max(0, r.ends.indexOf(r.goal)), r.kEnd > S.k && (r.name = "Ayah " + S.step[S.k].words[0].a + " to " + S.step[r.kEnd].words[0].a, chips()), r.clean && !r.stopped) {
    if (r.kEnd >= S.step.length - 1) return stepDone();
    if (S.halt) return stepPause();
    live(verdict(r, "Next: ayah " + S.step[r.kEnd + 1].words[0].a + ". The reciter goes first."), bigStop(stepPause));
    let me = S;
    S.timer = setInterval(() => {
      me.hold || (clearInterval(me.timer), S === me && nextStep());
    }, r.maybe.size ? 5e3 : 1800);
    return;
  }
  stepPause();
}
function nextStep() {
  let k = S.round?.kEnd ?? S.k;
  if (k >= S.step.length - 1) return stepDone();
  S.k = k + 1, again(stepListen);
}
function stepPause() {
  clearInterval(S.timer), stopAudio(), closeMic();
  let r = S.round;
  if (!r) return dock(el("p", {}, el("b", { textContent: "Paused." })), row(el("button", { className: "fill", textContent: "Keep going", onclick: () => again(stepListen) }), el("button", { textContent: "Done for now", onclick: home })));
  keepRec(r);
  let ok = r.clean && !r.stopped, last = (r.kEnd ?? S.k) >= S.step.length - 1, retry = el("button", { className: ok ? "" : "fill", textContent: "Say it again", onclick: () => again() }), on = el("button", { className: ok ? "fill" : "", textContent: last ? ok ? "Finish" : "Stop" : "Next ayah", onclick: last && !ok ? home : nextStep });
  dock(
    verdict(r, ok ? r.maybe.size ? "Tap an orange word if you said it right." : "Ready for the next one." : r.clean ? "Say it again, all the way to the end." : "Tap a red word to hear yourself."),
    row(el("button", { id: "hear", textContent: "Hear reciter", onclick: (e) => play(r.miss.size || r.hints.size ? slipUrls(r) : [stepUrl()], e.target, "Hear reciter") }), ok ? on : retry),
    el("div", { className: "two" }, Object.assign(ok ? retry : on, { className: "small" }), heard(r))
  );
}
function stepDone() {
  clearInterval(S.timer), S.log = logFirst(S.range, S.slips);
  let n = S.step.length;
  S.streak = S.slips ? 0 : S.streak + 1, S.slips = 0;
  let big = el("b", { textContent: n > 1 ? "You did all " + n + " ayahs." : "Clean!" }), small2 = el("small"), box = el("div", { className: "verdict yes" }, big, small2), over = () => {
    clearInterval(S.timer), S.k = 0, S.rounds = [], again(stepListen);
  };
  if (P.loop === "1" && !S.halt) {
    let left = 3, tick = () => {
      S.hold || (small2.textContent = "Starting over in " + left, left-- <= 0 && over());
    };
    live(box, row(el("button", { textContent: "Stop", onclick: home }), el("button", { className: "fill", textContent: "Go now", onclick: over }))), tick(), S.timer = setInterval(tick, 1e3);
    return;
  }
  closeMic(), status(""), small2.textContent = "Now try it without the reciter.", dock(box, row(el("button", { textContent: "Hear it again", onclick: over }), el("button", { className: "fill", textContent: "Reciter off, my turn", onclick: () => {
    P.first = "0", paintBar(), S.step = null, S.rounds = [], S.streak = 0, again();
  } })), el("button", { className: "plain", textContent: "Stop", onclick: home }));
}
var mine = (r) => {
  let t = (k) => r.words[k].a + ":" + r.words[k].w + " " + r.words[k].text, a = [...r.miss].filter(([, w]) => w === "self").map(([k]) => t(k)), b = [...r.cleared || []].map(t);
  return (a.length ? ". It missed: " + a.join("; ") : "") + (b.length ? ". Wrong marks: " + b.join("; ") : "");
}, avg = (a) => a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length) : 0;
function report(r, g) {
  let marks = [...r.events.values()].map((e) => {
    let i = r.idx(e.location);
    return (i === void 0 ? "outside" : e.location.ayah + ":" + e.location.word + " " + r.words[i].text) + " " + e.errorClass.replace("_", " ") + " (" + e.state + (e.confidence ? " " + Math.round(e.confidence * 100) + "%" : "") + ")";
  });
  return "Report: heard " + g.sec.toFixed(0) + "s, loudest " + Math.round(20 * Math.log10(g.peak + 1e-6)) + " dB, words show " + avg(g.late) + " ms late, thinking " + avg(g.think) + " ms, " + (g.lag / 1e3).toFixed(1) + "s behind at most, restarts " + (g.fresh || 0) + ". Suspected: " + (marks.join("; ") || "nothing") + mine(r) + ". Version 22.";
}
var foot2 = (r) => el("div", { className: "two" }, small("Close", home), ...S.input === "mic" ? [heard(r)] : []), small = (t, fn) => el("button", { className: "small", textContent: t, onclick: fn }), heard = (r) => small("See my mistakes", () => mistakes(r));
function mistakes(r) {
  let say = { off: "you said something else", wrong_word: "it heard a different word", omitted_word: "you left it out", added_word: "it heard an extra word", skipped_passage: "you skipped it", self: "you marked it", unclear: "it wasn't sure", short_vowel: "a vowel sounded different", long_vowel: "a vowel sounded different", missing_shadda: "check the shadda" }, line = (k, why, cls) => el("li", {}, el("b", { className: cls, lang: "ar", textContent: r.words[k].text }), " " + why), all = [...[...r.miss].map(([k, w]) => [k, say[w], "no"]), ...[...r.hints].map((k) => [k, "you used a hint", "ask"]), ...[...r.maybe].map(([k, w]) => [k, VOWEL.has(w) ? "check the vowel" : w === "missing_shadda" ? say[w] : "it wasn't sure", "ask"]), ...[...r.fixed].filter((k) => fixed(r, k)).map((k) => [k, "you slipped, then fixed it", "yes"])].sort((a, b) => a[0] - b[0]);
  ask("My mistakes", all.length ? "Tap a word on the page to hear yourself say it." : "None this round.", [["Close", null, 1]]), $("card").querySelector("h2").after(el("ul", { className: "errs" }, ...all.map((x) => line(...x)))), $("card").append(el("p", { className: "tech", textContent: report(r, S.dbg) }));
}
async function micCard() {
  let me = S, live2 = !!(me.mic && (me.step || me.round && !me.round.done)), all = [];
  try {
    let get = async () => (await navigator.mediaDevices.enumerateDevices()).filter((d) => d.kind === "audioinput" && d.deviceId !== "communications");
    all = await get(), all.some((d) => d.label) || ((await navigator.mediaDevices.getUserMedia({ audio: !0 })).getTracks().forEach((t) => t.stop()), all = await get());
  } catch (e) {
    return micFail(e);
  }
  if (S !== me) return;
  let now = me.mic?.label || all.find((d) => d.deviceId === P.mic)?.label || all[0]?.label;
  me.hold = !0, onShut = () => {
    me.hold = !1;
  }, ask("Which mic should I use?", "Now: " + (now || "none") + "." + (live2 ? " Picking a new one starts this round over." : ""), [...all.map((d) => [d.label || "Microphone", () => {
    if (P.mic = d.deviceId, save(), S !== me || !live2) return;
    clearInterval(S.timer), stopAudio();
    let old = S.session, listen = S.step && !S.round;
    S.session = null, S.round && !S.round.done && S.rounds.pop(), old?.dispose(), closeMic(), again(listen ? stepListen : void 0);
  }]), ["Close", null, 1]]);
}
var p3 = (n) => String(n).padStart(3, "0"), url = (s, a) => "https://everyayah.com/data/" + P.reciter + "/" + p3(s) + p3(a) + ".mp3", slipUrls = (r) => {
  let k = new Set([...r.miss.keys(), ...r.hints].map((i) => r.words[i].s + ":" + r.words[i].a)), all = ayahUrls();
  return !k.size && S.free && r.words.slice(0, r.reached).forEach((w) => k.add(w.s + ":" + w.a)), k.size ? all.filter((_, i) => k.has([...groups.keys()][i])) : all;
}, ayahUrls = () => [...groups].map(([k, g]) => {
  let [s, a] = k.split(":");
  return [url(s, a), g];
}), playing = null;
function stopAudio() {
  if (!playing) return;
  let q = playing;
  playing = null, audio.onended = audio.onerror = null, audio.pause(), q.g?.classList.remove("playing"), q.b && (q.b.textContent = q.label);
}
function play(list2, b, label, done) {
  let same = playing && playing.b === b;
  if (stopAudio(), same) return;
  let q = playing = { b, label }, i = 0;
  b.textContent = "Stop";
  let go = () => {
    if (playing !== q) return;
    if (q.g?.classList.remove("playing"), i >= list2.length)
      return stopAudio(), done?.();
    let [src, g] = Array.isArray(list2[i]) ? list2[i] : [list2[i]];
    i++, q.g = g, g && (g.classList.add("playing"), g.scrollIntoView({ block: "center", behavior: "smooth" })), audio.src = src, audio.play().catch((e) => {
      e.name !== "AbortError" && fail();
    });
  }, fail = () => {
    playing === q && (stopAudio(), status("Couldn't play the sound. Check your internet."));
  };
  audio.onended = go, audio.onerror = fail, go();
}
var lastTap = 0;
$("mushaf").addEventListener("click", (e) => {
  if (!S?.round) return;
  if (!S.round.done) {
    let now = Date.now();
    now - lastTap < 380 ? (lastTap = 0, giveHint()) : lastTap = now;
    return;
  }
  let sp = e.target.closest(".w");
  if (!sp) return;
  let r = S.view || S.round, i = +sp.dataset.i - r.base, w = r.words[i];
  if (!w) return;
  let bad = r.miss.has(i);
  S.timer && pause();
  let q = el("p", { className: "q", lang: "ar", dir: "rtl", textContent: w.text }), maybe = r.maybe.has(i) && !bad, heardMe = r === S.round && S.chunks?.length && (bad || maybe || fixed(r, i)) && r.t.size;
  ask(fixed(r, i) ? "You slipped here, then fixed it yourself." : maybe ? VOWEL.has(r.maybe.get(i)) ? vowelWhy(r, i) + " Did you say it right?" : r.maybe.get(i) === "missing_shadda" ? "Check the shadda. It sounded light. Did you say it right?" : "Not sure about this one. Did you say it right?" : bad ? (VOWEL.has(r.miss.get(i)) ? vowelWhy(r, i) : WHY[r.miss.get(i)]) || "Marked as a mistake." : r.hints.has(i) ? "You used a hint here." : "Did you miss this word?", names[w.s - 1][0] + " " + w.s + ":" + w.a, [
    ...heardMe ? [["Hear me say it", () => {
      let [a, b] = r.clip(i), all = S.chunks, out = [], n = 0;
      for (let c of all) {
        let ms = n / 16;
        ms + c.length / 16 > a && ms < b && out.push(c), n += c.length;
      }
      out.length && (S.clip && URL.revokeObjectURL(S.clip), play([S.clip = L.wav(out)], el("button"), ""));
    }, 1]] : [],
    ["Hear reciter say the ayah", () => {
      let g = groups.get(w.s + ":" + w.a);
      play([[url(w.s, w.a), g]], el("button"), "");
    }, heardMe ? 0 : 1],
    ...maybe ? [["I said it right", () => {
      r.clear(i), fix(r, i);
    }]] : [],
    bad ? ["I said it right, clear it", () => {
      r.clear(i), fix(r, i);
    }] : ["Mark it as a mistake", () => {
      r.st[i] === "hid" && (r.st[i] = "show"), r.mark(i, "self"), fix(r, i);
    }],
    ["Close"]
  ], q);
});
function fix(r, i) {
  paint(r, i), !S.test && !S.step && !S.free && !r.base && r === S.round && !r.stopped && (S.log = logRound(S.range, r.clean, r.miss.size + r.hints.size)), S.view = r, refresh(r), r === S.round && pause();
}
async function boot() {
  try {
    await loadData();
  } catch (e) {
    console.error(e), $("status").textContent = "The Quran text didn't load. Check your internet and reload.";
    return;
  }
  $("surah").replaceChildren(...names.map((n, i) => new Option(i + 1 + ". " + n[0], i + 1))), $("surah").value = P.surah, fillAyahs(), $("surah").onchange = (e) => {
    P.by = "ayah", P.surah = +e.target.value, P.from = P.to = 1, fillAyahs(), home();
  }, $("from").onchange = (e) => {
    P.by = "ayah";
    {
      let one = P.from === P.to;
      P.from = +e.target.value, one && (P.to = P.from);
    }
    fillAyahs(), home();
  }, $("to").onchange = (e) => {
    e.target.value !== "end" && (P.by = "ayah", P.to = +e.target.value, home());
  };
  let sx = 0, sy = 0, st = 0;
  $("mushaf").addEventListener("touchstart", (e) => {
    let t = e.touches[0];
    sx = t.clientX, sy = t.clientY, st = e.touches.length === 1 && sx > 24 && sx < innerWidth - 24 ? Date.now() : 0;
  }, { passive: !0 }), $("mushaf").addEventListener("touchend", (e) => {
    let t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
    st && Date.now() - st < 800 && Math.abs(dx) > 55 && Math.abs(dy) < Math.abs(dx) * 0.5 && !busy() && turn(dx > 0 ? 1 : -1);
  }, { passive: !0 }), document.addEventListener("keydown", (e) => {
    /^(INPUT|SELECT)$/.test(e.target.tagName) || e.altKey || e.metaKey || e.ctrlKey || !$("veil").hidden || busy() || (e.key === "ArrowLeft" && turn(1), e.key === "ArrowRight" && turn(-1));
  }), $("voice").replaceChildren(...RECITERS.map(([v, t]) => new Option(t, v))), $("voice").value = P.reciter, $("voice").onchange = (e) => {
    P.reciter = e.target.value, save(), S?.step && !S.round && S.mic ? stepListen() : playing && stopAudio();
  }, $("tFirst").onclick = flipFirst, $("tLoop").onclick = flipLoop, $("bMic").onclick = micCard, $("bSaved").onclick = saved, document.addEventListener("visibilitychange", () => {
    matchMedia("(pointer: coarse)").matches && (document.hidden && S?.mic && S.round && !S.round.done ? finish().then(() => S && pause()) : document.hidden && S?.mic && S.engine && pause());
  }), delete P.vowels, theme(), P.loop ??= P.mode === "loop" ? "1" : "0", home();
}
boot();
