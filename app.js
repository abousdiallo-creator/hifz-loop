import {
  ayahWords,
  counts,
  loadData,
  names,
  pageRange,
  rangeName,
  rangeWords
} from "./chunk-Q6A357KU.js";

// src/store.js
var KEY = "hifzloop.v1", GAPS = [1, 1, 3, 7, 14, 30], db = { prefs: { by: "ayah", surah: 5, from: 1, to: 1, page: 106, mode: "learn", stop: "1", first: "1", reciter: "Husary_128kbps" }, ranges: {} };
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
var bare = (t) => t.replace(/[^\u0621-\u064a\u0671]/g, "").replace(/[\u0622\u0623\u0625\u0671]/g, "\u0627"), Round = class {
  /** ends: where the reader may stop. The first is this round's goal; reciting on past it moves the goal to the next. */
  constructor(words, onChange, ends = [words.length - 1]) {
    this.ends = ends, this.goal = ends[0], this.words = words, this.at = new Map(words.map((w, i) => [w.s + ":" + w.a + ":" + w.w, i])), this.bare = words.map((w) => bare(w.text)), this.st = words.map(() => "hid"), this.miss = /* @__PURE__ */ new Map(), this.maybe = /* @__PURE__ */ new Map(), this.hints = /* @__PURE__ */ new Set(), this.events = /* @__PURE__ */ new Map(), this.cur = -1, this.pos = -1, this.back = null, this.far = null, this.t = /* @__PURE__ */ new Map(), this.offs = /* @__PURE__ */ new Map(), this.sup = /* @__PURE__ */ new Map(), this.away = null, this.onChange = onChange, this.done = !1, this.settled = !1, this.atEnd = 0, this.last = words.length - 1;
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
    this.back = null, old !== i && (this.pos = i, old >= 0 && this.onChange(old), i >= 0 && this.onChange(i));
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
  off(where) {
    let i = this.cur + 1;
    i > this.last || this.cur < 0 || (where && (this.where = where), this.offs.has(i) || (this.offs.set(i, "off"), this.reveal(i, i), this.where = where || null), this.away = i, this.stand(i));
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
      for (this.pos !== at && this.pos >= 0 && this.t.set(this.pos, e.timeMs); this.goal < last && this.cur >= this.goal + 2; )
        this.goal = this.ends.find((x) => x > this.goal) ?? last, this.atEnd = 0;
      this.recheck();
      let goal = this.goal;
      if (here && i >= goal && this.cur >= goal - 1) {
        if (this.atEnd ||= Date.now(), full && e.audioMs - e.speechMs > (goal < last ? 1500 : 1100)) return !0;
      } else i < goal - 1 && (this.atEnd = 0);
    }
    return e.type === "checker" && (this.events.set(e.id, e), this.recheck()), !1;
  }
  /** Red words come only from places the reader has really reached. */
  recheck() {
    let want = /* @__PURE__ */ new Map(), maybe = /* @__PURE__ */ new Map();
    for (let e of this.events.values()) {
      let i = this.idx(e.location);
      if (!(i === void 0 || i > this.cur && this.st[i] === "hid")) {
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
    for (let [k, v] of this.sup) v < 0.5 && (k < this.cur - 1 || this.settled && !this.stopped) && this.st[k] === "show" && !maybe.has(k) && !this.miss.has(k - 1) && !this.miss.has(k + 1) && maybe.set(k, "unclear");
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
    (this.cleared ??= /* @__PURE__ */ new Set()).add(i), this.maybe.delete(i), this.unmark(i);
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
var $ = (i) => document.getElementById(i), P = db.prefs, audio = $("audio"), RECITERS = [["Husary_128kbps", "Al-Husary (slow, clear)"], ["Husary_Muallim_128kbps", "Al-Husary, teaching style"], ["Minshawy_Murattal_128kbps", "Al-Minshawi"], ["Alafasy_128kbps", "Mishary Alafasy"], ["Abdul_Basit_Murattal_192kbps", "Abdul Basit"]], WHY = { wrong_word: "It heard a different word here.", omitted_word: "This word was missed.", added_word: "It heard an extra word here.", skipped_passage: "This part was skipped.", off: "You said something else here.", self: "You marked this one." }, plural = (n, w) => n + " " + w + (n === 1 ? "" : "s"), el = (t, p = {}, ...k) => {
  let e = Object.assign(document.createElement(t), p);
  return e.append(...k), e;
}, range = () => P.by === "page" ? pageRange(P.page) : { from: { surah: P.surah, ayah: P.from }, to: { surah: P.surah, ayah: P.to } };
function fillAyahs() {
  let n = counts[P.surah], opts = (from) => Array.from({ length: n - from + 1 }, (_, i) => new Option(from + i, from + i));
  P.from = Math.min(P.from, n), P.to = Math.min(Math.max(P.to, P.from), n), $("from").replaceChildren(...opts(1)), $("to").replaceChildren(...opts(P.from)), $("from").value = P.from, $("to").value = P.to;
}
function home() {
  stopAll(), $("practice").hidden = !0, $("home").hidden = !1, paintHome(), scrollTo(0, 0);
}
function paintHome() {
  save();
  for (let id2 of ["by", "mode", "stop", "first"]) for (let b of $(id2).children) {
    let on = b.dataset.v === P[id2];
    b.classList.toggle("on", on), b.setAttribute("aria-pressed", on);
  }
  $("byAyah").hidden = P.by !== "ayah", $("byPage").hidden = P.by !== "page", $("loopOpts").hidden = P.mode !== "loop", $("learnOpts").hidden = P.mode !== "learn";
  let r = range(), n = rangeWords(r).length, first = ayahWords(r.from.surah, r.from.ayah);
  $("preview").textContent = first.slice(0, 9).join(" "), $("previewNote").textContent = rangeName(r) + ", " + plural(n, "word");
  let list = Object.values(db.ranges).sort((a, b) => a.due < b.due ? -1 : 1), item = (e) => {
    let b = el("button", { className: "item" }, el("div", {}, el("b", { textContent: rangeName(e.range) }), el("span", { textContent: e.misses ? "Last time: " + plural(e.misses, "word") + " to fix" : "Last time: clean" })), el("em", { textContent: e.due <= day() ? "Start" : when(e.due) }));
    return b.onclick = () => ask(rangeName(e.range), "Loop it, or take it off your list?", [["Loop it", () => {
      pick(e.range), P.mode = "loop", paintHome(), begin("mic");
    }, 1], ["Take it off my list", () => {
      forget(e.range), paintHome();
    }], ["Cancel"]]), b;
  }, due = list.filter((e) => e.due <= day()), later = list.filter((e) => e.due > day());
  $("due").replaceChildren(...due.map(item)), $("dueBox").hidden = !due.length, $("later").replaceChildren(...later.map(item)), $("laterBox").hidden = !later.length;
}
var when = (d) => d === day(1) ? "Tomorrow" : (/* @__PURE__ */ new Date(d + "T12:00")).toLocaleDateString(void 0, { month: "short", day: "numeric" });
function pick(r) {
  r.page ? (P.by = "page", P.page = r.page, $("page").value = r.page) : (P.by = "ayah", P.surah = r.from.surah, P.from = r.from.ayah, P.to = r.to.ayah, $("surah").value = P.surah, fillAyahs());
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
function draw() {
  let box = $("mushaf");
  box.replaceChildren(), spans = [], groups = /* @__PURE__ */ new Map();
  let g;
  S.words.forEach((w, i) => {
    w.w === 1 && (w.a === 1 && (box.append(el("span", { className: "sname", textContent: names[w.s - 1][1] })), w.s !== 1 && w.s !== 9 && box.append(el("span", { className: "basmala", textContent: ayahWords(1, 1).join(" ") }))), g = el("span"), groups.set(w.s + ":" + w.a, g), box.append(g));
    let sp = el("span", { className: "w", textContent: w.text });
    sp.dataset.i = i, spans.push(sp), g.append(sp, " "), w.w === ayahWords(w.s, w.a).length && g.append(el("span", { className: "n", textContent: "\u06DD" + String(w.a).replace(/\d/g, (d) => "\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[d]) }), " ");
  });
}
var paint = (r, i) => {
  let c = spans[i + r.base].classList;
  c.toggle("hid", r.st[i] === "hid"), c.toggle("hint", r.st[i] === "hint" && !r.miss.has(i)), c.toggle("here", !r.done && r.pos === i), c.toggle("miss", r.miss.has(i)), c.toggle("maybe", r.maybe.has(i) && !r.miss.has(i));
}, paintAll = (r) => r.words.forEach((_, i) => paint(r, i)), status = (t) => {
  $("status").textContent = t;
};
function follow(i, r = S.view || S.round) {
  let b = spans[i + (r?.base || 0)].getBoundingClientRect();
  (b.bottom > innerHeight - $("dock").offsetHeight - 50 || b.top < 90) && scrollBy({ top: b.top - innerHeight * 0.35, behavior: "smooth" });
}
function open(input) {
  stopAll();
  let r = range();
  S = { session: null, range: r, words: rangeWords(r), rounds: [], input, mode: P.mode, streak: 0, view: null }, $("home").hidden = !0, $("practice").hidden = !1, $("title").textContent = rangeName(r), $("rounds").replaceChildren(), $("opts").hidden = input === "listen", draw(), scrollTo(0, 0);
}
async function begin(input) {
  let mic;
  if (input === "mic")
    try {
      mic = await0().openMic(P.mic);
    } catch (e) {
      return micFail(e);
    }
  if (open(input), S.mic = mic, input === "listen") return listening();
  let step = mic && P.mode === "learn" && P.first === "1";
  if (step && unlock(), !(mic && !await getReady(S))) {
    if (step)
      return S.step = steps(), S.k = 0, S.slips = 0, stepListen();
    newRound();
  }
}
var L = null, lib = import("./listen-QOTQNJPF.js").then((m) => L = m, () => {
}), await0 = () => {
  if (!L) throw new Error("loading");
  return L;
};
async function getReady(me) {
  spans.forEach((s) => s.classList.add("hid")), dock(el("p", { textContent: "Getting ready\u2026" }));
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
    denied ? "Allow the microphone for this site in your phone's settings, then try again." : none ? "Open this page in Safari from its https link, or practice by tapping." : early ? "Give it a few seconds and tap Start again." : "Check your internet and try again. Or practice by tapping. (" + (e?.message || e) + ")",
    [["Practice by tapping", () => begin("tap"), 1], ["Close"]]
  );
}
function newRound() {
  stopAudio(), clearInterval(S.timer);
  let me = S, part = S.step ? S.step[S.k] : S.from || { words: S.words, off: 0, range: S.range }, r = new Round(part.words, (i) => {
    S === me && S.round === r && paint(r, i);
  }, part.ends);
  if (r.base = part.off, r.name = S.step ? "Ayah " + part.words[0].a : "", S.round = r, S.view = null, S.chunks = [], S.rounds.push(r), chips(), paintAll(r), S.step ? follow(0, r) : scrollTo({ top: 0 }), status(S.step ? "Your turn. " + r.name : (S.mode === "loop" ? "Round " + S.rounds.length + ". " : "") + (S.input === "mic" ? "Listening, go ahead" : "Say each word, then tap")), S.input === "mic") {
    me.wait = 0, me.dbg = { sec: 0, peak: 0, lag: 0, ev: {}, think: [], late: [] };
    let pcm = S.chunks, ses = S.session = S.engine.startMemorization({ from: part.range.from, to: part.range.to }, { confirm: { after: "next-word" }, minConfidence: 0.6 });
    ses.onAudio((x) => {
      let o = new Int16Array(x.length);
      for (let i = 0; i < x.length; i++) o[i] = Math.max(-1, Math.min(1, x[i])) * 32767;
      pcm.push(o);
    }), ses.subscribe((e) => {
      me.dbg.ev[e.type === "position" ? e.state : e.type] = (me.dbg.ev[e.type === "position" ? e.state : e.type] || 0) + 1;
      let before = r.cur, was = r.pos, end = r.event(e);
      if (!(S !== me || S.round !== r)) {
        if (r.done) return refresh(r);
        r.cur > before && (me.lastWord = Date.now(), e.timeMs && me.dbg.late.push(me.dbg.sec * 1e3 - e.timeMs)), r.pos !== was && r.pos >= 0 && (me.lastWord = Date.now(), follow(r.pos)), end && finish();
      }
    }), S.mic.onAudio = (d, rate) => {
      if (S !== me || S.round !== r || r.done || me.hold) return;
      let ms = d.length / rate * 1e3;
      me.wait += ms, me.dbg.sec += ms / 1e3;
      let t = performance.now(), alone = me.wait <= ms + 1;
      ses.pushAudio(d, rate).then(() => {
        me.wait -= ms;
        let took = performance.now() - t;
        alone && took > 4 && me.dbg.think.push(took);
      }).catch((e) => {
        S === me && !r.done && (home(), micFail(e));
      });
    }, me.lastWord = me.loudAt = me.t0 = Date.now();
    let meter = el("i"), say = el("small", { textContent: "Go ahead, I'm listening." });
    S.mic.onLevel = (v) => {
      let db2 = Math.max(0, Math.min(1, (20 * Math.log10(v + 1e-6) + 65) / 50));
      meter.style.width = db2 * 100 + "%", me.dbg.peak = Math.max(me.dbg.peak, v), v > 3e-3 && (me.loudAt = Date.now());
    }, S.timer = setInterval(() => {
      if (me.hold) return;
      let now = Date.now();
      if (r.atEnd && now - r.atEnd > 3500 + me.wait) return finish();
      me.dbg.lag = Math.max(me.dbg.lag, me.wait);
      let quiet = now - me.loudAt > 4e3, t = me.dbg.peak < 3e-3 && quiet ? "I can't hear anything. Try another mic." : me.wait > 2500 ? "I'm " + Math.round(me.wait / 1e3) + " seconds behind. Slow down a little." : r.away !== null ? (r.where ? "That sounds like " + names[r.where.surah - 1][0] + " " + r.where.ayah + ". " : "That doesn't match. ") + "Go back to the red word." : quiet ? "Waiting for you. Stuck? Double-tap the page." : r.cur < 0 && now - me.t0 > 6e3 ? "I hear you. Start from the first word." : now - me.lastWord > 8e3 ? "I hear you, but I lost your place. Go back a few words." : "I hear you. Keep going.";
      say.textContent !== t && (say.textContent = t);
    }, 400), me.heard = el("div", { className: "heard" }, el("div", { className: "meter" }, meter), say, el("button", { textContent: "Mic: " + (S.mic.label.replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)$/i, "") || "Default"), onclick: micCard }));
  }
  let hint = el("button", { textContent: "Hint", onclick: giveHint }), done = el("button", { textContent: S.input === "mic" ? "I'm done" : "Finish", onclick: finish });
  S.input === "mic" ? dock(S.heard, row(hint, el("button", { textContent: "Restart", onclick: restart }), done)) : dock(row(el("button", { className: "fill", textContent: "Next word", onclick: next }), el("button", { textContent: "I missed it", onclick: () => {
    r.cur + 1 < r.words.length && (r.show(r.cur + 1), r.mark(r.cur, "self"), follow(r.cur), ended());
  } })), row(hint, done));
}
var next = () => {
  let r = S.round;
  r.show(Math.min(r.cur + 1, r.words.length - 1)), follow(r.cur), ended();
}, ended = () => {
  S.input === "tap" && S.round.cur >= S.round.goal && finish();
};
function restart() {
  if (!S?.round || S.round.done) return;
  clearInterval(S.timer);
  let old = S.session;
  S.session = null, S.rounds.pop(), S.round = null, S.mic && (S.mic.onAudio = null), old?.dispose(), newRound();
}
function giveHint() {
  !S?.round || S.round.done || (S.round.hint(), follow(S.round.cur), ended());
}
async function finish() {
  let me = S, r = S?.round;
  if (!(!r || r.done)) {
    if (r.finish(), clearInterval(S.timer), S.mic && (S.mic.onAudio = null), S.session) {
      status("Checking\u2026"), dock(el("p", { textContent: "Checking your recitation\u2026" }));
      try {
        await S.session.end();
      } catch {
      }
      if (S !== me) return;
      S.session = null;
    }
    if (r.settle(), r.cur < 0)
      return S.rounds.pop(), chips(), closeMic(), status("Nothing heard yet"), dock(el("p", {}, "I didn't hear any words from this range."), row(el("button", { className: "fill", textContent: "Try again", onclick: () => again() }), S.step ? el("button", { textContent: "Hear reciter", onclick: () => again(stepListen) }) : el("button", { textContent: "Back", onclick: home })));
    if (r.graded = !0, S.streak = r.clean && !r.stopped ? S.streak + 1 : 0, S.step) return stepReview(r);
    S.from ? S.from = null : r.stopped || (S.log = logRound(S.range, r.clean, r.miss.size + r.hints.size)), review(r);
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
  return r.miss.size && p.push(plural(r.miss.size, "red word")), r.hints.size && p.push(plural(r.hints.size, "hint")), r.maybe.size && p.push(plural(r.maybe.size, "maybe")), p.join(", ") || "No mistakes caught";
};
function chips() {
  $("rounds").replaceChildren(...S.rounds.filter((r) => r.graded).map((r, i) => el("button", { className: ((S.view || S.round) === r ? "on " : "") + (r.clean ? "" : "bad"), textContent: (r.name || "Round " + (i + 1)) + ": " + (r.clean ? "clean" : r.miss.size + r.hints.size), onclick: () => {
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
  S.view = r, status(sum(r)), chips(), r.miss.size && follow(Math.min(...r.miss.keys()));
  let goal = +P.stop, hit = goal && S.streak >= goal;
  if (S.mode === "loop" && !r.stopped && !hit) {
    let n = r.clean ? 3 : 6, small = el("small"), tick = () => {
      S.hold || (small.textContent = "Hiding it again in " + n, n-- <= 0 && (clearInterval(S.timer), S.view = null, again()));
    };
    dock(verdict(r, small), row(el("button", { className: "fill", textContent: "Go now", onclick: () => {
      clearInterval(S.timer), again();
    } }), el("button", { textContent: r.clean ? "Let me look" : "Hear reciter", onclick: () => {
      pause(), r.clean || $("hear").click();
    } })), ...r.clean ? [] : [el("button", { className: "plain", textContent: "Let me look", onclick: pause })]), tick(), S.timer = setInterval(tick, 1e3);
    return;
  }
  pause();
}
function pause() {
  if (S.step) return stepPause();
  clearInterval(S.timer), closeMic();
  let r = S.round;
  keepRec(r);
  let clean = r.clean && !r.stopped, msg = verdict(r, clean && !r.maybe.size ? S.log ? "Best next step: rest it and come back " + when(S.log.due).toLowerCase() + "." : "Now say the whole range from the start." : r.stopped ? "You stopped early, so this one isn't saved." : clean ? "Tap an orange word if you said it right." : "Fix the red words, then say it again. Tap a word to change its mark."), me = el("button", { textContent: "Hear me", onclick: (e) => S.rec && play([S.rec], e.target, "Hear me") });
  dock(
    msg,
    row(...S.rec ? [me] : [], el("button", { id: "hear", textContent: "Hear reciter", onclick: (e) => play(slipUrls(r), e.target, "Hear reciter") })),
    ...S.input === "mic" && r.events.size + (S.dbg?.sec || 0) ? [el("button", { className: "plain", textContent: "What did it hear?", onclick: () => ask("What it heard", report(S.round, S.dbg), [["Close", null, 1]]) })] : [],
    row(el("button", { className: "fill", textContent: clean ? "One more round" : "Try again", onclick: () => again() }), el("button", { textContent: "Done for now", onclick: home }))
  );
}
function verdict(r, note) {
  let bad = r.miss.size, n = r.maybe.size, [cls, big] = bad ? ["no", plural(bad, "mistake")] : r.hints.size ? ["ask", plural(r.hints.size, "hint") + " used"] : r.stopped ? ["ask", "Not finished"] : n ? ["ask", "Check " + plural(n, "word")] : ["yes", "Clean!"], more = [bad && r.hints.size ? plural(r.hints.size, "hint") : "", (bad || r.hints.size) && n ? plural(n, "word") + " to check" : ""].filter(Boolean).join(", ");
  return el("div", { className: "verdict " + cls }, el("b", { textContent: big }), ...more ? [el("small", { textContent: more })] : [], typeof note == "string" ? el("small", { textContent: note }) : note);
}
var row = (...b) => el("div", { className: "btns" }, ...b), dock = (...k) => $("dock").replaceChildren(...k), keepRec = (r) => {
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
function options() {
  if (!S) return;
  let me = S, was = P.mode + P.first;
  me.hold = !0;
  let seg = (id2, title, list) => {
    let d = el("div", { className: "seg" }, ...list.map(([v, t]) => el("button", { textContent: t, onclick: () => {
      P[id2] = v, save(), draw2();
    } })));
    return el("div", {}, el("p", { className: "lab", textContent: title }), d);
  }, parts = [["mode", "Practice", [["learn", "First time"], ["loop", "Loop"]]], ["first", "Reciter goes first", [["1", "Before every ayah"], ["0", "No, I'll start"]]], ["stop", "Stop when I get it clean", [["1", "1 time"], ["3", "3 in a row"], ["0", "Never stop"]]]].map(([id2, t, l]) => [id2, l, seg(id2, t, l)]), draw2 = () => {
    for (let [id2, l, d] of parts)
      d.hidden = id2 === "first" && P.mode !== "learn" || id2 === "stop" && P.mode !== "loop", [...d.querySelectorAll("button")].forEach((b, i) => {
        b.className = l[i][0] === P[id2] ? "on" : "", b.setAttribute("aria-pressed", l[i][0] === P[id2]);
      });
    $("oText").textContent = P.mode + P.first === was ? "" : P.mode === "loop" ? "Loop starts from the top of your range." : "You'll pick up at the ayah you're on.";
  }, voice = el("select", { id: "oVoice", onchange: (e) => {
    P.reciter = e.target.value, $("reciter").value = P.reciter, save();
  } }, ...RECITERS.map(([v, t]) => new Option(t, v)));
  voice.value = P.reciter, $("card").replaceChildren(el("h2", { textContent: "Options" }), ...parts.map((x) => x[2]), el("p", { className: "lab", textContent: "Reciter" }), voice, el("p", { id: "oText" }), el("button", { className: "big", textContent: "Done", onclick: shut })), onShut = () => {
    me.hold = !1, S === me && P.mode + P.first !== was && switchTo();
  }, $("veil").hidden = !1, draw2();
}
function switchTo() {
  let r = S.round, all = steps(), at = r ? r.base + Math.max(0, r.cur) : S.step ? S.step[S.k].off : 0, k = 0;
  all.forEach((x, i) => {
    x.off <= at && (k = i);
  }), clearInterval(S.timer), stopAudio();
  let old = S.session;
  if (S.session = null, r && !r.done && S.rounds.pop(), S.mic && (S.mic.onAudio = null), old?.dispose(), S.round = S.view = null, S.mode = P.mode, S.streak = 0, S.step = S.from = null, S.input !== "mic") return again();
  if (P.mode === "learn" && P.first === "1")
    return unlock(), S.step = all, S.k = k, S.slips = 0, again(stepListen);
  P.mode === "learn" && k && (S.from = { ...all[k], ends: [all[k].words.length - 1] }), again();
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
  let me = S, k = S.k, st = S.step[k];
  clearInterval(S.timer), S.mic && (S.mic.onAudio = null), S.round = S.view = null, chips();
  for (let i = st.off; i < spans.length; i++) spans[i].className = i < st.off + st.len ? "w" : "w hid";
  let here = () => S === me && S.step && S.k === k && !S.round, turn = () => {
    stopAudio(), here() && again();
  };
  status("Listen. Ayah " + st.words[0].a + (S.step.length > 1 ? " (" + (k + 1) + " of " + S.step.length + ")" : ""));
  let b = el("button", { textContent: "Play again", onclick: () => go() }), go = () => play([stepUrl()], b, "Play again", () => setTimeout(() => here() && !playing && turn(), 350));
  dock(el("p", {}, el("b", { textContent: "Listen first, then it's your turn." })), row(b, el("button", { className: "fill", textContent: "My turn now", onclick: turn }))), go();
}
function stepReview(r) {
  if (S.view = r, chips(), status(sum(r)), S.slips += r.clean ? 0 : 1, r.miss.size && follow(Math.min(...r.miss.keys())), r.kEnd = S.k + Math.max(0, r.ends.indexOf(r.goal)), r.kEnd > S.k && (r.name = "Ayah " + S.step[S.k].words[0].a + " to " + S.step[r.kEnd].words[0].a, chips()), r.clean && !r.stopped) {
    if (r.kEnd >= S.step.length - 1) return stepDone();
    dock(verdict(r, "Next: ayah " + S.step[r.kEnd + 1].words[0].a + ". The reciter goes first."), row(el("button", { textContent: "Wait", onclick: stepPause })));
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
  let ok = r.clean && !r.stopped, last = (r.kEnd ?? S.k) >= S.step.length - 1, retry = el("button", { className: ok ? "" : "fill", textContent: "Say it again", onclick: () => again() }), on = el("button", { className: ok ? "fill" : "", textContent: last ? "Finish" : "Next ayah", onclick: nextStep });
  dock(
    verdict(r, ok ? r.maybe.size ? "Tap an orange word if you said it right." : "Ready for the next one." : r.clean ? "Say it again, all the way to the end." : "Hear it again, then say it again."),
    row(...S.rec ? [el("button", { textContent: "Hear me", onclick: (e) => play([S.rec], e.target, "Hear me") })] : [], el("button", { id: "hear", textContent: "Hear reciter", onclick: (e) => play(r.miss.size || r.hints.size ? slipUrls(r) : [stepUrl()], e.target, "Hear reciter") })),
    el("button", { className: "plain", textContent: "What did it hear?", onclick: () => ask("What it heard", report(r, S.dbg), [["Close", null, 1]]) }),
    row(retry, on)
  );
}
function stepDone() {
  clearInterval(S.timer), closeMic(), S.log = logFirst(S.range, S.slips);
  let n = S.step.length;
  status("All done"), dock(
    el("p", {}, el("b", { textContent: n > 1 ? "You did all " + n + " ayahs." : "You got it." }), el("small", { textContent: n > 1 ? "Now try them together, with no reciter." : "Now say it once with no reciter first." })),
    row(el("button", { className: "fill", textContent: n > 1 ? "Say them together" : "Say it alone", onclick: () => {
      S.step = null, S.rounds = [], S.streak = 0, again();
    } }), el("button", { textContent: "Done for now", onclick: home }))
  );
}
var mine = (r) => {
  let t = (k) => r.words[k].a + ":" + r.words[k].w + " " + r.words[k].text, a = [...r.miss].filter(([, w]) => w === "self").map(([k]) => t(k)), b = [...r.cleared || []].map(t);
  return (a.length ? ". It missed: " + a.join("; ") : "") + (b.length ? ". Wrong marks: " + b.join("; ") : "");
}, avg = (a) => a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length) : 0;
function report(r, g) {
  let marks = [...r.events.values()].map((e) => {
    let i = r.idx(e.location);
    return (i === void 0 ? "outside" : e.location.ayah + ":" + e.location.word + " " + r.words[i].text) + " " + e.errorClass.replace("_", " ") + " (" + e.state + ")";
  });
  return "Report: heard " + g.sec.toFixed(0) + "s, loudest " + Math.round(20 * Math.log10(g.peak + 1e-6)) + " dB, words show " + avg(g.late) + " ms late, thinking " + avg(g.think) + " ms, " + (g.lag / 1e3).toFixed(1) + "s behind at most. Suspected: " + (marks.join("; ") || "nothing") + mine(r) + ". Version 6.";
}
async function micCard() {
  let me = S, list = [];
  try {
    list = (await navigator.mediaDevices.enumerateDevices()).filter((d) => d.kind === "audioinput" && d.deviceId !== "communications");
  } catch {
  }
  if (S !== me) return;
  let now = me.mic?.label, g = me.dbg;
  ask(
    "Which mic should I use?",
    "Now: " + (now || "none") + ". Picking a new one starts the round over. " + report(me.round, g),
    [...list.map((d) => [d.label || "Microphone", () => {
      if (P.mic = d.deviceId, save(), S !== me) return;
      clearInterval(S.timer);
      let old = S.session;
      S.session = null, S.round && !S.round.done && S.rounds.pop(), old?.dispose(), closeMic(), again();
    }]), ["Close", null, 1]]
  );
}
function listening() {
  spans.forEach((s) => s.classList.remove("hid")), status("Listen and read along");
  let b = el("button", { textContent: "Play again", onclick: (e) => play(ayahUrls(), e.target, "Play again") });
  dock(row(b), row(el("button", { className: "fill", textContent: "Hide it, I'll recite", onclick: () => begin("mic") }), el("button", { textContent: "Back", onclick: home }))), play(ayahUrls(), b, "Play again");
}
var p3 = (n) => String(n).padStart(3, "0"), url = (s, a) => "https://everyayah.com/data/" + P.reciter + "/" + p3(s) + p3(a) + ".mp3", slipUrls = (r) => {
  let k = new Set([...r.miss.keys(), ...r.hints].map((i) => r.words[i].s + ":" + r.words[i].a)), all = ayahUrls();
  return k.size ? all.filter((_, i) => k.has([...groups.keys()][i])) : all;
}, ayahUrls = () => [...groups].map(([k, g]) => {
  let [s, a] = k.split(":");
  return [url(s, a), g];
}), playing = null;
function stopAudio() {
  if (!playing) return;
  let q = playing;
  playing = null, audio.onended = audio.onerror = null, audio.pause(), q.g?.classList.remove("playing"), q.b && (q.b.textContent = q.label);
}
function play(list, b, label, done) {
  let same = playing && playing.b === b;
  if (stopAudio(), same) return;
  let q = playing = { b, label }, i = 0;
  b.textContent = "Stop";
  let go = () => {
    if (playing !== q) return;
    if (q.g?.classList.remove("playing"), i >= list.length)
      return stopAudio(), done?.();
    let [src, g] = Array.isArray(list[i]) ? list[i] : [list[i]];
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
  let q = el("p", { className: "q", lang: "ar", dir: "rtl", textContent: w.text }), maybe = r.maybe.has(i) && !bad, heardMe = r === S.round && S.chunks?.length && (bad || maybe) && r.t.size;
  ask(maybe ? "Not sure about this one. Did you say it right?" : bad ? WHY[r.miss.get(i)] || "Marked as a mistake." : r.hints.has(i) ? "You used a hint here." : "Did you miss this word?", names[w.s - 1][0] + " " + w.s + ":" + w.a, [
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
  paint(r, i), !S.step && !r.base && r === S.round && !r.stopped && (S.log = logRound(S.range, r.clean, r.miss.size + r.hints.size)), S.view = r, refresh(r), r === S.round && pause();
}
async function boot() {
  try {
    await loadData();
  } catch (e) {
    console.error(e), $("previewNote").textContent = "The Quran text didn't load. Check your internet and reload.";
    return;
  }
  $("surah").replaceChildren(...names.map((n, i) => new Option(i + 1 + ". " + n[0] + "  " + n[1], i + 1))), $("surah").value = P.surah, $("reciter").replaceChildren(...RECITERS.map(([v, t]) => new Option(t, v))), $("reciter").value = P.reciter, $("page").value = P.page, fillAyahs(), $("surah").onchange = (e) => {
    P.surah = +e.target.value, P.from = P.to = 1, fillAyahs(), paintHome();
  }, $("from").onchange = (e) => {
    {
      let one = P.from === P.to;
      P.from = +e.target.value, one && (P.to = P.from);
    }
    fillAyahs(), paintHome();
  }, $("to").onchange = (e) => {
    P.to = +e.target.value, paintHome();
  }, $("page").onchange = (e) => {
    P.page = Math.min(604, Math.max(1, Math.round(+e.target.value) || 1)), e.target.value = P.page, paintHome();
  }, $("reciter").onchange = (e) => {
    P.reciter = e.target.value, save();
  };
  for (let id2 of ["by", "mode", "stop", "first"]) $(id2).onclick = (e) => {
    let b = e.target.closest("button");
    b && (P[id2] = b.dataset.v, paintHome());
  };
  $("start").onclick = () => begin("mic"), $("tapStart").onclick = () => begin("tap"), $("listenFirst").onclick = () => begin("listen"), $("back").onclick = home, $("opts").onclick = options, $("note").textContent = "The first start downloads the listener, about 55 MB. Use Wi-Fi.", document.addEventListener("visibilitychange", () => {
    document.hidden && S?.mic && S.round && !S.round.done ? finish().then(() => S && pause()) : document.hidden && S?.mic && S.engine && pause();
  }), paintHome();
}
boot();
