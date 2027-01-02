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
} from "./chunk-4E5JUZVU.js";

// src/store.js
var KEY = "hifzloop.v1", GAPS = [1, 1, 3, 7, 14, 30], db = { prefs: { page: 1, hide: "0", first: "0", reciter: "Husary_64kbps" }, ranges: {} };
try {
  let d = JSON.parse(localStorage.getItem(KEY));
  d && (Object.assign(db.prefs, d.prefs), db.ranges = d.ranges || {}, d.rev && (db.rev = d.rev), d.plans && (db.plans = d.plans), d.tests && (db.tests = d.tests), d.khatma && (db.khatma = d.khatma), d.marks && (db.marks = d.marks), d.hl && (db.hl = d.hl));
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
function logRound(range, clean2, misses) {
  let k = id(range), old = db.ranges[k] || { range, step: -1, due: day(1) }, e = { ...old, range, last: day(), misses };
  return clean2 && old.cleanOn !== day() ? (e.step = Math.min(old.step + 1, GAPS.length - 1), e.cleanOn = day(), e.due = day(GAPS[e.step])) : !clean2 && old.cleanOn !== day() && (e.step = -1, e.due = day(1)), db.ranges[k] = e, save(), e;
}
function logFirst(range, misses) {
  let k = id(range), old = db.ranges[k];
  return db.ranges[k] = old ? { ...old, last: day(), misses } : { range, step: -1, due: day(1), last: day(), misses }, save(), db.ranges[k];
}

// src/icons.js
var I = {
  book: '<path d="M3 19a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/><path d="M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/><path d="M3 6l0 13"/><path d="M12 6l0 13"/><path d="M21 6l0 13"/>',
  cal: '<path d="M11.5 21h-5.5a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v6"/><path d="M16 3v4"/><path d="M8 3v4"/><path d="M4 11h16"/><path d="M15 19l2 2l4 -4"/>',
  saved: '<path d="M18 7v14l-6 -4l-6 4v-14a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4z"/>',
  gear: '<path d="M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065z"/><path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/>',
  hide: '<path d="M10.585 10.587a2 2 0 0 0 2.829 2.828"/><path d="M16.681 16.673a8.717 8.717 0 0 1 -4.681 1.327c-3.6 0 -6.6 -2 -9 -6c1.272 -2.12 2.712 -3.678 4.32 -4.674m2.86 -1.146a9.055 9.055 0 0 1 1.82 -.18c3.6 0 6.6 2 9 6c-.666 1.11 -1.379 2.067 -2.138 2.87"/><path d="M3 3l18 18"/>',
  first: '<path d="M15 8a5 5 0 0 1 0 8"/><path d="M17.7 5a9 9 0 0 1 0 14"/><path d="M6 15h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l3.5 -4.5a.8 .8 0 0 1 1.5 .5v14a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5"/>',
  loop: '<path d="M17 2.500l3.500 3.500L17 9.500M20.500 6H8a4.500 4.500 0 0 0-4.500 4.500V12M7 21.500L3.500 18 7 14.500M3.500 18H16a4.500 4.500 0 0 0 4.500-4.500V12"/>',
  voice: '<path d="M3.500 14v-2a8.500 8.500 0 0 1 17 0v2"/><rect x="2.500" y="13.500" width="4.500" height="7" rx="2"/><rect x="17" y="13.500" width="4.500" height="7" rx="2"/>',
  focus: '<circle cx="12" cy="12" r=".5" fill="currentColor"/><path d="M12 12m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M12 3l0 2"/><path d="M3 12l2 0"/><path d="M12 19l0 2"/><path d="M19 12l2 0"/>',
  parts: '<path d="M7 17m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/><path d="M17 17m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/><path d="M9.15 14.85l8.85 -10.85"/><path d="M6 4l8.85 10.85"/>',
  menu: '<path d="M4 6l16 0"/><path d="M4 12l16 0"/><path d="M4 18l16 0"/>',
  left: '<path d="M5 12l14 0"/><path d="M5 12l6 6"/><path d="M5 12l6 -6"/>',
  right: '<path d="M5 12l14 0"/><path d="M13 18l6 -6"/><path d="M13 6l6 6"/>',
  hear: '<path d="M4 13m0 2a2 2 0 0 1 2 -2h1a2 2 0 0 1 2 2v3a2 2 0 0 1 -2 2h-1a2 2 0 0 1 -2 -2z"/><path d="M15 13m0 2a2 2 0 0 1 2 -2h1a2 2 0 0 1 2 2v3a2 2 0 0 1 -2 2h-1a2 2 0 0 1 -2 -2z"/><path d="M4 15v-3a8 8 0 0 1 16 0v3"/>',
  bulb: '<path d="M3 12h1m8 -9v1m8 8h1m-15.4 -6.4l.7 .7m12.1 -.7l-.7 .7"/><path d="M9 16a5 5 0 1 1 6 0a3.500 3.500 0 0 0 -1 3a2 2 0 0 1 -4 0a3.500 3.500 0 0 0 -1 -3"/><path d="M9.700 17l4.600 0"/>',
  stage: '<path d="M11 7l-5 5l5 5"/><path d="M17 7l-5 5l5 5"/>',
  back1: '<path d="M19 6v12l-8 -6z" fill="currentColor"/><path d="M6 6v12"/>',
  next1: '<path d="M5 6v12l8 -6z" fill="currentColor"/><path d="M18 6v12"/>',
  pause: '<path d="M8 5v14M16 5v14" stroke-width="3"/>',
  pen: '<path d="M4 20h4l10.500 -10.500a2.800 2.800 0 1 0 -4 -4l-10.500 10.500v4"/><path d="M13.500 6.500l4 4"/>',
  hl: '<path d="M3 19h4l10.500 -10.500a2.800 2.800 0 1 0 -4 -4l-10.500 10.500v4"/><path d="M12.500 5.500l4 4"/><path d="M4.500 13.500l4 4"/><path d="M21 15v4h-8l4 -4z"/>',
  test: '<path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M12 17l0 .01"/><path d="M12 13.5a1.5 1.5 0 0 1 1 -1.5a2.6 2.6 0 1 0 -3 -4"/>',
  mic: '<path d="M9 2m0 3a3 3 0 0 1 3 -3h0a3 3 0 0 1 3 3v5a3 3 0 0 1 -3 3h0a3 3 0 0 1 -3 -3z"/><path d="M5 10a7 7 0 0 0 14 0"/><path d="M8 21l8 0"/><path d="M12 17l0 4"/>',
  any: '<circle cx="10.500" cy="10.500" r="7"/><path d="M15.700 15.700L21 21M8 9.500v2M10.500 7.500v6M13 9.500v2"/>',
  part: '<path d="M8 4H4.500v16H8M16 4h3.500v16H16M9 12h6"/>',
  stop: '<path d="M5 5m0 2a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2z"/>',
  again: '<path d="M4 12a8 8 0 1 0 2.500-5.800M4 4v4.500h4.500"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  split: '<circle cx="6" cy="6.500" r="2.500"/><circle cx="6" cy="17.500" r="2.500"/><path d="M8 8l12 9M8 16l12-9"/>',
  ok: '<path d="M5 12.500l4.500 4.500L19 7.500"/>',
  list: '<path d="M9 6.500h11M9 12h11M9 17.500h11M4.500 6.500v.1M4.500 12v.1M4.500 17.500v.1"/>',
  go: '<path d="M7 4v16l13 -8z"/>'
}, svg = (n) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + I[n] + "</svg>";
function ib(icon, label, onclick, props = {}) {
  let b = Object.assign(document.createElement("button"), { className: "ib", onclick, ...props });
  return b.className = "ib " + (props.className || ""), face(b, icon, label), b;
}
function face(b, icon, label) {
  b.dataset.k = icon, b.dataset.k = icon, b.innerHTML = svg(icon) + "<small></small>", b.lastChild.textContent = label;
}

// src/quarters.js
var QUARTERS = [1, 33, 51, 67, 82, 99, 113, 131, 149, 165, 184, 196, 210, 226, 240, 250, 260, 270, 279, 290, 308, 326, 345, 368, 386, 406, 426, 446, 464, 479, 494, 505, 517, 529, 551, 567, 581, 593, 607, 628, 641, 656, 670, 681, 696, 710, 720, 736, 751, 766, 778, 802, 825, 848, 863, 884, 900, 916, 930, 940, 955, 985, 1001, 1019, 1042, 1071, 1096, 1110, 1125, 1143, 1161, 1182, 1201, 1221, 1236, 1254, 1269, 1281, 1295, 1310, 1328, 1346, 1357, 1375, 1390, 1417, 1435, 1454, 1479, 1497, 1514, 1534, 1557, 1581, 1603, 1626, 1649, 1673, 1697, 1712, 1726, 1742, 1760, 1778, 1803, 1852, 1902, 1931, 1952, 1976, 1991, 2012, 2030, 2052, 2079, 2099, 2128, 2157, 2172, 2191, 2215, 2239, 2272, 2309, 2349, 2403, 2431, 2459, 2484, 2512, 2534, 2566, 2596, 2614, 2633, 2655, 2674, 2709, 2748, 2792, 2812, 2826, 2844, 2856, 2876, 2908, 2933, 2984, 3043, 3113, 3160, 3186, 3215, 3241, 3264, 3281, 3303, 3328, 3341, 3366, 3386, 3410, 3440, 3463, 3491, 3514, 3534, 3551, 3564, 3584, 3593, 3616, 3630, 3652, 3675, 3701, 3733, 3765, 3810, 3871, 3933, 3991, 4022, 4066, 4090, 4111, 4134, 4154, 4174, 4199, 4227, 4243, 4265, 4285, 4299, 4323, 4349, 4382, 4431, 4485, 4511, 4531, 4555, 4578, 4601, 4613, 4626, 4657, 4706, 4759, 4810, 4855, 4902, 4980, 5054, 5091, 5105, 5118, 5137, 5157, 5178, 5192, 5218, 5230, 5242, 5272, 5324, 5394, 5448, 5495, 5552, 5610, 5673, 5759, 5830, 5885, 5949, 6024, 6091, 6155];

// src/round.js
var VOWEL = /* @__PURE__ */ new Set(["short_vowel", "long_vowel", "vowel_length", "consonant_other"]), glide = (e) => {
  let n = (t) => (t || "").replace(/[^\u0648\u064a]/g, "").length;
  return n(e.expected) !== n(e.observed);
}, bare = (t) => t.replace(/[^\u0621-\u064a\u0671]/g, "").replace(/[\u0622\u0623\u0625\u0671]/g, "\u0627"), alike = (a = "", b = "") => {
  if (!a || !b) return 0;
  let p = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let q = [i];
    for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1]));
    p = q;
  }
  return 1 - p[b.length] / Math.max(a.length, b.length);
}, Round = class {
  /** ends: where the reader may stop. The first is this round's goal; reciting on past it moves the goal to the next. */
  constructor(words, onChange, ends = [words.length - 1]) {
    this.ends = ends, this.goal = ends[0], this.words = words, this.at = new Map(words.map((w, i) => [w.s + ":" + w.a + ":" + w.w, i])), this.bare = words.map((w) => bare(w.text)), this.st = words.map(() => "hid"), this.miss = /* @__PURE__ */ new Map(), this.maybe = /* @__PURE__ */ new Map(), this.fixed = /* @__PURE__ */ new Set(), this.backs = [], this.n = 0, this.hints = /* @__PURE__ */ new Set(), this.given = 0, this.events = /* @__PURE__ */ new Map(), this.strays = /* @__PURE__ */ new Map(), this.run = 0, this.from = null, this.again = /* @__PURE__ */ new Map(), this.passes = /* @__PURE__ */ new Map(), this.offRun = /* @__PURE__ */ new Map(), this.cur = -1, this.pos = -1, this.back = null, this.far = null, this.t = /* @__PURE__ */ new Map(), this.offs = /* @__PURE__ */ new Map(), this.sup = /* @__PURE__ */ new Map(), this.away = null, this.onChange = onChange, this.done = !1, this.settled = !1, this.atEnd = 0, this.last = words.length - 1;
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
    if (this.far.start - this.cur - 1 > 6) {
      let w = this.words[this.far.start];
      return this.off({ surah: w.s, ayah: w.a, word: w.w }), !1;
    }
    let from = this.cur + 1, till = this.far.start - 1;
    this.reveal(this.far.start, to), this.cur = to, this.stand(to), this.far = null;
    let A = this.words[this.cur < 0 ? 0 : Math.max(0, from - 1)], Z = this.words[Math.max(0, till + 1)];
    if (till >= from && (till - from < 40 || A.s === Z.s && Z.a - A.a <= 1)) {
      for (let k = from; k <= till; k++) this.st[k] === "hid" && (this.offs.set(k, "skipped_passage"), this.offRun.set(k, this.run));
      this.reveal(from, till);
    }
    return !0;
  }
  /** The reader is saying something else: show the word that should have come next, in red. */
  off(where2, from = where2) {
    let i = this.cur + 1;
    i > this.last || this.cur < this.given || (where2 && (this.where = where2, this.strays.has(i) || this.strays.set(i, from)), this.offs.has(i) || (this.offs.set(i, "off"), this.offRun.set(i, this.run), this.reveal(i, i), this.where = where2 || null), this.away = i, this.stand(i));
  }
  /** A run is one unbroken stretch of recitation; a new one starts when the reader goes back, or picks up after a slip.
   *  A word said in a later run than the one it went wrong in was said again. s: where the run began, i: the word it has reached. */
  retake(s, i, full) {
    s !== this.from && (this.from = s, this.run++);
    for (let k = Math.max(0, s, i - 60); k <= (full ? i : i - 1); k++) this.again.get(k) !== this.run && (this.again.set(k, this.run), this.passes.set(k, (this.passes.get(k) || 0) + 1));
    for (let [k, n] of this.offRun) (this.again.get(k) ?? 0) > n && (this.offRun.delete(k), this.offs.delete(k) && this.fixed.add(k));
  }
  /** This mistake is from an earlier try, and the word was said again after it. */
  stale(e, i) {
    return (this.again.get(i) ?? 0) <= e.run && !(e.occurrence && e.gen === (this.gen || 0) && e.occurrence < (this.passes.get(i) ?? 0)) ? !1 : e.errorClass !== "added_word" || this.backs.some(([b, n]) => b <= i && n >= e.since) || alike(e.expected, e.observed) >= 0.4;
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
        let run2 = e.state === "locked" && o ? o.span.start.ayah === o.word.ayah ? o.word.word - o.span.start.word + 1 : 3 : 0;
        this.cur < this.last - 1 && (run2 >= 3 || t - this.strayAt > 3e3) && (this.off(run2 >= 3 ? o.word : null, run2 >= 3 && run2 < 6 && o.span.start.ayah === o.word.ayah ? o.span.start : o?.word), this.recheck());
      }
    }
    if (e.type === "position" && e.state === "locked" && e.observed[0]) {
      let o = e.observed[0], i = this.idx(o.word), last = this.last;
      if (i === void 0)
        return this.idx(o.span.start) !== void 0 && this.cur >= last - 1 ? (this.show(last), !0) : !1;
      let p = o.support, begun = !p || !p.length || p.matched >= 1, full = !p || !p.length || p.covered / p.length >= 0.5, at = this.pos, here = this.move(o, i, begun);
      for (here && this.retake(this.idx(o.span.start) ?? i, i, full), this.pos !== at && this.pos >= 0 && this.t.set(this.pos, e.timeMs); !this.done && this.goal < last && this.cur >= this.goal + 2; )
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
      e.state === "resolved" && old && i !== void 0 && (this.miss.get(i) === e.errorClass || this.backs.some(([b, n]) => b <= i && n > since)) && this.fixed.add(i), this.events.set(key, { ...e, since, run: old?.run ?? this.run, gen: this.gen || 0 }), this.recheck();
    }
    return !1;
  }
  /** Red words come only from places the reader has really reached. */
  recheck() {
    let want = /* @__PURE__ */ new Map(), maybe = /* @__PURE__ */ new Map();
    for (let e of this.events.values()) {
      let i = this.idx(e.location);
      if (!(i === void 0 || i < this.given || i > this.cur && this.st[i] === "hid")) {
        if (this.stale(e, i)) {
          (this.miss.get(i) === e.errorClass || e.state === "confirmed" || e.due) && this.fixed.add(i);
          continue;
        }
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
    let near2 = (k, step) => {
      for (; k >= 0 && k <= this.last; k += step) if (this.t.has(k)) return this.t.get(k);
    }, a = near2(i - 1, -1) ?? 0, b = near2(i + 1, 1);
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

// src/plan.js
var uniq = (a) => [...new Set(a)].sort((x, y) => x - y), sizeOf = (rev2) => rev2.size ?? (rev2.half ? 0.5 : 1);
function walk(rev2) {
  let all = new Set(knownPages(rev2)), size = sizeOf(rev2), out = [], n = size * 2, p = rev2.page, h = rev2.part || 1, on = () => {
    for (h = 1, p++; all.has(p); ) p++;
  };
  for (; n > 0 && p && p <= 604; )
    h === 1 && n > 1 ? (out.push({ p, h: 0 }), n -= 2, on()) : (out.push({ p, h }), n--, h === 1 ? h = 2 : on());
  return out.length && rev2.cut && (out[0].c = rev2.cut), { out, p: p <= 604 ? p : null, h };
}
var lesson = (rev2) => rev2.page ? walk(rev2).out : [], knownPages = (rev2) => uniq([...rev2.known.flatMap((k) => Array.from({ length: k.to - k.from + 1 }, (_, i) => k.from + i)), ...rev2.learned || []]).filter((p) => p !== rev2.page);
function recentPages(rev2) {
  let known = knownPages(rev2), all = new Set(known), out = [], any = rev2.page && known.some((p) => p < rev2.page), from = rev2.page && rev2.start ? rev2.start : 1 / 0;
  for (let p = rev2.page ? rev2.page - 1 : rev2.last; p > 0 && out.length < rev2.recent && (any || p >= from || all.has(p)); p--) out.unshift(p);
  return out;
}
var oldPages = (rev2) => {
  let r = new Set(recentPages(rev2));
  return knownPages(rev2).filter((p) => !r.has(p));
};
function fromBookmark(rev2, count, skip) {
  let all = oldPages(rev2), s = new Set(skip), i = Math.max(0, all.findIndex((p) => p >= rev2.at));
  return [...all.slice(i), ...all.slice(0, i)].filter((p) => !s.has(p)).slice(0, Math.max(0, count));
}
function drawOld(rev2) {
  let all = new Set(oldPages(rev2)), need = rev2.need.filter((p) => all.has(p)), first = need.slice(0, rev2.old), fresh = fromBookmark(rev2, rev2.old - first.length, need);
  return { list: [...first, ...fresh], fresh };
}
var pile = (list2, fresh = []) => ({ list: list2, fresh, marks: {}, seen: {}, fixed: {}, state: "go" });
function startDay(rev2, today2) {
  if (rev2.day?.date === today2) return;
  let o = drawOld(rev2);
  rev2.day = { date: today2, newDone: !1, recent: pile(recentPages(rev2)), old: pile(o.list, o.fresh) };
}
function refreshDay(rev2) {
  let d = rev2.day;
  if (d && (d.recent.state === "go" && (d.recent = pile(recentPages(rev2))), d.old.state === "go" && !d.counted)) {
    let o = drawOld(rev2);
    d.old = pile(o.list, o.fresh);
  }
}
function check(rev2, which) {
  let p = rev2.day[which], bad = p.list.filter((x) => p.marks[x]);
  if (p.state = bad.some((x) => !p.fixed[x]) ? "fix" : "done", which === "old") {
    if (rev2.need = [...bad, ...rev2.need.filter((x) => !p.list.includes(x))], p.fresh.length) {
      let all = oldPages(rev2), i = all.indexOf(p.fresh.at(-1));
      rev2.at = all[(i + 1) % all.length] ?? rev2.at, p.fresh = [];
    }
    if (!rev2.day.counted) {
      rev2.day.counted = !0;
      let all = bad.length && bad.length === p.list.length, key = [...p.list].sort((a, b) => a - b).join();
      rev2.stuck = all ? rev2.same === key ? rev2.stuck + 1 : 1 : 0, rev2.same = all ? key : "";
    }
  }
}
function remark(rev2, which, page, bad) {
  let p = rev2.day[which];
  bad ? (p.marks[page] = 1, delete p.fixed[page], p.state = "fix") : (delete p.marks[page], p.list.some((x) => p.marks[x] && !p.fixed[x]) || (p.state = "done")), which === "old" && (rev2.need = rev2.need.filter((x) => x !== page), bad && rev2.need.unshift(page));
}
var extraOld = (rev2, n) => fromBookmark(rev2, n, [...rev2.day.old.list, ...rev2.need]), canAdd = (rev2) => fromBookmark(rev2, 1, [...rev2.day.old.list, ...rev2.need]).length > 0;
function addMore(rev2) {
  let p = rev2.day.old, more = fromBookmark(rev2, rev2.old, [...p.list, ...rev2.need]);
  return p.list.push(...more), p.fresh = more, p.state = "go", more[0];
}
function pass(rev2) {
  rev2.ready = null, rev2.day.newDone = !1;
  let { out, p, h } = walk(rev2), done = out.filter((x) => x.h !== 1).map((x) => x.p);
  rev2.part = h, rev2.cut = null, done.length && (rev2.learned = uniq([...rev2.learned || [], ...recentPages(rev2), ...done]), rev2.last = done.at(-1), rev2.page = p, refreshDay(rev2));
}
function passTo(rev2, to) {
  let done = [], all = new Set(knownPages(rev2));
  for (let p2 = rev2.page; p2 < (to ? to.page : 605); p2++) all.has(p2) || done.push(p2);
  let p = to?.page ?? null;
  if (p && !to.cut) for (; all.has(p); ) p++;
  done.length && (rev2.learned = uniq([...rev2.learned || [], ...recentPages(rev2), ...done]), rev2.last = done.at(-1)), Object.assign(rev2, { ready: null, page: p && p <= 604 ? p : null, part: to?.part || 1, cut: to?.cut || null }), rev2.day.newDone = !1, refreshDay(rev2);
}
function tomorrow(rev2) {
  let { list: list2, fresh } = drawOld(rev2);
  return [list2.slice(0, list2.length - fresh.length), fresh];
}

// src/app.js
var $ = (i) => document.getElementById(i), P = db.prefs, audio = $("audio"), RECITERS = [["Husary_64kbps", "Al-Husary (slow, clear)"], ["Husary_Muallim_128kbps", "Al-Husary, teaching style"], ["Minshawy_Murattal_128kbps", "Al-Minshawi"], ["Alafasy_128kbps", "Mishary Alafasy"], ["Abdul_Basit_Murattal_64kbps", "Abdul Basit"]];
var plural = (n, w) => n + " " + w + (n === 1 ? "" : "s"), el = (t, p = {}, ...k) => {
  let e = Object.assign(document.createElement(t), p);
  return e.append(...k), e;
}, lastWord = (x) => wordAt(x.surah, x.ayah) + ayahWords(x.surah, x.ayah).length - 1;
function pagePart(n) {
  let p = pageRange(n), f = P.focus;
  if (!f) return p;
  let a = Math.max(wordAt(f.from.surah, f.from.ayah), wordAt(p.from.surah, p.from.ayah)), b = Math.min(lastWord(f.to), lastWord(p.to));
  return a > b ? null : { from: ayahOf(flat[a]), to: ayahOf(flat[b]) };
}
var ayahOf = (w) => ({ surah: w.s, ayah: w.a }), looping = () => !!P.focus?.repeat;
function setFocus(r, name = rangeName(r), repeat = !1, by) {
  P.focus = { from: r.from, to: r.to, name, repeat, by: by || (r.from.surah === r.to.surah ? "ayah" : "page") }, shutPick(), P.page = pageOf(r.from.surah, r.from.ayah), home();
}
function clearFocus() {
  P.focus = null, home();
}
var NAV = { pg: 1, juz: 1, next: ib("left", "Next", () => turn(1), { id: "next", ariaLabel: "Next page" }), prev: ib("right", "Back", () => turn(-1), { id: "prev", ariaLabel: "Page before" }), mid: el("button", { id: "goto", ariaLabel: "Go to a page or juz", onclick: (e) => {
  if (RV) return pilesDrop();
  if (!P.focus) return goCard();
  if (!e.target.closest("i")) return focusCard();
  shutDrop(), clearFocus(), toast("Focus is off");
} }) }, qs, quarters = () => qs ??= (() => {
  let at = [0];
  return flat.forEach((w, i) => {
    w.end && at.push(i + 1);
  }), QUARTERS.map((n) => at[n - 1]);
})(), quarterName = (k) => "Juz " + (Math.floor(k / 8) + 1) + ", quarter " + (k % 8 + 1);
function goCard(by = "Surah") {
  playing && stopAudio();
  let pageAt = (w) => pageWord.findLastIndex((x) => x <= w) + 1, end = (pageWord[P.page] ?? flat.length) - 1, surah = flat.slice(pageWord[P.page - 1], end + 1).find((w) => w.a === 1)?.s ?? flat[pageWord[P.page - 1]].s, all = by === "Surah" ? names.map((n, k) => [k + 1, n[0], counts[k + 1] + " ayahs", pageOf(k + 1, 1)]) : by === "Juz" ? juz.map((w, k) => [k + 1, "Juz " + (k + 1), "Starts at " + names[flat[w].s - 1][0] + " " + flat[w].a, pageAt(w)]) : by === "Quarter" ? quarters().map((w, k) => [k % 8 + 1, quarterName(k), "Starts at " + names[flat[w].s - 1][0] + " " + flat[w].a, pageAt(w)]) : pageWord.slice(0, 604).map((w, k) => [k + 1, "Page " + (k + 1), names[flat[w].s - 1][0] + " " + flat[w].a, ""]), now = (by === "Surah" ? surah : by === "Juz" ? NAV.juz : by === "Quarter" ? quarters().filter((w) => w <= end).length : P.page) - 1, go = (n) => {
    shutList(), picked || clean(!0), P.focus && (P.focus = null, toast("Focus is off")), goPage(n);
  }, only = (n) => {
    let cuts = by === "Juz" ? juz : by === "Quarter" ? quarters() : null, a = cuts && flat[cuts[n - 1]], z = a && flat[(cuts[n] ?? flat.length) - 1];
    return by === "Surah" ? [{ from: { surah: n, ayah: 1 }, to: { surah: n, ayah: counts[n] } }, names[n - 1][0], "surah"] : a ? [{ from: ayahOf(a), to: ayahOf(z) }, by === "Juz" ? "Juz " + n : quarterName(n - 1), by === "Juz" ? "juz" : "page"] : [(({ from, to: to2 }) => ({ from, to: to2 }))(pageRange(n)), "Page " + n, "page"];
  }, mark = (n, name) => {
    let b = el("button", { className: "fo", ariaLabel: "Focus on " + name, title: "Focus on " + name, onclick: () => {
      let [x, nm, kind] = only(n);
      shutList(), setFocus(x, nm, !1, kind), toast("Focus is on " + nm);
    } });
    return b.innerHTML = svg("focus"), b;
  }, rows = all.map(([n, name, small, pg], k) => el("div", { className: "gr" + (k === now ? " on" : "") }, el("button", { className: "gm", onclick: () => go(pg || n) }, el("i", { textContent: n }), el("span", {}, name, el("small", { textContent: small })), el("u", { textContent: pg })), mark(by === "Quarter" ? k + 1 : n, name))), list2 = el("div", { className: "gl" }, ...by === "Page" ? [el("form", { className: "gt", onsubmit: (e) => {
    e.preventDefault();
    let v = +e.target.firstChild.value;
    v && go(Math.min(604, Math.max(1, v)));
  } }, el("input", { id: "page", type: "number", inputMode: "numeric", min: 1, max: 604, placeholder: "Type a page, 1 to 604", ariaLabel: "Type a page" }), el("button", { textContent: "Go" }))] : [], ...rows), step = Math.ceil(all.length / 24), marks = [];
  for (let k = 0; k < all.length - step / 2; k += step) marks.push(k && Math.round(k / (step > 1 ? 5 : 1)) * (step > 1 ? 5 : 1) || 1);
  marks.push(all.length), by === "Quarter" && marks.splice(0, marks.length, ...juz.map((_, k) => k + 1).filter((n) => n % 2));
  let side = el("div", { className: "gs", ariaHidden: "true" }, ...[...new Set(marks)].map((x) => el("span", { textContent: x }))), to = (k) => rows[k].scrollIntoView({ block: "center", behavior: "instant" }), slide = (e) => {
    let b = side.getBoundingClientRect();
    to(Math.round(Math.max(0, Math.min(1, (e.clientY - b.top) / b.height)) * (all.length - 1)));
  };
  side.onpointerdown = (e) => {
    side.setPointerCapture(e.pointerId), side.onpointermove = slide, slide(e);
  }, side.onpointerup = side.onpointercancel = () => {
    side.onpointermove = null;
  }, sheetPage("List", el("div", { className: "gh" }, el("div", { className: "tabs" }, ...["Surah", "Juz", "Quarter", "Page"].map((t) => el("button", { className: t === by ? "on" : "", textContent: t, onclick: () => goCard(t) }))), el("button", { className: "x", ariaLabel: "Close", textContent: "\u2715", onclick: shutList })), el("button", { className: "ad rng", id: "focusrange", textContent: "Focus on a longer range", onclick: rangePage }), list2, side), to(now);
}
function sheetPage(tab, ...k) {
  shutDrop();
  let box = $("golist"), tabs = [["List", "list", () => goCard()], ["Revision", "cal", revision], ["Khatma", "book", khatmaPage], ["Test me", "test", testCard], ["Saved", "saved", savedPage], ["Settings", "gear", settings]];
  box.replaceChildren(...k, ...tab ? [el("div", { className: "tb" }, ...tabs.map(([t, icon, fn]) => {
    let b = ib(icon, t, () => {
      RV && t !== "Revision" && leaveRev(), fn();
    }, { className: t === tab ? "on" : "" });
    return t === tab && b.setAttribute("aria-current", "page"), b;
  }))] : []), box.className = tab ? "tabbed" : "", box.hidden = !1;
}
var menuPage = (tab, title, ...k) => sheetPage(tab, el("div", { className: "pgx" }, el("div", { className: "pt" }, el("h3", { textContent: title }), el("button", { className: "x", ariaLabel: "Close", textContent: "\u2715", onclick: shutList })), ...k)), grp = (...k) => el("div", { className: "grp" }, ...k), lab2 = (t) => el("p", { className: "lab2", textContent: t });
function savedPage() {
  let all = list(), bms = [...db.marks || []].reverse(), hs = hlRuns();
  menuPage("Saved", "Saved", lab2("Bookmarks"), bms.length ? grp(...bms.map(markRow)) : el("p", { className: "tip", textContent: "Nothing yet. Hold an ayah and tap Bookmark." }), lab2("Highlights"), hs.length ? grp(...hs.map(hlRow)) : el("p", { className: "tip", textContent: "Nothing yet. Hold an ayah and tap a color." }), lab2("Ranges you recited"), all.length ? grp(...all.map(savedRow)) : el("p", { className: "tip", textContent: "Nothing yet. Put Focus on something, turn Hide on and say it to the end. It gets saved here with the day to do it again." }), ...all.length || bms.length || hs.length ? [el("p", { className: "tip", textContent: "Swipe left to delete." })] : []);
}
var COLORS = { y: "Yellow", b: "Blue", p: "Pink", v: "Purple" }, hk = (w) => w.s + ":" + w.a, ayahsIn = (r) => {
  let o = [], i = wordAt(r.from.surah, r.from.ayah), z = wordAt(r.to.surah, r.to.ayah);
  for (; i <= z; )
    o.push(flat[i]), i += groupLen(flat[i]);
  return o;
};
function setHl(ws, c) {
  db.hl ??= {};
  for (let w of ws) c ? db.hl[hk(w)] = c : delete db.hl[hk(w)];
  save(), remark2();
}
function hlRuns() {
  let o = [];
  for (let [k, c] of Object.entries(db.hl || {}).map(([k2, c2]) => [k2.split(":").map(Number), c2]).sort(([a], [b]) => a[0] - b[0] || a[1] - b[1])) {
    let l = o.at(-1);
    l && l.c === c && l.to.surah === k[0] && l.to.ayah === k[1] - 1 ? l.to.ayah = k[1] : o.push({ c, from: { surah: k[0], ayah: k[1] }, to: { surah: k[0], ayah: k[1] } });
  }
  return o;
}
var taste = (s, a) => el("em", { className: "aya", dir: "rtl", lang: "ar", textContent: ayahWords(s, a).slice(0, 14).join(" ") });
function goneRow(row, back) {
  row.onpointerdown = null, row.replaceChildren(el("span", { className: "nm", textContent: "Deleted" }), el("button", { className: "undo", textContent: "Undo", onclick: back }));
}
function hlRow(h) {
  let r = { from: h.from, to: h.to }, name = rangeName(r), pg = pageOf(h.from.surah, h.from.ayah), row = el("div", { className: "sv mkr" }, el("button", { className: "nm", onclick: () => goRead(pg) }, el("span", { className: "top" }, el("i", { className: "dot hc-" + h.c }), name, el("small", { textContent: "Page " + pg })), taste(h.from.surah, h.from.ayah)), el("button", { className: "del", ariaLabel: "Delete " + name }));
  return swipeDel(row, () => {
    setHl(ayahsIn(r)), goneRow(row, () => {
      setHl(ayahsIn(r), h.c), row.replaceWith(hlRow(h));
    });
  }), row;
}
var markAt = (w) => (db.marks || []).findIndex((m) => m.s === w.s && m.a === w.a);
function flipMark(w) {
  let i = markAt(w);
  return db.marks ??= [], i < 0 ? db.marks.push({ s: w.s, a: w.a }) : db.marks.splice(i, 1), save(), remark2(), i < 0;
}
function goRead(n) {
  shutList(), RV && leaveRev(), shutPick(), P.focus && (P.focus = null, toast("Focus is off")), clean(!0), goPage(n);
}
function markRow(m) {
  let name = where(m), pg = pageOf(m.s, m.a), row = el("div", { className: "sv mkr" }, el("button", { className: "nm", onclick: () => goRead(pg) }, el("span", { className: "top" }, name, el("small", { textContent: "Page " + pg })), taste(m.s, m.a)), el("button", { className: "del", ariaLabel: "Delete " + name }));
  return swipeDel(row, () => {
    flipMark(m), goneRow(row, () => {
      flipMark(m), row.replaceWith(markRow(m));
    });
  }), row;
}
var wi = (x) => wordAt(x.s, x.a), nextAyah = (x) => {
  let w = flat[wi(x) + groupLen(x)];
  return w ? { s: w.s, a: w.a } : null;
}, kOn = () => db.khatma && !db.khatma.over;
function kEnd(at, left) {
  let i = wi(at), p = pageOf(at.s, at.a), a = pageWord[p - 1], pos = p - 1 + (i - a) / ((pageWord[p] ?? flat.length) - a), z = left <= 1 ? 604 : Math.min(604, Math.max(p, Math.round(pos + (604 - pos) / left))), w = flat[(pageWord[z] ?? flat.length) - 1];
  return { s: w.s, a: w.a };
}
function kRead(x) {
  let k = db.khatma, n = nextAyah(x), full = wi(x) >= wi(k.to);
  (k.hist ??= []).push({ day: k.day, at: k.at, to: k.to, days: k.days }), k.hist = k.hist.slice(-5), n ? (k.at = n, full && (k.day++, k.day > k.days && (k.days = k.day), k.to = kEnd(n, k.days - k.day + 1))) : (k.over = !0, k.day = k.days), save(), remark2(), toast(n ? full ? "Day " + (k.day - 1) + " done. Next: " + kPages(k).toLowerCase() : "Saved. Start again from " + where(n) : "You finished the whole Quran. Alhamdulillah!");
}
var kPages = (k) => {
  let a = pageOf(k.at.s, k.at.a), z = pageOf(k.to.s, k.to.a);
  return a === z ? "Page " + a : "Pages " + a + " to " + z;
};
function khatmaPage(edit) {
  let k = db.khatma, small = (c, s) => el("small", { className: c, textContent: s });
  if (!k || edit === !0) {
    let was = k && !k.over, from = was ? k.at : { s: 1, a: 1 }, min = was ? k.day : 1, clampN = (n) => Math.max(min, Math.min(604, Math.round(n) || 0)), here = !1, open3 = flat[pageWord[P.page - 1]], note = el("p", { className: "tip", id: "kper" }), box = el("input", { type: "number", inputMode: "numeric", min, max: 604, value: was ? k.days : 30, id: "kdays", ariaLabel: "How many days" }), st = () => was ? from : here ? { s: open3.s, a: open3.a } : from, go = el("button", { className: "big", id: "kgo", textContent: was ? "Save" : "Start my khatma", onclick: () => {
      let days = clampN(box.value), at = st();
      was ? (k.days = days, k.to = kEnd(k.at, days - k.day + 1)) : db.khatma = { days, day: 1, at, to: kEnd(at, days), hist: [] }, save(), remark2(), khatmaPage();
    } }), tell = () => {
      let n = +box.value, ok = n >= min && n <= 604 && Number.isInteger(n);
      go.disabled = !ok;
      let left = n - (was ? k.day - 1 : 0), per = (604 - (pageOf(st().s, st().a) - 1)) / left;
      note.textContent = ok ? per < 1.5 ? "About a page a day" : "About " + Math.round(per) + " pages a day" : "Type a number from " + min + " to 604";
    };
    box.oninput = tell, box.onfocus = () => box.select();
    let tabs = el("div", { className: "tabs" }), paint2 = () => tabs.replaceChildren(...[["The beginning", !1], ["Page " + P.page, !0]].map(([t, v]) => el("button", { className: v === here ? "on" : "", textContent: t, onclick: () => {
      here = v, paint2(), tell();
    } })));
    return paint2(), tell(), menuPage("Khatma", "Khatma", el("p", { className: "sub", textContent: was ? "You are on day " + k.day + "." : "Read the whole Quran, a little every day." }), el("div", { className: "rw" }, el("span", { textContent: "How many days?" }), box), ...was || P.page === 1 ? [] : [lab2("Start from"), tabs], note, go, ...was ? [el("button", { className: "plain", textContent: "Back", onclick: () => khatmaPage() })] : []);
  }
  let pct = k.over ? 100 : Math.round(wi(k.at) / flat.length * 100), bar = el("i");
  bar.style.width = pct + "%";
  let act = (e, fn) => {
    e.stopPropagation(), fn();
  }, read = () => goRead(pageOf(k.at.s, k.at.a)), start = el("button", { className: "pgo", id: "kread", onclick: (e) => act(e, k.over ? () => {
    delete db.khatma, save(), khatmaPage();
  } : read) }, k.over ? "New one" : "Read"), pen = el("button", { className: "pch", id: "kedit", ariaLabel: "Change the days", onclick: (e) => act(e, () => khatmaPage(!0)) });
  start.insertAdjacentHTML("beforeend", svg("right")), pen.innerHTML = svg("pen") + "Change";
  let nm = el("div", { className: "nm", onclick: k.over ? null : read }, el("div", { className: "pln" }, el("span", {}, el("strong", { textContent: k.over ? "You finished!" : "Day " + k.day + " of " + k.days }), small("", k.over ? "The whole Quran. Alhamdulillah." : pct + "% of the Quran read")), start), el("div", { className: "pgb" }, bar), ...k.over ? [] : [el("div", { className: "pln low" }, el("span", {}, small("pp3", "Today: " + kPages(k).toLowerCase()), small("tm", where(k.at) + " to " + where(k.to))), pen), el("button", { className: "mk", id: "kdone", textContent: "Mark today done", onclick: (e) => act(e, () => {
    kRead(k.to), khatmaPage();
  }) })]), row = el("div", { className: "sv" }, nm, el("button", { className: "del", ariaLabel: "Delete this khatma" }));
  swipeDel(row, () => {
    let old = db.khatma;
    delete db.khatma, save(), remark2(), khatmaPage(), $("golist").querySelector(".pgx").append(grp(el("div", { className: "sv" }, el("span", { className: "nm", textContent: "Khatma deleted" }), el("button", { className: "undo", textContent: "Undo", onclick: () => {
      db.khatma = old, save(), remark2(), khatmaPage();
    } }))));
  });
  let g = grp(row);
  g.classList.add("plan", "kh"), menuPage("Khatma", "Khatma", g, ...k.hist?.length ? [el("button", { className: "ad", id: "kundo", textContent: "Undo the last one", onclick: () => {
    let h = k.hist.pop();
    delete k.over, Object.assign(k, h), save(), remark2(), khatmaPage();
  } })] : [], el("p", { className: "tip", textContent: k.over ? "Swipe left to delete." : "Today starts and ends at the green ayahs. Stopped somewhere else? Hold that ayah. Swipe left to delete." }));
}
var marksNo = 1;
function paintMarks(pg) {
  if (pg.dataset.km === String(marksNo)) return;
  pg.dataset.km = marksNo, pg.querySelectorAll(".bm,.kn").forEach((x) => x.classList.remove("bm", "kn")), pg.querySelectorAll(".kb").forEach((x) => x.classList.remove("kb")), pg.querySelectorAll(".hb").forEach((x) => x.remove());
  let a = pageWord[pg.dataset.pg - 1], z = pageWord[pg.dataset.pg] ?? flat.length, on = (x) => {
    let i2 = wi(x);
    return i2 < z && i2 + groupLen(x) > a;
  }, ks = kOn() ? [db.khatma.at, db.khatma.to].filter(on) : [], ms = (db.marks || []).filter(on), hl = db.hl || {}, tint = !1;
  for (let i2 = a; i2 < z && !tint; i2++) tint = !!hl[hk(flat[i2])];
  if (!ks.length && !ms.length && !tint) return;
  let same = (l, w) => l.some((x) => x.s === w.s && x.a === w.a), i = a;
  for (let ln of pg.querySelectorAll(".ln")) {
    let hit = [], runs2 = [];
    if (tint) {
      let n = i, w;
      for (let x of ln.children) {
        if (x.matches(".w,.o:not(.n)")) w = flat[n++];
        else if (!x.classList.contains("n")) continue;
        let c = w && hl[hk(w)], l = runs2.at(-1);
        l && l.c === c ? l.x.push(x) : runs2.push({ c, x: [x] });
      }
    }
    for (let x of ln.children)
      if (x.matches(".w,.o:not(.n)"))
        same(ks, flat[i]) && hit.push(x), i++;
      else if (x.classList.contains("n")) {
        let w = flat[i - 1];
        same(ms, w) && x.classList.add("bm"), same(ks, w) && (x.classList.add("kn"), hit.push(x));
      }
    let tints = runs2.filter((t) => t.c);
    if (!hit.length && !tints.length) continue;
    let L2 = ln.getBoundingClientRect();
    if (!L2.width) continue;
    for (let t of tints) {
      let r2 = t.x.map((x) => x.getBoundingClientRect()), b = el("i", { className: "hb hc-" + t.c });
      b.style.left = "calc(" + ((Math.min(...r2.map((x) => x.left)) - L2.left) / L2.width * 100).toFixed(2) + "% - 3px)", b.style.right = "calc(" + ((L2.right - Math.max(...r2.map((x) => x.right))) / L2.width * 100).toFixed(2) + "% - 3px)", t.b = b;
    }
    if (ln.classList.toggle("tint", tints.length > 0), ln.append(...tints.map((t) => t.b)), !hit.length) continue;
    let r = hit.map((x) => x.getBoundingClientRect());
    ln.classList.add("kb"), ln.style.setProperty("--ka", ((Math.min(...r.map((x) => x.left)) - L2.left) / L2.width * 100).toFixed(2) + "%"), ln.style.setProperty("--kz", ((L2.right - Math.max(...r.map((x) => x.right))) / L2.width * 100).toFixed(2) + "%");
  }
}
var allMarks = () => document.querySelectorAll("#mushaf .pg").forEach(paintMarks), remark2 = () => {
  marksNo++, allMarks(), resting() && dues();
};
new MutationObserver(allMarks).observe($("mushaf"), { childList: !0, subtree: !0 });
document.fonts?.ready.then(() => {
  flat.length && (marksNo++, allMarks());
});
function settings() {
  let how = (on) => on ? "On: pages move up and down" : "Off: swipe pages sideways", roll = toggle("Scroll up and down", how(P.scroll === "1"), P.scroll === "1", (on) => {
    roll.querySelector("small").textContent = how(on), setScroll(on);
  }, "scroll"), who = () => RECITERS.find(([v]) => v === P.reciter)[1], voices = el("div", { hidden: !0 }), voice = opt("Voice", "", () => {
    voices.hidden = !voices.hidden, paint1();
  }), paint1 = () => {
    voice.lastChild.textContent = who() + (voices.hidden ? " \u25BE" : " \u25B4"), voices.replaceChildren(...RECITERS.map(([v, t]) => opt(t, v === P.reciter ? "\u2713" : "", () => {
      playing && stopAudio(), P.reciter = v, save(), times(), voices.hidden = !0, paint1();
    })));
  };
  voice.id = "voice", paint1(), menuPage("Settings", "Settings", lab2("Reciter"), grp(voice, voices, toggle("Reciter goes first", "He says an ayah, then you", P.first === "1", (on) => {
    P.first = on ? "1" : "0", save(), resting() || home();
  }, "first")), lab2("Page"), grp(toggle("Dark page", "Easier at night", P.dark === "1", (on) => {
    P.dark = on ? "1" : "0", save(), theme();
  }, "dark"), roll), lab2("Help"), grp(opt("Show me around", "\u203A", () => {
    shutList(), tour(0);
  }), opt("About the app", "\u203A", () => {
    shutList(), about();
  })));
}
function shutList() {
  $("golist").hidden = !0, $("golist").replaceChildren();
}
var tightT, isBare = () => document.body.classList.contains("bare");
function clean(on) {
  if (on === isBare()) return;
  on && (shutDrop(), aim(!1));
  let c = document.body.classList;
  if (c.remove("hear"), c.toggle("bare", on), clearTimeout(tightT), !on) return c.remove("tight");
  let spare = parseFloat(getComputedStyle($("mushaf")).paddingBottom) - (scrolly() ? 60 : 6), top = Math.max(0, document.documentElement.scrollHeight - innerHeight - spare);
  scrollY > top && !scrolly() && scrollTo({ top, behavior: calm.matches ? "instant" : "smooth" }), tightT = setTimeout(() => {
    isBare() && c.add("tight");
  }, 420);
}
var REP = { n: 0, c: 1 };
function player() {
  let who = el("button", { className: "who", id: "who", onclick: () => reciterMenu(who) }, el("b", { textContent: RECITERS.find(([v]) => v === P.reciter)[1].replace(/ \(.*/, "") + " \u25BE" }), el("small", { id: "whoat" })), t, held2 = !1, more = ib("loop", "Repeat", () => {
    if (held2) {
      held2 = !1;
      return;
    }
    REP.n = REP.n >= 10 ? 0 : Math.max(REP.n, REP.c) + 1, REP.n || (REP.c = 1), playerAt();
  }, { id: "prep" });
  return more.onpointerdown = () => {
    held2 = !1, t = setTimeout(() => {
      held2 = !0, REP.n = 0, REP.c = 1, playerAt();
    }, 500);
  }, more.onpointerup = more.onpointerleave = more.onpointercancel = () => clearTimeout(t), more.oncontextmenu = (e) => e.preventDefault(), el("div", { className: "pp", id: "player" }, el("div", { className: "pp1" }, who, el("button", { className: "x", id: "pstop", ariaLabel: "Stop listening", textContent: "\u2715", onclick: () => {
    stopAudio(), clean(!1);
  } })), el("div", { className: "pgb" }, el("i", { id: "pbar" })), el("div", { className: "pp2" }, ib("back1", "Ayah back", () => hop(-1), { id: "pback" }), ib("pause", "Pause", () => hold(!playing?.held), { id: "pz", className: "main" }), ib("next1", "Next ayah", () => hop(1), { id: "pnext" }), more));
}
audio.addEventListener("timeupdate", () => {
  let b = $("pbar");
  b && playing?.full && audio.duration > 0 && (b.style.width = Math.min(100, audio.currentTime / audio.duration * 100) + "%");
});
function playerAt() {
  let q = playing;
  if (!q?.full || !$("player")) return;
  let w = q.g && flat[q.g.at];
  $("whoat").textContent = (w ? names[w.s - 1][0] + ", ayah " + w.a : "") + (REP.n ? " \xB7 " + REP.c + " of " + REP.n : "") + (q.held ? " \xB7 paused" : ""), lockCard(w), face($("pz"), q.held ? "go" : "pause", q.held ? "Play" : "Pause"), face($("prep"), "loop", REP.n ? REP.n + " times" : "Repeat"), $("prep").classList.toggle("lit", !!REP.n);
}
function hop(d) {
  let q = playing, w = q?.full && q.g && flat[q.g.at];
  if (!w) return;
  let k = d < 0 ? q.g.at - 1 : wordAt(w.s, w.a) + q.g.list.length, only = q.full !== !0 && q.full, f = only || P.focus, to = flat[k], id2 = to && to.s + ":" + to.a;
  if (!to) return;
  if (f) {
    let n = (x) => x.surah * 1e3 + x.ayah, v = to.s * 1e3 + to.a;
    if (v < n(f.from) || v > n(f.to)) return;
  }
  only || (REP.n = 0, REP.c = 1);
  let keep = { ...REP };
  q.held && (q.held = !1, awake());
  let l = q.list.findIndex((x) => x[1] === groups.get(id2));
  if (groups.has(id2) && l >= 0) return q.jump(l);
  if (stopAudio(!0), !groups.has(id2)) {
    let p = pageOf(to.s, to.a);
    PK = null, p !== P.page && goPage(p, d);
  }
  listen({ surah: to.s, ayah: to.a, only }), only && (Object.assign(REP, keep), playerAt());
}
function hold(on) {
  let q = playing;
  if (!(!q || !!q.held === on)) {
    if (q.held = on, on)
      audio.pause();
    else {
      awake();
      let f = q.after;
      q.after = null, f ? f() : audio.play().catch(() => stopAudio());
    }
    playerAt();
  }
}
async function swap(v) {
  let q = playing, w0 = q?.g && flat[q.g.at];
  if (P.reciter = v, save(), playerAt(), $("who") && ($("who").querySelector("b").textContent = RECITERS.find(([x]) => x === v)[1].replace(/ \(.*/, "") + " \u25BE"), !q?.full || !w0) return void times();
  if (await Promise.race([Promise.all([times(v), fetchAhead(url(w0.s, w0.a))]), new Promise((ok) => setTimeout(ok, 4e3))]), playing !== q || P.reciter !== v) return;
  let w = flat[q.g.at], k = clock[v]?.now && q.box ? Math.max(0, q.g.list.indexOf(q.box)) : 0, keep = { ...REP };
  stopAudio(!0), listen({ ...ayahOf(w), word: k, only: q.full !== !0 && q.full }), Object.assign(REP, keep), playerAt();
}
function corner() {
  if (resting()) {
    let on = !!playing?.full, has = !!$("player");
    if (on && !has && $("dock").replaceChildren(player()), on || document.body.classList.remove("hear"), !on && has && $("dock").replaceChildren(...RV ? [revBar()] : restBar()), on && playerAt(), !playing && PK !== null) return unpeek();
    !playing && scrolly() && rolled();
  }
  RV?.fix && RV.heard && !playing && resting() && (RV.heard = !1, clean(!1), fixPop()), face($("quick"), playing ? "stop" : "mic", playing ? "Stop" : "Start");
}
function open2() {
  let c = document.body.classList;
  return c.contains("rest") && c.contains("bare") ? [4, c.contains("hear") ? $("dock").getBoundingClientRect().top : innerHeight - 20] : c.contains("slim") ? [0, innerHeight - 36] : [c.contains("live") ? 4 : $("bar").getBoundingClientRect().bottom, $("dock").getBoundingClientRect().top];
}
var theme = () => {
  let d = P.dark === "1";
  document.documentElement.dataset.theme = d ? "dark" : "light", document.querySelector("meta[name=theme-color]").content = d ? "#3a2923" : "#F6EEDD";
};
function paintBar() {
  let pg = onScreen(), last = pageWord[pg] ?? flat.length, f = P.focus;
  if (sl.paint(), NAV.juz = juz.filter((x) => x < last).length, NAV.next.disabled = pg >= 604, NAV.prev.disabled = pg <= 1, NAV.mid.textContent = names[flat[pageWord[pg - 1]].s - 1][0] + " \xB7 Page " + pg + " \xB7 Juz " + NAV.juz, save(), f && NAV.mid.replaceChildren(el("b", { textContent: f.name }), f.repeat ? " \xB7 repeating" : "", el("i", { textContent: "\u2715" })), NAV.mid.classList.toggle("on", !!f), RV) {
    let [a, b] = whereRev();
    NAV.mid.replaceChildren(el("b", { textContent: a + " \u25BE" }), el("small", { textContent: b }));
  }
  for (let [id2, on] of [["tHide", P.hide === "1"]]) $(id2).setAttribute("aria-pressed", on);
  $("fbar").hidden = !aiming, aiming && $("fbar").replaceChildren(el("span", { id: "aimtext" }, el("b", { textContent: "Tap the ayah" }), " you want in parts"), el("button", { className: "x", ariaLabel: "Never mind", textContent: "\u2715", onclick: () => aim(!1) }));
}
var sides = /* @__PURE__ */ new Map(), sideKey = "";
function sidePage(n) {
  if (n < 1 || n > 604) return null;
  let key = JSON.stringify(P.focus || 0) + P.hide;
  key !== sideKey && (sides.clear(), sideKey = key);
  let pg = sides.get(n);
  if (!pg) {
    let r = pagePart(n), a = r ? wordAt(r.from.surah, r.from.ayah) : 0;
    pg = pageEl(n, a, r ? lastWord(r.to) + 1 : 0, !1), sides.set(n, pg);
    for (let k of sides.keys()) Math.abs(k - onScreen()) > 2 && sides.delete(k);
  }
  return pg;
}
function goPage(n, dir = 0, from = 0, v = 0) {
  if (busy()) return toast("Finish or stop this round first");
  if (scrolly()) return rollTo(n, dir);
  let m = $("mushaf"), old = m.querySelector(".pg"), up = scrollY, one = m.querySelectorAll(".pg").length === 1;
  if (m.getAnimations().forEach((a) => a.cancel()), P.page = Math.min(604, Math.max(1, Math.round(n) || 1)), home(), scrollTo(0, 0), dir && one && old) {
    let g = ghost(old), W = innerWidth;
    g.style.top = -up + "px", g.style.left = dir * W + "px", m.append(g), glide2(m, from - dir * W, () => g.remove(), v);
  }
}
var PK = null, onScreen = () => PK ?? P.page;
function peek(n, dir = 0, from = 0, v = 0) {
  let m = $("mushaf"), live2 = inUse(), old = m.querySelector(":scope > .pg:not(.under)");
  if (!live2 || n < 1 || n > 604) return;
  m.getAnimations().forEach((a) => a.cancel()), m.querySelectorAll(":scope > .ghost").forEach((x) => x.remove());
  let copy = dir && old ? old.cloneNode(!0) : null, up = scrollY;
  if (m.querySelectorAll(":scope > .pk").forEach((x) => {
    x.remove(), x.classList.remove("pk", "nb");
  }), n === P.page)
    PK = null, live2.classList.remove("under");
  else {
    PK = n, live2.classList.add("under");
    let pg = sidePage(n);
    pg.classList.add("pk", "nb"), pg.querySelectorAll(".hid").forEach((w) => w.classList.remove("hid")), m.append(pg);
  }
  if (paintBar(), !!dir) {
    if (scrollTo(0, 0), strayed = !1, copy) {
      let g = ghost(copy), W = innerWidth;
      g.style.top = -up + "px", g.style.left = dir * W + "px", m.append(g), glide2(m, from - dir * W, () => g.remove(), v);
    }
    setTimeout(() => {
      PK === n && (sidePage(n + 1), sidePage(n - 1));
    }, 300);
  }
}
function unpeek() {
  PK !== null && (P.page = PK, PK = null, sides.clear(), home());
}
var strayed = !1;
for (let k of ["touchmove", "wheel"]) addEventListener(k, (e) => {
  playing && resting() && e.target.closest?.("#mushaf") && (strayed = !0);
}, { passive: !0 });
var calm = matchMedia("(prefers-reduced-motion: reduce)");
function ghost(x) {
  let g = el("div", { className: "ghost" }, x);
  return g.style.paddingTop = getComputedStyle($("mushaf")).paddingTop, g;
}
function glide2(m, x, then, v = 0) {
  let ms = Math.max(140, Math.min(260, v > 0.2 ? Math.abs(x) / v * 1.6 : 260)), a = m.animate([{ transform: "translateX(" + x + "px)" }, { transform: "none" }], { duration: calm.matches ? 1 : ms, easing: "cubic-bezier(.2,.75,.25,1)" });
  a.onfinish = a.oncancel = then;
}
var busy = () => S?.mic || S?.round && !S.round.done || S?.test && !S.test.over || S?.part, turn = (d, from, v) => {
  if (RV) return revStep(d);
  if (playing && resting() && !scrolly()) return peek(onScreen() + d, d, from, v);
  let p = P.page + d;
  p >= 1 && p <= 604 && goPage(p, d, from, v);
}, scrolly = () => P.scroll === "1" && !RV, inUse = () => $("mushaf").querySelector(".pg:not(.nb):not(.ghost .pg)"), slots = [], slotH = 0, slotKey = "", filling = 0, pageTop = () => 6;
function near(y = pageTop()) {
  let m = $("mushaf"), me = inUse();
  if (!me || m.querySelectorAll(":scope > .pg").length > 1) return;
  if (!slots.length) for (let p = 1; p <= 604; p++) slots.push(el("div", { className: "slot" }));
  let h = me.offsetHeight + 26, key = JSON.stringify(P.focus || 0), mine2 = slots[P.page - 1];
  for (let x of slots) {
    let c = x.firstChild;
    c && c !== me && (key !== slotKey || x === mine2 || !c.classList.contains("nb")) && c.remove();
  }
  slotKey = key, (h !== slotH || !m.style.getPropertyValue("--sh")) && (slotH = h, m.style.setProperty("--sh", h + "px")), mine2.append(me), slots[0].parentNode !== m && m.replaceChildren(...slots), scrollBy({ top: me.getBoundingClientRect().top - y, behavior: "instant" }), fill(9);
}
function fill(most = 2) {
  if (cancelAnimationFrame(filling), slots[0]?.parentNode !== $("mushaf")) return;
  let on = Math.min(604, Math.max(1, Math.floor((innerHeight / 2 - slots[0].getBoundingClientRect().top) / slotH) + 1));
  for (let d of [0, 1, -1, 2, -2, 3, -3, 4, -4]) {
    let n = on + d, x = slots[n - 1];
    if (!x || x.firstChild) continue;
    if (most-- <= 0) {
      filling = requestAnimationFrame(() => fill());
      break;
    }
    let r = pagePart(n), a = r ? wordAt(r.from.surah, r.from.ayah) : 0, pg = pageEl(n, a, r ? lastWord(r.to) + 1 : 0, !1);
    pg.classList.add("nb"), pg.dataset.p = n, x.append(pg);
  }
  slots.forEach((x, i) => {
    Math.abs(i + 1 - on) > 9 && x.firstChild?.classList.contains("nb") && x.replaceChildren();
  });
}
function noNear() {
  let m = $("mushaf");
  if (slots[0]?.parentNode !== m) return;
  let me = inUse(), y = me.getBoundingClientRect().top;
  m.replaceChildren(me), scrollBy({ top: me.getBoundingClientRect().top - y, behavior: "instant" });
}
addEventListener("resize", () => {
  if (scrolly() && resting() && slots[0]?.parentNode === $("mushaf")) {
    let me = inUse();
    near(me.getBoundingClientRect().top);
  }
});
var still = !1;
function rollTo(n, dir) {
  n = Math.min(604, Math.max(1, Math.round(n) || 1));
  let nb = $("mushaf").querySelector('.nb[data-p="' + n + '"]'), y = (nb ?? (strayed && slots[0]?.parentNode === $("mushaf") ? slots[n - 1] : null))?.getBoundingClientRect().top;
  P.page = n;
  let mid = strayed && slots[0]?.parentNode === $("mushaf") ? slots.find((x) => x.getBoundingClientRect().bottom > innerHeight / 2) : null, was = mid?.getBoundingClientRect().top;
  still = !0, home(), still = !1, !(y === void 0 || dir === 0) && (near(y), mid && scrollBy({ top: mid.getBoundingClientRect().top - was, behavior: "instant" }), dir && !strayed && scrollBy({ top: y - pageTop(), behavior: calm.matches ? "instant" : "smooth" }));
}
var rest1, touching = !1;
addEventListener("touchstart", () => {
  touching = !0;
}, { passive: !0 });
for (let k of ["touchend", "touchcancel"]) addEventListener(k, (e) => {
  touching = e.touches.length > 0, rolled();
}, { passive: !0 });
function rolled() {
  scrolly() && (resting() && fill(), clearTimeout(rest1), rest1 = setTimeout(() => {
    if (touching || !resting() || playing || !$("tour").hidden) return;
    let mid = innerHeight / 2, on = [...$("mushaf").querySelectorAll(".nb")].find((x) => {
      let b = x.getBoundingClientRect();
      return b.top <= mid && b.bottom > mid;
    });
    on && (rollTo(+on.dataset.p), picked || clean(!0));
  }, 160));
}
addEventListener("scroll", rolled, { passive: !0 });
new ResizeObserver(() => document.documentElement.style.setProperty("--bh", $("bar").offsetHeight + "px")).observe($("bar"));
function setScroll(on) {
  P.scroll = on ? "1" : "0", save(), document.body.classList.toggle("scrolly", on), resting() && (on ? near() : (noNear(), scrollTo(0, 0)));
}
var soon, soon2;
function listenBtn() {
  let b = ib("hear", "Listen", () => {
    if (held2) {
      held2 = !1;
      return;
    }
    listen();
  }, { id: "listen" }), t, held2 = !1;
  return b.onpointerdown = () => {
    held2 = !1, playing || (t = setTimeout(() => {
      held2 = !0, reciterMenu(b);
    }, 450));
  }, b.onpointerup = b.onpointerleave = b.onpointercancel = () => clearTimeout(t), b.oncontextmenu = (e) => e.preventDefault(), b;
}
var restBar = () => [bi(listenBtn(), ib("mic", "Start", begin, { id: "start", className: "main" }), ib("cal", "Revision", revision, { id: "revision" }), ib("test", "Test me", testCard, { id: "testme" }))];
function home() {
  PK = null, shutSlip(), RV && (shutPop(), P.hide = RV.cover ?? (RV.pile === "new" || RV.look ? "0" : "1"));
  let r = pagePart(P.page);
  open("mic", r || pageRange(P.page), !r), paintBar(), status(""), dues(), dock(...RV ? [revBar()] : restBar()), corner(), clearTimeout(soon), soon = setTimeout(() => {
    resting() && !playing && readyPage();
  }, 150), !RV && !scrolly() && (clearTimeout(soon2), soon2 = setTimeout(() => {
    resting() && !scrolly() && (sidePage(P.page + 1), setTimeout(() => {
      resting() && sidePage(P.page - 1);
    }, 30));
  }, 60)), document.body.classList.add("rest"), restCover(), scrolly() && near(), P.focus && spans.length && !still && requestAnimationFrame(() => resting() && follow(0, { base: 0 })), picked && drawPick();
}
function dues() {
  if (RV) return $("rounds").replaceChildren();
  if (S?.round || S?.test || S?.part) return;
  let due = Object.values(db.ranges).filter((e) => e.due <= day());
  $("rounds").replaceChildren(...(P.focus ? [] : due).map((e) => el("button", { textContent: "Today: " + rangeName(e.range), onclick: () => setFocus(e.range) }))), kOn() && pageOf(db.khatma.to.s, db.khatma.to.a) === P.page && $("rounds").prepend(el("button", { className: "kp", id: "kpill", textContent: "\u2713 Khatma day " + db.khatma.day + " done", onclick: () => kRead(db.khatma.to) }));
}
function listen(at) {
  if (playing) return stopAudio();
  !at && picked && picked.a === picked.b && (at = ayahOf(picked.a), shutPick(), P.focus && !groups.has(at.surah + ":" + at.ayah) && (P.focus = null));
  let only = at ? at.only : picked && pickedRange(), f = only || P.focus;
  only && !at && (at = only.from), REP.n = 0, REP.c = 1, at?.surah && !groups.has(at.surah + ":" + at.ayah) && goPage(pageOf(at.surah, at.ayah));
  let first = f ? pageOf(f.from.surah, f.from.ayah) : 1, last = f ? pageOf(f.to.surah, f.to.ayah) : 604;
  spans.length || goPage(first), clean(!0), document.body.classList.add("hear");
  let skip = at?.surah ? Math.max(0, [...groups.keys()].indexOf(at.surah + ":" + at.ayah)) : 0, word = at?.word, go = () => {
    let l = (only ? ayahUrls().filter(([, g]) => g.at <= wordAt(only.to.surah, only.to.ayah)) : ayahUrls()).slice(skip);
    word && l[0] && l[0].push(word), word = 0, play(l, $("listen"), () => {
      if (!resting()) return;
      skip = 0;
      let to = P.page < last ? P.page + 1 : !only && f && looping() ? first : 0;
      if (!to && only)
        return REP.c >= REP.n ? (REP.n = 0, REP.c = 1, clean(!1)) : (REP.c++, P.page !== first && goPage(first), skip = Math.max(0, [...groups.keys()].indexOf(only.from.surah + ":" + only.from.ayah)), go());
      if (!to) return;
      let k = PK, y = scrollY;
      goPage(to, k === null && to > first ? 1 : 0), k !== null && (k !== to && peek(k), scrollTo(0, y)), go();
    }, (i) => {
      if (i + skip >= groups.size - 2 && P.page < last) {
        let w = flat[pageWord[P.page]];
        w && fetchAhead(url(w.s, w.a));
      }
    }, only || !0);
  };
  go();
}
var resting = () => document.body.classList.contains("rest");
function restCover() {
  resting() && [...spans, ...document.querySelectorAll("#mushaf .nb .w")].forEach((s) => s.classList.toggle("hid", covers()));
}
var sl = (() => {
  let th = el("i"), bb = el("div", { id: "slb", hidden: !0 }), bar = el("div", { id: "sld" }, el("span"), th), n = 1, on = !1, x0 = 0, n0 = 1;
  bar.setAttribute("role", "slider"), bar.setAttribute("aria-label", "Go to a page"), bar.setAttribute("aria-valuemin", 1), bar.setAttribute("aria-valuemax", 604);
  let paint2 = (k = onScreen()) => {
    n = k, th.style.right = "calc((100% - 26px) * " + (k - 1) / 603 + ")", bar.setAttribute("aria-valuenow", k);
  }, say = (x) => {
    let w = flat[pageWord[n - 1]];
    bb.replaceChildren(el("b", { textContent: names[w.s - 1][0] }), "Page " + n + " \xB7 Juz " + juz.filter((j) => j < (pageWord[n] ?? flat.length)).length);
    let W = bb.offsetWidth;
    bb.style.left = Math.max(10, Math.min(innerWidth - W - 10, x - W / 2)) + "px";
  }, move = (e) => {
    let b = bar.getBoundingClientRect(), fine = Math.min(1, Math.max(0.12, 1 - (b.top - e.clientY - 40) / 160));
    n0 = Math.max(1, Math.min(604, n0 - (e.clientX - x0) * 603 / (b.width - 26) * fine)), x0 = e.clientX, paint2(Math.round(n0)), say(th.getBoundingClientRect().left + 13);
  };
  bar.onpointerdown = (e) => {
    let t = th.getBoundingClientRect(), b = bar.getBoundingClientRect();
    on = !0;
    try {
      bar.setPointerCapture(e.pointerId);
    } catch {
    }
    n0 = onScreen(), Math.abs(e.clientX - t.left - 13) > 26 && (n0 = Math.max(1, Math.min(604, 1 + (b.right - 13 - e.clientX) / (b.width - 26) * 603))), x0 = e.clientX, bb.hidden = !1, bar.classList.add("on"), move(e), e.preventDefault();
  }, bar.onpointermove = (e) => {
    on && move(e);
  };
  let end = (go) => {
    if (!on) return;
    on = !1, bb.hidden = !0, bar.classList.remove("on");
    let k = n;
    if (!go || k === onScreen()) return paint2();
    playing ? scrolly() ? (strayed = !0, slots[k - 1].scrollIntoView({ block: "start", behavior: "instant" }), fill(9)) : (peek(k), scrollTo(0, 0)) : (goPage(k), picked || clean(!0)), paint2(k);
  };
  return bar.onpointerup = () => end(!0), bar.onpointercancel = () => end(!1), document.body.append(bar, bb), { paint: paint2 };
})(), toastT;
function toast(t) {
  let b = $("toast");
  b.textContent = t, b.style.bottom = innerHeight - open2()[1] + (isBare() && resting() ? 62 : 10) + "px", b.classList.add("show"), clearTimeout(toastT), toastT = setTimeout(() => b.classList.remove("show"), 3200);
}
var bi = (...b) => el("div", { className: "bi" }, ...b), run = (left, ...b) => el("div", { className: "run" }, left, ...b), dropFor = null;
function shutDrop() {
  $("drop").hidden = !0, dropFor?.setAttribute("aria-expanded", "false"), dropFor = null;
}
function drop(btn, width, ...kids) {
  let d = $("drop");
  if (dropFor === btn) return shutDrop();
  shutDrop(), dropFor = btn, btn.setAttribute("aria-expanded", "true"), d.replaceChildren(...kids), d.hidden = !1;
  let b = btn.getBoundingClientRect(), up = $("dock").contains(btn), w = Math.min(width, innerWidth - 20), mid = b.left + b.width / 2, x = Math.max(10, Math.min(innerWidth - w - 10, mid - w / 2));
  d.className = up ? "up" : "", d.style.cssText = "width:" + w + "px;left:" + x + "px;" + (up ? "bottom:" + (innerHeight - b.top + 11) : "top:" + (b.bottom + 9)) + "px;--ar:" + (mid - x - 7) + "px";
}
document.addEventListener("pointerdown", (e) => {
  dropFor && !$("drop").contains(e.target) && !dropFor.contains(e.target) && shutDrop();
});
function toggle(label, note, on, fn, id2) {
  let b = el("button", { className: "sr", id: id2 || "", onclick: () => {
    on = !on, b.setAttribute("aria-checked", on), fn(on);
  } }, el("span", {}, label, el("small", { textContent: note })), el("i"));
  return b.setAttribute("role", "switch"), b.setAttribute("aria-checked", on), b;
}
var opt = (text, mark, fn) => el("button", { className: "opt" + (mark === "\u2713" ? " on" : ""), onclick: fn }, el("span", { textContent: text }), el("span", { textContent: mark }));
function savedRow(e) {
  let key = Object.keys(db.ranges).find((k) => db.ranges[k] === e), name = rangeName(e.range), row = el("div", { className: "sv" }), on = P.focus && P.focus.name === name, full = () => row.replaceChildren(el("button", { className: "nm" + (on ? " on" : ""), onclick: () => {
    shutList(), setFocus(e.range);
  } }, el("span", { textContent: name }), el("small", { textContent: (e.due <= day() ? "Due today" : "Due " + when(e.due).replace("Tomorrow", "tomorrow")) + (e.misses ? " \xB7 " + plural(e.misses, "mistake") : "") })), el("button", { className: "del", ariaLabel: "Delete " + name, textContent: "\u2715", onclick: () => {
    delete db.ranges[key], save(), gone(), dues();
  } })), gone = () => row.replaceChildren(el("span", { className: "nm", textContent: "Deleted" }), el("button", { className: "undo", textContent: "Undo", onclick: () => {
    db.ranges[key] = e, save(), dues(), row.replaceWith(savedRow(e));
  } }));
  return full(), swipeDel(row, () => {
    delete db.ranges[key], save(), gone(), dues();
  }), row;
}
function swipeDel(row, fn) {
  let x0 = 0, y0 = 0, x = 0, at = 0, on = !1, moved = !1;
  row.classList.add("swipe");
  let face1 = () => row.querySelector(".nm"), put = (v, soft) => {
    x = v;
    let f = face1();
    f && (f.style.transition = soft ? "transform .22s cubic-bezier(.22,.8,.3,1)" : "none", f.style.transform = v ? "translateX(" + v + "px)" : "", row.classList.toggle("open", v < 0));
  };
  row.shutSwipe = () => put(0, !0);
  let b = row.querySelector(".del");
  b.textContent = "Delete", b.onclick = () => {
    x = 0, row.classList.remove("open"), fn();
  }, row.onpointerdown = (e) => {
    document.querySelectorAll(".swipe.open").forEach((o) => o !== row && o.shutSwipe()), row.querySelector(".del") && (x0 = e.clientX, y0 = e.clientY, at = x, on = !0, moved = !1);
  }, row.onpointermove = (e) => {
    if (!on) return;
    let d = e.clientX - x0;
    if (!(!moved && Math.abs(d) < 8)) {
      if (!moved && Math.abs(e.clientY - y0) > Math.abs(d)) {
        on = !1;
        return;
      }
      if (!moved) try {
        row.setPointerCapture(e.pointerId);
      } catch {
      }
      moved = !0, put(Math.max(-106, Math.min(0, at + d)));
    }
  }, row.onpointerup = row.onpointercancel = () => {
    on && (on = !1, moved && put(x < -92 / 2 ? -92 : 0, !0));
  }, row.addEventListener("click", (e) => {
    if (e.target.closest(".del")) {
      if (!moved) return;
    } else if (!moved && x === 0) return;
    e.stopPropagation(), e.preventDefault(), moved || put(0, !0), moved = !1;
  }, !0), row.addEventListener("focusin", (e) => {
    e.target.matches(".del:focus-visible") && put(-92, !0);
  });
}
var about = () => ask("About the app", "Version 64. Quran text: Tanzil Project (tanzil.net) and King Fahd Complex, Hafs. Listening: Tilawa, on your phone, so your voice is never sent anywhere. Reciters: everyayah.com, word timings: quran-align. The app checks words, vowels and shadda. Not tajweed. It can miss a mistake or mark a wrong one.", [["Close", null, 1]]);
function reciterMenu(at) {
  let names5 = () => RECITERS.map(([v, t]) => opt(t, v === P.reciter ? "\u2713" : "", () => {
    if (playing?.full) {
      shutDrop(), v !== P.reciter && swap(v);
      return;
    }
    playing && stopAudio(), P.reciter = v, save(), times(), list2.replaceChildren(...names5());
  })), list2 = el("div", {}, ...names5());
  drop(at, 290, list2);
}
function focusCard() {
  let f = P.focus, away = !pagePart(P.page);
  if (!resting()) return clearFocus();
  drop(NAV.mid, 300, ...away ? [opt("Back to " + f.name, "\u203A", () => {
    shutDrop(), goPage(pageOf(f.from.surah, f.from.ayah));
  })] : [], opt("Turn Focus off", "\u2715", () => {
    shutDrop(), clearFocus();
  }), el("div", { className: "sets" }, toggle("Repeat it", "Starts over after each round", !!f.repeat, (on) => {
    f.repeat = on, paintBar();
  }, "repeat")));
}
function pickFrom() {
  let f = P.focus, r = f || pageRange(P.page), one = r.from.surah === r.to.surah, p1 = pageOf(r.from.surah, r.from.ayah), p2 = pageOf(r.to.surah, r.to.ayah), at = (x) => juz.filter((w) => w <= x).length, j1 = at(wordAt(r.from.surah, r.from.ayah)), j2 = at(lastWord(r.to));
  return { by: f?.by || "ayah", juz: Array.from({ length: j2 - j1 + 1 }, (_, i) => j1 + i), s1: r.from.surah, s2: r.to.surah, p1, p2, s: r.from.surah, a1: r.from.ayah, a2: one ? r.to.ayah : counts[r.from.surah] };
}
function rangePage() {
  let T = pickFrom(), repeat = looping();
  T.by === "ayah" && (T.by = "page");
  let go = el("button", { className: "big", id: "gofocus", textContent: "Focus on this" }), k = picker(T, () => {
    let js = T.juz, gap = T.by === "juz" && js.length && js.at(-1) - js[0] !== js.length - 1;
    go.disabled = T.by === "juz" && !js.length || gap, go.textContent = gap ? "Pick juz that are side by side" : "Focus on this";
  });
  go.onclick = () => {
    let [rs, name] = k.chosen();
    shutList(), setFocus({ from: rs[0].from, to: rs.at(-1).to }, name, repeat, T.by);
  }, menuPage("List", "Focus on", el("p", { className: "sub", textContent: "Start and Listen will stay on what you pick." }), grp(el("div", { className: "tst" }, k.tabs, k.body, toggle("Repeat it", "Starts over after each round", repeat, (on) => {
    repeat = on;
  }, "repeat"), go))), k.show();
}
function focusMistakes(r) {
  let ks = [...r.miss.keys(), ...r.hints].sort((a, b) => a - b).map((i) => r.words[i]), groupsOf = [];
  for (let w of ks) {
    let l = groupsOf.at(-1);
    l && l.to.surah === w.s && w.a - l.to.ayah <= 2 ? l.to = ayahOf(w) : groupsOf.push({ from: ayahOf(w), to: ayahOf(w) });
  }
  if (groupsOf.length === 1) return setFocus(groupsOf[0]);
  ask("Focus on which one?", "Your mistakes are in different places.", [...groupsOf.slice(0, 12).map((g) => [rangeName(g), () => setFocus(g)]), ["Close"]]);
}
var when = (d) => d === day(1) ? "Tomorrow" : (/* @__PURE__ */ new Date(d + "T12:00")).toLocaleDateString(void 0, { month: "short", day: "numeric" }), TOUR = [
  ["", "As-salamu alaykum", "Recite the Quran out loud, and the app follows you and shows your mistakes. Want a quick look around? It takes 30 seconds."],
  ["start", "Start", "Press this and recite from anywhere. It finds your page, follows each word, and marks mistakes in red."],
  ["tHide", "Hide", "Covers the words. They show up as you say them, so you can test your memory."],
  ["listen", "Listen", "The reciter recites the page, and a box follows his voice."],
  ["revision", "Revision", "Keeps what you memorized. It gives you a few pages to go over every day."],
  ["ayah", "Hold an ayah", "Listen to it, stay on it, or learn it in parts. Then tap another ayah to select a range."],
  ["bMenu", "Menu", "Find a surah, a juz or a page. Test me, your saved ranges and the settings are here too."],
  ["", "Your turn", "Your phone will ask to use the mic. Say yes, so the app can hear you. Your voice stays on your phone."]
], tourAt = -1;
function tour(i) {
  let t = $("tour");
  if (tourAt = i, i < 0) {
    t.hidden = !0, t.replaceChildren();
    return;
  }
  clean(!1), i || (shutDrop(), resting() || home(), P.toured = 1, save());
  let [id2, title, text] = TOUR[i], last = i === TOUR.length - 1, hole = el("div", { className: "hole" }), b = el("div", { className: "bub" }, el("h3", { textContent: title }), el("p", { textContent: matchMedia("(pointer:coarse)").matches ? text : text.replaceAll("our phone", "our computer") })), btn = (c, label, fn) => el("button", { className: c, textContent: label, onclick: fn });
  if (i ? last ? b.append(btn("wide", "Try it with Al-Fatiha", () => {
    tour(-1), P.first = "0", setFocus({ from: { surah: 1, ayah: 1 }, to: { surah: 1, ayah: 7 } }, "Al-Faatiha"), begin();
  }), btn("lk", "Not now", () => tour(-1))) : b.append(el("div", { className: "ft" }, btn("", "Skip", () => tour(-1)), el("div", { className: "dots" }, ...TOUR.slice(1, -1).map((_, k) => el("i", { className: k + 1 === i ? "on" : "" }))), btn("nx", "Next", () => tour(i + 1)))) : b.append(btn("wide", "Show me around", () => tour(1)), btn("lk", "Skip", () => tour(-1))), b.setAttribute("role", "dialog"), b.setAttribute("aria-label", title), id2) {
    let r = (id2 === "ayah" ? spans[Math.min(spans.length - 1, 12)].closest(".ln") : $(id2)).getBoundingClientRect(), up = r.top < innerHeight / 2, W = Math.min(innerWidth - 32, 420), x = Math.max(16, Math.min(innerWidth - W - 16, r.left + r.width / 2 - W / 2));
    hole.style.cssText = "left:" + (r.left - 5) + "px;top:" + (r.top - 4) + "px;width:" + (r.width + 10) + "px;height:" + (r.height + 8) + "px", b.classList.add(up ? "up" : "dn"), b.style.cssText = "left:" + x + "px;width:" + W + "px;--ar:" + (r.left + r.width / 2 - x - 8) + "px;" + (up ? "top:" + (r.bottom + 18) : "bottom:" + (innerHeight - r.top + 18)) + "px";
  }
  t.className = id2 ? "" : "full", t.replaceChildren(...id2 ? [hole] : [], b), t.hidden = !1, b.tabIndex = -1, b.focus({ preventScroll: !0 });
}
addEventListener("resize", () => {
  tourAt > 0 && tour(tourAt);
});
function ask(title, text, buttons, extra) {
  let c = $("card");
  c.replaceChildren(...extra ? [extra] : [], el("h2", { textContent: title }), el("p", { textContent: text }));
  for (let [label, fn, main] of buttons) c.append(el("button", { className: main ? "big" : "plain", textContent: label, onclick: () => {
    shut(), fn?.();
  } }));
  $("veil").hidden = !1, c.scrollTop = 0, c.querySelector("button")?.focus({ preventScroll: !0 });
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
  shutSlip(), stopAudio(), S && (clearInterval(S.timer), S.mic?.close(), S.session?.dispose(), S.rec && URL.revokeObjectURL(S.rec), lock?.release?.().catch(() => {
  }), lock = null, S = null);
}
var digits = (n) => String(n).replace(/\d/g, (d) => "\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[d]);
function draw() {
  let box = $("mushaf"), f = S.range.from, t = S.range.to, start = wordAt(f.surah, f.ayah), end = start + S.words.length;
  box.replaceChildren(), spans = [], groups = /* @__PURE__ */ new Map();
  for (let p = pageOf(f.surah, f.ayah); p <= pageOf(t.surah, t.ayah); p++) box.append(pageEl(p, start, end, !0));
  box.firstChild?.classList.add("cur");
}
function pageEl(p, start, end, keep) {
  let at = pageWord[p - 1], frame = el("div", { className: "frame" }), top = flat[at];
  for (let l of lines[p - 1]) {
    if (l === "b") {
      frame.append(el("div", { className: "ln mid bsm", textContent: ayahWords(1, 1).join(" ") }));
      continue;
    }
    if (typeof l == "string") {
      frame.append(el("div", { className: "ln sname" }, el("b", { textContent: names[+l.slice(1) - 1][1] })));
      continue;
    }
    let [n, kind] = Array.isArray(l) ? l : [l, 0], ln = el("div", { className: "ln" + (kind === 1 ? " mid" : "") });
    kind > 1 && (ln.style.setProperty("--k", kind), kind > 18.6 && ln.classList.add("crowd"));
    for (let stop = at + n; at < stop; at++) {
      let w = flat[at], i = at - start, on = at >= start && at < end, sp = el("span", { className: on ? "w" : "o", textContent: w.text });
      if (w.pre && ln.append(el("span", { className: "gem", textContent: w.pre }), " "), (w.stop || w.no) && sp.append(el("i", { className: "st", textContent: "\xA0" + (w.stop || w.no) })), ln.append(sp, " "), w.sajda && ln.append(el("span", { className: "gem", title: "Sajdah", textContent: "\u06E9" }), " "), on && !keep && covers() && sp.classList.add("hid"), on && keep) {
        sp.dataset.i = i, spans.push(sp);
        let k = w.s + ":" + w.a;
        groups.has(k) || groups.set(k, group(wordAt(w.s, w.a))), groups.get(k).list.push(sp);
      }
      w.end && ln.append(el("span", { className: on ? "n" : "n o" }, el("b", { textContent: digits(w.a) })), " ");
    }
    frame.append(ln);
  }
  let sec = el("section", { className: "pg" + (p < 3 ? " open" : "") }, el("div", { className: "ph", dir: "ltr", lang: "en" }, el("span", { textContent: "Juz " + juz.filter((x) => x <= pageWord[p - 1]).length }), ...RV ? [el("span", { className: "rvm", textContent: whereRev()[1] })] : [], el("span", { textContent: names[top.s - 1][0] })), el("div", { className: "sprig" }), frame, el("div", { className: "pn" }, el("b", { textContent: digits(p) })));
  return sec.dataset.pg = p, sec;
}
var group = (at) => {
  let list2 = [];
  return { list: list2, at, classList: { add: (c) => list2.forEach((x) => x.classList.add(c)), remove: (c) => list2.forEach((x) => x.classList.remove(c)) }, scrollIntoView: () => list2[0].scrollIntoView({ block: "center", behavior: "smooth" }) };
}, fixed = (r, i) => r.fixed.has(i) && !r.miss.has(i) && !r.maybe.has(i), nFixed = (r) => [...r.fixed].filter((i) => fixed(r, i)).length, paint = (r, i) => {
  let c = spans[i + r.base].classList;
  if (c.toggle("hid", r.st[i] === "hid" && covers()), c.toggle("hint", r.st[i] === "hint" && !r.miss.has(i)), c.toggle("here", !r.done && r.pos === i), c.toggle("miss", r.miss.has(i)), c.toggle("maybe", r.maybe.has(i) && !r.miss.has(i)), c.toggle("fixed", fixed(r, i)), c.toggle("given", i < r.given), r.box) {
    let k = !r.done && r.st[i] === "hid" && r.box.get(i);
    c.toggle("boxr", k === "boxr"), c.toggle("boxo", k === "boxo");
  }
}, covers = () => P.hide === "1" || !!S?.test || !!S?.part?.mem, paintAll = (r) => r.words.forEach((_, i) => paint(r, i)), status = (t) => {
  $("status").textContent = t;
};
function showPage(pg) {
  if (!pg || pg.classList.contains("cur")) return;
  let was = $("mushaf").querySelector(".pg.cur"), live2 = document.body.classList.contains("live");
  if (was?.classList.remove("cur"), pg.classList.add("cur"), !live2 || !was) return;
  scrollTo(0, 0);
  let back = was.compareDocumentPosition(pg) & Node.DOCUMENT_POSITION_PRECEDING;
  calm.matches || pg.animate([{ transform: "translateX(" + (back ? 60 : -60) + "px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 240, easing: "ease-out" });
}
var keepInView = (sp) => {
  if (!sp || (showPage(sp.closest(".pg")), PK !== null)) return;
  let b = sp.getBoundingClientRect(), [hi, lo] = open2();
  if (strayed && playing) {
    b.bottom >= hi && b.top <= lo && (strayed = !1);
    return;
  }
  (b.bottom > lo - 30 || b.top < hi + 4) && scrollBy({ top: b.top - innerHeight * 0.35, behavior: "smooth" });
};
function follow(i, r = S.view || S.round) {
  keepInView(spans[i + (r?.base || 0)]);
}
function followVoice(i, r) {
  let sp = spans[i + r.base], pg = sp?.closest(".pg"), cur = $("mushaf").querySelector(".pg.cur");
  pg && cur && pg !== cur && cur.compareDocumentPosition(pg) & Node.DOCUMENT_POSITION_FOLLOWING && spans[i + r.base - 1]?.closest(".pg") !== pg && !r.miss.has(i) && !r.offs.has(i) && r.words[i + 1] || follow(i, r);
}
function open(input, r, none) {
  stopAll(), S = { session: null, range: r, words: none ? [] : rangeWords(r), rounds: [], input, streak: 0, view: null }, $("rounds").replaceChildren(), $("mushaf").classList.remove("test"), draw(), scrollTo(0, 0);
}
async function begin() {
  shutPop(), picked && setFocus(pickedRange());
  let mic;
  try {
    mic = await0().openMic(P.mic);
  } catch (e) {
    return micFail(e);
  }
  shutDrop();
  let f = P.focus, step = P.first === "1";
  f && (P.page = pageOf(f.from.surah, f.from.ayah)), open("mic", f ? { from: f.from, to: f.to } : pageRange(P.page)), S.mic = mic, step && unlock();
  let early = S.early = [], ms0 = 0;
  if (step || (mic.onAudio = (d, rate) => {
    let m = d.length / rate * 1e3;
    for (early.push([d, rate, m]), ms0 += m; ms0 > 2e4; ) ms0 -= early.shift()[2];
  }), !!await getReady(S)) {
    if (step)
      return S.step = steps(), S.k = 0, S.slips = 0, stepListen();
    if (!f) return finding();
    newRound();
  }
}
var L = null, lib = import("./listen-RC54N5SL.js").then((m) => L = m, () => {
}), await0 = () => {
  if (!L) throw new Error("loading");
  return L;
};
async function getReady(me) {
  covers() && spans.forEach((s) => s.classList.add("hid")), live(run(el("p", { textContent: "Getting ready\u2026" }), bigStop(home)));
  let part = 0, line = $("dock").querySelector("p"), t0 = Date.now(), tell = setInterval(() => {
    if (S !== me) return clearInterval(tell);
    line && part > 0 && part < 1 && Date.now() - t0 > 2500 && (line.textContent = "Getting ready\u2026 " + Math.round(part * 100) + "%");
  }, 300);
  try {
    await me.mic.ready, S === me && (me.engine = await L.loadEngine((p) => {
      Number.isFinite(p.fraction) && (part = p.fraction);
    }));
  } catch (e) {
    return clearInterval(tell), S === me && (home(), micFail(e)), !1;
  }
  return clearInterval(tell), S !== me ? !1 : (me.mic && (me.mic.onCut = cutOff), awake(), P.heard !== 1 && (P.heard = 1, save()), !0);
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
  if (!S.test) {
    let old = S.rounds.filter((x) => x.graded).at(-1), was = old ? slipMap(old) : RV?.slips && RV.slips.p === pg1() ? RV.slips.m : null;
    r.box = was && new Map(r.words.map((w, i) => [i, was.get(absOf(w))]).filter(([, k]) => k));
  }
  if (r.base = part.off, r.name = S.step ? "Ayah " + part.words[0].a : "", part.given && r.give(part.given), S.round = r, S.view = null, S.chunks = [], S.rounds.push(r), chips(), paintAll(r), follow(0, r), status(S.part ? partName() : S.test ? testName() : S.step ? "Your turn. " + r.name : (looping() ? "Round " + S.rounds.length + ". " : "") + "Listening, go ahead"), S.input === "mic") {
    me.wait = 0, me.dbg = { sec: 0, peak: 0, lag: 0, ev: {}, think: [], late: [] }, me.ring = [], me.ringMs = 0, me.pcm = 0, hear(me, r, part), S.mic.onAudio = (d, rate) => {
      if (S !== me || S.round !== r || r.done || me.hold) return;
      let ms = d.length / rate * 1e3;
      for (me.ring.push([d, rate, ms]), me.ringMs += ms; me.ringMs > 5e3; ) me.ringMs -= me.ring.shift()[2];
      me.dbg.sec += ms / 1e3, feed(me, r, d, rate, ms);
    };
    let early = me.early || [];
    if (me.early = null, S.mic.onAudio) for (let [d, rate] of early) S.mic.onAudio(d, rate);
    me.lastWord = me.loudAt = me.t0 = Date.now();
    let say = el("p", { hidden: !0 }), pickMic = el("button", { textContent: "Pick another mic", hidden: !0, onclick: micCard });
    S.mic.onLevel = (v) => {
      let db2 = Math.max(0, Math.min(1, (20 * Math.log10(v + 1e-6) + 65) / 50));
      level(db2), me.dbg.peak = Math.max(me.dbg.peak, v), me.floor = Math.min(v, (me.floor ?? v) * 1.003 + 1e-6), v > Math.max(3e-3, me.floor * 3) && (me.loudAt = Date.now(), me.talk = (me.talk || 0) + 1);
    }, me.talk = 0, me.floor = void 0, S.timer = setInterval(() => {
      if (me.hold) return;
      let now = Date.now();
      if (!r.done && (now - me.loudAt > QUIET || now - me.lastWord > QUIET * 4))
        return toast("Stopped. It was quiet for a while."), S.test ? endTest() : halt();
      let still2 = now - me.loudAt > 500;
      if (r.atEnd && now - r.atEnd > (r.goal === r.last ? 1400 : 2200) + me.wait && (still2 || now - r.atEnd > 6e3)) return finish();
      if (me.free && r.cur < 12 && r.away !== null && r.where && (me.again0 || 0) < 2) {
        if (me.lostAt ??= now, now - me.lostAt > 1500) {
          me.lostAt = null, me.again0 = (me.again0 || 0) + 1, r.finish(), S.rounds.pop();
          let w = r.strays.get(r.away) || r.where;
          return goTo(me, { ...w, word: w.word }, me.ring.slice());
        }
      } else me.lostAt = null;
      !r.atEnd && me.talk > 100 && now - me.lastWord > 4e3 && unstick(me, r, part), me.dbg.lag = Math.max(me.dbg.lag, me.wait);
      let quiet2 = now - me.loudAt > 4e3, t = me.dbg.peak < 3e-3 && quiet2 ? "I can't hear you." : r.away !== null ? (r.where ? "You're reading " + names[r.where.surah - 1][0] + " " + r.where.ayah + ". " : "That doesn't match. ") + "Go back to the red word." : "", first = now - me.t0 < 2600 && !t && looping() && S.rounds.length > 1 ? "Round " + S.rounds.length : "";
      (t || first) && say.textContent !== (t || first) && (say.textContent = t || first), say.hidden = !t && !first, pickMic.hidden = !(me.dbg.peak < 3e-3 && quiet2);
    }, 200), me.heard = el("div", { className: "heard" }, say, pickMic);
  }
  slim(S.heard, ...S.test ? [ib("test", "Don't know", finish, { id: "dunno" })] : covers() ? [ib("bulb", "Hint", giveHint, { id: "hintb" })] : [], bigStop(S.test ? endTest : halt)), document.body.classList.toggle("told", !!S.test);
}
var absOf = (w) => wordAt(w.s, w.a) + w.w - 1, slipMap = (r) => new Map([...[...r.maybe.keys()].map((i) => [absOf(r.words[i]), "boxo"]), ...[...r.miss.keys()].map((i) => [absOf(r.words[i]), "boxr"])]), QUIET = 3e4;
function finding() {
  let me = S, t0 = Date.now(), ring = [], ms = 0, found = !1;
  $("rounds").replaceChildren(), status("Recite from anywhere"), me.free = !0, me.wait = 0, me.dbg = { sec: 0, peak: 0, lag: 0, ev: {}, think: [], late: [] };
  let ses = me.session = me.engine.startFreeRecitation(), open1 = P.page, num = (r) => wordAt(r.surah, r.ayah) + r.word - 1, long = (o) => num(o.span.end) - num(o.span.start) + 1;
  ses.subscribe((e) => {
    if (S !== me || found || e.type !== "position" || !e.observed?.length) return;
    let o = e.state === "locked" && !e.spanHold && long(e.observed[0]) >= 3 ? e.observed[0] : null;
    if (!o) {
      let here = e.observed.filter((x) => long(x) >= 3 && x.per <= 0.35 && pageOf(x.span.start.surah, x.span.start.ayah) === open1);
      here.length === 1 && (o = here[0]);
    }
    if (!o) return;
    found = !0;
    let heard2 = ring;
    setTimeout(() => S === me && goTo(me, o.span.start, heard2, long(o)), 0);
  });
  let take = (d, rate) => {
    if (S !== me || found || me.hold) return;
    let m = d.length / rate * 1e3;
    for (ring.push([d, rate, m]), ms += m; ms > 2e4; ) ms -= ring.shift()[2];
    ses.pushAudio(d, rate).catch(() => {
    });
  };
  me.mic.onAudio = take;
  let early = me.early || [];
  me.early = null;
  for (let [d, rate] of early) take(d, rate);
  let floor, loud = t0;
  me.mic.onLevel = (v) => {
    level(Math.max(0, Math.min(1, (20 * Math.log10(v + 1e-6) + 65) / 50))), floor = Math.min(v, (floor ?? v) * 1.003 + 1e-6), v > Math.max(3e-3, floor * 3) && (loud = Date.now());
  }, me.timer = setInterval(() => {
    if (me.hold) return;
    let now = Date.now();
    (now - loud > QUIET || now - t0 > QUIET * 4) && (home(), toast(now - loud > QUIET ? "Stopped. It was quiet for a while." : "I couldn't find the place. Press Start to try again."));
  }, 1e3), slim(null, bigStop(home));
}
function fromVoice(l) {
  let top = l.map(([d]) => {
    let m = 0;
    for (let i = 0; i < d.length; i += 8) m = Math.max(m, Math.abs(d[i]));
    return m;
  }), lo = Math.max(...top) * 0.12, k = top.findIndex((x) => x > lo);
  return k > 12 ? l.slice(k - 12) : l;
}
function goTo(me, at, heard2, n = 0) {
  let pg = pageOf(at.surah, at.ayah), a = pageRange(pg), z = pageRange(Math.min(604, pg + 9)), old = me.session;
  me.session = null, me.mic.onAudio = null, old?.dispose(), clearInterval(me.timer), me.range = { from: a.from, to: z.to }, me.words = rangeWords(me.range), draw();
  let off = me.words.findIndex((w) => w.s === at.surah && w.a === at.ayah && w.w === at.word), words = me.words.slice(off);
  me.from = { words, off, range: { from: { surah: at.surah, ayah: at.ayah }, to: z.to }, ends: [words.length - 1] }, P.page = pg, paintBar(), newRound(), status("Page " + pg + ", " + names[at.surah - 1][0] + " " + at.ayah), follow(0, S.round);
  for (let k = 0; k < n && k < words.length; k++) spans[k + off]?.classList.remove("hid");
  for (let [d, rate, m] of fromVoice(heard2))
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
      r.cur > before && e.timeMs && me.dbg.late.push(me.dbg.sec * 1e3 - e.timeMs), r.pos !== was && r.pos >= 0 && (me.lastWord = Date.now(), me.talk = 0, followVoice(r.pos, r)), end && (r.goal === r.last || Date.now() - me.loudAt > 500) && finish();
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
      status("Checking\u2026"), live(run(el("p", { textContent: "Checking your recitation\u2026" })));
      try {
        await S.session.end();
      } catch {
      }
      if (S !== me) return;
      S.session = null;
    }
    if (r.settle(), S.test) return testReview(r);
    if (S.part) return partReview(r);
    if (r.cur < 0)
      return S.rounds.pop(), chips(), closeMic(), status(""), dock(el("div", { className: "pp" }, el("div", { className: "who" }, el("b", { textContent: "I didn't catch that" }), el("small", { textContent: P.focus && !RV ? "Focus is on " + P.focus.name : "Try again, a little louder" })), ib("x", "Close", home), ...S.step ? [ib("hear", "Listen", () => again(stepListen))] : [], ib("mic", "Try again", () => again(), { className: "main" })));
    if (r.graded = !0, S.streak = r.clean && !r.stopped ? S.streak + 1 : 0, S.free) {
      r.stopped = !1;
      let w = r.words[Math.max(0, r.reached - 1)];
      P.page = pageOf(w.s, w.a), save();
    }
    if (S.step) return stepReview(r);
    S.free ? S.log = null : S.from ? S.from = null : !r.stopped && covers() && !RV ? S.log = logRound(S.range, r.clean, r.miss.size + r.hints.size) : S.log = null, review(r);
  }
}
function cutOff() {
  let me = S;
  if (playing && stopAudio(), !!me?.mic) {
    if (me.free && !me.round) return home();
    me.round && !me.round.done ? finish().then(() => S === me && pause()) : me.engine && pause();
  }
}
var usedAt = Date.now(), asking = !1;
function awake() {
  usedAt = Date.now(), !(document.hidden || asking || lock && !lock.released) && (asking = !0, navigator.wakeLock?.request("screen").then((l) => {
    asking = !1, lock = l;
  }, () => {
    asking = !1;
  }), navigator.wakeLock || (asking = !1));
}
for (let k of ["pointerdown", "pointerup", "keydown", "scroll"]) addEventListener(k, () => {
  (Date.now() - usedAt > 1e3 || !lock || lock.released) && awake();
}, { passive: !0, capture: !0 });
document.addEventListener("visibilitychange", () => {
  document.hidden || awake();
});
setInterval(() => {
  playing && !playing.held || S?.mic ? awake() : Date.now() - usedAt > 9e4 && (lock?.release?.().catch(() => {
  }), lock = null);
}, 5e3);
var micOff = 0;
function closeMic() {
  S.mic && (micOff = Date.now()), S.mic?.close(), S.mic = null;
}
async function again(then = newRound) {
  if (shutSlip(), !S) return;
  let me = S;
  if (S.input === "mic" && !S.mic) {
    try {
      S.mic = L.openMic(P.mic), S.mic.onCut = cutOff, await S.mic.ready;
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
  if (S.test || S.part) return $("rounds").replaceChildren();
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
  if (S.view = r, status(sum(r)), chips(), r.miss.size && follow(Math.min(...r.miss.keys())), looping() && !r.stopped && !S.free && !S.halt) {
    let n = r.clean ? 3 : 6, small = el("small"), tick = () => {
      S.hold || (small.textContent = "Starting over in " + n, n-- <= 0 && (clearInterval(S.timer), S.view = null, again()));
    };
    live(run(verdict(r, small, S.streak), ib("go", "Go now", () => {
      clearInterval(S.timer), again();
    }), ...r.clean ? [] : [ib("hear", "Listen", () => {
      pause(), $("hear").click();
    })], bigStop(pause))), tick(), S.timer = setInterval(tick, 1e3);
    return;
  }
  pause(), slipsNow(r);
}
function pause() {
  if (S.test) return testPause();
  if (S.part) return partDock(S.round?.graded ? S.round : null);
  if (S.step) return stepPause();
  clearInterval(S.timer), closeMic();
  let r = S.round;
  if (keepRec(r), RV) return revReview(r);
  let clean2 = r.clean && !r.stopped, msg = verdict(r, S.free ? spanName(r) : clean2 && !r.maybe.size ? S.log ? "Best next step: rest it and come back " + when(S.log.due).toLowerCase() + "." : covers() ? "Now say the whole range from the start." : "Ready? Turn Hide on and say it from memory." : r.stopped ? "You stopped early, so this one isn't saved." : clean2 ? "Tap an orange word if you said it right." : "Tap a red word to hear yourself."), slips = r.miss.size + r.hints.size;
  dock(msg, bi(ib("x", "Close", home), listenTo(() => slipUrls(r)), heard(r), ib("again", "Say it again", () => again(), { className: slips ? "" : "main" }), ...slips ? [ib("focus", "Focus on mistakes", () => focusMistakes(r), { className: "main wide", id: "drill" })] : []));
}
var spanName = (r) => rangeName({ from: ayahOf(r.words[0]), to: ayahOf(r.words[Math.max(0, r.reached - 1)]) }), listenTo = (list2, label = "Listen") => {
  let b = ib("hear", label, () => playing?.b === b ? stopAudio() : timed(() => play(list2(), b)), { id: "hear" });
  return b;
};
function verdict(r, note, streak = 0) {
  let bad = r.miss.size, n = r.maybe.size, [cls, big] = bad ? ["no", plural(bad, "mistake")] : r.hints.size ? ["ask", plural(r.hints.size, "hint") + " used"] : r.stopped ? ["ask", "Not finished"] : n ? ["ask", "Check " + plural(n, "word")] : ["yes", streak > 1 ? "Clean! " + streak + " in a row" : "Clean!"], more = [bad && r.hints.size ? plural(r.hints.size, "hint") : "", (bad || r.hints.size) && n ? plural(n, "word") + " to check" : "", nFixed(r) ? "you slipped and fixed " + plural(nFixed(r), "word") : ""].filter(Boolean).join(", ").replace(/^y/, "Y");
  return el("div", { className: "verdict " + cls }, el("b", { textContent: big }), ...more ? [el("small", { textContent: more })] : [], typeof note == "string" ? el("small", { textContent: note }) : note);
}
var where = (w) => names[w.s - 1][0] + " " + w.a, dock = (...k) => {
  mode(!1), $("dock").replaceChildren(...k);
}, live = (...k) => {
  mode(!0), $("dock").replaceChildren(...k);
}, wave = () => {
  let w = el("div", { id: "wv" }, ...[0, 1, 2, 3, 4].map(() => el("i")));
  return w.setAttribute("aria-label", "Listening"), w;
}, slim = (heard2, ...btns) => {
  mode(!0), document.body.classList.add("slim"), $("dock").replaceChildren(...heard2 ? [heard2] : [], wave(), ...btns);
}, level = (v) => $("dock").style.setProperty("--lv", v.toFixed(2));
function mode(on) {
  noNear();
  let c = document.body.classList;
  if (c.remove("rest", "slim"), c.contains("live") === on) return;
  let m = $("mushaf").querySelector(".pg.cur") || $("mushaf"), y = m.getBoundingClientRect().top, down = scrollY > 0 || m.previousElementSibling;
  c.toggle("live", on), down && scrollBy(0, m.getBoundingClientRect().top - y);
}
var bigStop = (fn) => ib("stop", "Stop", fn, { className: "main stop" });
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
function picker(T, note) {
  let list2 = (n, f = (i) => i) => Array.from({ length: n }, (_, i) => new Option(f(i + 1), i + 1)), surahs = () => list2(114, (i) => i + ". " + names[i - 1][0]), sel = (label, opts, key, set) => {
    let e = el("select", { ariaLabel: label });
    return e.replaceChildren(...opts), e.value = T[key], e.onchange = () => {
      T[key] = +e.value, set?.(), show();
    }, e;
  }, page = (label, key) => el("input", { type: "number", inputMode: "numeric", min: 1, max: 604, ariaLabel: label, value: T[key], onfocus: (e) => e.target.select(), oninput: (e) => {
    T[key] = Math.min(604, Math.max(1, Math.round(+e.target.value) || 1)), note();
  } }), tabs = el("div", { className: "tabs" }), body = el("div", { className: "tbody" }), chosen = () => {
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
  };
  function show() {
    if (tabs.replaceChildren(...[["juz", "Juz"], ["surah", "Surah"], ["ayah", "Ayahs"], ["page", "Pages"]].map(([k, t]) => el("button", { className: T.by === k ? "on" : "", ariaPressed: String(T.by === k), textContent: t, onclick: () => {
      T.by = k, show();
    } }))), T.by === "juz") body.replaceChildren(el("div", { className: "juzes" }, ...Array.from({ length: 30 }, (_, i) => i + 1).map((j) => el("button", { className: T.juz.includes(j) ? "on" : "", ariaLabel: "Juz " + j, ariaPressed: String(T.juz.includes(j)), textContent: j, onclick: () => {
      T.juz = T.juz.includes(j) ? T.juz.filter((x) => x !== j) : [...T.juz, j].sort((x, y) => x - y), show();
    } }))));
    else if (T.by === "surah") body.replaceChildren(el("div", { className: "pages" }, sel("From surah", surahs(), "s1", () => {
      T.s2 < T.s1 && (T.s2 = T.s1);
    }), "to", sel("To surah", surahs(), "s2", () => {
      T.s2 < T.s1 && (T.s1 = T.s2);
    })));
    else if (T.by === "ayah") {
      let n = counts[T.s], a = sel("From ayah", list2(n), "a1", () => {
        T.a2 < T.a1 && (T.a2 = T.a1);
      }), b = sel("To ayah", list2(n), "a2", () => {
        T.a2 < T.a1 && (T.a1 = T.a2);
      });
      a.className = b.className = "num", body.replaceChildren(el("div", { className: "pages" }, sel("Surah", surahs(), "s", () => {
        T.a1 = 1, T.a2 = counts[T.s];
      }), a, "to", b));
    } else body.replaceChildren(el("div", { className: "pages" }, "Page", page("From page", "p1"), "to", page("To page", "p2")));
    note();
  }
  return { tabs, body, chosen, show };
}
function testCard() {
  if (!db.tests?.length) return newTest();
  playing && stopAudio(), shutPick();
  let card = (t) => {
    let n = t.qs.length, did = t.qs.filter((q) => q.first !== void 0).length, good = t.qs.filter((q) => q.first).length, over = t.i >= t.order.length, bar = el("i");
    bar.style.width = Math.round(did / n * 100) + "%";
    let row = el("div", { className: "sv" }, el("button", { className: "nm", onclick: () => {
      shutList(), startTest(t.rs, t.name, new Set(t.used), t);
    } }, el("span", { className: "tl" }, el("strong", { textContent: t.name }), el("em", { textContent: over ? "Again \u203A" : did ? "Continue \u203A" : "Start \u203A" })), el("small", { textContent: over ? "Finished, " + good + " of " + n + " right" : did === n ? "All asked. Now the ones you missed" : did + " of " + plural(n, "question") + " done" }), el("div", { className: "pgb" }, bar)), el("button", { className: "del", ariaLabel: "Delete " + t.name }));
    swipeDel(row, () => {
      db.tests = db.tests.filter((x) => x !== t), save(), db.tests.length ? testCard() : newTest();
    });
    let g = grp(row);
    return g.classList.add("plan", "tcard"), g;
  };
  menuPage("Test me", "Test me", el("button", { className: "big", id: "newtest", textContent: "+ New test", onclick: newTest }), ...db.tests.map(card), el("p", { className: "tip", textContent: "Swipe left to delete a test." }));
}
function keepTest(done) {
  let t = S?.test, k = t?.rec;
  if (!k) return;
  let uniq2 = [...new Set(t.qs)], i = t.i, order = t.qs.map((q) => uniq2.indexOf(q)), now = S.round?.graded ? spotOk(S.round) : null;
  !done && now !== null && i < order.length && (now || order.push(order[i]), i++), Object.assign(k, { qs: uniq2.map(({ key, given, ends, range, first, tell }) => ({ key, given, ends, range, first, tell })), order, i: done ? order.length : i, used: [...t.used].slice(-400) }), db.tests = [k, ...(db.tests || []).filter((x) => x !== k)], save();
}
function newTest() {
  playing && stopAudio(), shutPick();
  let T = { ...P.focus ? {} : P.test, ...Object.fromEntries(Object.entries(pickFrom()).filter(([k2]) => P.focus || !P.test || /^(s|a1|a2)$/.test(k2))) };
  !P.focus && !P.test && (T.by = "juz");
  let n = P.per || 5, go = el("button", { className: "big", id: "gotest", textContent: "Start the test" }), many = el("div", { className: "chs", role: "group" }), each = el("div", { className: "aq" }), sum2 = el("div", { className: "sum" });
  many.style.gridTemplateColumns = "repeat(5,1fr)";
  let of = () => T.by === "juz" ? [T.juz.length, "juz", "juz"] : T.by === "surah" ? [Math.abs(T.s2 - T.s1) + 1, "surah", "surahs"] : [1], k = picker(T, () => count()), count = () => {
    let [c, one, more] = of(), none = !c;
    go.disabled = none, each.textContent = one ? "Questions for each " + one : "Questions", sum2.textContent = none ? "Tap at least one juz" : one ? c + " " + (c === 1 ? one : more) + " \xD7 " + n + " = " + plural(c * n, "question") : plural(n, "question"), many.replaceChildren(...[1, 3, 5, 10, 20].map((x) => el("button", { className: x === n ? "on" : "", ariaPressed: String(x === n), textContent: x, onclick: () => {
      n = P.per = x, save(), count();
    } })));
  };
  go.onclick = () => {
    let [rs, name] = k.chosen();
    P.focus || (P.test = { by: T.by, juz: T.juz, s1: T.s1, s2: T.s2, p1: T.p1, p2: T.p2 }), save(), shutList(), startTest(T.by === "surah" ? rs.flatMap((r) => Array.from({ length: r.to.surah - r.from.surah + 1 }, (_, i) => ({ from: { surah: r.from.surah + i, ayah: 1 }, to: { surah: r.from.surah + i, ayah: counts[r.from.surah + i] } }))) : rs, name);
  }, menuPage("Test me", "New test", el("div", { className: "tst2" }, k.tabs, k.body, each, many, grp(toggle("Reciter starts for me", "He reads the first words, you carry on", P.lead !== "0", (on) => {
    P.lead = on ? "1" : "0", save();
  }, "lead")), sum2, go)), k.show();
}
function runs(a) {
  let o = [];
  for (let x of a) {
    let l = o.at(-1);
    l && l[1] === x - 1 ? l[1] = x : o.push([x, x]);
  }
  return o.map(([x, y]) => x === y ? x : y === x + 1 ? x + ", " + y : x + " to " + y).join(", ");
}
var mix = (a) => {
  for (let i = a.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}, opens, openings = () => opens ??= (() => {
  let text = [], at = /* @__PURE__ */ new Map(), plain = flat.map((w) => bare(w.text));
  return flat.forEach((w, i) => {
    if (i && !flat[i - 1].end) return;
    let z = i;
    for (; z < i + 12 && flat[z]?.s === w.s; ) z++;
    at.set(w.s + ":" + w.a, text.length), text.push(plain.slice(i, z).join(" ") + " ");
  }), { text, at };
})();
function spots(words, n, used) {
  let starts = [];
  words.forEach((w, i) => {
    w.w === 1 && starts.push(i);
  });
  let all = openings(), make = (i, strict) => {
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
    let me = all.at.get(q[0].s + ":" + q[0].a), line = all.text[me].split(" "), most = Math.min(12, q.length - 3), g = Math.min(3, most), tell = !1, same = (g2) => {
      let x = line.slice(0, g2).join(" ") + " ";
      return all.text.some((t, o) => o !== me && t.startsWith(x));
    };
    for (; same(g); ) if (++g > most) {
      if (strict) return null;
      g = Math.min(3, most), tell = !0;
      break;
    }
    let at = wordAt(q[0].s, q[0].a), cut2 = -1;
    if (q.length > 55) {
      for (let k = g + 34; k < last - 5; k++) if (flat[at + k].stop) {
        cut2 = k;
        break;
      }
    }
    return { key: q[0].s + ":" + q[0].a, words: q, given: g, ...tell ? { tell } : {}, ends: cut2 > 0 ? [cut2, last] : [last], range: { from: ayahOf(q[0]), to: ayahOf(q[last]) } };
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
async function startTest(rs, label, used = /* @__PURE__ */ new Set(), rec) {
  P.lead !== "0" && (unlock(), times());
  let on = rec && rec.i < rec.order.length, per = rec?.per || P.per || 5, old = on && rec.qs.map((q) => ({ ...q, words: rangeWords(q.range) })), qs2 = on ? rec.order.map((k) => old[k]) : mix(rs.flatMap((r) => spots(rangeWords(r), per, used)));
  if (!qs2.length) return ask("That's too short to test", "Pick a few more ayahs, or test the whole surah.", [["Close", null, 1]]);
  let mic;
  try {
    mic = await0().openMic(P.mic);
  } catch (e) {
    return micFail(e);
  }
  qs2.forEach((q) => used.add(q.key));
  let i = on ? rec.i : 0;
  if (open("mic", qs2[i].range), S.mic = mic, S.test = { rs, label, used, qs: qs2, i, over: !1, rec: rec || (db.tests || []).find((t) => t.name === label && t.i >= t.order.length) || { name: label, rs, per } }, S.test.rec.per = per, keepTest(), P.lead !== "0") {
    let me = S;
    leadReady(qs2[i]).then(() => leadReady(qs2[i + 1])), mic.ready.then(() => {
      S === me && me.mic === mic && closeMic();
    }, () => {
    });
  }
  await getReady(S) && askSpot();
}
var testName = () => {
  let t = S.test, q = t.qs[t.i];
  return t.label + ". " + (q.first === void 0 ? "Spot " + (t.i + 1) + " of " + new Set(t.qs).size : "Once more") + (q.tell ? ". This is " + rangeName({ from: q.range.from, to: q.range.from }) : "") + ". Carry on from here";
};
function askSpot() {
  let q = S.test.qs[S.test.i];
  S.range = q.range, S.words = q.words, S.from = { words: q.words, off: 0, range: q.range, ends: q.ends, given: q.given }, $("mushaf").classList.add("test"), draw(), scrollTo(0, 0), P.lead === "0" ? newRound() : lead();
}
var leadRuns = (q) => {
  let o = [];
  for (let w of q.words.slice(0, q.given)) {
    let l = o.at(-1);
    l && l[0] === w.s && l[1] === w.a ? l[3] = w.w - 1 : o.push([w.s, w.a, w.w - 1, w.w - 1]);
  }
  return o;
};
async function leadReady(q) {
  if (!q) return;
  let T = await times();
  if (T)
    for (let [s, a, x, z] of leadRuns(q)) {
      let at = wordAt(s, a), [from, to] = edges(T, at, ayahWords(s, a).length, x, z);
      await (from || to !== 1 / 0 ? clip(url(s, a), from, to) : fetchAhead(url(s, a)));
    }
}
async function lead() {
  let me = S, t = S.test, q = t.qs[t.i], i0 = t.i;
  clearInterval(S.timer), stopAudio(), closeMic(), S.round = S.view = null, chips(), spans.forEach((s, i) => {
    s.className = i < q.given ? "w" : "w hid";
  }), follow(0, { base: 0 });
  let here = () => S === me && me.test === t && t.i === i0 && !t.over && !me.round, turn2 = () => {
    clearInterval(me.timer), stopAudio(), !(!here() || gone) && (gone = !0, again(() => {
      here() && newRound();
    }));
  }, gone = !1, say = el("p", { textContent: "Getting his voice\u2026" }), on = () => {
    audio.src.startsWith("data:") || (say.textContent = "Listen. Then it's your turn.", audio.removeEventListener("playing", on));
  };
  audio.addEventListener("playing", on), status(testName()), live(run(say, ib("mic", "My turn", turn2, { id: "myturn" }), bigStop(endTest)));
  let ok = clock[P.reciter]?.now || await times();
  if (!here()) return;
  if (!ok) return turn2();
  let wait = 250 - (Date.now() - micOff);
  wait > 0 && await new Promise((ok2) => setTimeout(ok2, wait)), !(!here() || gone) && (play(leadRuns(q).map(([s, a, x, z]) => [url(s, a), groups.get(s + ":" + a), x, z])), me.timer = setInterval(() => {
    if (!here()) return clearInterval(me.timer);
    !playing && !me.hold && turn2();
  }, 250), leadReady(t.qs[i0 + 1]));
}
var spotOk = (r) => r.clean && !r.stopped;
function testReview(r) {
  if ($("mushaf").classList.remove("test"), r.graded = !0, S.view = r, r.reveal(0, r.last), status(where(r.words[0])), r.miss.size && follow(Math.min(...r.miss.keys())), !spotOk(r)) return testPause();
  live(run(verdict(r, r.maybe.size ? "Tap an orange word if you said it right." : "Next spot coming up."), bigStop(endTest)));
  let me = S;
  P.lead !== "0" && closeMic(), S.timer = setInterval(() => {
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
    bi(ib("x", "Stop", endTest), listenTo(ayahUrls), ib("right", "Next", nextSpot, { className: "main", id: "nextspot" }), heard(r))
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
  if (stopAudio(), noteSpot() || t.qs.push(t.qs[t.i]), t.i++, S.round = null, keepTest(), t.i >= t.qs.length) return endTest(!0);
  P.lead === "0" ? again(askSpot) : askSpot();
}
function endTest(done) {
  let t = S.test;
  done !== !0 && noteSpot(), keepTest(done === !0), clearInterval(S.timer), stopAudio(), S.mic && (S.mic.onAudio = null);
  let old = S.session;
  if (S.session = null, S.round?.finish(), old?.dispose(), closeMic(), t.over = !0, ![...t.qs].some((q) => q.first !== void 0)) return home();
  testDone();
}
function testDone() {
  let t = S.test, asked2 = [...new Set(t.qs)].filter((q) => q.first !== void 0), good = asked2.filter((q) => q.first).length, bad = asked2.filter((q) => !q.first);
  $("mushaf").classList.remove("test"), status("Test on " + t.label), dock(
    el("div", { className: "verdict " + (bad.length ? "ask" : "yes") }, el("b", { textContent: good + " of " + asked2.length }), el("small", { textContent: bad.length ? "right the first time. Tap one you missed to revise it:" : "All right the first time." })),
    ...bad.length ? [el("div", { className: "spots" }, ...bad.map((q) => el("button", { textContent: rangeName(q.range), onclick: () => setFocus(q.range) })))] : [],
    bi(ib("x", "Close", home), ib("test", t.i < t.qs.length ? "Go on" : "New spots", () => startTest(t.rs, t.label, t.used, t.rec), { className: "main" }))
  );
}
function flipHide() {
  P.hide = P.hide === "1" ? "0" : "1", RV && (RV.cover = P.hide), paintBar(), resting() ? playing || restCover() : home(), toast(P.hide === "1" ? "Hide is on. Words show up as you say them." : "Hide is off. The box follows you as you recite.");
}
var list = () => Object.values(db.ranges).sort((a, b) => a.due < b.due ? -1 : 1);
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
  for (let i = st.off; i < spans.length; i++) spans[i].className = i < st.off + st.len || !covers() ? "w" : "w hid";
  let here = () => S === me && S.step && S.k === k && !S.round, turn2 = () => {
    stopAudio(), here() && again();
  };
  status("Listen. Ayah " + st.words[0].a + (S.step.length > 1 ? " (" + (k + 1) + " of " + S.step.length + ")" : ""));
  let go = () => play([stepUrl()], null, () => setTimeout(() => here() && !playing && turn2(), 350));
  live(run(el("p", { textContent: "Listen, then it's your turn." }), ib("again", "Play again", go), ib("mic", "My turn", turn2, { id: "myturn" }), bigStop(stepPause))), go();
}
function stepReview(r) {
  if (S.view = r, chips(), status(sum(r)), S.slips += r.clean ? 0 : 1, r.miss.size && follow(Math.min(...r.miss.keys())), r.kEnd = S.k + Math.max(0, r.ends.indexOf(r.goal)), r.kEnd > S.k && (r.name = "Ayah " + S.step[S.k].words[0].a + " to " + S.step[r.kEnd].words[0].a, chips()), r.clean && !r.stopped) {
    if (r.kEnd >= S.step.length - 1) return stepDone();
    if (S.halt) return stepPause();
    live(run(verdict(r, "Next: ayah " + S.step[r.kEnd + 1].words[0].a + ". The reciter goes first."), bigStop(stepPause)));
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
  if (!r) return dock(run(el("p", { textContent: "Paused." }), ib("x", "Close", home), ib("go", "Keep going", () => again(stepListen), { className: "main" })));
  keepRec(r);
  let ok = r.clean && !r.stopped, last = (r.kEnd ?? S.k) >= S.step.length - 1, retry = ib("again", "Say it again", () => again(), { className: ok ? "" : "main" }), on = ib(last ? ok ? "ok" : "x" : "left", last ? ok ? "Finish" : "Close" : "Next ayah", last && !ok ? home : nextStep, { className: ok ? "main" : "" });
  dock(
    verdict(r, ok ? r.maybe.size ? "Tap an orange word if you said it right." : "Ready for the next one." : r.clean ? "Say it again, all the way to the end." : "Tap a red word to hear yourself."),
    bi(...last && !ok ? [] : [ib("x", "Close", home)], listenTo(() => r.miss.size || r.hints.size ? slipUrls(r) : [stepUrl()]), ...ok ? [on, retry] : [retry, on], heard(r))
  );
}
function stepDone() {
  clearInterval(S.timer), S.log = logFirst(S.range, S.slips);
  let n = S.step.length;
  S.streak = S.slips ? 0 : S.streak + 1, S.slips = 0;
  let big = el("b", { textContent: n > 1 ? "You did all " + n + " ayahs." : "Clean!" }), small = el("small"), box = el("div", { className: "verdict yes" }, big, small), over = () => {
    clearInterval(S.timer), S.k = 0, S.rounds = [], again(stepListen);
  };
  if (looping() && !S.halt) {
    let left = 3, tick = () => {
      S.hold || (small.textContent = "Starting over in " + left, left-- <= 0 && over());
    };
    live(run(box, ib("go", "Go now", over), bigStop(home))), tick(), S.timer = setInterval(tick, 1e3);
    return;
  }
  closeMic(), status(""), small.textContent = "Now try it without the reciter.", dock(box, bi(ib("x", "Close", home), ib("hear", "Hear it again", over), ib("mic", "My turn alone", () => {
    P.first = "0", paintBar(), S.step = null, S.rounds = [], S.streak = 0, again();
  }, { className: "main" })));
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
  return "Report: heard " + g.sec.toFixed(0) + "s, loudest " + Math.round(20 * Math.log10(g.peak + 1e-6)) + " dB, words show " + avg(g.late) + " ms late, thinking " + avg(g.think) + " ms, " + (g.lag / 1e3).toFixed(1) + "s behind at most, restarts " + (g.fresh || 0) + ". Suspected: " + (marks.join("; ") || "nothing") + mine(r) + ". Version 64.";
}
var heard = (r) => ib("list", "Mistakes", () => mistakes(r), { id: "mistakes" });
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
    let old = S.session, listen2 = S.step && !S.round;
    S.session = null, S.round && !S.round.done && S.rounds.pop(), old?.dispose(), closeMic(), again(listen2 ? stepListen : void 0);
  }]), ["Close", null, 1]]);
}
var p3 = (n) => String(n).padStart(3, "0"), url = (s, a) => "https://everyayah.com/data/" + P.reciter + "/" + p3(s) + p3(a) + ".mp3";
function timed(fn) {
  if (clock[P.reciter]?.now) return fn();
  let me = S;
  unlock(), times().then(() => S === me && !S?.mic && fn());
}
function around(r) {
  let by = /* @__PURE__ */ new Map(), all = ayahUrls(), keys = [...groups.keys()];
  if (!clock[P.reciter]?.now) return null;
  for (let i of [.../* @__PURE__ */ new Set([...r.miss.keys(), ...r.hints])].sort((x, y) => x - y)) {
    let w = r.words[i], id2 = w.s + ":" + w.a, n = groups.get(id2)?.list.length;
    if (!n) continue;
    let l = by.get(id2) || by.set(id2, []).get(id2), a = Math.max(0, w.w - 3), z = Math.min(n - 1, w.w + 1), e = l.at(-1);
    e && a <= e[1] + 1 ? e[1] = Math.max(e[1], z) : l.push([a, z]);
  }
  return [...by].flatMap(([id2, l]) => {
    let [u, g] = all[keys.indexOf(id2)];
    return l.map(([a, z]) => [u, g, a, z]);
  });
}
var slipUrls = (r) => {
  let few = around(r);
  if (few?.length) return few;
  let k = new Set([...r.miss.keys(), ...r.hints].map((i) => r.words[i].s + ":" + r.words[i].a)), all = ayahUrls();
  return !k.size && S.free && r.words.slice(0, r.reached).forEach((w) => k.add(w.s + ":" + w.a)), k.size ? all.filter((_, i) => k.has([...groups.keys()][i])) : all;
}, ayahUrls = () => [...groups].map(([k, g]) => {
  let [s, a] = k.split(":");
  return [url(s, a), g];
}), playing = null;
function hush() {
  audio.pause(), audio.removeAttribute("src"), audio.load();
}
audio.addEventListener("play", () => {
  !playing && !audio.src.startsWith("data:") && hush();
});
if (navigator.mediaSession) for (let [k, f] of [["play", () => {
  playing?.full ? hold(!1) : playing && audio.play().catch(() => {
  });
}], ["pause", () => {
  playing?.full ? hold(!0) : stopAudio();
}], ["stop", () => stopAudio()], ["nexttrack", () => hop(1)], ["previoustrack", () => hop(-1)]]) try {
  navigator.mediaSession.setActionHandler(k, f);
} catch {
}
audio.addEventListener("pause", () => setTimeout(() => {
  let q = playing;
  q?.full && !q.held && !q.cut && audio.paused && !audio.ended && audio.currentTime > 0 && (q.held = !0, playerAt());
}, 400));
function lockCard(w) {
  let m = navigator.mediaSession;
  if (!(!m || !window.MediaMetadata || !w))
    try {
      m.metadata = new MediaMetadata({ title: names[w.s - 1][0] + ", ayah " + w.a, artist: RECITERS.find(([v]) => v === P.reciter)[1], album: "Hifz Loop" }), m.playbackState = playing?.held ? "paused" : "playing";
    } catch {
    }
}
function stopAudio(keep) {
  if (!playing) return;
  let q = playing;
  playing = null, setTimeout(() => {
    corner();
  }, 0), clearInterval(q.tick), audio.onended = audio.onerror = audio.onloadedmetadata = audio.onseeked = null, audio.muted = !1, audio.volume = 1, keep === !0 ? audio.pause() : hush(), q.g?.classList.remove("playing"), q.box?.classList.remove("say"), q.b && (q.b.innerHTML = q.face, q.b.classList.remove("lit")), restCover();
}
var clock = {};
function times(who = P.reciter) {
  return clock[who] ??= fetch("data/times/" + who + ".json?v=64").then((r) => {
    if (!r.ok) throw new Error(r.status);
    return r.json();
  }).then(([gap, len]) => {
    let from = new Float32Array(gap.length), to = new Float32Array(gap.length), t = 0;
    for (let i = 0; i < gap.length; i++)
      (!i || flat[i - 1].end) && (t = 0), from[i] = t += gap[i] * 10, to[i] = t += len[i] * 10;
    return clock[who].now = { from, to };
  }).catch(() => (delete clock[who], null));
}
var raw = /* @__PURE__ */ new Map(), clips = /* @__PURE__ */ new Map(), noClip = !1, making = /* @__PURE__ */ new Map(), skips = /* @__PURE__ */ new Map();
function clip(src, from, to) {
  let key = src + "|" + from + "|" + to;
  return making.has(key) || making.set(key, clip1(key, src, from, to).finally(() => making.delete(key))), making.get(key);
}
var edges = (T, at, n, x, z) => [x ? Math.max(T.to[at + x - 1], T.from[at + x] - 60) : 0, z !== void 0 && z < n - 1 ? Math.min(T.to[at + z] + 140, Math.max(T.to[at + z], T.from[at + z + 1] - 20)) : 1 / 0];
async function clip1(key, src, from, to) {
  if (clips.has(key)) return clips.get(key);
  if (noClip) return null;
  try {
    if (!raw.has(src)) {
      let res = await fetch(src, { signal: AbortSignal.timeout(8e3) });
      if (!res.ok) return null;
      let d2 = await new OfflineAudioContext(1, 1, 22050).decodeAudioData(await res.arrayBuffer());
      raw.size > 5 && raw.delete(raw.keys().next().value), raw.set(src, d2);
    }
    let d = raw.get(src), R = d.sampleRate, hush1 = from ? 0 : silence(d.getChannelData(0), R), s0 = Math.floor((from + hush1) * R / 1e3), out = d.getChannelData(0).slice(s0, to === 1 / 0 ? void 0 : Math.ceil(to * R / 1e3)), n = out.length;
    if (!n) return null;
    let soft = (ms, f) => {
      let k = Math.min(n >> 1, Math.round(ms * R / 1e3));
      for (let i = 0; i < k; i++) f(i, (1 - Math.cos(Math.PI * i / k)) / 2);
    };
    s0 && soft(40, (i, v) => {
      out[i] *= v;
    }), to !== 1 / 0 && soft(FADE, (i, v) => {
      out[n - 1 - i] *= v;
    });
    let url2 = L.wav([Int16Array.from(out, (v) => Math.max(-1, Math.min(1, v)) * 32767)], R);
    if (clips.size > 11) {
      let [k, u] = clips.entries().next().value;
      clips.delete(k), URL.revokeObjectURL(u);
    }
    return clips.set(key, url2), skips.set(url2, hush1), url2;
  } catch (e) {
    return e.name !== "TimeoutError" && (noClip = !0), null;
  }
}
var FADE = 220;
function silence(x, R) {
  let n = Math.round(R / 100), most = Math.min(x.length, R * 3), top = 0;
  for (let i = 0; i < x.length; i += 7) top = Math.max(top, Math.abs(x[i]));
  for (let i = 0; i < most; i += n) {
    let p = 0;
    for (let k = i; k < i + n && k < most; k++) p = Math.max(p, Math.abs(x[k]));
    if (p > Math.max(4e-3, top * 0.03)) return Math.max(0, i / R * 1e3 - 100);
  }
  return 0;
}
var ahead = /* @__PURE__ */ new Map(), started = !1;
audio.addEventListener("playing", () => {
  started = !0;
});
async function load(r, e) {
  if (e.all = +r.headers.get("content-length") || 0, e.t = performance.now(), !r.body || !e.all) return r.arrayBuffer();
  let rd = r.body.getReader(), parts = [];
  for (; ; ) {
    let { done, value } = await rd.read();
    if (done) break;
    parts.push(value), e.got += value.length;
  }
  return new Blob(parts).arrayBuffer();
}
async function nearly(src, e, silence2) {
  let t0 = performance.now(), most = 300 + Math.max(0, silence2 - 180);
  for (; ; ) {
    let t = performance.now(), ms = e.got ? (e.all - e.got) * Math.max(1, t - e.t) / e.got : 0;
    if (e.u || ahead.get(src) !== e) return;
    if (t - t0 + ms > most || !e.all && t - t0 > 200) {
      ahead.delete(src), e.stop.abort();
      return;
    }
    await Promise.race([e.p, new Promise((r) => setTimeout(r, 40))]);
  }
}
async function readyPage() {
  let p = P.page, l = ayahUrls();
  if (await fetchAhead(l[0]?.[0]), !(P.page !== p || playing)) {
    await fetchAhead(l[1]?.[0]);
    for (let k of [p, p - 2]) {
      let w = flat[pageWord[k]];
      w && P.page === p && !playing && await fetchAhead(url(w.s, w.a));
    }
  }
}
async function quiet(buf) {
  try {
    let d = new Uint8Array(buf), i = 0;
    d[0] === 73 && d[1] === 68 && d[2] === 51 && (i = 10 + (d[6] << 21 | d[7] << 14 | d[8] << 7 | d[9]));
    let frame = (i2) => {
      if (d[i2] !== 255 || (d[i2 + 1] & 230) !== 226) return null;
      let v = d[i2 + 1] >> 3 & 3, b = d[i2 + 2] >> 4, h = d[i2 + 2] >> 2 & 3;
      if (v === 1 || h === 3 || !b || b === 15) return null;
      let one = v === 3, rate = [44100, 48e3, 32e3][h] / (one ? 1 : v === 2 ? 2 : 4), kb = (one ? [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320] : [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160])[b];
      return [Math.floor((one ? 144e3 : 72e3) * kb / rate) + (d[i2 + 2] >> 1 & 1), (one ? 1152 : 576) / rate * 1e3];
    }, at = [], t = 0;
    for (let j = i; t < 3e3; ) {
      let f = frame(j);
      if (!f || j + f[0] > d.length) break;
      at.push([j, t]), j += f[0], t += f[1];
    }
    if (at.length < 20) return [0, 0];
    let a = await new OfflineAudioContext(1, 1, 22050).decodeAudioData(buf.slice(i, at.at(-1)[0])), x = a.getChannelData(0), n = Math.round(a.sampleRate / 100), loud = [], top = 0;
    for (let k = 0; k + n <= x.length; k += n) {
      let m = 0;
      for (let q = k; q < k + n; q++) m += x[q] * x[q];
      loud.push(m = Math.sqrt(m / n)), top = Math.max(top, m);
    }
    if (top < 0.01) return [0, 0];
    let on = loud.findIndex((m) => m > Math.max(15e-4, top * 0.02)) * 10 - 180;
    return on < 100 ? [0, 0] : at.findLast(([, t2]) => t2 <= on);
  } catch {
    return [0, 0];
  }
}
function fetchAhead(src) {
  if (!src || !src.startsWith("https:")) return;
  if (ahead.has(src)) return ahead.get(src).p;
  let e = { u: null, off: 0, got: 0, all: 0, stop: new AbortController() };
  return ahead.set(src, e), e.p = fetch(src, { signal: e.stop.signal, cache: "force-cache" }).then((r) => {
    if (!r.ok) throw new Error(r.status);
    return load(r, e);
  }).then(async (x) => {
    let [at, off] = await quiet(x);
    ahead.get(src) === e && (e.off = off, e.u = URL.createObjectURL(new Blob([at ? x.slice(at) : x], { type: "audio/mpeg" })));
  }).catch(() => {
    ahead.get(src) === e && ahead.delete(src);
  });
  for (let [k, o] of ahead) {
    if (ahead.size <= 14) break;
    k === src || o.u && audio.src === o.u || (ahead.delete(k), o.u && URL.revokeObjectURL(o.u));
  }
}
function play(list2, b, done, each, full) {
  let same = b && playing && playing.b === b;
  if (stopAudio(), same) return;
  resting() && spans.forEach((s) => s.classList.remove("hid")), strayed = strayed && !!full && scrolly();
  let i = 0, q = playing = { b, face: b?.innerHTML, full, list: list2, jump: (n) => {
    i = n, go(!0);
  } };
  full === !0 && (REP.n = 0, REP.c = 1), awake(), corner(), b?.classList.contains("ib") && (face(b, "stop", "Stop"), b.classList.add("lit"));
  let who = P.reciter;
  times(who);
  let go = async (hopped) => {
    if (playing !== q) return;
    let turn2 = q.turn = (q.turn || 0) + 1;
    if (q.held) {
      q.after = () => go(hopped);
      return;
    }
    if (q.on = q.cut = !1, audio.volume = 1, clearInterval(q.tick), q.g?.classList.remove("playing"), q.box?.classList.remove("say"), q.box = null, full === !0 && hopped !== !0 && i > 0 && REP.n && (REP.c < REP.n ? (REP.c++, i--, list2[i] = list2[i].slice(0, 2)) : (REP.n = 0, REP.c = 1)), i >= list2.length) {
      stopAudio(!0), done?.(), playing || hush();
      return;
    }
    let [src, g, a, z] = list2[i];
    each?.(i), i++;
    let next = list2.slice(i, i + 2), more = () => {
      for (let x of next) x[2] === void 0 && fetchAhead(x[0]);
    };
    ahead.get(src)?.u ? more() : audio.addEventListener("playing", more, { once: !0 }), q.g = g, playerAt();
    let T = () => clock[who]?.now, at = g?.at, n = g?.list.length;
    g && !T() && g.classList.add("playing"), g && keepInView(g.list[a ?? 0]);
    let [from, to] = T() ? edges(T(), at, n, a, z) : [0, 1 / 0];
    audio.onloadedmetadata = audio.onseeked = null;
    let ready = !from, off = 0, u = null;
    if (!(g && (from || to !== 1 / 0) && (i === 1 && !noClip && (audio.onended = null, unlock()), u = await clip(src, from, to), playing !== q || q.turn !== turn2))) {
      if (u)
        ready = !0, off = from + (skips.get(u) || 0), q.src = null, audio.muted = !1, audio.onended = () => {
          clearInterval(q.tick), q.box?.classList.remove("say"), setTimeout(() => q.turn === turn2 && go(), document.hidden ? 0 : 450);
        }, audio.src = u;
      else {
        audio.onended = () => go();
        let seek = () => {
          audio.onseeked = () => {
            audio.onseeked = null, audio.muted = !1, ready = !0;
          }, audio.currentTime = Math.max(0, from - off) / 1e3;
        };
        if (audio.muted = !!from, q.src === src && audio.readyState >= 1)
          off = q.off, from ? seek() : audio.currentTime = 0;
        else {
          let e = ahead.get(src);
          if (e && !e.u && started && (await nearly(src, e, g && T() ? T().from[at] : 0), playing !== q || q.turn !== turn2))
            return;
          q.src = src, from && (audio.onloadedmetadata = seek);
          let e2 = ahead.get(src);
          off = q.off = e2?.u ? e2.off : 0, audio.src = e2?.u || src;
        }
      }
      q.held ? q.after = () => audio.play().catch(() => {
      }) : audio.play().catch((e) => {
        e.name !== "AbortError" && fail();
      }), g && (q.tick = setInterval(() => {
        let t = audio.currentTime * 1e3 + off, c = T();
        if (playing !== q || !c || !ready) return;
        if (!u && to - t < FADE && (audio.volume = Math.max(0, Math.min(1, (to - t) / FADE))), !u && t >= to) {
          clearInterval(q.tick), q.cut = !0, audio.pause(), q.box?.classList.remove("say"), setTimeout(() => q.turn === turn2 && go(), document.hidden ? 0 : 450);
          return;
        }
        let k = a ?? 0;
        for (; k + 1 < n && c.from[at + k + 1] <= t + 40; ) k++;
        let box = t + 40 < c.from[at + (a ?? 0)] ? null : g.list[k];
        box !== q.box && (g.classList.remove("playing"), q.box?.classList.remove("say"), q.box = box, box && (box.classList.add("say"), keepInView(box)));
      }, 45));
    }
  }, fail = () => {
    playing === q && (stopAudio(), status("Couldn't play the sound. Check your internet."));
  };
  audio.onended = null, audio.onerror = fail, go();
}
var REPS = [1, 2, 3, 5, 10];
function partStart(r) {
  let pg = pageOf(r.from.surah, r.from.ayah);
  P.page !== pg && (P.page = pg);
  let p = pageRange(pg);
  open("mic", p), paintBar(), times();
  let find = (x) => S.words.findIndex((w) => w.s === x.surah && w.a === x.ayah), lo = find(r.from), z = find(r.to), hi = z < 0 ? S.words.length - 1 : ayahSpan(z, z)[1];
  S.part = { list: cut(lo, hi), x: 0, y: 0, tip: null, all: [lo, hi], rest: z < 0 ? { from: ayahOf(flat[pageWord[pg]]), to: r.to } : null }, partDock(), follow(lo, { base: 0 });
}
function partTap(i) {
  let p = S.part;
  if (S.round = S.view = null, !p.own) {
    let k = p.list.findIndex(([a, b]) => i >= a && i <= b);
    k >= 0 && partGo(k, k);
    return;
  }
  let [lo, hi] = ayahSpan(p.list[0][0], p.list[0][0]);
  if (!(i < lo || i > hi)) {
    if (stopAudio(), p.tip === null) {
      p.list = [[lo, hi]], p.picked = !1, partDock(), spans.forEach((s, k) => {
        k >= lo && k <= hi && (s.className = "w mid");
      }), p.tip = i, spans[i].className = "w tip", $("psay").textContent = "Now tap the last word.", ["hear", "reps", "myturn"].forEach((k) => {
        $(k).disabled = !0;
      });
      return;
    }
    p.list = [[p.tip, i].sort((x, y) => x - y)], p.tip = null, p.picked = !0, partDock();
  }
}
function partMode(own) {
  let p = S.part, c = p.list[p.x][0], [lo, hi] = own ? ayahSpan(c, c) : p.all, l = own ? [[lo, hi]] : cut(lo, hi), k = own ? 0 : Math.max(0, l.findIndex(([x, y]) => c >= x && c <= y));
  stopAudio(), S.round = S.view = null, Object.assign(p, { own, picked: !1, tip: null, x: k, y: k, list: l }), partDock(), follow(l[k][0], { base: 0 });
}
var ayahSpan = (a, b) => {
  for (; a > 0 && S.words[a].w !== 1; ) a--;
  for (; b + 1 < S.words.length && S.words[b + 1].w !== 1; ) b++;
  return [a, b];
};
function cut(lo, hi) {
  if (hi < lo) return [];
  let out = [], a = lo, base = wordAt(S.words[0].s, S.words[0].a);
  for (let i = lo; i <= hi; i++) if (i === hi || flat[base + i].stop || flat[base + i].end) {
    let n = i - a + 1, k = Math.ceil(n / 16);
    if (n < 3 && out.length && S.words[a].w !== 1) out.at(-1)[1] = i;
    else for (let j = 0; j < k; j++) out.push([a + Math.round(n * j / k), a + Math.round(n * (j + 1) / k) - 1]);
    a = i + 1;
  }
  return out;
}
var joined = (p) => !p.own && p.list.length > 1 && p.x === 0 && p.y === p.list.length - 1, partName = () => {
  let p = S.part, n = p.list.length;
  return joined(p) ? rangeName({ from: ayahOf(S.words[p.list[0][0]]), to: ayahOf(S.words[p.list[n - 1][1]]) }) + ", all of it" : where(S.words[p.list[p.x][0]]) + (p.own ? p.picked ? ", your piece" : "" : n > 1 ? ", piece " + (p.x + 1) + " of " + n : "");
};
function partPaint() {
  let p = S.part, a = p.list[p.x][0], b = p.list[p.y][1], [lo, hi] = ayahSpan(a, a);
  return spans.forEach((s, i) => {
    s.className = "w" + (i >= a && i <= b ? "" : i >= lo && i <= hi ? " mid" : " dim");
  }), [a, b];
}
function partGo(x, y) {
  let p = S.part;
  stopAudio(), p.mem = !1, p.tip = null, p.x = x, p.y = y, S.round = S.view = null, partDock(), follow(p.list[x][0], { base: 0 });
}
function partDock(r) {
  let p = S.part, n = p.list.length;
  stopAudio(), closeMic(), r ? keepRec(r) : partPaint(), P.reps ??= 3, status(partName());
  let b = ib("hear", "Listen", () => partHear(b), { id: "hear" }), rep = el("button", { className: "ib rep", id: "reps", ariaLabel: "How many times the reciter repeats", onclick: () => {
    P.reps = REPS[(REPS.indexOf(P.reps) + 1) % REPS.length], save(), rep.firstChild.textContent = P.reps + "\xD7";
  } }, el("b", { textContent: P.reps + "\xD7" }), el("small", { textContent: "Repeat" }));
  live(
    ...r ? [verdict(r, r.maybe.size ? "Tap an orange word if you said it right." : r.clean && !r.stopped ? joined(p) ? "You said all of it from memory." : p.y < n - 1 ? "Press Next when you're ready." : n > 1 && !p.own ? "Now put it all together." : "" : r.stopped && r.clean ? "Say this piece to the end." : "Tap a red word to hear yourself.")] : [],
    el("div", { className: "tabs seg" }, ...[["At the stop signs", !1], ["My own piece", !0]].map(([t, own]) => el("button", { className: !!p.own === own ? "on" : "", textContent: t, onclick: () => partMode(own) }))),
    ...r ? [] : [el("p", { id: "psay", textContent: p.own ? p.picked ? "That's your piece. Tap a new first word to change it." : "Tap the first word of your piece." : joined(p) ? "Now say all of it from memory." : n > 1 ? "Tap another piece to move to it." : "This ayah is one piece." })],
    bi(ib("x", "Close", home), b, rep, ib("mic", "My turn", partTurn, { className: "main", id: "myturn" }), ...p.own || n < 2 && !p.rest ? [] : [n > 1 && p.y >= n - 1 && !joined(p) ? ib("right", "All of it", () => partGo(0, n - 1), { id: "nextpart" }) : ib("right", p.y >= n - 1 && p.rest ? "Next page" : "Next", () => p.y >= n - 1 ? partStart(p.rest) : partGo(p.y + 1, p.y + 1), { id: "nextpart", disabled: p.y >= n - 1 && !p.rest })])
  );
}
async function partHear(b) {
  let me = S, p = S.part;
  if (playing) return stopAudio();
  if (!clock[P.reciter]?.now) {
    unlock(), status("Getting the reciter ready\u2026");
    let ok = await times();
    if (S !== me || !p.list || S.mic) return;
    if (status(partName()), !ok) return status("Couldn't load the reciter's timing. Check your internet.");
  }
  let [a, z] = partPaint(), one = [];
  S.round = S.view = null;
  for (let i = a; i <= z; ) {
    let w = S.words[i], g = groups.get(w.s + ":" + w.a), last = Math.min(z, i + g.list.length - w.w);
    one.push([url(w.s, w.a), g, w.w - 1, last - i + w.w - 1]), i = last + 1;
  }
  let list2 = Array.from({ length: P.reps }, () => one).flat();
  play(list2, b, () => S === me && status(partName()), (i) => status(partName() + (P.reps > 1 ? ". Playing " + (Math.floor(i / one.length) + 1) + " of " + P.reps : "")));
}
async function partTurn() {
  RV && (P.hide = "1");
  let me = S;
  stopAudio();
  let mic;
  try {
    mic = await0().openMic(P.mic);
  } catch (e) {
    return micFail(e);
  }
  if (S.mic = mic, S.engine) {
    try {
      await mic.ready;
    } catch (e) {
      return home(), micFail(e);
    }
    if (S !== me) return;
  } else if (!await getReady(S)) return;
  S.part.mem = joined(S.part);
  let [a, z] = partPaint(), words = S.words.slice(a, z + 1);
  S.from = { words, off: a, range: { from: ayahOf(words[0]), to: ayahOf(words.at(-1)) }, ends: [words.length - 1] }, newRound();
}
function partReview(r) {
  if (S.from = null, S.part.mem = !1, r.cur >= 0 && paintAll(r), r.cur < 0)
    return S.rounds.pop(), S.round = null, partDock(), status("I didn't hear this part. Try again.");
  r.graded = !0, S.view = r, partDock(r), r.miss.size && follow(Math.min(...r.miss.keys()));
}
var picked = null, aiming = !1, inking = !1;
function aim(on) {
  aiming !== on && (aiming = on, document.body.classList.toggle("aiming", on), paintBar());
}
function partsPick() {
  if (picked && picked.a === picked.b) {
    let o = ayahOf(picked.a);
    return shutPick(), partStart({ from: o, to: o });
  }
  if (shutPick(), shutDrop(), aiming) return aim(!1);
  (!resting() || playing) && (stopAudio(), home()), aim(!0);
}
var akey = (w) => w.s * 1e3 + w.a, pickedRange = () => ({ from: ayahOf(picked.a), to: ayahOf(picked.b) });
function shutPick() {
  inking = !1, picked && (picked = null, document.body.classList.remove("picking"), stopAudio(), $("sheet").hidden = !0, document.querySelectorAll("#mushaf .sel").forEach((s) => s.classList.remove("sel")));
}
function pick(t, fresh) {
  let wordsIn = (x) => [...x.querySelectorAll(".w,.o")], sp = t.closest(".w,.o");
  if (!sp) return;
  let side = sp.closest(".nb");
  if (side) {
    let k2 = wordsIn(side).indexOf(sp);
    playing && stopAudio(), rollTo(+side.dataset.p, 0), sp = wordsIn(inUse())[k2];
  }
  let w = flat[pageWord[P.page - 1] + wordsIn(inUse()).indexOf(sp)];
  if (!w) return;
  if (stopAudio(), shutDrop(), aiming)
    return aim(!1), partStart({ from: ayahOf(w), to: ayahOf(w) });
  let k = flat[wordAt(w.s, w.a)];
  if (MORE)
    return akey(k) < akey(MORE.a) ? toast("Your lesson starts at ayah " + MORE.a.a) : (picked = { a: MORE.a, b: k }, drawPick());
  picked = !picked || fresh ? { a: k, b: k } : akey(k) < akey(picked.a) ? { a: k, b: picked.b } : { a: picked.a, b: k }, fetchAhead(url(picked.a.s, picked.a.a)), drawPick();
  let d = $("sheet").getBoundingClientRect().top - 12, y = sp.getBoundingClientRect();
  y.bottom > d && sp.isConnected && scrollBy({ top: y.bottom - d, behavior: calm.matches ? "instant" : "smooth" });
}
function drawPick() {
  let { a, b } = picked, one = a === b, r = pickedRange(), at = pageWord[P.page - 1], sh = $("sheet"), tile = (icon, label, note, fn, id2) => {
    let x = el("button", { id: id2, onclick: fn });
    return x.innerHTML = svg(icon) + "<b></b><small></small>", x.querySelector("b").textContent = label, x.querySelector("small").textContent = note, x;
  }, on = /* @__PURE__ */ new Set();
  inUse()?.querySelectorAll(".w,.o").forEach((s, k) => {
    let x = akey(flat[at + k]);
    x >= akey(a) && x <= akey(b) && on.add(s);
  });
  for (let ln of inUse()?.querySelectorAll(".ln") || []) {
    let L2 = ln.getBoundingClientRect(), r2 = [...ln.children].filter((x) => on.has(x) || x.classList.contains("n") && on.has(x.previousElementSibling)).map((x) => x.getBoundingClientRect());
    ln.classList.toggle("sel", r2.length > 0), r2.length && (ln.style.setProperty("--a", ((Math.min(...r2.map((x) => x.left)) - L2.left) / L2.width * 100).toFixed(2) + "%"), ln.style.setProperty("--b", ((L2.right - Math.max(...r2.map((x) => x.right))) / L2.width * 100).toFixed(2) + "%"));
  }
  if (MORE) {
    let n = flat[wordAt(b.s, b.a) + groupLen(b)];
    sh.replaceChildren(el("div", { className: "dh" }, el("span", {}, "You finished " + rangeName(r), el("small", { textContent: "Tap the last ayah you finished" }), el("small", { id: "mnext", textContent: n ? "Next lesson starts at " + (n.s !== b.s ? names[n.s - 1][0] + " " : "ayah ") + n.a : "That is the end of the mushaf" }))), el("div", { className: "acts duo" }, btn2("Back", () => moreEnd(!1)), btn2("Save", () => moreEnd(!0), 1))), sh.hidden = !1, document.body.classList.add("picking");
    return;
  }
  let round = (icon, label, on2, fn, id2) => {
    let x = el("button", { id: id2, className: "rd" + (on2 ? " lit1" : ""), ariaLabel: label, title: label, onclick: fn });
    return x.innerHTML = svg(icon), x.setAttribute("aria-pressed", on2), x;
  }, ws = ayahsIn(r), bubble = el("div", { className: "strip", hidden: !inking }, ...Object.entries(COLORS).map(([c, name]) => {
    let on2 = ws.every((w) => db.hl?.[hk(w)] === c), x = el("button", { className: "hc-" + c + (on2 ? " on" : ""), ariaLabel: name, onclick: () => {
      setHl(ws, on2 ? null : c), shutPick();
    } });
    return x.setAttribute("aria-pressed", on2), x;
  })), pen = round("hl", "Highlight", inking, () => {
    inking = !inking, bubble.hidden = !inking, pen.classList.toggle("lit1", inking), pen.setAttribute("aria-pressed", inking);
  }, "pickhl");
  sh.replaceChildren(
    el("div", { className: "dh" }, el("span", {}, rangeName(r), el("small", { textContent: "Tap another ayah to " + (one ? "select a range" : "change it") })), el("button", { className: "x", ariaLabel: "Close", textContent: "\u2715", onclick: shutPick })),
    el(
      "div",
      { className: "acts" },
      tile("hear", "Listen", one ? "from here on" : "only these", () => listen(), "pickhear"),
      tile("parts", "Parts", "in pieces", () => {
        shutPick(), partStart(r);
      }, "pickparts"),
      tile("focus", "Focus", one ? "stay on this" : "stay on it", () => setFocus(r), "pickfocus"),
      round("saved", "Bookmark", markAt(a) >= 0, () => {
        let on2 = flipMark(a);
        shutPick(), toast(on2 ? "Bookmarked. It's in Menu, Saved" : "Bookmark removed");
      }, "pickmark"),
      pen
    ),
    bubble,
    ...kOn() && wordAt(b.s, b.a) >= wi(db.khatma.at) ? [el("button", { className: "kh1", id: "pickread", textContent: "Khatma: I read to ayah " + b.a, onclick: () => {
      shutPick(), kRead({ s: b.s, a: b.a });
    } })] : []
  ), sh.hidden = !1, document.body.classList.add("picking");
}
document.addEventListener("pointerdown", (e) => {
  aiming && e.target.closest("#start,#listen,#bMenu,#rounds") && aim(!1);
});
var lastTap = 0, foldTap = !1;
document.addEventListener("pointerdown", () => {
  foldTap = !!dropFor;
}, !0);
function nearWord(e) {
  let t = e.target.closest(".w,.o");
  if (t) return t;
  let ln = e.target.closest(".ln");
  if (!ln) return null;
  let best = null, d = 9;
  for (let w of ln.querySelectorAll(".w,.o:not(.n)")) {
    let b = w.getBoundingClientRect(), x = Math.max(b.left - e.clientX, e.clientX - b.right, 0);
    x < d && (d = x, best = w);
  }
  return best;
}
var held = !1;
{
  let m = $("mushaf"), t = 0, x = 0, y = 0, off = () => {
    clearTimeout(t), t = 0;
  };
  m.addEventListener("pointerdown", (e) => {
    if (off(), held = !1, !e.isPrimary || e.button || !resting() || RV || busy() || S?.round || aiming) return;
    x = e.clientX, y = e.clientY;
    let w = nearWord(e);
    w && (t = setTimeout(() => {
      if (t = 0, !(!resting() || busy() || !w.isConnected)) {
        held = !0, stopSwipe(), isBare() && clean(!1), pick(w, !0);
        try {
          navigator.vibrate?.(15);
        } catch {
        }
      }
    }, 450));
  }), m.addEventListener("pointermove", (e) => {
    t && Math.hypot(e.clientX - x, e.clientY - y) > 9 && off();
  });
  for (let k of ["pointerup", "pointercancel", "pointerleave"]) m.addEventListener(k, off);
  addEventListener("scroll", off, { passive: !0 }), m.addEventListener("contextmenu", (e) => e.preventDefault());
}
var stopSwipe = () => {
};
$("mushaf").addEventListener("click", (e) => {
  if (held) {
    held = !1;
    return;
  }
  if (S?.part && !S.mic) {
    let t = e.target.closest(".w"), i2 = t ? +t.dataset.i : -1, p = S.part;
    if (!S.round || S.round.done && t && (i2 < p.list[p.x][0] || i2 > p.list[p.y][1])) {
      t && partTap(i2);
      return;
    }
  }
  if (playing && resting())
    return document.body.classList.contains("hear") ? document.body.classList.remove("hear") : clean(!isBare());
  if (!S?.round && resting() && !busy()) {
    if (RV && !aiming)
      return foldTap ? void 0 : $("pop").hidden ? clean(!isBare()) : shutPop();
    if (foldTap) return;
    let t = nearWord(e);
    return picked || aiming ? t ? pick(t) : void 0 : clean(!isBare());
  }
  if (!S?.round) return;
  if (!S.round.done) {
    let now = Date.now();
    now - lastTap < 380 ? (lastTap = 0, giveHint()) : lastTap = now;
    return;
  }
  let sp = nearWord(e);
  if (!sp?.classList.contains("w")) return;
  let r = S.view || S.round, i = +sp.dataset.i - r.base;
  !r.words[i] || SP && !r.miss.has(i) && !r.maybe.has(i) || (S.timer && pause(), slip(r, i));
});
function fix(r, i) {
  paint(r, i), !RV && !S.test && !S.part && covers() && !S.step && !S.free && !r.base && r === S.round && !r.stopped && (S.log = logRound(S.range, r.clean, r.miss.size + r.hints.size)), S.view = r, refresh(r), r === S.round && pause();
}
var MARK = { a: "\u064E", i: "\u0650", u: "\u064F" }, LONG = { \u0101: "\u064E\u0627", \u012B: "\u0650\u064A", \u016B: "\u064F\u0648" }, SAME = { \u026B: "\u0644", \u0280: "\u0631", \u014B: "\u0646", \u0271: "\u0645", Q: "\u0642", T: "\u0637", B: "\u0628", J: "\u062C", D: "\u062F" };
function spell(t) {
  let out = "", c = [...t || ""].filter((x) => x !== "\xA7"), vowel = (x) => MARK[x] || LONG[x];
  for (let k = 0; k < c.length; k++) {
    let x = c[k];
    if (vowel(x)) {
      out += vowel(x);
      continue;
    }
    let l = SAME[x] || x, n = c[k + 1];
    out += l, n && !vowel(n) && (SAME[n] || n) === l ? (out += "\u0651", k++) : n && !vowel(n) && (out += "\u0652");
  }
  return out;
}
function nearSpell(word, a, b) {
  let x = [...a || ""], y = [...b || ""];
  if (!x.length || x.length !== y.length) return null;
  let d = x.map((_, k) => k).filter((k) => x[k] !== y[k]);
  if (d.length !== 1 || !MARK[x[d[0]]] || !MARK[y[d[0]]]) return null;
  let v = x[d[0]], nth = x.slice(0, d[0] + 1).filter((c) => c === v).length, n = 0, out = "";
  for (let c of word) out += c === MARK[v] && ++n === nth ? MARK[y[d[0]]] : c;
  return n === x.filter((c) => c === v).length ? out : null;
}
var SP = null, slipsOf = (r) => [.../* @__PURE__ */ new Set([...r.miss.keys(), ...r.maybe.keys()])].filter((i) => !r.ok?.has(i)).sort((a, b) => a - b);
function shutSlip() {
  SP && (SP = null, $("slip").hidden = !0, document.body.classList.remove("slipping"), document.querySelectorAll("#mushaf .asked").forEach((x) => x.classList.remove("asked")));
}
function slip(r, i) {
  let w = r.words[i], why = r.miss.get(i) ?? r.maybe.get(i), sure = r.miss.has(i), all = slipsOf(r), k = all.indexOf(i), red = (t, c = "r") => el("span", { className: c, textContent: t }), side = (j) => r.words[j]?.s === w.s && r.words[j]?.a === w.a ? r.words[j].text : "", e = [...r.events.values()].filter((x) => r.idx(x.location) === i && x.errorClass === why).at(-1), said = null, alone = !1, title = "Did you miss this word?";
  if (fixed(r, i)) title = r.strays.has(i) ? "You read " + names[r.strays.get(i).surah - 1][0] + " " + r.strays.get(i).ayah + ", then fixed it" : "You slipped, then fixed it";
  else if (why === "self") title = "You marked this one";
  else if (why === "omitted_word" || why === "skipped_passage")
    title = "Missed word", said = [red("left out", "gone")];
  else if (why === "off") {
    let q = r.strays.get(i);
    if (title = q ? "You read " + names[q.surah - 1][0] + " " + q.ayah : "Different words", q) {
      let k2 = wordAt(q.surah, q.ayah) + q.word - 1;
      alone = !0, said = [red(flat.slice(k2, k2 + 4).map((x) => x.text).join(" "))];
    } else said = [red("something else", "gone")];
  } else if (why === "added_word")
    title = "Extra word", said = [e?.observed ? red(spell(e.observed)) : red("extra word", "gone"), " " + w.text];
  else if (why === "missing_shadda")
    title = "Light shadda", said = [red(w.text.replace("\u0651", ""))];
  else if (why === "unclear")
    title = "Not clear", said = [red("not clear", "gone")];
  else if (why) {
    let t = nearSpell(w.text, e?.expected, e?.observed) || spell(e?.observed);
    title = VOWEL.has(why) ? "Wrong vowel" : "Wrong word", said = [t ? red(t) : red("not clear", "gone")];
  }
  why && !sure && (title += "?");
  let line = (mid, only) => el("div", { className: "ar", lang: "ar", dir: "rtl" }, ...only ? mid : [side(i - 1) + " ", ...mid, " " + side(i + 1)]), mine2 = r === S.round && S.chunks?.length && r.t.size ? ib("go", "You", () => {
    let [a, b] = r.clip(i), out = [], n = 0;
    for (let c of S.chunks) {
      let ms = n / 16;
      ms + c.length / 16 > a && ms < b && out.push(c), n += c.length;
    }
    out.length && (S.clip && URL.revokeObjectURL(S.clip), play([[S.clip = L.wav(out)]], mine2));
  }, { id: "spme" }) : null, his = ib("go", "Reciter", () => {
    let g = groups.get(w.s + ":" + w.a), u = url(w.s, w.a);
    playing?.b === his ? stopAudio() : timed(() => play([clock[P.reciter]?.now && g ? [u, g, Math.max(0, w.w - 3), Math.min(g.list.length - 1, w.w + 1)] : [u, g]], his));
  }, { id: "sphis" }), go = (d) => {
    let n = all[k + d];
    stopAudio(), n !== void 0 && slip(r, n);
  }, answer = (ok) => {
    stopAudio();
    let next = k < 0 ? void 0 : all[k + 1] ?? all.find((x) => x !== i);
    (r.ok ??= /* @__PURE__ */ new Set()).add(i), ok ? r.clear(i) : sure || (r.st[i] === "hid" && (r.st[i] = "show"), r.maybe.delete(i), r.mark(i, "self")), fix(r, i), next === void 0 ? shutSlip() : slip(r, next);
  };
  $("slip").replaceChildren(
    el("div", { className: "hd" }, el("span", {}, el("b", { textContent: title }), el("small", { textContent: names[w.s - 1][0] + " " + w.a + (k >= 0 && all.length > 1 ? " \xB7 " + (k + 1) + " of " + all.length : "") })), ib("x", "Close", () => {
      stopAudio(), shutSlip();
    }, { className: "cl", id: "spx" })),
    ...said || mine2 ? [el("div", { className: "rw2" }, el("div", {}, el("small", { textContent: "You said" }), line(said || [w.text], alone)), mine2 || "")] : [],
    el("div", { className: "rw2" }, el("div", {}, el("small", { textContent: "Correct" }), line([red(w.text, "gw")])), his),
    el("div", { className: "two" }, ib("left", "Back", () => go(-1), { className: "ar2", id: "spback", disabled: k <= 0 }), el("button", { id: "spok", textContent: "I said it right", onclick: () => answer(!0) }), el("button", { className: "m", id: "spno", textContent: "My mistake", onclick: () => answer(!1) }), ib("right", "Next", () => go(1), { className: "ar2", id: "spnext", disabled: k < 0 || k >= all.length - 1 }))
  ), SP = { r, i }, times(), fetchAhead(url(w.s, w.a)), $("slip").hidden = !1, document.body.classList.add("slipping"), document.querySelectorAll("#mushaf .asked").forEach((x) => x.classList.remove("asked"));
  let sp = spans[i + r.base];
  sp?.classList.add("asked"), showPage(sp?.closest(".pg")), document.documentElement.style.setProperty("--sp", $("slip").offsetHeight + "px"), requestAnimationFrame(() => {
    if (!SP || !sp) return;
    let b = sp.getBoundingClientRect(), lo = $("slip").getBoundingClientRect().top, hi = $("bar").getBoundingClientRect().bottom;
    (b.bottom > lo - 14 || b.top < hi + 8) && scrollBy({ top: b.top - (hi + (lo - hi) * 0.45), behavior: calm.matches ? "instant" : "smooth" });
  });
}
function slipsNow(r) {
  if (S?.round !== r || S.test || S.part || S.step || RV?.fix || !$("veil").hidden) return;
  let a = slipsOf(r);
  a.length && slip(r, a[0]);
}
var RV = null, PILES = ["new", "recent", "old"], TITLE = { new: "New", recent: "Recent", old: "Old" }, rev = () => db.rev, startOf = (p) => pageOf(flat[pageWord[p - 1]].s, 1), plans = () => [...db.rev?.set ? [db.rev] : [], ...db.plans || []].sort((x, y) => (x.no || 0) - (y.no || 0)), planName = (p) => p.name || "My hifz";
function usePlan(p) {
  p !== db.rev && (RV && leaveRev(), putBack(), db.plans = [...db.rev?.set ? [db.rev] : [], ...db.plans || []].filter((x) => x !== p), db.rev = p, save());
}
function today(p) {
  p.page && !p.start && (p.start = startOf(p.page), p.day?.date === day() && refreshDay(p)), startDay(p, day());
  {
    let d = p.day.recent, l = recentPages(p).filter((q) => !p.need?.includes(q));
    d.state === "go" && !Object.keys(d.seen).length && l.some((q) => !d.list.includes(q)) && refreshDay(p);
  }
  let n = p.page && !p.paused ? lesson(p).length : 0;
  return [[n, p.day.newDone ? n : 0], ...["recent", "old"].map((k) => {
    let d = p.day[k], l = d.list.length;
    return [l, d.state === "go" ? d.list.filter((x) => d.seen[x]).length : l - d.list.filter((x) => d.marks[x] && !d.fixed[x]).length, d.state];
  })];
}
var listOf = (k) => k === "new" ? rev().page && !rev().paused ? lesson(rev()).map((x) => x.p) : [] : rev().day[k].list, doneWith = (k) => k === "new" ? rev().day.newDone || !listOf("new").length : rev().day[k].state === "done" || !listOf(k).length, pg1 = () => listOf(RV.pile)[RV.i], halfOf = (x) => x?.c ? ", from ayah " + x.c.a : x?.h ? x.h === 2 ? ", bottom half" : ", top half" : "";
function lessonName(l) {
  if (l.length < 2) return "Page " + l[0].p + halfOf(l[0]);
  if (!l.some((x) => x.h || x.c)) return "Pages " + runs(l.map((x) => x.p)).replace(", ", " and ");
  let one = (x, i) => x.c ? (i ? "page " : "Page ") + x.p + " from ayah " + x.c.a : x.h ? (i ? "the " : "The ") + (x.h === 2 ? "bottom" : "top") + " half of " + x.p : (i ? "page " : "Page ") + x.p;
  return l.map(one).join(" and ");
}
var newName = () => lessonName(lesson(rev()));
function revision() {
  shutDrop(), shutPick(), playing && stopAudio();
  let r = rev(), card = (mark, name, text) => {
    let i = el("i", { textContent: mark });
    return el("div", { className: "tc" }, i, el("span", {}, el("b", { textContent: name }), el("small", { textContent: text })));
  };
  if (!r?.set) return menuPage("Revision", "Revision", el("p", { className: "sub", textContent: "Keep what you memorized, a few pages a day." }), card(1, "New", "The page you are learning now"), card(5, "Recent", "The pages right before it, every day"), card(3, "Old", "The rest, a few at a time, in order"), el("button", { className: "big", id: "revgo", textContent: "Set up my plan", onclick: () => setup(1) }), ...oldPlan ? [undoPlan()] : []);
  menuPage("Revision", "Revision", ...oldPlan ? [undoPlan()] : [], ...plans().map(planCard), el("button", { className: "ad", id: "newplan", textContent: "+ New plan", onclick: () => setup(1, blank()) }), el("p", { className: "tip", textContent: "Swipe left to delete a plan." })), save();
}
var oldPlan = null;
function planCard(p) {
  let now = p === db.rev, t = today(p), all = t.reduce((n, x) => n + x[0], 0), did = t.reduce((n, x) => n + x[1], 0), over = all > 0 && t.every((x, k) => !x[0] || (k ? x[2] === "done" : x[1] === x[0])), after = structuredClone(p);
  after.day.old.state === "go" && check(after, "old");
  let [first, then] = tomorrow(after), next = [...first, ...then], small = (c, s) => el("small", { className: c, textContent: s }), bar = el("i");
  bar.style.width = (all ? Math.round(did / all * 100) : 0) + "%";
  let go = () => {
    usePlan(p), shutList(), enterRev();
  }, start = el("button", { className: "pgo", ariaLabel: (did && !over ? "Continue " : "Start ") + planName(p), onclick: (e) => {
    e.stopPropagation(), go();
  } }, over ? "Open" : did ? "Continue" : "Start"), pen = el("button", { className: "pch", ariaLabel: "Change " + planName(p), onclick: (e) => {
    e.stopPropagation(), usePlan(p), setup("all");
  } });
  start.insertAdjacentHTML("beforeend", svg("right")), pen.innerHTML = svg("pen") + "Change";
  let part = (x, k) => (k ? TITLE[PILES[k]] : "New") + " " + (!k && p.paused ? "paused" : x[0] ? (k ? x[2] === "done" : x[1] === x[0]) ? "\u2713" : x[0] : "\u2013"), say = over ? "All done for today" : p.ready && p.ready !== day() ? "Did your teacher pass it?" : did ? did + " of " + plural(all, "page") + " done" : all ? plural(all, "page") + " today" : "Nothing to revise yet", row = el("div", { className: "sv" }, el("div", { className: "nm", onclick: go }, el("div", { className: "pln" }, el("span", {}, el("strong", { textContent: planName(p) }), small("", say)), start), el("div", { className: "pgb" }, bar), el("div", { className: "pln low" }, el("span", {}, small("pp3", t.map(part).join(" \xB7 ")), ...p.day.old.state === "go" && p.day.old.list.length ? [small("tm now", "Old today: " + (p.day.old.list.length > 1 ? "pages " : "page ") + runs(p.day.old.list))] : [], ...next.length ? [small("tm", "Tomorrow: " + (next.length > 1 ? "pages " : "page ") + runs(next))] : []), pen), ...all && !over ? [el("button", { className: "mk", id: now ? "daydone" : "", textContent: "Mark today done", onclick: (e) => {
    e.stopPropagation(), usePlan(p), dayCard();
  } })] : over && p.undo?.date === day() ? [el("button", { className: "mk quiet", id: "dayundo", textContent: "Undo", onclick: (e) => {
    e.stopPropagation(), usePlan(p);
    let was = JSON.parse(p.undo.was);
    for (let k of Object.keys(p)) delete p[k];
    Object.assign(p, was), save(), revision();
  } })] : []), el("button", { className: "del", ariaLabel: "Delete " + planName(p) }));
  now && (start.id = "plan", pen.id = "planedit"), swipeDel(row, () => {
    now ? (RV && leaveRev(), putBack(), delete db.rev, db.plans?.length && (db.rev = db.plans.shift())) : db.plans = db.plans.filter((x) => x !== p), oldPlan = p, save(), revision();
  });
  let g = grp(row);
  return g.classList.add("plan"), g;
}
function dayCard() {
  let r = rev(), d = r.day, ks = ["recent", "old"].filter((k) => d[k].state === "go" && d[k].list.length), bad = {}, c = $("card"), nw = r.page && !r.paused, more = extraOld(r, 604), passed = !1, x = 0, pagesIn = (k) => k === "old" ? [...d.old.list, ...more.slice(0, x)] : d[k].list, chips2 = (k) => {
    bad[k] = new Set(d[k].list.filter((p) => d[k].marks[p]));
    let box = el("div", { className: "dg" });
    return box.fill = () => box.replaceChildren(...pagesIn(k).map((p) => {
      let b = el("button", { textContent: p, onclick: () => {
        bad[k].has(p) ? bad[k].delete(p) : bad[k].add(p), paint3();
      } }), paint3 = () => {
        b.className = bad[k].has(p) ? "on" : "", b.setAttribute("aria-pressed", bad[k].has(p));
      };
      return paint3(), b;
    })), box.fill(), box;
  }, head = (k, box) => {
    if (k !== "old" || !more.length) return lab2(TITLE[k]);
    let n = el("b"), less = el("button", { textContent: "\u2212", ariaLabel: "One page less", id: "oldless", onclick: () => go(-1) }), plus = el("button", { textContent: "+", ariaLabel: "One more page", id: "oldmore", onclick: () => go(1) }), go = (s) => {
      s < 0 && bad.old.delete(more[x - 1]), x = Math.max(0, Math.min(more.length, x + s)), n.textContent = d.old.list.length + x, less.disabled = !x, plus.disabled = x >= more.length, box.fill(), s > 0 && (box.scrollTop = box.scrollHeight);
    };
    return go(0), el("div", { className: "dh2" }, lab2("Old"), el("span", { textContent: "Pages you did" }), el("div", { className: "num3" }, less, n, plus));
  }, no = btn2("Not yet", () => {
    passed = !1, paint2();
  }), yes = btn2("Passed", () => {
    passed = !0, paint2();
  }, 0, "daypass"), paint2 = () => {
    no.className = passed ? "" : "fill", yes.className = passed ? "fill" : "";
  };
  paint2();
  let done = () => {
    shut(), delete r.undo;
    let was = JSON.stringify(r);
    if (ks.includes("old") && x) {
      let e = more.slice(0, x);
      d.old.list.push(...e), d.old.fresh = [...d.old.fresh, ...e];
    }
    for (let k of ks)
      d[k].marks = Object.fromEntries([...bad[k]].map((p) => [p, 1])), d[k].fixed = {}, check(r, k);
    passed && pass(r), d.newDone = !0;
    for (let k of ["recent", "old"])
      d[k].state = "done", d[k].fixed = { ...d[k].marks };
    r.undo = { date: day(), was }, save(), RV && leaveRev(), revision(), r.stuck >= 3 && r.page && !r.paused && ask("Pause new pages for now?", "Pages " + sayList(d.old.list) + " needed work 3 days in a row.", [["Pause", () => {
      r.stuck = 0, r.paused = !0, save(), revision();
    }, 1], ["Keep going", () => {
      r.stuck = 0, save();
    }]]);
  };
  c.replaceChildren(el("div", { className: "dayc" }, el("h2", { textContent: "How did today go?" }), ...ks.length ? [el("p", { textContent: "Tap any page that needs work" })] : [], ...ks.flatMap((k) => {
    let box = chips2(k);
    return [head(k, box), box];
  }), ...nw ? [lab2("New: " + newName().replace(/^P/, "p").replace(/^T/, "t")), two(no, yes)] : [], el("hr"), two(btn2("Cancel", shut), btn2("Done", done, 1, "dayok")))), $("veil").hidden = !1, c.scrollTop = 0;
}
var undoPlan = () => grp(el("div", { className: "sv" }, el("span", { className: "nm", textContent: "Plan deleted" }), el("button", { className: "undo", textContent: "Undo", onclick: () => {
  db.rev?.set ? db.plans = [...db.plans || [], oldPlan] : db.rev = oldPlan, oldPlan = null, save(), revision();
} })));
function enterRev(k) {
  stopAll(), aim(!1), clean(!1);
  let r = rev();
  if (delete r.undo, r.back ??= { page: P.page, focus: P.focus || null, hide: P.hide, first: P.first }, P.first = "0", RV = { pile: "new", i: 0 }, document.body.classList.add("rev"), document.body.classList.remove("scrolly"), startDay(r, day()), save(), k === "new" && r.paused)
    return nextPile(), unpausePop();
  k ? openPile(k) : nextPile();
}
function putBack() {
  let b = db.rev?.back;
  b && (Object.assign(P, b), delete db.rev.back, save());
}
function leaveRev() {
  RV = null, shutPop(), document.body.classList.remove("rev"), document.body.classList.toggle("scrolly", P.scroll === "1"), putBack(), document.body.classList.toggle("scrolly", scrolly()), clean(!1), home();
}
function nextPile() {
  startDay(rev(), day());
  let k = PILES.find((x) => !doneWith(x));
  k ? openPile(k) : allDone();
}
function joinRecent() {
  let d = rev().day, l = listOf("new").filter((p) => !d.said?.[p] && !d.recent.list.includes(p));
  !l.length || d.recent.state !== "go" || (d.recent.list.push(...l), save());
}
function openPile(k, i) {
  k === "recent" && RV.pile === "new" && !doneWith("new") && joinRecent(), startDay(rev(), day()), shutPop();
  let d = rev().day[k], list2 = listOf(k);
  if (RV.pile = k, RV.fix = null, RV.over = !1, k === "new") {
    if (!list2.length) return;
    showRev(0), rev().ready && rev().ready !== day() && passPop();
    return;
  }
  if (d.state === "fix" && i === void 0) return fixNext();
  showRev(i ?? Math.max(0, d.state === "go" ? list2.findIndex((p) => !d.seen[p]) : 0));
}
function knownPart(p, r) {
  let k = rev().known.filter((x) => p >= x.from && p <= x.to);
  if (!k.length || k.some((x) => !x.s) || rev().learned?.includes(p)) return r;
  let a = pageWord[p - 1], z = (pageWord[p] ?? flat.length) - 1, lo = Math.max(a, Math.min(...k.map((x) => wordAt(x.s, x.a1)))), hi = Math.min(z, Math.max(...k.map((x) => (x.a2 < counts[x.s] ? wordAt(x.s, x.a2 + 1) : x.s < 114 ? wordAt(x.s + 1, 1) : flat.length) - 1)));
  return lo <= hi ? { from: ayahOf(flat[lo]), to: ayahOf(flat[hi]) } : r;
}
function revRange(p) {
  let r = pageRange(p), x = lesson(rev()).find((y) => y.p === p);
  if (RV.pile !== "new" && !x) return knownPart(p, r);
  if (!x) return r;
  let c = halfCut(p), half = !x.h || c === null ? r : x.h === 2 ? { from: ayahOf(flat[c + 1]), to: r.to } : { from: r.from, to: ayahOf(flat[c]) };
  return x.c && wordAt(x.c.s, x.c.a) > wordAt(half.from.surah, half.from.ayah) && wordAt(x.c.s, x.c.a) <= wordAt(half.to.surah, half.to.ayah) ? { from: { surah: x.c.s, ayah: x.c.a }, to: half.to } : half;
}
function halfCut(p) {
  let a = pageWord[p - 1], z = pageWord[p] ?? flat.length, mid = (a + z) / 2, c = null;
  for (let i = a; i < z - 1; i++) flat[i].end && (c === null || Math.abs(i + 1 - mid) < Math.abs(c + 1 - mid)) && (c = i);
  return c;
}
function placeAt(s, a) {
  let page = pageOf(s, a), i = wordAt(s, a), from = pageWord[page - 1], z = pageWord[page] ?? flat.length, c = halfCut(page);
  if (i <= from) return { page, part: 1, cut: null };
  let part = c !== null && (i > c || c + 1 - i < (z - from) * 0.2) ? 2 : 1;
  return { page, part, cut: c !== null && i === c + 1 ? null : { s, a } };
}
function showRev(i, look = !1) {
  RV.i = i, RV.look = look, RV.cover = null, shutPop(), shutDrop();
  let p = pg1(), r = revRange(p);
  P.page = p, P.focus = { from: r.from, to: r.to, name: "Page " + p, repeat: !1, by: "page" }, clean(!1), home();
}
function whereRev() {
  if (RV.over) return ["All done", "Revision"];
  let l = listOf(RV.pile);
  return RV.pile === "new" ? ["Page " + pg1() + halfOf(lesson(rev())[RV.i]), "Revision \xB7 New" + (l.length > 1 ? ", " + (RV.i + 1) + " of " + l.length : "")] : ["Page " + pg1(), "Revision \xB7 " + TITLE[RV.pile] + ", " + (RV.i + 1) + " of " + l.length];
}
var ROW = el("div", { id: "rbar" });
function pilesDrop() {
  paintRow(), drop(NAV.mid, 600, ROW), ROW.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
}
function paintRow() {
  let d = rev().day, chip = (p, cls, text = p, fn) => el("button", { className: cls, textContent: text, onclick: fn }), tick = () => {
    let s = el("span", { className: "d" });
    return s.innerHTML = svg("ok"), s;
  }, box = (k) => {
    let on = RV.pile === k && !RV.over, list2 = listOf(k), q = el("div", { className: "q" });
    k === "new" ? rev().paused ? q.append(el("span", { textContent: "Paused" })) : on ? q.append(...lesson(rev()).map((x, i, l) => chip(0, i === RV.i ? "now" : "", l.length > 1 ? x.p : "Page " + x.p + halfOf(x), () => showRev(i)))) : q.append(d.newDone ? tick() : el("span", { textContent: lesson(rev()).length > 1 ? lesson(rev()).length : rev().page })) : on ? q.append(...list2.map((p, i) => chip(p, (i === RV.i ? "now" : d[k].marks[p] && !d[k].fixed[p] ? "r" : d[k].seen[p] || d[k].state !== "go" ? "d" : "") + (d[k].marks[p] ? " bad" : ""), p, () => {
      RV.fix = null, showRev(i), d[k].state !== "go" && !d[k].fresh.includes(p) && markPop(k, p);
    }))) : q.append(doneWith(k) ? tick() : el("span", { textContent: list2.length }));
    let b = el("div", { className: "pile" + (on ? " wide1" : ""), role: on ? "group" : "button", ariaLabel: TITLE[k] }, TITLE[k], q);
    return on || (b.onclick = () => {
      shutDrop(), k === "new" && rev().paused ? unpausePop() : openPile(k);
    }), b;
  };
  ROW.replaceChildren(...PILES.filter((k) => k === "new" ? rev().page : listOf(k).length).map(box)), paintBar();
}
function revBar() {
  paintRow(), NAV.next.disabled = !1, NAV.prev.disabled = RV.i <= 0;
  let to = RV.over ? null : stageAfter(), done = ib(to ? "right" : "ok", to ? TITLE[to] : "Done", revDone, { id: "rdone", className: "main" }), say = ib("mic", "Recite", revStart, { id: "recite" }), mushaf = ib("x", "Exit", leaveRev, { id: "back1" }), prev = PILES.slice(0, PILES.indexOf(RV.pile)).reverse().find((k) => listOf(k).length);
  return RV.pile !== "new" ? bi(mushaf, ...prev ? [ib("left", TITLE[prev], () => {
    busy() || openPile(prev, 0);
  }, { id: "rback" })] : [], say, done) : bi(mushaf, listenBtn(), ib("parts", "Parts", partsPick, { id: "rparts" }), say, done);
}
var stageAfter = () => PILES.find((k) => k !== RV.pile && !doneWith(k));
function revDone() {
  if (busy()) return;
  if (RV.over) return allDone();
  if (RV.fix) return goodPop();
  if (RV.pile === "new") return readyPop();
  let st = rev().day[RV.pile].state;
  if (st === "go") return checkPop();
  if (st === "fix") return fixNext();
  nextPile();
}
function revStart() {
  shutPop(), P.hide = "1", begin();
}
var seeIt = () => {
  let d = rev().day[RV.pile];
  d && (d.seen[pg1()] = 1, save());
};
function revStep(dir) {
  if (busy()) return;
  if (seeIt(), RV.fix) return dir > 0 ? goodPop() : void 0;
  let n = RV.i + dir, list2 = listOf(RV.pile);
  if (!(n < 0)) {
    if (n < list2.length) return showRev(n);
    if (RV.pile === "new") return readyPop();
    if (rev().day[RV.pile].state === "go") return checkPop();
    if (rev().day[RV.pile].state === "fix") return fixNext();
    nextPile();
  }
}
function revReview(r) {
  seeIt(), RV.slips = { p: pg1(), m: slipMap(r) }, RV.pile === "new" && !r.stopped && ((rev().day.said ??= {})[pg1()] = 1, save()), dock(verdict(r, r.stopped ? "You stopped early." : r.clean && !r.maybe.size ? "" : r.miss.size ? "Tap a red word to see what was heard." : "Tap an orange word if you said it right."), revBar()), RV.fix && !r.stopped && goodPop();
}
function pop(title, small, ...kids) {
  let b = $("pop");
  b.replaceChildren(el("p", { textContent: title }), ...small ? [el("small", { textContent: small })] : [], ...kids.filter(Boolean)), b.hidden = !1, clean(!1);
}
function shutPop() {
  $("pop").hidden = !0;
}
var btn2 = (label, fn, fill2, id2) => el("button", { className: fill2 ? "fill" : "", textContent: label, onclick: fn, id: id2 || "" }), two = (...b) => el("div", { className: "b2" }, ...b);
function readyPop() {
  let end = (yes) => {
    rev().ready = yes ? day() : null, joinRecent(), rev().day.newDone = !0, save(), nextPile();
  };
  pop("Ready for class?", newName(), two(btn2("Yes", () => end(!0), 1), btn2("Not yet", () => end(!1))));
}
function passPop() {
  pop("Did your teacher pass it?", newName(), two(btn2("Not yet", () => {
    rev().ready = null, save(), shutPop();
  }), btn2("Passed", () => {
    if (pass(rev()), save(), !rev().page) return nextPile();
    openPile("new"), toast("Next lesson: " + newName());
  }, 1)), btn2("I did more", moreStart));
}
var MORE = null;
function moreStart() {
  let l = lesson(rev()), a = revRange(l[0].p).from, z = revRange(l.at(-1).p).to, first = flat[wordAt(a.surah, a.ayah)], last = flat[wordAt(z.surah, z.ayah)];
  shutPop(), leaveRev(), MORE = { a: first, was: { page: P.page, focus: P.focus || null, hide: P.hide } }, P.focus = null, P.hide = "0", document.body.classList.add("more"), P.page = pageOf(last.s, last.a), picked = { a: first, b: last }, home();
}
function moreEnd(yes) {
  let b = picked.b, n = flat[wordAt(b.s, b.a) + groupLen(b)];
  Object.assign(P, MORE.was), MORE = null, document.body.classList.remove("more"), shutPick(), yes && (passTo(rev(), n ? placeAt(n.s, n.a) : null), save()), home(), enterRev(), yes && toast(rev().page ? "Next lesson: " + newName() : "You finished the last page");
}
var groupLen = (w) => {
  let i = wordAt(w.s, w.a), n = 1;
  for (; !flat[i++].end; ) n++;
  return n;
};
function checkPop() {
  let k = RV.pile, d = rev().day[k];
  pop(
    "How did these go?",
    "Tap any page that needs work",
    el("div", { className: "g" }, ...d.list.map((p) => {
      let b = el("button", { className: d.marks[p] ? "k" : "", textContent: p, ariaPressed: String(!!d.marks[p]), onclick: () => {
        d.marks[p] ? delete d.marks[p] : (d.marks[p] = 1, delete d.fixed[p]), b.className = d.marks[p] ? "k" : "", b.setAttribute("aria-pressed", !!d.marks[p]), save();
      } });
      return b;
    })),
    btn2("Done", () => {
      if (check(rev(), k), save(), k === "old" && rev().stuck >= 3 && rev().page && !rev().paused) return pausePop();
      fixNext();
    }, 1, "checked")
  );
}
function pausePop() {
  let l = rev().day.old.list, end = (yes) => {
    rev().stuck = 0, yes && (rev().paused = !0), save(), fixNext();
  };
  paintRow(), pop("Pause new pages for now?", "Pages " + sayList(l) + " needed work 3 days in a row", two(btn2("Pause", () => end(!0), 1), btn2("Keep going", () => end(!1))));
}
function unpausePop() {
  pop("Start new pages again?", newName(), two(btn2("Yes", () => {
    rev().paused = !1, rev().day.newDone = !1, save(), openPile("new");
  }, 1), btn2("Not yet", shutPop)));
}
function fixNext() {
  let d = rev().day[RV.pile], i = d.list.findIndex((p) => d.marks[p] && !d.fixed[p]);
  if (i < 0)
    return d.state = "done", save(), nextPile();
  RV.fix = d.list[i], showRev(i), fixPop();
}
function fixPop() {
  pop("Page " + RV.fix + " needs work", "Look or listen, then recite it hidden", two(btn2("Look", () => showRev(RV.i, !0)), btn2("Listen", () => {
    shutPop(), RV.heard = !0, listen();
  })), btn2("Recite it again", revStart, 1));
}
function goodPop() {
  pop("Is page " + RV.fix + " good now?", "", two(btn2("Yes", () => {
    rev().day[RV.pile].fixed[RV.fix] = 1, RV.fix = null, save(), fixNext();
  }, 1), btn2("Not yet", () => {
    showRev(RV.i), fixPop();
  })));
}
function markPop(k, p) {
  let bad = !!rev().day[k].marks[p], set = (b) => {
    if (remark(rev(), k, p, b), save(), b)
      return RV.pile = k, fixNext();
    shutPop(), paintRow();
  };
  pop("Page " + p, "Change its mark", two(btn2("Good", () => set(!1), !bad), btn2("Needs work", () => set(!0), bad)));
}
var sayList = (a) => a.length < 2 ? "" + a : a.slice(0, -1).join(", ") + " and " + a.at(-1);
function allDone() {
  RV.fix = null;
  let [first, then] = tomorrow(rev()), t = first.length ? "Tomorrow: " + sayList(first) + (then.length ? " first, then " + sayList(then) : " again") : then.length ? "Tomorrow: " + sayList(then) : "See you tomorrow", k = ["old", "recent", "new"].find((x) => listOf(x).length);
  k ? (RV.pile = k, RV.over = !1, showRev(Math.max(0, listOf(k).length - 1)), RV.over = !0, paintRow()) : home(), pop("All done for today", t, two(...rev().day.old.list.length && canAdd(rev()) ? [btn2("A few more", () => {
    let p = addMore(rev());
    save(), RV.over = !1, openPile("old", rev().day.old.list.indexOf(p));
  }, 1)] : [], btn2("Finish", leaveRev)));
}
var pagesOf = (s, a, z) => ({ from: pageOf(s, a), to: pageOf(s, z) }), plain3 = (t) => t.toLowerCase().replace(/[^a-z0-9]/g, "").replace(/(.)\1+/g, "$1").replace(/h$/, ""), juzPages = (j) => {
  let a = flat[juz[j - 1]], z = flat[(juz[j] ?? flat.length) - 1];
  return { from: pageOf(a.s, a.a), to: pageOf(z.s, z.a) };
}, ticked = (D) => [...Object.entries(D.sur).map(([s, [a, z]]) => ({ name: names[s - 1][0] + (a === 1 && z === counts[s] ? "" : ", " + a + "\u2013" + z), ...pagesOf(+s, a, z), s: +s, a1: a, a2: z })), ...D.juz.map((j) => ({ name: "Juz " + j, ...juzPages(j), j })), ...D.pgs];
function unticked(known) {
  let D = { sur: {}, juz: [], pgs: [] };
  for (let k of known) {
    let j = k.j || +(/^Juz (\d+)$/.exec(k.name)?.[1] || 0), i = names.findIndex((n) => n[0] === k.name) + 1;
    k.s ? D.sur[k.s] = [k.a1, k.a2] : j ? D.juz.push(j) : i ? D.sur[i] = [1, counts[i]] : D.pgs.push({ name: k.name, from: k.from, to: k.to });
  }
  return D;
}
function surahList(row, only) {
  let box = el("div", { className: "slist" }), list2 = names.map((n, i) => i + 1).filter((s) => !only || only.includes(s)), rows = list2.map((s) => [row(s), s + " " + plain3(names[s - 1][0]) + " " + plain3(names[s - 1][0].replace(/^[A-Za-z]+-/, ""))]), none = el("p", { className: "tip", textContent: "No surah with that name.", hidden: !0 }), find = el("input", { className: "sfind", type: "search", placeholder: "Find a surah", ariaLabel: "Find a surah", autocomplete: "off", oninput: () => {
    let q = plain3(find.value), n = 0;
    for (let [r, t] of rows) n += !(r.hidden = !!q && !t.split(" ").some((x) => x.startsWith(q)));
    none.hidden = n > 0;
  } });
  return box.append(...rows.map((r) => r[0])), [find, box, none];
}
var blank = () => ({ page: P.page, size: 1, sur: {}, juz: [], pgs: [], learned: [], recent: 5, old: 3, at: 0, last: 0, name: plans().length ? "Plan " + (plans().length + 1) : "My hifz" });
function setup(step, D) {
  shutDrop(), shutPick(), stopAudio();
  let r = rev(), box = $("golist"), home1 = matchMedia("(display-mode: standalone)").matches || navigator.standalone, all1 = step === "all", fromPlan = () => ({ edit: !0, name: planName(r), page: r.page, size: sizeOf(r), ...unticked(r.known), learned: [...r.learned || []], recent: r.recent, old: r.old, at: r.at, last: r.last, was: r.page, ...r.cut ? { s: r.cut.s, a: r.cut.a } : r.page && r.part === 2 && halfCut(r.page) !== null ? (({ surah, ayah }) => ({ s: surah, a: ayah }))(ayahOf(flat[halfCut(r.page) + 1])) : {} });
  D ??= r?.set ? fromPlan() : blank();
  let tabs = (opts, now, fn) => el("div", { className: "tabs" }, ...opts.map(([k, t]) => el("button", { className: k === now ? "on" : "", textContent: t, onclick: () => fn(k) }))), ask1 = (t, small) => el("div", { className: "aq", textContent: t }, ...small ? [el("small", { textContent: small })] : []), chips2 = (label, opts, now, fn, cols = opts.length) => {
    let c = el("div", { className: "chs", role: "group", ariaLabel: label }, ...opts.map(([v, t, small]) => el("button", { className: v === now ? "on" : "", ariaPressed: String(v === now), ariaLabel: small || t, textContent: t, onclick: () => fn(v) }, ...small ? [el("small", { textContent: small })] : [])));
    return c.style.gridTemplateColumns = `repeat(${cols},1fr)`, c;
  }, go = (t, fn, off) => el("button", { className: "big", id: "sgo", textContent: t, onclick: fn, disabled: !!off }), sum2 = el("div", { className: "sum" }), put = (title, kids, foot, back) => {
    let top = box.querySelector(".su")?.dataset.t === title ? box.querySelector(".su").scrollTop : 0;
    box.replaceChildren(el("div", { className: "gh" }, back || +step > 1 ? el("button", { className: "back", textContent: "Back", onclick: back || (() => setup(step - 1, D)) }) : el("span", { className: "back" }), el("b", { textContent: back ? "" : all1 ? title : step + " of 3" }), el("button", { className: "x", ariaLabel: "Close", textContent: "\u2715", onclick: shutList })), el("div", { className: "su" + (all1 && !back ? " one" : "") }, ...all1 && !back ? [] : [el("h3", { textContent: title })], ...kids.filter(Boolean)), ...foot ? [el("div", { className: "sf" }, sum2, foot)] : []), box.className = "", box.hidden = !1;
    let su = box.querySelector(".su");
    su.dataset.t = title, su.scrollTop = top;
  }, tmp = () => ({ ...D, start: D.page && D.s ? pageOf(D.s, 1) : 0, need: [], known: ticked(D), page: D.page }), pickOne = (title, fn, only) => put(title, surahList((s) => el("button", { className: "li", onclick: () => fn(s) }, el("i", { textContent: s }), el("span", {}, el("b", { textContent: names[s - 1][0] }), el("small", { textContent: counts[s] + " ayahs" }))), only), null, () => setup(step, D)), nameBox = (show) => show ? el("label", { className: "fl" }, el("small", { textContent: "Name" }), el("input", { type: "text", ariaLabel: "Name of this plan", maxLength: 40, autocomplete: "off", value: D.name, oninput: (e) => {
    D.name = e.target.value;
  } })) : null, redo = () => {
  }, where1 = () => {
    if (D.page && (!D.s || pageOf(D.s, D.a) !== D.page)) {
      let w = flat[pageWord[D.page - 1]];
      D.s = w.s, D.a = w.a;
    }
    let where2 = el("span"), say = () => {
      if (D.page) {
        let i = pageWord[D.page - 1];
        where2.textContent = "That is page " + D.page + ", Juz " + juz.filter((x) => x <= i).length;
      }
    };
    say();
    let ayah = D.page && el("input", { type: "number", inputMode: "numeric", min: 1, max: counts[D.s], ariaLabel: "Ayah", value: D.a, onfocus: (e) => e.target.select(), oninput: () => {
      D.a = Math.min(counts[D.s], Math.max(1, Math.round(+ayah.value) || 1)), D.page = pageOf(D.s, D.a), say(), redo();
    }, onchange: () => {
      ayah.value = D.a;
    } });
    return [
      ...D.page ? [
        el("div", { className: "f2" }, el("button", { className: "fl", id: "psur", onclick: () => pickOne("Which surah?", (s) => {
          D.s = s, D.a = 1, D.page = pageOf(s, 1), setup(step, D);
        }) }, el("span", {}, el("small", { textContent: "Surah" }), names[D.s - 1][0]), "\u25BE"), el("label", { className: "fl" }, el("small", { textContent: "Ayah" }), ayah)),
        el("div", { className: "lnk" }, where2, D.page === P.page ? "" : el("button", { textContent: "Use the open page", onclick: () => {
          D.page = P.page, D.s = 0, setup(step, D);
        } })),
        ask1(all1 ? "One lesson, in pages" : "How much is one lesson?"),
        chips2("How much is one lesson?", [[0.5, "\xBD", "Half a page"], [1, "1", "One page"], [1.5, "1\xBD", "Page and a half"], [2, "2", "Two pages"], [3, "3", "Three pages"], [5, "5", "Five pages"]].map((x) => all1 ? x.slice(0, 2) : x), D.size, (v) => {
          D.size = v, setup(step, D);
        }, all1 ? 6 : 3)
      ] : [],
      el("button", { className: "ad" + (all1 ? " mini" : "") + (D.page ? "" : " on"), textContent: "I'm not learning new pages", onclick: () => {
        D.page = D.page ? (D.was = D.page, null) : D.was || P.page, setup(step, D);
      } }),
      all1 || home1 || !matchMedia("(pointer: coarse)").matches ? null : el("p", { className: "tip", textContent: "On your phone, add this app to your Home Screen first and set it up there, so your place is saved." })
    ];
  }, sayKnown = () => {
    let full = Object.keys(D.sur).map(Number).filter((s) => D.sur[s][0] === 1 && D.sur[s][1] === counts[s]).sort((x, y) => x - y), out = [];
    for (let i = 0; i < full.length; ) {
      let k = i;
      for (; full[k + 1] === full[k] + 1; ) k++;
      out.push(names[full[i] - 1][0] + (k > i ? (k > i + 1 ? " to " : " and ") + names[full[k] - 1][0] : "")), i = k + 1;
    }
    for (let [s, [x, y]] of Object.entries(D.sur)) full.includes(+s) || out.push(names[s - 1][0] + " " + x + " to " + y);
    return D.juz.length && out.push("Juz " + runs(D.juz)), out.push(...D.pgs.map((k) => k.name)), D.learned.length && out.push(plural(D.learned.length, "page") + " passed here"), out.join(", ") || "Nothing yet";
  };
  if (step === 1) {
    let k = where1();
    return put("Where are you now?", [nameBox(plans().length > 0), ...k], go("Next", () => setup(2, D)));
  }
  if (step === 2) {
    D.by ??= D.juz.length && !Object.keys(D.sur).length ? "juz" : "surah";
    let next = go(D.edit ? "Done" : "Next", () => {
      addPages?.(), setup(D.edit ? "all" : 3, D);
    }), body = [], addPages, count = () => {
      let n = Object.keys(D.sur).length, pgs = knownPages(tmp()).length, t = [n ? plural(n, "surah") : "", D.juz.length ? "Juz " + runs(D.juz) : "", pgs ? plural(pgs, "page") : ""].filter(Boolean);
      sum2.textContent = t.join(" \xB7 ") || (D.page ? "Nothing yet? Press Next." : "Tick at least one."), next.disabled = !D.page && !pgs;
    };
    if (D.by === "surah") body = surahList((s) => {
      let line = el("div", { className: "sl" }), n = counts[s], open3 = !1, draw2 = () => {
        let v = D.sur[s], part = v && (v[0] > 1 || v[1] < n), num2 = (label, i) => {
          let e = el("input", { type: "number", inputMode: "numeric", min: 1, max: n, ariaLabel: label + " of " + names[s - 1][0], value: v[i], onfocus: () => e.select(), oninput: () => {
            let x = Math.min(n, Math.max(1, Math.round(+e.value) || (i ? n : 1)));
            v[i] = x, v[0] > v[1] && (v[1 - i] = x), small.textContent = said(), count();
          }, onchange: () => draw2() });
          return e;
        }, said = () => v && (v[0] > 1 || v[1] < n) ? "Ayah " + v[0] + " to " + v[1] : plural(n, "ayah"), small = el("small", { textContent: said() }), tick = el("i");
        v && (tick.innerHTML = svg("ok"));
        let main = el("button", { className: "li", role: "checkbox", ariaChecked: String(!!v), onclick: () => {
          v ? delete D.sur[s] : D.sur[s] = [1, n], open3 = !1, draw2(), count();
        } }, tick, el("span", {}, el("b", { textContent: names[s - 1][0] }), small));
        line.className = "sl" + (v ? " on" : ""), line.replaceChildren(main, ...v && n > 1 ? [el("button", { className: "prt", textContent: open3 ? "All of it" : "Part of it", onclick: () => {
          open3 = !open3, open3 || (D.sur[s] = [1, n]), draw2(), count(), open3 && line.querySelector("input:last-of-type").focus({ preventScroll: !0 });
        } })] : [], ...v && open3 ? [el("div", { className: "ptr" }, "From", num2("From ayah", 0), "to", num2("To ayah", 1))] : []), part && !open3 && (line.querySelector(".prt").onclick = () => {
          open3 = !0, draw2();
        });
      };
      return draw2(), line;
    });
    else if (D.by === "juz") {
      let g = el("div", { className: "jzs" }), b = Array.from({ length: 30 }, (_, i) => el("button", { textContent: i + 1, ariaLabel: "Juz " + (i + 1) })), paint1 = () => {
        b.forEach((x, i) => {
          let on2 = D.juz.includes(i + 1);
          x.className = on2 ? "on" : "", x.setAttribute("aria-pressed", on2);
        }), count();
      }, set = (j, on2) => {
        D.juz = on2 ? [.../* @__PURE__ */ new Set([...D.juz, j])].sort((x, y) => x - y) : D.juz.filter((x) => x !== j), paint1();
      }, on = null, at = 0, over = (e) => {
        let x = b.indexOf(document.elementFromPoint(e.clientX, e.clientY)) + 1;
        on === null || !x || x === at || (at = x, set(x, on));
      };
      g.onpointerdown = (e) => {
        let j = b.indexOf(e.target) + 1;
        !j || e.button || (on = !D.juz.includes(j), at = j, set(j, on), g.setPointerCapture?.(e.pointerId));
      }, g.onpointermove = over, g.onpointerup = g.onpointercancel = () => {
        on = null;
      }, g.onclick = (e) => {
        if (e.detail === 0) {
          let j = b.indexOf(e.target) + 1;
          j && set(j, !D.juz.includes(j));
        }
      }, g.append(...b), body = [g, el("p", { className: "tip", textContent: "Tap one, or slide your finger over many." })], paint1();
    } else {
      let a = "", z = "", num2 = (label, fn) => el("input", { type: "number", inputMode: "numeric", min: 1, max: 604, ariaLabel: label, oninput: (e) => fn(Math.min(604, Math.max(0, Math.round(+e.target.value) || 0))) });
      addPages = () => {
        if (!a && !z) return !1;
        let [x, y] = [a || z, z || a].sort((p, q) => p - q);
        return D.pgs.some((k) => k.from === x && k.to === y) || D.pgs.push({ name: x === y ? "Page " + x : "Pages " + x + "\u2013" + y, from: x, to: y }), a = z = "", !0;
      }, body = [
        el("div", { className: "pages" }, el("span", { textContent: "Page" }), num2("From page", (v) => {
          a = v;
        }), "to", num2("To page", (v) => {
          z = v;
        }), el("button", { className: "more", id: "addk", textContent: "Add", onclick: () => {
          addPages() && setup(2, D);
        } })),
        ...D.pgs.map((k, i) => el("div", { className: "rw" }, el("span", {}, k.name), el("button", { className: "x", ariaLabel: "Remove " + k.name, textContent: "\u2715", onclick: () => {
          D.pgs.splice(i, 1), setup(2, D);
        } }))),
        ...D.learned.length ? [el("div", { className: "rw" }, el("span", {}, "Passed in the app: " + plural(D.learned.length, "page")), el("button", { className: "x", ariaLabel: "Remove passed pages", textContent: "\u2715", onclick: () => {
          D.learned = [], setup(2, D);
        } }))] : []
      ];
    }
    return count(), put("What have you memorized?", [tabs([["surah", "Surah"], ["juz", "Juz"], ["page", "Pages"]], D.by, (v) => {
      addPages?.(), D.by = v, setup(2, D);
    }), ...body], next, D.edit ? () => {
      addPages?.(), setup("all", D);
    } : void 0);
  }
  let whole = ticked(D).filter((k) => !k.s), onPage = (p) => {
    let a = flat[pageWord[p - 1]].s, z = flat[(pageWord[p] ?? flat.length) - 1].s, l = Array.from({ length: z - a + 1 }, (_, i) => a + i), mine2 = l.filter((s) => D.sur[s] || D.learned.includes(p) || whole.some((k) => p >= k.from && p <= k.to));
    return mine2.length ? mine2 : l;
  }, surahsOf = (list2) => [...new Set(list2.flatMap(onPage))], inS = (list2, s) => list2.filter((p) => p >= pageOf(s, 1) && p <= pageOf(s, counts[s])), nameAt = (p) => names[onPage(p)[0] - 1][0] + ", page " + p, row = (title, id2, value, fn, more = "\u25BE") => el("button", { className: "fl", id: id2, onclick: fn }, el("span", {}, el("small", { textContent: title }), value), el("span", { className: "mo", textContent: more })), num = (key, title, small, min) => {
    let e = el("input", { type: "number", inputMode: "numeric", min, max: 99, ariaLabel: title + " pages a day", value: D[key], onfocus: () => e.select(), oninput: () => {
      D[key] = Math.min(99, Math.max(min, Math.round(+e.value) || min)), redo();
    }, onchange: () => {
      e.value = D[key];
    } });
    return el("label", {}, el("b", { textContent: title }), ...small ? [el("small", { textContent: small })] : [], e, ...small ? [el("p", { textContent: "pages a day" })] : []);
  }, first = el("div"), plan = el("div", { className: "pl" });
  redo = () => {
    let all = knownPages(tmp());
    !D.page && !all.includes(D.last) && (D.last = all.at(-1));
    let olds = oldPages(tmp()), rec = recentPages(tmp());
    olds.includes(D.at) || (D.at = olds.find((p) => p >= D.at) ?? olds[0] ?? 0);
    let pick2 = () => pickOne("Start from which surah?", (s) => {
      D.at = inS(olds, s)[0], setup(step, D);
    }, surahsOf(olds)), les = D.page ? lesson({ ...tmp(), ...placeAt(D.s, D.a) }) : [], daily = les.length + rec.length + Math.min(D.old, olds.length);
    first.replaceChildren(...D.page ? [] : all.length ? [row("Last one you learned", "plast", nameAt(D.last), () => pickOne("Last surah you learned?", (s) => {
      D.last = inS(all, s).at(-1), setup(step, D);
    }, surahsOf(all)))] : [], ...olds.length ? all1 ? [ask1("Old pages start from"), row("Page " + D.at, "pold", names[onPage(D.at)[0] - 1][0], pick2)] : [ask1("Start the old pages from"), chips2("Start the old pages from", [[1, "First page"], [2, D.at === olds[0] ? "Pick a surah" : nameAt(D.at)]], D.at === olds[0] ? 1 : 2, (v) => {
      if (v === 1)
        return D.at = olds[0], redo();
      pick2();
    })] : []), plan.replaceChildren(...[D.page ? "New: " + lessonName(les).replace(/^P/, "p") : "", rec.length ? "Recent: " + (rec.length > 1 ? "pages " : "page ") + runs(rec) : D.recent ? "Recent: none yet" : "", olds.length ? plural(daily, "page") + " a day, all old pages in " + plural(Math.ceil(olds.length / D.old), "day") : plural(daily, "page") + " a day, no old pages yet"].filter(Boolean).map((t) => el("div", { textContent: t })));
    let b = $("sgo");
    b && (all1 || step === 3) && (b.disabled = !D.page && !all.length);
  };
  let done = () => {
    let n = D.edit ? db.rev : null;
    if (!n) {
      let no = Math.max(0, ...plans().map((p) => p.no || 0)) + 1;
      n = { need: [], stuck: 0, same: "", ready: null, paused: !1, day: null, no }, RV && leaveRev(), putBack(), db.rev?.set && (db.plans = [db.rev, ...db.plans || []]), db.rev = n;
    }
    let to = D.page ? placeAt(D.s, D.a) : { part: 1, cut: null };
    n.page !== D.page && Object.assign(n, { ready: null, paused: !1 }), n.day && n.page !== D.page && (n.day.newDone = !1), Object.assign(n, { part: to.part, cut: to.cut }), Object.assign(n, { set: !0, name: D.name.trim() || "My hifz", page: D.page, start: tmp().start, size: D.size, half: D.size === 0.5, known: ticked(D), learned: D.learned, recent: D.recent, old: D.old, at: D.at, last: D.last }), n.day?.date === day() && refreshDay(n), oldPlan = null, save(), RV && D.edit && leaveRev(), revision();
  };
  if (all1) {
    let k = where1();
    return redo(), put("My plan", [nameBox(!0), ask1("Where you are now"), ...k, ask1("What you memorized"), row(plural(knownPages(tmp()).length, "page"), "pknown", sayKnown(), () => setup(2, D), "Change"), ask1("Pages a day"), el("div", { className: "zn two" }, num("recent", "Recent", "", 0), num("old", "Old", "", 1)), first, plan], go("Save", done));
  }
  return redo(), put("How much a day?", [el("div", { className: "zn" }, num("recent", "Recent", "Last ones you learned", 0), num("old", "Old", "Everything before", 1)), first, plan], go("Start revising", () => {
    done(), shutList(), enterRev();
  }));
}
var asked = 0;
async function newest() {
  if (!(Date.now() - asked < 2e4)) {
    asked = Date.now();
    try {
      let { v } = await (await fetch("version.json?t=" + Date.now(), { cache: "no-store" })).json();
      if (!v || +v <= 64) return;
      let free = () => resting() && !playing && !picked && $("golist").hidden && $("veil").hidden && $("tour").hidden && !dropFor;
      if (!free() || sessionStorage.getItem("went") === v) return;
      sessionStorage.setItem("went", v), await fetch(location.pathname, { cache: "reload" }), free() && location.reload();
    } catch {
    }
  }
}
async function boot() {
  $("quick").onclick = () => {
    if (playing) return stopAudio();
    if (clean(!1), RV) return revStart();
    begin();
  }, new ResizeObserver(() => document.documentElement.style.setProperty("--dh", $("dock").offsetHeight + "px")).observe($("dock")), $("mid").replaceWith(NAV.mid);
  try {
    await loadData();
  } catch (e) {
    console.error(e), $("status").textContent = "The Quran text didn't load. Check your internet and reload.";
    return;
  }
  let m = $("mushaf"), g = null;
  stopSwipe = () => {
    g = null;
  }, m.addEventListener("touchstart", (e) => {
    let t = e.touches[0];
    g = null, !(RV && (playing || RV.over || !$("pop").hidden) || e.touches.length !== 1 || t.clientX < 16 || t.clientX > innerWidth - 16 || busy() || scrolly() || m.querySelectorAll(":scope > .pg:not(.under)").length !== 1) && (g = { x: t.clientX, y: t.clientY, last: [], dx: 0, go: !1 });
  }, { passive: !0 }), m.addEventListener("touchmove", (e) => {
    if (!g) return;
    let t = e.touches[0], mx = t.clientX - g.x, my = t.clientY - g.y;
    if (e.touches.length > 1) return letGo(!1);
    if (!g.go) {
      if (Math.abs(my) > 8 && Math.abs(my) > Math.abs(mx) * 1.3) {
        g = null;
        return;
      }
      if (Math.abs(mx) < 4) return;
      g.go = !0, m.getAnimations().forEach((a) => a.cancel()), m.querySelectorAll(".ghost").forEach((x2) => x2.remove()), document.body.classList.add("drag");
    }
    e.cancelable && e.preventDefault();
    let x = t.clientX - g.x, dir = x > 0 ? 1 : -1;
    for (g.last.push([e.timeStamp, x]); g.last.length > 2 && e.timeStamp - g.last[0][0] > 90; ) g.last.shift();
    if (dir !== g.dir) {
      g.side?.remove(), g.dir = dir;
      let n = RV ? listOf(RV.pile)[RV.i + dir] : onScreen() + dir, pg = RV ? n && (() => {
        let x2 = pageEl(n, pageWord[n - 1], pageWord[n] ?? flat.length, !1);
        return RV.pile !== "new" && x2.querySelectorAll(".w").forEach((w) => w.classList.add("hid")), x2;
      })() : n === P.page ? inUse().cloneNode(!0) : sidePage(n);
      pg?.classList.remove("under"), g.side = pg ? ghost(pg) : null, g.side && (g.side.style.top = scrollY + "px", g.side.style.left = -dir * innerWidth + "px", m.append(g.side));
    }
    g.dx = g.side ? x : x * 0.25, m.style.transform = "translateX(" + g.dx + "px)";
  }, { passive: !1 });
  let letGo = (may) => {
    let d = g;
    if (g = null, !d || !d.go) return;
    document.body.classList.remove("drag"), m.style.transform = "";
    let [a, z] = [d.last[0], d.last.at(-1)], v = a && z[0] > a[0] ? (z[1] - a[1]) / (z[0] - a[0]) : 0, flick = v * d.dir > 0.18 && Math.abs(d.dx) > 12, far = Math.abs(d.dx) > innerWidth * 0.3 && v * d.dir > -0.15;
    if (may && RV && (flick || Math.abs(d.dx) > innerWidth * (d.side ? 0.3 : 0.12))) {
      d.side?.remove();
      let was = P.page, old = inUse().cloneNode(!0), up = scrollY;
      if (revStep(d.dir), P.page === was) return d.side ? void 0 : glide2(m, d.dx, () => {
      });
      scrollTo(0, 0);
      let o = ghost(old);
      return o.style.top = -up + "px", o.style.left = d.dir * innerWidth + "px", m.append(o), glide2(m, d.dx - d.dir * innerWidth, () => o.remove(), Math.abs(v));
    }
    if (may && d.side && (flick || far))
      return d.side.remove(), picked || clean(!0), turn(d.dir, d.dx, Math.abs(v));
    glide2(m, d.dx, () => d.side?.remove());
  };
  m.addEventListener("touchend", () => letGo(!0), { passive: !0 }), m.addEventListener("touchcancel", () => letGo(!1), { passive: !0 }), document.addEventListener("keydown", (e) => {
    /^(INPUT|SELECT)$/.test(e.target.tagName) || e.altKey || e.metaKey || e.ctrlKey || !$("veil").hidden || !$("golist").hidden || dropFor || busy() || (e.key === "ArrowLeft" && turn(1), e.key === "ArrowRight" && turn(-1));
  });
  for (let [id2, icon, label, fn] of [["tHide", "hide", "Hide", flipHide], ["bMenu", "menu", "Menu", () => goCard()], ["bPlan", "cal", "Plan", revision]])
    face($(id2), icon, label), $(id2).onclick = fn;
  if (document.addEventListener("visibilitychange", () => {
    document.hidden || newest();
  }), addEventListener("pageshow", (e) => {
    e.persisted && newest();
  }), setTimeout(newest, 1500), P.heard === 1 && setTimeout(() => lib?.then(() => L?.loadEngine().catch(() => {
  })), 2500), document.addEventListener("visibilitychange", () => {
    document.hidden && matchMedia("(pointer: coarse)").matches && !(playing?.full && !S?.mic) && cutOff();
  }), audio.addEventListener("playing", () => {
    playing && (playing.on = !0);
  }), audio.addEventListener("pause", () => {
    let q = playing;
    q?.on && !q.full && !q.cut && !q.held && audio.paused && !audio.ended && stopAudio();
  }), P.v !== 25) {
    P.v = 25, P.hide = P.first = "0", P.by === "ayah" && P.surah && (P.page = pageOf(P.surah, P.from || 1));
    for (let k of ["vowels", "loop", "mode", "by", "surah", "from", "to"]) delete P[k];
  }
  RECITERS.some(([v]) => v === P.reciter) || (P.reciter = { Abdul_Basit_Murattal_192kbps: "Abdul_Basit_Murattal_64kbps" }[P.reciter] || "Husary_64kbps"), theme(), putBack(), document.body.classList.toggle("scrolly", scrolly()), home(), P.toured || document.fonts.ready.then(() => tour(0));
}
boot();
