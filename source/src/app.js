import { loadData, rangeWords, pageRange, rangeName, ayahWords, names, counts } from "./data.js";
import { db, save, day, logRound, logFirst, forget } from "./store.js";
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
  for (const id of ["by", "mode", "stop", "first"]) for (const b of $(id).children) { const on = b.dataset.v === P[id]; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); }
  $("byAyah").hidden = P.by !== "ayah"; $("byPage").hidden = P.by !== "page"; $("loopOpts").hidden = P.mode !== "loop"; $("learnOpts").hidden = P.mode !== "learn";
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
  for (const [label, fn, main] of buttons) c.append(el("button", { className: main ? "big" : "plain", textContent: label, onclick: () => { shut(); fn?.(); } }));
  $("veil").hidden = false; c.querySelector("button")?.focus();
}
let onShut = null; function shut() { $("veil").hidden = true; const f = onShut; onShut = null; f?.(); }
$("veil").onclick = (e) => { if (e.target === $("veil") && !$("card").querySelector("progress")) shut(); };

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
/* A round can cover one ayah of the range; r.base is where its first word sits on the page. */
const paint = (r, i) => { const c = spans[i + r.base].classList; c.toggle("hid", r.st[i] === "hid"); c.toggle("hint", r.st[i] === "hint" && !r.miss.has(i)); c.toggle("here", !r.done && r.pos === i); c.toggle("miss", r.miss.has(i)); c.toggle("maybe", r.maybe.has(i) && !r.miss.has(i)); };
const paintAll = (r) => r.words.forEach((_, i) => paint(r, i));
const status = (t) => { $("status").textContent = t; };
function follow(i, r = S.view || S.round) { const b = spans[i + (r?.base || 0)].getBoundingClientRect(); if (b.bottom > innerHeight - $("dock").offsetHeight - 50 || b.top < 90) scrollBy({ top: b.top - innerHeight * .35, behavior: "smooth" }); }

function open(input) {
  stopAll(); const r = range();
  S = { session: null, range: r, words: rangeWords(r), rounds: [], input, mode: P.mode, streak: 0, view: null };
  $("home").hidden = true; $("practice").hidden = false; $("title").textContent = rangeName(r); $("rounds").replaceChildren(); $("opts").hidden = input === "listen";
  draw(); scrollTo(0, 0);
}
async function begin(input) {
  if (input === "mic" && PREVIEW) return ask("Listening is off in this preview", "This preview page can't use the microphone. You can see how everything looks and practice by tapping.", [["Practice by tapping", () => begin("tap"), 1], ["Close"]]);
  let mic;
  if (input === "mic") { try { mic = (await0()).openMic(P.mic); } catch (e) { return micFail(e); } }
  open(input); S.mic = mic;
  if (input === "listen") return listening();
  const step = mic && P.mode === "learn" && P.first === "1"; if (step) unlock();
  if (mic && !(await getReady(S))) return;
  if (step) { S.step = steps(); S.k = 0; S.slips = 0; return stepListen(); }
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
  stopAudio(); clearInterval(S.timer); const me = S, part = S.step ? S.step[S.k] : S.from || { words: S.words, off: 0, range: S.range }, r = new Round(part.words, (i) => { if (S === me && S.round === r) { paint(r, i); } }, part.ends);
  r.base = part.off; r.name = S.step ? "Ayah " + part.words[0].a : ""; S.round = r; S.view = null; S.chunks = []; S.rounds.push(r); chips(); paintAll(r); if (S.step) follow(0, r); else scrollTo({ top: 0 });
  status(S.step ? "Your turn. " + r.name : (S.mode === "loop" ? "Round " + S.rounds.length + ". " : "") + (S.input === "mic" ? "Listening, go ahead" : "Say each word, then tap"));
  if (S.input === "mic") {
    me.wait = 0; me.dbg = { sec: 0, peak: 0, lag: 0, ev: {}, think: [], late: [] }; 
    const pcm = S.chunks, ses = S.session = S.engine.startMemorization({ from: part.range.from, to: part.range.to }, { confirm: { after: "next-word" }, minConfidence: 0.6 });
    ses.onAudio((x) => { const o = new Int16Array(x.length); for (let i = 0; i < x.length; i++) o[i] = Math.max(-1, Math.min(1, x[i])) * 32767; pcm.push(o); });
    ses.subscribe((e) => {
      me.dbg.ev[e.type === "position" ? e.state : e.type] = (me.dbg.ev[e.type === "position" ? e.state : e.type] || 0) + 1;
      const before = r.cur, was = r.pos, end = r.event(e);
      if (S !== me || S.round !== r) return; // late results from a finished round still count
      if (r.done) return refresh(r);
      if (r.cur > before) { me.lastWord = Date.now(); if (e.timeMs) me.dbg.late.push(me.dbg.sec * 1000 - e.timeMs); } if (r.pos !== was && r.pos >= 0) { me.lastWord = Date.now(); follow(r.pos); } if (end) finish();
    });
    S.mic.onAudio = TEST && window.__mute ? null : (d, rate) => { if (S !== me || S.round !== r || r.done || me.hold) return; const ms = d.length / rate * 1000; me.wait += ms; me.dbg.sec += ms / 1000; const t = performance.now(), alone = me.wait <= ms + 1; ses.pushAudio(d, rate).then(() => { me.wait -= ms; const took = performance.now() - t; if (alone && took > 4) me.dbg.think.push(took); }).catch((e) => { if (S === me && !r.done) { home(); micFail(e); } }); };
    me.lastWord = me.loudAt = me.t0 = Date.now(); const meter = el("i"), say = el("small", { textContent: "Go ahead, I'm listening." });
    S.mic.onLevel = (v) => { const db = Math.max(0, Math.min(1, (20 * Math.log10(v + 1e-6) + 65) / 50)); meter.style.width = db * 100 + "%"; me.dbg.peak = Math.max(me.dbg.peak, v); if (v > 0.003) me.loudAt = Date.now(); };
    S.timer = setInterval(() => {
      if (me.hold) return; const now = Date.now(); if (r.atEnd && now - r.atEnd > 3500 + me.wait) return finish();
      me.dbg.lag = Math.max(me.dbg.lag, me.wait);
      const quiet = now - me.loudAt > 4000, t = me.dbg.peak < 0.003 && quiet ? "I can't hear anything. Try another mic." : me.wait > 2500 ? "I'm " + Math.round(me.wait / 1000) + " seconds behind. Slow down a little." : r.away !== null ? (r.where ? "That sounds like " + names[r.where.surah - 1][0] + " " + r.where.ayah + ". " : "That doesn't match. ") + "Go back to the red word." : quiet ? "Waiting for you. Stuck? Double-tap the page." : r.cur < 0 && now - me.t0 > 6000 ? "I hear you. Start from the first word." : now - me.lastWord > 8000 ? "I hear you, but I lost your place. Go back a few words." : "I hear you. Keep going.";
      if (say.textContent !== t) say.textContent = t;
    }, 400);
    me.heard = el("div", { className: "heard" }, el("div", { className: "meter" }, meter), say, el("button", { textContent: "Mic: " + (S.mic.label.replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)$/i, "") || "Default"), onclick: micCard }));
  }
  const hint = el("button", { textContent: "Hint", onclick: giveHint }), done = el("button", { textContent: S.input === "mic" ? "I'm done" : "Finish", onclick: finish });
  if (S.input === "mic") dock(S.heard, row(hint, el("button", { textContent: "Restart", onclick: restart }), done));
  else dock(row(el("button", { className: "fill", textContent: "Next word", onclick: next }), el("button", { textContent: "I missed it", onclick: () => { if (r.cur + 1 < r.words.length) { r.show(r.cur + 1); r.mark(r.cur, "self"); follow(r.cur); ended(); } } })), row(hint, done));
}
const next = () => { const r = S.round; r.show(Math.min(r.cur + 1, r.words.length - 1)); follow(r.cur); ended(); };
const ended = () => { if (S.input === "tap" && S.round.cur >= S.round.goal) finish(); };
/** Start this round over, even from the middle. The mic stays open. */
function restart() { if (!S?.round || S.round.done) return; clearInterval(S.timer); const old = S.session; S.session = null; S.rounds.pop(); S.round = null; if (S.mic) S.mic.onAudio = null; old?.dispose(); newRound(); }
function giveHint() { if (!S?.round || S.round.done) return; S.round.hint(); follow(S.round.cur); ended(); }

async function finish() {
  const me = S, r = S?.round; if (!r || r.done) return; r.finish(); clearInterval(S.timer);
  if (S.mic) S.mic.onAudio = null;
  if (S.session) { status("Checking…"); dock(el("p", { textContent: "Checking your recitation…" })); try { await S.session.end(); } catch {} if (S !== me) return; S.session = null; }
  r.settle(); // stopped early? only the part that was recited gets graded
  if (r.cur < 0) { S.rounds.pop(); chips(); closeMic(); status("Nothing heard yet"); return dock(el("p", {}, "I didn't hear any words from this range."), row(el("button", { className: "fill", textContent: "Try again", onclick: () => again() }), S.step ? el("button", { textContent: "Hear reciter", onclick: () => again(stepListen) }) : el("button", { textContent: "Back", onclick: home }))); }
  r.graded = true; S.streak = r.clean && !r.stopped ? S.streak + 1 : 0;
  if (S.step) return stepReview(r);
  if (S.from) S.from = null; else if (!r.stopped) S.log = logRound(S.range, r.clean, r.miss.size + r.hints.size);
  review(r);
}
function closeMic() { S.mic?.close(); S.mic = null; }
async function again(then = newRound) {
  if (!S) return; const me = S;
  if (S.input === "mic" && !S.mic) { try { S.mic = L.openMic(P.mic); await S.mic.ready; } catch (e) { home(); return micFail(e); } if (S !== me) return; }
  then();
}
const sum = (r) => { const p = []; if (r.miss.size) p.push(plural(r.miss.size, "red word")); if (r.hints.size) p.push(plural(r.hints.size, "hint")); if (r.maybe.size) p.push(plural(r.maybe.size, "maybe")); return p.join(", ") || "No mistakes caught"; };
function chips() {
  $("rounds").replaceChildren(...S.rounds.filter((r) => r.graded).map((r, i) => el("button", { className: ((S.view || S.round) === r ? "on " : "") + (r.clean ? "" : "bad"), textContent: (r.name || "Round " + (i + 1)) + ": " + (r.clean ? "clean" : r.miss.size + r.hints.size), onclick: () => { if (S.round && !S.round.done) return; if (S.step) { if (!S.round) return; paintAll(S.round); clearInterval(S.timer); if (S.mic) stepPause(); } else pause(); S.view = r; paintAll(r); chips(); status((r.name || "Round " + (i + 1)) + ". " + sum(r)); } })));
}
function refresh(r) { if (S.session !== null) return; if ((S.view || S.round) === r) { status(sum(r)); chips(); } }
function review(r) {
  S.view = r; status(sum(r)); chips(); if (r.miss.size) follow(Math.min(...r.miss.keys()));
  const goal = +P.stop, hit = goal && S.streak >= goal;
  if (S.mode === "loop" && !r.stopped && !hit) {
    let n = r.clean ? 3 : 6; const small = el("small"), tick = () => { if (S.hold) return; small.textContent = "Hiding it again in " + n; if (n-- <= 0) { clearInterval(S.timer); S.view = null; again(); } };
    dock(verdict(r, small), row(el("button", { className: "fill", textContent: "Go now", onclick: () => { clearInterval(S.timer); again(); } }), el("button", { textContent: r.clean ? "Let me look" : "Hear reciter", onclick: () => { pause(); if (!r.clean) $("hear").click(); } })), ...(r.clean ? [] : [el("button", { className: "plain", textContent: "Let me look", onclick: pause })]));
    tick(); S.timer = setInterval(tick, 1000); return;
  }
  pause();
}
/** Review with no countdown. The mic closes here so playback comes out loud on iPhone. */
function pause() {
  if (S.step) return stepPause();
  clearInterval(S.timer); closeMic(); const r = S.round;
  keepRec(r);
  const clean = r.clean && !r.stopped, msg = verdict(r, clean && !r.maybe.size ? (S.log ? "Best next step: rest it and come back " + when(S.log.due).toLowerCase() + "." : "Now say the whole range from the start.") : r.stopped ? "You stopped early, so this one isn't saved." : clean ? "Tap an orange word if you said it right." : "Fix the red words, then say it again. Tap a word to change its mark.");
  const me = el("button", { textContent: "Hear me", onclick: (e) => S.rec && play([S.rec], e.target, "Hear me") });
  dock(msg, row(...(S.rec ? [me] : []), el("button", { id: "hear", textContent: "Hear reciter", onclick: (e) => play(slipUrls(r), e.target, "Hear reciter") })),
    ...(S.input === "mic" && r.events.size + (S.dbg?.sec || 0) ? [el("button", { className: "plain", textContent: "What did it hear?", onclick: () => ask("What it heard", report(S.round, S.dbg), [["Close", null, 1]]) })] : []),
    row(el("button", { className: "fill", textContent: clean ? "One more round" : "Try again", onclick: () => again() }), el("button", { textContent: "Done for now", onclick: home })));
}
/** One big line at the end of every round: right or wrong. */
function verdict(r, note) {
  const bad = r.miss.size, n = r.maybe.size, [cls, big] = bad ? ["no", plural(bad, "mistake")] : r.hints.size ? ["ask", plural(r.hints.size, "hint") + " used"] : r.stopped ? ["ask", "Not finished"] : n ? ["ask", "Check " + plural(n, "word")] : ["yes", "Clean!"];
  const more = [bad && r.hints.size ? plural(r.hints.size, "hint") : "", (bad || r.hints.size) && n ? plural(n, "word") + " to check" : ""].filter(Boolean).join(", ");
  return el("div", { className: "verdict " + cls }, el("b", { textContent: big }), ...(more ? [el("small", { textContent: more })] : []), typeof note === "string" ? el("small", { textContent: note }) : note);
}
const row = (...b) => el("div", { className: "btns" }, ...b), dock = (...k) => $("dock").replaceChildren(...k);

const keepRec = (r) => { if (S.input === "mic" && S.chunks?.length && S.recFor !== r) { if (S.rec) URL.revokeObjectURL(S.rec); S.rec = L.wav(S.chunks); S.recFor = r; } };

/* ---------- reciter first, one ayah at a time ---------- */
function steps() {
  const out = []; S.words.forEach((w, i) => { if (w.w === 1) out.push({ words: [], off: i, range: { from: { surah: w.s, ayah: w.a }, to: { surah: w.s, ayah: w.a } } }); }); // each step runs on to the end of the range, so the reader can simply keep going
  const stops = [...out.slice(1).map((x) => x.off - 1), S.words.length - 1];
  out.forEach((x, k) => { x.words = S.words.slice(x.off); x.len = stops[k] - x.off + 1; x.ends = stops.slice(k).map((e) => e - x.off); x.range.to = S.range.to; }); return out;
}
/* Change the settings without leaving the page. */
function options() {
  if (!S) return; const me = S, was = P.mode + P.first; me.hold = true;
  const seg = (id, title, list) => { const d = el("div", { className: "seg" }, ...list.map(([v, t]) => el("button", { textContent: t, onclick: () => { P[id] = v; save(); draw(); } }))); return el("div", {}, el("p", { className: "lab", textContent: title }), d); };
  const parts = [["mode", "Practice", [["learn", "First time"], ["loop", "Loop"]]], ["first", "Reciter goes first", [["1", "Before every ayah"], ["0", "No, I'll start"]]], ["stop", "Stop when I get it clean", [["1", "1 time"], ["3", "3 in a row"], ["0", "Never stop"]]]].map(([id, t, l]) => [id, l, seg(id, t, l)]);
  const draw = () => { for (const [id, l, d] of parts) { d.hidden = (id === "first" && P.mode !== "learn") || (id === "stop" && P.mode !== "loop"); [...d.querySelectorAll("button")].forEach((b, i) => { b.className = l[i][0] === P[id] ? "on" : ""; b.setAttribute("aria-pressed", l[i][0] === P[id]); }); } $("oText").textContent = P.mode + P.first === was ? "" : P.mode === "loop" ? "Loop starts from the top of your range." : "You'll pick up at the ayah you're on."; };
  const voice = el("select", { id: "oVoice", onchange: (e) => { P.reciter = e.target.value; $("reciter").value = P.reciter; save(); } }, ...RECITERS.map(([v, t]) => new Option(t, v))); voice.value = P.reciter;
  $("card").replaceChildren(el("h2", { textContent: "Options" }), ...parts.map((x) => x[2]), el("p", { className: "lab", textContent: "Reciter" }), voice, el("p", { id: "oText" }), el("button", { className: "big", textContent: "Done", onclick: shut }));
  onShut = () => { me.hold = false; if (S === me && P.mode + P.first !== was) switchTo(); }; $("veil").hidden = false; draw();
}
function switchTo() {
  const r = S.round, all = steps(), at = r ? r.base + Math.max(0, r.cur) : S.step ? S.step[S.k].off : 0; let k = 0; all.forEach((x, i) => { if (x.off <= at) k = i; });
  clearInterval(S.timer); stopAudio(); const old = S.session; S.session = null; if (r && !r.done) S.rounds.pop(); if (S.mic) S.mic.onAudio = null; old?.dispose(); S.round = S.view = null;
  S.mode = P.mode; S.streak = 0; S.step = S.from = null; if (S.input !== "mic") return again();
  if (P.mode === "learn" && P.first === "1") { unlock(); S.step = all; S.k = k; S.slips = 0; return again(stepListen); }
  if (P.mode === "learn" && k) S.from = { ...all[k], ends: [all[k].words.length - 1] };
  again();
}
/** iPhones only let a page start sound by itself if a tap already started some. */
function unlock() { audio.src = "data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAgD4AAAB9AAACABAAZGF0YQIAAAAAAA=="; audio.play().catch(() => {}); }
const stepUrl = () => { const w = S.step[S.k].words[0]; return [url(w.s, w.a), groups.get(w.s + ":" + w.a)]; };
function stepListen() {
  const me = S, k = S.k, st = S.step[k]; clearInterval(S.timer); if (S.mic) S.mic.onAudio = null; S.round = S.view = null; chips();
  for (let i = st.off; i < spans.length; i++) spans[i].className = i < st.off + st.len ? "w" : "w hid";
  const here = () => S === me && S.step && S.k === k && !S.round, turn = () => { stopAudio(); if (here()) again(); };
  status("Listen. Ayah " + st.words[0].a + (S.step.length > 1 ? " (" + (k + 1) + " of " + S.step.length + ")" : ""));
  const b = el("button", { textContent: "Play again", onclick: () => go() });
  const go = () => play([stepUrl()], b, "Play again", () => setTimeout(() => here() && !playing && turn(), 350));
  dock(el("p", {}, el("b", { textContent: "Listen first, then it's your turn." })), row(b, el("button", { className: "fill", textContent: "My turn now", onclick: turn }))); go();
}
function stepReview(r) {
  S.view = r; chips(); status(sum(r)); S.slips += r.clean ? 0 : 1; if (r.miss.size) follow(Math.min(...r.miss.keys()));
  r.kEnd = S.k + Math.max(0, r.ends.indexOf(r.goal)); if (r.kEnd > S.k) { r.name = "Ayah " + S.step[S.k].words[0].a + " to " + S.step[r.kEnd].words[0].a; chips(); }
  if (r.clean && !r.stopped) {
    if (r.kEnd >= S.step.length - 1) return stepDone();
    dock(verdict(r, "Next: ayah " + S.step[r.kEnd + 1].words[0].a + ". The reciter goes first."), row(el("button", { textContent: "Wait", onclick: stepPause })));
    const me = S; S.timer = setInterval(() => { if (me.hold) return; clearInterval(me.timer); if (S === me) nextStep(); }, r.maybe.size ? 5000 : 1800); return;
  }
  stepPause();
}
function nextStep() { const k = S.round?.kEnd ?? S.k; if (k >= S.step.length - 1) return stepDone(); S.k = k + 1; again(stepListen); }
function stepPause() {
  clearInterval(S.timer); stopAudio(); closeMic(); const r = S.round;
  // Left the page while the reciter was playing.
  if (!r) return dock(el("p", {}, el("b", { textContent: "Paused." })), row(el("button", { className: "fill", textContent: "Keep going", onclick: () => again(stepListen) }), el("button", { textContent: "Done for now", onclick: home })));
  keepRec(r); const ok = r.clean && !r.stopped, last = (r.kEnd ?? S.k) >= S.step.length - 1;
  const retry = el("button", { className: ok ? "" : "fill", textContent: "Say it again", onclick: () => again() }), on = el("button", { className: ok ? "fill" : "", textContent: last ? "Finish" : "Next ayah", onclick: nextStep });
  dock(verdict(r, ok ? (r.maybe.size ? "Tap an orange word if you said it right." : "Ready for the next one.") : r.clean ? "Say it again, all the way to the end." : "Hear it again, then say it again."),
    row(...(S.rec ? [el("button", { textContent: "Hear me", onclick: (e) => play([S.rec], e.target, "Hear me") })] : []), el("button", { id: "hear", textContent: "Hear reciter", onclick: (e) => play(r.miss.size || r.hints.size ? slipUrls(r) : [stepUrl()], e.target, "Hear reciter") })),
    el("button", { className: "plain", textContent: "What did it hear?", onclick: () => ask("What it heard", report(r, S.dbg), [["Close", null, 1]]) }), row(retry, on));
}
function stepDone() {
  clearInterval(S.timer); closeMic(); S.log = logFirst(S.range, S.slips); const n = S.step.length;
  status("All done"); dock(el("p", {}, el("b", { textContent: n > 1 ? "You did all " + n + " ayahs." : "You got it." }), el("small", { textContent: n > 1 ? "Now try them together, with no reciter." : "Now say it once with no reciter first." })),
    row(el("button", { className: "fill", textContent: n > 1 ? "Say them together" : "Say it alone", onclick: () => { S.step = null; S.rounds = []; S.streak = 0; again(); } }), el("button", { textContent: "Done for now", onclick: home })));
}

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
/** Only the ayahs with a slip in them, or the whole range if there were none. */
const slipUrls = (r) => { const k = new Set([...r.miss.keys(), ...r.hints].map((i) => r.words[i].s + ":" + r.words[i].a)), all = ayahUrls(); return k.size ? all.filter((_, i) => k.has([...groups.keys()][i])) : all; };
const ayahUrls = () => [...groups].map(([k, g]) => { const [s, a] = k.split(":"); return [url(s, a), g]; });
let playing = null;
function stopAudio() { if (!playing) return; const q = playing; playing = null; audio.onended = audio.onerror = null; audio.pause(); q.g?.classList.remove("playing"); if (q.b) q.b.textContent = q.label; }
function play(list, b, label, done) {
  const same = playing && playing.b === b; stopAudio(); if (same) return;
  const q = playing = { b, label }; let i = 0; b.textContent = "Stop";
  const go = () => {
    if (playing !== q) return; q.g?.classList.remove("playing"); if (i >= list.length) { stopAudio(); return done?.(); }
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
  const sp = e.target.closest(".w"); if (!sp) return; const r = S.view || S.round, i = +sp.dataset.i - r.base, w = r.words[i]; if (!w) return; const bad = r.miss.has(i);
  if (S.timer) pause();
  const q = el("p", { className: "q", lang: "ar", dir: "rtl", textContent: w.text });
  const maybe = r.maybe.has(i) && !bad;
  const heardMe = r === S.round && S.chunks?.length && (bad || maybe) && r.t.size;
  ask(maybe ? "Not sure about this one. Did you say it right?" : bad ? WHY[r.miss.get(i)] || "Marked as a mistake." : r.hints.has(i) ? "You used a hint here." : "Did you miss this word?", names[w.s - 1][0] + " " + w.s + ":" + w.a, [
    ...(heardMe ? [["Hear me say it", () => { const [a, b] = r.clip(i), all = S.chunks, out = []; let n = 0; for (const c of all) { const ms = n / 16; if (ms + c.length / 16 > a && ms < b) out.push(c); n += c.length; } if (out.length) { S.clip && URL.revokeObjectURL(S.clip); play([S.clip = L.wav(out)], el("button"), ""); } }, 1]] : []),
    ["Hear reciter say the ayah", () => { const g = groups.get(w.s + ":" + w.a); play([[url(w.s, w.a), g]], el("button"), ""); }, heardMe ? 0 : 1],
    ...(maybe ? [["I said it right", () => { r.clear(i); fix(r, i); }]] : []), bad ? ["I said it right, clear it", () => { r.clear(i); fix(r, i); }] : ["Mark it as a mistake", () => { r.st[i] === "hid" && (r.st[i] = "show"); r.mark(i, "self"); fix(r, i); }], ["Close"]], q);
});
function fix(r, i) { paint(r, i); if (!S.step && !r.base && r === S.round && !r.stopped) S.log = logRound(S.range, r.clean, r.miss.size + r.hints.size); S.view = r; refresh(r); if (r === S.round) pause(); }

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
  for (const id of ["by", "mode", "stop", "first"]) $(id).onclick = (e) => { const b = e.target.closest("button"); if (b) { P[id] = b.dataset.v; paintHome(); } };
  $("start").onclick = () => begin("mic"); $("tapStart").onclick = () => begin("tap"); $("listenFirst").onclick = () => begin("listen"); $("back").onclick = home; $("opts").onclick = options;
  $("note").textContent = PREVIEW ? "Preview: the microphone and sound only work on the real link." : "The first start downloads the listener, about 55 MB. Use Wi-Fi.";
  document.addEventListener("visibilitychange", () => { if (document.hidden && S?.mic && S.round && !S.round.done) finish().then(() => S && pause()); else if (document.hidden && S?.mic) { if (S.engine) pause(); } });
  paintHome(); if (TEST) window.__t = { get S() { return S; } };
}
boot();
