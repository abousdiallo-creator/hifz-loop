import { loadData, rangeWords, pageRange, rangeName, ayahWords, names, counts } from "./data.js";
import { db, save, day, logRound, forget } from "./store.js";
import { Round } from "./round.js";

const $ = (i) => document.getElementById(i), P = db.prefs, audio = $("audio");
const RECITERS = [["Husary_128kbps", "Al-Husary (slow, clear)"], ["Husary_Muallim_128kbps", "Al-Husary, teaching style"], ["Minshawy_Murattal_128kbps", "Al-Minshawi"], ["Alafasy_128kbps", "Mishary Alafasy"], ["Abdul_Basit_Murattal_192kbps", "Abdul Basit"]];
const WHY = { wrong_word: "It heard a different word here.", omitted_word: "This word was missed.", added_word: "It heard an extra word here.", skipped_passage: "This part was skipped.", off: "You said something else here.", self: "You marked this one." };
const plural = (n, w) => n + " " + w + (n === 1 ? "" : "s");
const el = (t, p = {}, ...k) => { const e = Object.assign(document.createElement(t), p); e.append(...k); return e; };

/* ---------- home ---------- */
const range = () => P.by === "page" ? pageRange(P.page) : { from: { surah: P.surah, ayah: P.from }, to: { surah: P.surah, ayah: P.to } };
function fillAyahs() {
  const n = counts[P.surah], opts = (from) => Array.from({ length: n - from + 1 }, (_, i) => new Option(from + i, from + i));
  P.from = Math.min(P.from, n); P.to = Math.min(Math.max(P.to, P.from), n);
  $("from").replaceChildren(...opts(1)); $("to").replaceChildren(...opts(P.from)); $("from").value = P.from; $("to").value = P.to;
}
function home() {
  stopAll(); $("practice").hidden = true; $("home").hidden = false; paintHome(); scrollTo(0, 0);
}
function paintHome() {
  save();
  for (const id of ["by", "mode", "stop"]) for (const b of $(id).children) { const on = b.dataset.v === P[id]; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); }
  $("byAyah").hidden = P.by !== "ayah"; $("byPage").hidden = P.by !== "page"; $("loopOpts").hidden = P.mode !== "loop";
  const r = range(), n = rangeWords(r).length, first = ayahWords(r.from.surah, r.from.ayah);
  $("preview").textContent = first.slice(0, 9).join(" "); $("previewNote").textContent = rangeName(r) + ", " + plural(n, "word");
  const list = Object.values(db.ranges).sort((a, b) => a.due < b.due ? -1 : 1), item = (e) => {
    const b = el("button", { className: "item" }, el("div", {}, el("b", { textContent: rangeName(e.range) }), el("span", { textContent: e.misses ? "Last time: " + plural(e.misses, "word") + " to fix" : "Last time: clean" })), el("em", { textContent: e.due <= day() ? "Start" : when(e.due) }));
    b.onclick = () => ask(rangeName(e.range), "Loop it, or take it off your list?", [["Loop it", () => { pick(e.range); P.mode = "loop"; paintHome(); begin("mic"); }, 1], ["Take it off my list", () => { forget(e.range); paintHome(); }], ["Cancel"]]); return b;
  };
  const due = list.filter((e) => e.due <= day()), later = list.filter((e) => e.due > day());
  $("due").replaceChildren(...due.map(item)); $("dueBox").hidden = !due.length;
  $("later").replaceChildren(...later.map(item)); $("laterBox").hidden = !later.length;
}
const when = (d) => d === day(1) ? "Tomorrow" : new Date(d + "T12:00").toLocaleDateString(undefined, { month: "short", day: "numeric" });
function pick(r) { if (r.page) { P.by = "page"; P.page = r.page; $("page").value = r.page; } else { P.by = "ayah"; P.surah = r.from.surah; P.from = r.from.ayah; P.to = r.to.ayah; $("surah").value = P.surah; fillAyahs(); } }

/* ---------- pop-up card ---------- */
function ask(title, text, buttons, extra) {
  const c = $("card"); c.replaceChildren(...(extra ? [extra] : []), el("h2", { textContent: title }), el("p", { textContent: text }));
  for (const [label, fn, main] of buttons) c.append(el("button", { className: main ? "big" : "plain", textContent: label, onclick: () => { $("veil").hidden = true; fn?.(); } }));
  $("veil").hidden = false; c.querySelector("button")?.focus();
}
$("veil").onclick = (e) => { if (e.target === $("veil") && !$("card").querySelector("progress")) $("veil").hidden = true; };

/* ---------- practice ---------- */
let S = null; // the sitting: range, words, rounds, mic...
let spans = [], groups = new Map(), lock;
function stopAll() { stopAudio(); if (!S) return; clearInterval(S.timer); S.mic?.close(); S.session?.dispose(); if (S.rec) URL.revokeObjectURL(S.rec); lock?.release?.().catch(() => {}); lock = null; S = null; }
function draw() {
  const box = $("mushaf"); box.replaceChildren(); spans = []; groups = new Map(); let g;
  S.words.forEach((w, i) => {
    if (w.w === 1) {
      if (w.a === 1) { box.append(el("span", { className: "sname", textContent: names[w.s - 1][1] })); if (w.s !== 1 && w.s !== 9) box.append(el("span", { className: "basmala", textContent: ayahWords(1, 1).join(" ") })); }
      g = el("span"); groups.set(w.s + ":" + w.a, g); box.append(g);
    }
    const sp = el("span", { className: "w", textContent: w.text }); sp.dataset.i = i; spans.push(sp); g.append(sp, " ");
    if (w.w === ayahWords(w.s, w.a).length) g.append(el("span", { className: "n", textContent: "\u06dd" + String(w.a).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]) }), " ");
  });
}
const paint = (r, i) => { const c = spans[i].classList; c.toggle("hid", r.st[i] === "hid"); c.toggle("hint", r.st[i] === "hint" && !r.miss.has(i)); c.toggle("here", !r.done && r.pos === i); c.toggle("miss", r.miss.has(i)); c.toggle("maybe", r.maybe.has(i) && !r.miss.has(i)); };
const paintAll = (r) => spans.forEach((_, i) => paint(r, i));
const status = (t) => { $("status").textContent = t; };
function follow(i) { const b = spans[i].getBoundingClientRect(); if (b.bottom > innerHeight - $("dock").offsetHeight - 50 || b.top < 90) scrollBy({ top: b.top - innerHeight * .35, behavior: "smooth" }); }

function open(input) {
  stopAll(); const r = range();
  S = { session: null, range: r, words: rangeWords(r), rounds: [], input, mode: P.mode, streak: 0, view: null };
  $("home").hidden = true; $("practice").hidden = false; $("title").textContent = rangeName(r); $("rounds").replaceChildren(); 
  draw(); scrollTo(0, 0);
}
async function begin(input) {
  if (input === "mic" && PREVIEW) return ask("Listening is off in this preview", "This preview page can't use the microphone. You can see how everything looks and practice by tapping.", [["Practice by tapping", () => begin("tap"), 1], ["Close"]]);
  let mic;
  if (input === "mic") { try { mic = (await0()).openMic(P.mic); } catch (e) { return micFail(e); } }
  open(input); S.mic = mic;
  if (input === "listen") return listening();
  if (mic && !(await getReady(S))) return;
  newRound();
}
/* The engine chunk is fetched ahead of the first tap, so the microphone can open inside the tap itself. */
let L = null; const lib = PREVIEW ? null : import("./listen.js").then((m) => (L = m), () => {});
const await0 = () => { if (!L) throw new Error("loading"); return L; };
async function getReady(me) {
  spans.forEach((s) => s.classList.add("hid")); dock(el("p", { textContent: "Getting ready…" }));
  const bar = el("progress", { max: 1, value: 0 }); let shown = false;
  const box = setTimeout(() => { shown = true; ask("Getting the listener ready", "First time only: about 55 MB, so use Wi-Fi. After that it stays on your phone.", [["Cancel", home]], bar); }, 600);
  try {
    await me.mic.ready;
    S === me && (me.engine = await L.loadEngine((p) => { if (Number.isFinite(p.fraction)) bar.value = p.fraction; }));
  } catch (e) { clearTimeout(box); if (S === me) { home(); micFail(e); } return false; }
  clearTimeout(box); if (shown) $("veil").hidden = true;
  if (S !== me) return false;
  navigator.wakeLock?.request("screen").then((l) => (lock = l), () => {});
  return true;
}
function micFail(e) {
  console.error(e);
  const denied = e?.name === "NotAllowedError", none = e?.message === "nomic" || e?.name === "NotFoundError", early = e?.message === "loading";
  ask(denied ? "The microphone is blocked" : none ? "No microphone here" : early ? "Still loading" : "The listener didn't start",
    denied ? "Allow the microphone for this site in your phone's settings, then try again." : none ? "Open this page in Safari from its https link, or practice by tapping." : early ? "Give it a few seconds and tap Start again." : "Check your internet and try again. Or practice by tapping. (" + (e?.message || e) + ")",
    [["Practice by tapping", () => begin("tap"), 1], ["Close"]]);
}
function newRound() {
  stopAudio(); clearInterval(S.timer); const me = S, r = new Round(S.words, (i) => { if (S === me && S.round === r) { paint(r, i); } });
  S.round = r; S.view = null; S.chunks = []; S.rounds.push(r); chips(); paintAll(r); scrollTo({ top: 0 });
  status((S.mode === "loop" ? "Round " + S.rounds.length + ". " : "") + (S.input === "mic" ? "Listening, go ahead" : "Say each word, then tap"));
  if (S.input === "mic") {
    me.wait = 0; me.dbg = { sec: 0, peak: 0, lag: 0, ev: {}, think: [], late: [] }; 
    const pcm = S.chunks, ses = S.session = S.engine.startMemorization({ from: S.range.from, to: S.range.to }, { confirm: { after: "next-word" }, minConfidence: 0.45 });
    ses.onAudio((x) => { const o = new Int16Array(x.length); for (let i = 0; i < x.length; i++) o[i] = Math.max(-1, Math.min(1, x[i])) * 32767; pcm.push(o); });
    ses.subscribe((e) => {
      me.dbg.ev[e.type === "position" ? e.state : e.type] = (me.dbg.ev[e.type === "position" ? e.state : e.type] || 0) + 1;
      const before = r.cur, was = r.pos, end = r.event(e);
      if (S !== me || S.round !== r) return; // late results from a finished round still count
      if (r.done) return refresh(r);
      if (r.cur > before) { me.lastWord = Date.now(); if (e.timeMs) me.dbg.late.push(me.dbg.sec * 1000 - e.timeMs); } if (r.pos !== was && r.pos >= 0) { me.lastWord = Date.now(); follow(r.pos); } if (end) finish();
    });
    S.mic.onAudio = TEST && window.__mute ? null : (d, rate) => { if (S !== me || S.round !== r || r.done) return; const ms = d.length / rate * 1000; me.wait += ms; me.dbg.sec += ms / 1000; const t = performance.now(), alone = me.wait <= ms + 1; ses.pushAudio(d, rate).then(() => { me.wait -= ms; const took = performance.now() - t; if (alone && took > 4) me.dbg.think.push(took); }).catch((e) => { if (S === me && !r.done) { home(); micFail(e); } }); };
    me.lastWord = me.loudAt = me.t0 = Date.now(); const meter = el("i"), say = el("small", { textContent: "Go ahead, I'm listening." });
    S.mic.onLevel = (v) => { const db = Math.max(0, Math.min(1, (20 * Math.log10(v + 1e-6) + 65) / 50)); meter.style.width = db * 100 + "%"; me.dbg.peak = Math.max(me.dbg.peak, v); if (v > 0.003) me.loudAt = Date.now(); };
    S.timer = setInterval(() => {
      const now = Date.now(); if (r.atEnd && now - r.atEnd > 3500 + me.wait) return finish();
      me.dbg.lag = Math.max(me.dbg.lag, me.wait);
      const quiet = now - me.loudAt > 4000, t = me.dbg.peak < 0.003 && quiet ? "I can't hear anything. Try another mic." : me.wait > 2500 ? "I'm " + Math.round(me.wait / 1000) + " seconds behind. Slow down a little." : r.away !== null ? (r.where ? "That sounds like " + names[r.where.surah - 1][0] + " " + r.where.ayah + ". " : "That doesn't match. ") + "Go back to the red word." : quiet ? "Waiting for you. Stuck? Double-tap the page." : r.cur < 0 && now - me.t0 > 6000 ? "I hear you. Start from the first word." : now - me.lastWord > 8000 ? "I hear you, but I lost your place. Go back a few words." : "I hear you. Keep going.";
      if (say.textContent !== t) say.textContent = t;
    }, 400);
    me.heard = el("div", { className: "heard" }, el("div", { className: "meter" }, meter), say, el("button", { textContent: "Mic: " + (S.mic.label.replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)$/i, "") || "Default"), onclick: micCard }));
  }
  const hint = el("button", { textContent: "Hint", onclick: giveHint }), done = el("button", { textContent: S.input === "mic" ? "I'm done" : "Finish", onclick: finish });
  if (S.input === "mic") dock(S.heard, row(hint, done));
  else dock(row(el("button", { className: "fill", textContent: "Next word", onclick: next }), el("button", { textContent: "I missed it", onclick: () => { if (r.cur + 1 < S.words.length) { r.show(r.cur + 1); r.mark(r.cur, "self"); follow(r.cur); ended(); } } })), row(hint, done));
}
const next = () => { const r = S.round; r.show(Math.min(r.cur + 1, S.words.length - 1)); follow(r.cur); ended(); };
const ended = () => { if (S.input === "tap" && S.round.cur >= S.words.length - 1) finish(); };
function giveHint() { if (!S?.round || S.round.done) return; S.round.hint(); follow(S.round.cur); ended(); }

async function finish() {
  const me = S, r = S?.round; if (!r || r.done) return; r.finish(); clearInterval(S.timer);
  if (S.mic) S.mic.onAudio = null;
  if (S.session) { status("Checking…"); dock(el("p", { textContent: "Checking your recitation…" })); try { await S.session.end(); } catch {} if (S !== me) return; S.session = null; }
  r.settle(); // stopped early? only the part that was recited gets graded
  if (r.cur < 0) { S.rounds.pop(); chips(); closeMic(); status("Nothing heard yet"); return dock(el("p", {}, "I didn't hear any words from this range."), row(el("button", { className: "fill", textContent: "Try again", onclick: again }), el("button", { textContent: "Back", onclick: home }))); }
  r.graded = true; S.streak = r.clean && !r.stopped ? S.streak + 1 : 0;
  if (!r.stopped) S.log = logRound(S.range, r.clean, r.miss.size + r.hints.size);
  review(r);
}
function closeMic() { S.mic?.close(); S.mic = null; }
async function again() {
  if (!S) return; const me = S;
  if (S.input === "mic" && !S.mic) { try { S.mic = L.openMic(P.mic); await S.mic.ready; } catch (e) { home(); return micFail(e); } if (S !== me) return; }
  newRound();
}
const sum = (r) => { const p = []; if (r.miss.size) p.push(plural(r.miss.size, "red word")); if (r.hints.size) p.push(plural(r.hints.size, "hint")); if (r.maybe.size) p.push(plural(r.maybe.size, "maybe")); return p.join(", ") || "No mistakes caught"; };
function chips() {
  $("rounds").replaceChildren(...S.rounds.filter((r) => r.graded).map((r, i) => el("button", { className: ((S.view || S.round) === r ? "on " : "") + (r.clean ? "" : "bad"), textContent: "Round " + (i + 1) + ": " + (r.clean ? "clean" : r.miss.size + r.hints.size), onclick: () => { if (!S.round.done) return; pause(); S.view = r; paintAll(r); chips(); status("Round " + (i + 1) + ". " + sum(r)); } })));
}
function refresh(r) { if (S.session !== null) return; if ((S.view || S.round) === r) { status(sum(r)); chips(); } }
function review(r) {
  S.view = r; status(sum(r)); chips(); if (r.miss.size) follow(Math.min(...r.miss.keys()));
  const goal = +P.stop, hit = goal && S.streak >= goal;
  if (S.mode === "loop" && !r.stopped && !hit) {
    let n = r.clean ? 3 : 6; const small = el("small"), tick = () => { small.textContent = "Hiding it again in " + n; if (n-- <= 0) { clearInterval(S.timer); S.view = null; again(); } };
    dock(el("p", {}, el("b", { textContent: sum(r) }), small), row(el("button", { className: "fill", textContent: "Go now", onclick: () => { clearInterval(S.timer); again(); } }), el("button", { textContent: "Let me look", onclick: pause })));
    tick(); S.timer = setInterval(tick, 1000); return;
  }
  pause();
}
/** Review with no countdown. The mic closes here so playback comes out loud on iPhone. */
function pause() {
  clearInterval(S.timer); closeMic(); const r = S.round;
  if (S.input === "mic" && S.chunks.length && !S.recFor?.has?.(r)) { if (S.rec) URL.revokeObjectURL(S.rec); S.rec = L.wav(S.chunks); S.recFor = new Set([r]); }
  const clean = r.clean && !r.stopped, msg = el("p", {}, el("b", { textContent: clean ? "Clean round. Nice work." : sum(r) }), el("small", { textContent: clean ? "Best next step: rest it and come back " + when(S.log.due).toLowerCase() + "." : r.stopped ? "You stopped early, so this one isn't saved." : "Tap any word to mark it, unmark it, or hear it." }));
  const me = el("button", { textContent: "Hear me", onclick: (e) => S.rec && play([S.rec], e.target, "Hear me") });
  dock(msg, row(...(S.rec ? [me] : []), el("button", { textContent: "Hear reciter", onclick: (e) => play(ayahUrls(), e.target, "Hear reciter") })),
    ...(S.input === "mic" && r.events.size + (S.dbg?.sec || 0) ? [el("button", { className: "plain", textContent: "What did it hear?", onclick: () => ask("What it heard", report(S.round, S.dbg), [["Close", null, 1]]) })] : []),
    row(el("button", { className: "fill", textContent: clean ? "One more round" : "Try again", onclick: again }), el("button", { textContent: "Done for now", onclick: home })));
}
const row = (...b) => el("div", { className: "btns" }, ...b), dock = (...k) => $("dock").replaceChildren(...k);

const mine = (r) => { const t = (k) => r.words[k].a + ":" + r.words[k].w + " " + r.words[k].text, a = [...r.miss].filter(([, w]) => w === "self").map(([k]) => t(k)), b = [...(r.cleared || [])].map(t); return (a.length ? ". It missed: " + a.join("; ") : "") + (b.length ? ". Wrong marks: " + b.join("; ") : ""); };
const avg = (a) => (a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length) : 0);
function report(r, g) {
  const marks = [...r.events.values()].map((e) => { const i = r.idx(e.location); return (i === undefined ? "outside" : e.location.ayah + ":" + e.location.word + " " + r.words[i].text) + " " + e.errorClass.replace("_", " ") + " (" + e.state + ")"; });
  return "Report: heard " + g.sec.toFixed(0) + "s, loudest " + Math.round(20 * Math.log10(g.peak + 1e-6)) + " dB, words show " + avg(g.late) + " ms late, thinking " + avg(g.think) + " ms, " + (g.lag / 1000).toFixed(1) + "s behind at most. Suspected: " + (marks.join("; ") || "nothing") + mine(r) + ". Version " + VERSION + ".";
}
/* mic picker, with a small report to help find problems */
async function micCard() {
  const me = S; let list = []; try { list = (await navigator.mediaDevices.enumerateDevices()).filter((d) => d.kind === "audioinput" && d.deviceId !== "communications"); } catch {}
  if (S !== me) return; const now = me.mic?.label, g = me.dbg;
  ask("Which mic should I use?", "Now: " + (now || "none") + ". Picking a new one starts the round over. " + report(me.round, g),
    [...list.map((d) => [d.label || "Microphone", () => { P.mic = d.deviceId; save(); if (S !== me) return; clearInterval(S.timer); const old = S.session; S.session = null; if (S.round && !S.round.done) S.rounds.pop(); old?.dispose(); closeMic(); again(); }]), ["Close", null, 1]]);
}

/* listen first */
function listening() {
  spans.forEach((s) => s.classList.remove("hid")); status("Listen and read along");
  const b = el("button", { textContent: "Play again", onclick: (e) => play(ayahUrls(), e.target, "Play again") });
  dock(row(b), row(el("button", { className: "fill", textContent: PREVIEW ? "Hide it and practice" : "Hide it, I'll recite", onclick: () => begin(PREVIEW ? "tap" : "mic") }), el("button", { textContent: "Back", onclick: home })));
  play(ayahUrls(), b, "Play again");
}

/* ---------- sound ---------- */
const p3 = (n) => String(n).padStart(3, "0"), url = (s, a) => "https://everyayah.com/data/" + P.reciter + "/" + p3(s) + p3(a) + ".mp3";
const ayahUrls = () => [...groups].map(([k, g]) => { const [s, a] = k.split(":"); return [url(s, a), g]; });
let playing = null;
function stopAudio() { if (!playing) return; const q = playing; playing = null; audio.onended = audio.onerror = null; audio.pause(); q.g?.classList.remove("playing"); if (q.b) q.b.textContent = q.label; }
function play(list, b, label) {
  const same = playing && playing.b === b; stopAudio(); if (same) return;
  const q = playing = { b, label }; let i = 0; b.textContent = "Stop";
  const go = () => {
    if (playing !== q) return; q.g?.classList.remove("playing"); if (i >= list.length) return stopAudio();
    const [src, g] = Array.isArray(list[i]) ? list[i] : [list[i]]; i++; q.g = g; if (g) { g.classList.add("playing"); g.scrollIntoView({ block: "center", behavior: "smooth" }); }
    audio.src = src; audio.play().catch((e) => { if (e.name !== "AbortError") fail(); });
  };
  const fail = () => { if (playing !== q) return; stopAudio(); status(PREVIEW ? "Sound is off in this preview" : "Couldn't play the sound. Check your internet."); };
  audio.onended = go; audio.onerror = fail; go();
}

/* ---------- taps on the page ---------- */
let lastTap = 0;
$("mushaf").addEventListener("click", (e) => {
  if (!S?.round) return;
  if (!S.round.done) { const now = Date.now(); if (now - lastTap < 380) { lastTap = 0; giveHint(); } else lastTap = now; return; }
  const sp = e.target.closest(".w"); if (!sp) return; const i = +sp.dataset.i, r = S.view || S.round, w = S.words[i], bad = r.miss.has(i);
  if (S.timer) pause();
  const q = el("p", { className: "q", lang: "ar", dir: "rtl", textContent: w.text });
  const maybe = r.maybe.has(i) && !bad;
  ask(maybe ? "Not sure about this one. Did you say it right?" : bad ? WHY[r.miss.get(i)] || "Marked as a mistake." : r.hints.has(i) ? "You used a hint here." : "Did you miss this word?", names[w.s - 1][0] + " " + w.s + ":" + w.a, [
    ["Hear this ayah", () => { const g = groups.get(w.s + ":" + w.a); play([[url(w.s, w.a), g]], el("button"), ""); }, 1],
    ...(maybe ? [["I said it right", () => { r.clear(i); fix(r, i); }]] : []), bad ? ["Not a mistake, clear it", () => { r.clear(i); fix(r, i); }] : ["Mark it as a mistake", () => { r.st[i] === "hid" && (r.st[i] = "show"); r.mark(i, "self"); fix(r, i); }], ["Close"]], q);
});
function fix(r, i) { paint(r, i); if (r === S.round && !r.stopped) S.log = logRound(S.range, r.clean, r.miss.size + r.hints.size); S.view = r; refresh(r); if (r === S.round) pause(); }

/* ---------- start up ---------- */
async function boot() {
  try { await loadData(); } catch (e) { console.error(e); $("previewNote").textContent = "The Quran text didn't load. Check your internet and reload."; return; }
  $("surah").replaceChildren(...names.map((n, i) => new Option(i + 1 + ". " + n[0] + "  " + n[1], i + 1))); $("surah").value = P.surah;
  $("reciter").replaceChildren(...RECITERS.map(([v, t]) => new Option(t, v))); $("reciter").value = P.reciter; $("page").value = P.page; fillAyahs();
  $("surah").onchange = (e) => { P.surah = +e.target.value; P.from = P.to = 1; fillAyahs(); paintHome(); };
  $("from").onchange = (e) => { { const one = P.from === P.to; P.from = +e.target.value; if (one) P.to = P.from; } fillAyahs(); paintHome(); };
  $("to").onchange = (e) => { P.to = +e.target.value; paintHome(); };
  $("page").onchange = (e) => { P.page = Math.min(604, Math.max(1, Math.round(+e.target.value) || 1)); e.target.value = P.page; paintHome(); };
  $("reciter").onchange = (e) => { P.reciter = e.target.value; save(); };
  for (const id of ["by", "mode", "stop"]) $(id).onclick = (e) => { const b = e.target.closest("button"); if (b) { P[id] = b.dataset.v; paintHome(); } };
  $("start").onclick = () => begin("mic"); $("tapStart").onclick = () => begin("tap"); $("listenFirst").onclick = () => begin("listen"); $("back").onclick = home;
  $("note").textContent = PREVIEW ? "Preview: the microphone and sound only work on the real link." : "The first start downloads the listener, about 55 MB. Use Wi-Fi.";
  document.addEventListener("visibilitychange", () => { if (document.hidden && S?.mic && S.round && !S.round.done) finish().then(() => S && pause()); else if (document.hidden && S?.mic) pause(); });
  paintHome(); if (TEST) window.__t = { get S() { return S; } };
}
boot();
