import { loadData, rangeWords, pageRange, pageOf, flat, pageWord, juz, lines, wordAt, rangeName, ayahWords, names, counts } from "./data.js";
import { db, save, day, logRound, logFirst, forget } from "./store.js";
import { ib, face, svg } from "./icons.js";
import { QUARTERS } from "./quarters.js";
import { Round, bare, VOWEL } from "./round.js";
import { sizeOf, passTo, lesson, knownPages, recentPages, oldPages, daysAround, startDay, refreshDay, check, remark, canAdd, addMore, extraOld, pass, tomorrow } from "./plan.js";

const $ = (i) => document.getElementById(i), P = db.prefs, audio = $("audio");
const RECITERS = [["Husary_64kbps", "Al-Husary (slow, clear)"], ["Husary_Muallim_128kbps", "Al-Husary, teaching style"], ["Minshawy_Murattal_128kbps", "Al-Minshawi"], ["Alafasy_128kbps", "Mishary Alafasy"], ["Abdul_Basit_Murattal_64kbps", "Abdul Basit"]];
const SOUND = { a: "fatha (a)", i: "kasra (i)", u: "damma (u)", "ā": "long aa", "ī": "long ee", "ū": "long oo" };
/** Which vowel was heard, and which one belongs there. */
function vowelWhy(r, i) {
  const e = [...r.events.values()].find((x) => r.idx(x.location) === i && x.errorClass === (r.miss.get(i) ?? r.maybe.get(i)) && (x.state === "confirmed" || x.state === "uncertain")), a = [...(e?.expected || "")], b = [...(e?.observed || "")];
  const k = a.length === b.length ? a.findIndex((c, j) => c !== b[j]) : -1, want = SOUND[a[k]], got = SOUND[b[k]];
  return want && got ? "Check the vowel. It should be " + want + ". It heard " + got + "." : "Check the vowels in this word. One sounded different.";
}
const WHY = { wrong_word: "It heard a different word here.", omitted_word: "This word was missed.", added_word: "It heard an extra word here.", skipped_passage: "This part was skipped.", off: "You said something else here.", self: "You marked this one." };
const plural = (n, w) => n + " " + w + (n === 1 ? "" : "s");
const el = (t, p = {}, ...k) => { const e = Object.assign(document.createElement(t), p); e.append(...k); return e; };

/* ---------- what to practice ---------- */
const lastWord = (x) => wordAt(x.surah, x.ayah) + ayahWords(x.surah, x.ayah).length - 1;
/** What the page on screen offers: all of it, or the piece of the focus that sits on it. null: the focus is on other pages. */
function pagePart(n) {
  const p = pageRange(n), f = P.focus; if (!f) return p;
  const a = Math.max(wordAt(f.from.surah, f.from.ayah), wordAt(p.from.surah, p.from.ayah)), b = Math.min(lastWord(f.to), lastWord(p.to)); if (a > b) return null;
  return { from: ayahOf(flat[a]), to: ayahOf(flat[b]) };
}
const ayahOf = (w) => ({ surah: w.s, ayah: w.a }), looping = () => !!P.focus?.repeat;
function setFocus(r, name = rangeName(r), repeat = false, by) { P.focus = { from: r.from, to: r.to, name, repeat, by: by || (r.from.surah === r.to.surah ? "ayah" : "page") }; shutPick(); P.page = pageOf(r.from.surah, r.from.ayah); home(); }
function clearFocus() { P.focus = null; home(); }
/** Next and Back sit in the bottom row; the page and juz sit just above the text. */
const NAV = { pg: 1, juz: 1, next: ib("left", "Next", () => turn(1), { id: "next", ariaLabel: "Next page" }), prev: ib("right", "Back", () => turn(-1), { id: "prev", ariaLabel: "Page before" }), mid: el("button", { id: "goto", ariaLabel: "Go to a page or juz", onclick: (e) => { if (RV) return pilesDrop(); if (!P.focus) return goCard(); if (!e.target.closest("i")) return focusCard(); shutDrop(); clearFocus(); toast("Focus is off"); } }) };
let qs; const quarters = () => qs ??= (() => { const at = [0]; flat.forEach((w, i) => { if (w.end) at.push(i + 1); }); return QUARTERS.map((n) => at[n - 1]); })(), quarterName = (k) => "Juz " + (Math.floor(k / 8) + 1) + ", quarter " + (k % 8 + 1);
/** The list for jumping around: surahs, juz or pages, with a strip of numbers on the side to slide on. */
function goCard(by = "Surah") {
  if (playing) stopAudio(); const pageAt = (w) => pageWord.findLastIndex((x) => x <= w) + 1, end = (pageWord[P.page] ?? flat.length) - 1;
  const surah = flat.slice(pageWord[P.page - 1], end + 1).find((w) => w.a === 1)?.s ?? flat[pageWord[P.page - 1]].s;
  const all = by === "Surah" ? names.map((n, k) => [k + 1, n[0], counts[k + 1] + " ayahs", pageOf(k + 1, 1)]) : by === "Juz" ? juz.map((w, k) => [k + 1, "Juz " + (k + 1), "Starts at " + names[flat[w].s - 1][0] + " " + flat[w].a, pageAt(w)]) : by === "Quarter" ? quarters().map((w, k) => [k % 8 + 1, quarterName(k), "Starts at " + names[flat[w].s - 1][0] + " " + flat[w].a, pageAt(w)]) : pageWord.slice(0, 604).map((w, k) => [k + 1, "Page " + (k + 1), names[flat[w].s - 1][0] + " " + flat[w].a, ""]);
  const now = (by === "Surah" ? surah : by === "Juz" ? NAV.juz : by === "Quarter" ? quarters().filter((w) => w <= end).length : P.page) - 1, go = (n) => { shutList(); if (!picked) clean(true); if (P.focus) { P.focus = null; toast("Focus is off"); } goPage(n); };
  const only = (n) => { const cuts = by === "Juz" ? juz : by === "Quarter" ? quarters() : null, a = cuts && flat[cuts[n - 1]], z = a && flat[(cuts[n] ?? flat.length) - 1]; return by === "Surah" ? [{ from: { surah: n, ayah: 1 }, to: { surah: n, ayah: counts[n] } }, names[n - 1][0], "surah"] : a ? [{ from: ayahOf(a), to: ayahOf(z) }, by === "Juz" ? "Juz " + n : quarterName(n - 1), by === "Juz" ? "juz" : "page"] : [(({ from, to }) => ({ from, to }))(pageRange(n)), "Page " + n, "page"]; };
  const mark = (n, name) => { const b = el("button", { className: "fo", ariaLabel: "Focus on " + name, title: "Focus on " + name, onclick: () => { const [x, nm, kind] = only(n); shutList(); setFocus(x, nm, false, kind); toast("Focus is on " + nm); } }); b.innerHTML = svg("focus"); return b; };
  const rows = all.map(([n, name, small, pg], k) => el("div", { className: "gr" + (k === now ? " on" : "") }, el("button", { className: "gm", onclick: () => go(pg || n) }, el("i", { textContent: n }), el("span", {}, name, el("small", { textContent: small })), el("u", { textContent: pg })), mark(by === "Quarter" ? k + 1 : n, name)));
  const list = el("div", { className: "gl" }, ...(by === "Page" ? [el("form", { className: "gt", onsubmit: (e) => { e.preventDefault(); const v = +e.target.firstChild.value; if (v) go(Math.min(604, Math.max(1, v))); } }, el("input", { id: "page", type: "number", inputMode: "numeric", min: 1, max: 604, placeholder: "Type a page, 1 to 604", ariaLabel: "Type a page" }), el("button", { textContent: "Go" }))] : []), ...rows);
  const step = Math.ceil(all.length / 24), marks = []; for (let k = 0; k < all.length - step / 2; k += step) marks.push(k ? Math.round(k / (step > 1 ? 5 : 1)) * (step > 1 ? 5 : 1) || 1 : 1); marks.push(all.length);
  if (by === "Quarter") marks.splice(0, marks.length, ...juz.map((_, k) => k + 1).filter((n) => n % 2)); const side = el("div", { className: "gs", ariaHidden: "true" }, ...[...new Set(marks)].map((x) => el("span", { textContent: x }))), to = (k) => rows[k].scrollIntoView({ block: "center", behavior: "instant" });
  const slide = (e) => { const b = side.getBoundingClientRect(); to(Math.round(Math.max(0, Math.min(1, (e.clientY - b.top) / b.height)) * (all.length - 1))); };
  side.onpointerdown = (e) => { side.setPointerCapture(e.pointerId); side.onpointermove = slide; slide(e); }; side.onpointerup = side.onpointercancel = () => { side.onpointermove = null; };
  sheetPage("List", el("div", { className: "gh" }, el("div", { className: "tabs" }, ...["Surah", "Juz", "Quarter", "Page"].map((t) => el("button", { className: t === by ? "on" : "", textContent: t, onclick: () => goCard(t) }))), el("button", { className: "x", ariaLabel: "Close", textContent: "✕", onclick: shutList })), el("button", { className: "ad rng", id: "focusrange", textContent: "Focus on a longer range", onclick: rangePage }), list, side);
  to(now);
}
/** The Menu: a full page with tabs at the bottom. Without a tab name it is a page of its own. */
function sheetPage(tab, ...k) {
  shutDrop(); const box = $("golist"), tabs = [["List", "list", () => goCard()], ["Revision", "cal", revision], ["Khatma", "book", khatmaPage], ["Test me", "test", testCard], ["Saved", "saved", savedPage], ["Settings", "gear", settings]];
  box.replaceChildren(...k, ...(tab ? [el("div", { className: "tb" }, ...tabs.map(([t, icon, fn]) => { const b = ib(icon, t, () => { if (RV && t !== "Revision") leaveRev(); fn(); }, { className: t === tab ? "on" : "" }); if (t === tab) b.setAttribute("aria-current", "page"); return b; }))] : [])); box.className = tab ? "tabbed" : ""; box.hidden = false;
}
/** A titled page inside the Menu. */
const menuPage = (tab, title, ...k) => sheetPage(tab, el("div", { className: "pgx" }, el("div", { className: "pt" }, el("h3", { textContent: title }), el("button", { className: "x", ariaLabel: "Close", textContent: "✕", onclick: shutList })), ...k));
const grp = (...k) => el("div", { className: "grp" }, ...k), lab2 = (t) => el("p", { className: "lab2", textContent: t });
function savedPage() {
  const all = list(), bms = [...(db.marks || [])].reverse(), hs = hlRuns();
  menuPage("Saved", "Saved", lab2("Bookmarks"), bms.length ? grp(...bms.map(markRow)) : el("p", { className: "tip", textContent: "Nothing yet. Hold an ayah and tap Bookmark." }), lab2("Highlights"), hs.length ? grp(...hs.map(hlRow)) : el("p", { className: "tip", textContent: "Nothing yet. Hold an ayah and tap a color." }), lab2("Ranges you recited"), all.length ? grp(...all.map(savedRow)) : el("p", { className: "tip", textContent: "Nothing yet. Put Focus on something, turn Hide on and say it to the end. It gets saved here with the day to do it again." }), ...(all.length || bms.length || hs.length ? [el("p", { className: "tip", textContent: "Swipe left to delete." })] : []));
}
/* ---------- highlights: a color on whole ayahs. db.hl: { "surah:ayah": color } ---------- */
const COLORS = { y: "Yellow", b: "Blue", p: "Pink", v: "Purple" }, hk = (w) => w.s + ":" + w.a;
const ayahsIn = (r) => { const o = []; let i = wordAt(r.from.surah, r.from.ayah); const z = wordAt(r.to.surah, r.to.ayah); while (i <= z) { o.push(flat[i]); i += groupLen(flat[i]); } return o; };
function setHl(ws, c) { db.hl ??= {}; for (const w of ws) if (c) db.hl[hk(w)] = c; else delete db.hl[hk(w)]; save(); remark2(); }
/** Ayahs side by side in one color are one row in the list. */
function hlRuns() {
  const o = []; for (const [k, c] of Object.entries(db.hl || {}).map(([k, c]) => [k.split(":").map(Number), c]).sort(([a], [b]) => a[0] - b[0] || a[1] - b[1])) { const l = o.at(-1); if (l && l.c === c && l.to.surah === k[0] && l.to.ayah === k[1] - 1) l.to.ayah = k[1]; else o.push({ c, from: { surah: k[0], ayah: k[1] }, to: { surah: k[0], ayah: k[1] } }); } return o;
}
/** The first words of an ayah, for the lists. */
const taste = (s, a) => el("em", { className: "aya", dir: "rtl", lang: "ar", textContent: ayahWords(s, a).slice(0, 14).join(" ") });
function goneRow(row, back) { row.onpointerdown = null; row.replaceChildren(el("span", { className: "nm", textContent: "Deleted" }), el("button", { className: "undo", textContent: "Undo", onclick: back })); }
function hlRow(h) {
  const r = { from: h.from, to: h.to }, name = rangeName(r), pg = pageOf(h.from.surah, h.from.ayah), row = el("div", { className: "sv mkr" }, el("button", { className: "nm", onclick: () => goRead(pg) }, el("span", { className: "top" }, el("i", { className: "dot hc-" + h.c }), name, el("small", { textContent: "Page " + pg })), taste(h.from.surah, h.from.ayah)), el("button", { className: "del", ariaLabel: "Delete " + name }));
  swipeDel(row, () => { setHl(ayahsIn(r)); goneRow(row, () => { setHl(ayahsIn(r), h.c); row.replaceWith(hlRow(h)); }); }); return row;
}
/* ---------- bookmarks: one ayah each, with a maroon number in the mushaf ---------- */
const markAt = (w) => (db.marks || []).findIndex((m) => m.s === w.s && m.a === w.a);
function flipMark(w) { const i = markAt(w); db.marks ??= []; if (i < 0) db.marks.push({ s: w.s, a: w.a }); else db.marks.splice(i, 1); save(); remark2(); return i < 0; }
/** Go to a page from the Menu. A focus would fade it, so that goes off. */
function goRead(n) { shutList(); if (RV) leaveRev(); shutPick(); if (P.focus) { P.focus = null; toast("Focus is off"); } clean(true); goPage(n); }
function markRow(m) {
  const name = where(m), pg = pageOf(m.s, m.a), row = el("div", { className: "sv mkr" }, el("button", { className: "nm", onclick: () => goRead(pg) }, el("span", { className: "top" }, name, el("small", { textContent: "Page " + pg })), taste(m.s, m.a)), el("button", { className: "del", ariaLabel: "Delete " + name }));
  swipeDel(row, () => { flipMark(m); goneRow(row, () => { flipMark(m); row.replaceWith(markRow(m)); }); }); return row;
}
/* ---------- Khatma: the whole Quran in as many days as they want ---------- */
// db.khatma: { days, day, at, to, hist }. at and to are the first and the last ayah of today's part. Days are counted when they are done, so a missed day piles nothing up.
const wi = (x) => wordAt(x.s, x.a), nextAyah = (x) => { const w = flat[wi(x) + groupLen(x)]; return w ? { s: w.s, a: w.a } : null; }, kOn = () => db.khatma && !db.khatma.over;
/** Where today's part ends: what is left, shared evenly over the days that are left, always to the end of a page. */
function kEnd(at, left) {
  const i = wi(at), p = pageOf(at.s, at.a), a = pageWord[p - 1], pos = p - 1 + (i - a) / ((pageWord[p] ?? flat.length) - a), z = left <= 1 ? 604 : Math.min(604, Math.max(p, Math.round(pos + (604 - pos) / left))), w = flat[(pageWord[z] ?? flat.length) - 1]; return { s: w.s, a: w.a };
}
/** They read up to this ayah. Before today's end it only moves the start; at the end or past it, the day is done and the marks go to the next day. */
function kRead(x) {
  const k = db.khatma, n = nextAyah(x), full = wi(x) >= wi(k.to); (k.hist ??= []).push({ day: k.day, at: k.at, to: k.to, days: k.days }); k.hist = k.hist.slice(-5);
  if (!n) { k.over = true; k.day = k.days; } else { k.at = n; if (full) { k.day++; if (k.day > k.days) k.days = k.day; k.to = kEnd(n, k.days - k.day + 1); } } save(); remark2();
  toast(!n ? "You finished the whole Quran. Alhamdulillah!" : full ? "Day " + (k.day - 1) + " done. Next: " + kPages(k).toLowerCase() : "Saved. Start again from " + where(n));
}
const kPages = (k) => { const a = pageOf(k.at.s, k.at.a), z = pageOf(k.to.s, k.to.a); return a === z ? "Page " + a : "Pages " + a + " to " + z; };
function khatmaPage(edit) {
  const k = db.khatma, small = (c, s) => el("small", { className: c, textContent: s });
  if (!k || edit === true) {
    const was = k && !k.over, from = was ? k.at : { s: 1, a: 1 }, min = was ? k.day : 1, clampN = (n) => Math.max(min, Math.min(604, Math.round(n) || 0)); let here = false; const open = flat[pageWord[P.page - 1]], note = el("p", { className: "tip", id: "kper" }), box = el("input", { type: "number", inputMode: "numeric", min, max: 604, value: was ? k.days : 30, id: "kdays", ariaLabel: "How many days" }), st = () => was ? from : here ? { s: open.s, a: open.a } : from;
    const go = el("button", { className: "big", id: "kgo", textContent: was ? "Save" : "Start my khatma", onclick: () => { const days = clampN(box.value), at = st(); if (was) { k.days = days; k.to = kEnd(k.at, days - k.day + 1); } else db.khatma = { days, day: 1, at, to: kEnd(at, days), hist: [] }; save(); remark2(); khatmaPage(); } });
    const tell = () => { const n = +box.value, ok = n >= min && n <= 604 && Number.isInteger(n); go.disabled = !ok; const left = n - (was ? k.day - 1 : 0), per = (604 - (pageOf(st().s, st().a) - 1)) / left; note.textContent = !ok ? "Type a number from " + min + " to 604" : per < 1.5 ? "About a page a day" : "About " + Math.round(per) + " pages a day"; }; box.oninput = tell; box.onfocus = () => box.select();
    const tabs = el("div", { className: "tabs" }), paint = () => tabs.replaceChildren(...[["The beginning", false], ["Page " + P.page, true]].map(([t, v]) => el("button", { className: v === here ? "on" : "", textContent: t, onclick: () => { here = v; paint(); tell(); } }))); paint(); tell();
    return menuPage("Khatma", "Khatma", el("p", { className: "sub", textContent: was ? "You are on day " + k.day + "." : "Read the whole Quran, a little every day." }), el("div", { className: "rw" }, el("span", { textContent: "How many days?" }), box), ...(was || P.page === 1 ? [] : [lab2("Start from"), tabs]), note, go, ...(was ? [el("button", { className: "plain", textContent: "Back", onclick: () => khatmaPage() })] : []));
  }
  const pct = k.over ? 100 : Math.round(wi(k.at) / flat.length * 100), bar = el("i"); bar.style.width = pct + "%"; const act = (e, fn) => { e.stopPropagation(); fn(); }, read = () => goRead(pageOf(k.at.s, k.at.a));
  const start = el("button", { className: "pgo", id: "kread", onclick: (e) => act(e, k.over ? () => { delete db.khatma; save(); khatmaPage(); } : read) }, k.over ? "New one" : "Read"), pen = el("button", { className: "pch", id: "kedit", ariaLabel: "Change the days", onclick: (e) => act(e, () => khatmaPage(true)) }); start.insertAdjacentHTML("beforeend", svg("right")); pen.innerHTML = svg("pen") + "Change";
  const nm = el("div", { className: "nm", onclick: k.over ? null : read }, el("div", { className: "pln" }, el("span", {}, el("strong", { textContent: k.over ? "You finished!" : "Day " + k.day + " of " + k.days }), small("", k.over ? "The whole Quran. Alhamdulillah." : pct + "% of the Quran read")), start), el("div", { className: "pgb" }, bar), ...(k.over ? [] : [el("div", { className: "pln low" }, el("span", {}, small("pp3", "Today: " + kPages(k).toLowerCase()), small("tm", where(k.at) + " to " + where(k.to))), pen), el("button", { className: "mk", id: "kdone", textContent: "Mark today done", onclick: (e) => act(e, () => { kRead(k.to); khatmaPage(); }) })]));
  const row = el("div", { className: "sv" }, nm, el("button", { className: "del", ariaLabel: "Delete this khatma" })); swipeDel(row, () => { const old = db.khatma; delete db.khatma; save(); remark2(); khatmaPage(); $("golist").querySelector(".pgx").append(grp(el("div", { className: "sv" }, el("span", { className: "nm", textContent: "Khatma deleted" }), el("button", { className: "undo", textContent: "Undo", onclick: () => { db.khatma = old; save(); remark2(); khatmaPage(); } })))); }); const g = grp(row); g.classList.add("plan", "kh");
  menuPage("Khatma", "Khatma", g, ...(k.hist?.length ? [el("button", { className: "ad", id: "kundo", textContent: "Undo the last one", onclick: () => { const h = k.hist.pop(); delete k.over; Object.assign(k, h); save(); remark2(); khatmaPage(); } })] : []), el("p", { className: "tip", textContent: k.over ? "Swipe left to delete." : "Today starts and ends at the green ayahs. Stopped somewhere else? Hold that ayah. Swipe left to delete." }));
}
/* The marks on the page: green for the khatma, maroon for a bookmark. Every page gets them the moment it is drawn. */
let marksNo = 1;
function paintMarks(pg) {
  if (pg.dataset.km === String(marksNo)) return; pg.dataset.km = marksNo; pg.querySelectorAll(".bm,.kn").forEach((x) => x.classList.remove("bm", "kn")); pg.querySelectorAll(".kb").forEach((x) => x.classList.remove("kb")); pg.querySelectorAll(".hb").forEach((x) => x.remove());
  const a = pageWord[pg.dataset.pg - 1], z = pageWord[pg.dataset.pg] ?? flat.length, on = (x) => { const i = wi(x); return i < z && i + groupLen(x) > a; }, ks = kOn() ? [db.khatma.at, db.khatma.to].filter(on) : [], ms = (db.marks || []).filter(on), hl = db.hl || {}; let tint = false; for (let i = a; i < z && !tint; i++) tint = !!hl[hk(flat[i])]; if (!ks.length && !ms.length && !tint) return;
  const same = (l, w) => l.some((x) => x.s === w.s && x.a === w.a); let i = a;
  for (const ln of pg.querySelectorAll(".ln")) {
    const hit = [], runs2 = []; if (tint) { let n = i, w; for (const x of ln.children) { if (x.matches(".w,.o:not(.n)")) w = flat[n++]; else if (!x.classList.contains("n")) continue; const c = w && hl[hk(w)], l = runs2.at(-1); if (l && l.c === c) l.x.push(x); else runs2.push({ c, x: [x] }); } }
    for (const x of ln.children) { if (x.matches(".w,.o:not(.n)")) { if (same(ks, flat[i])) hit.push(x); i++; } else if (x.classList.contains("n")) { const w = flat[i - 1]; if (same(ms, w)) x.classList.add("bm"); if (same(ks, w)) { x.classList.add("kn"); hit.push(x); } } }
    const tints = runs2.filter((t) => t.c); if (!hit.length && !tints.length) continue; const L = ln.getBoundingClientRect(); if (!L.width) continue;
    for (const t of tints) { const r = t.x.map((x) => x.getBoundingClientRect()), b = el("i", { className: "hb hc-" + t.c }); b.style.left = "calc(" + ((Math.min(...r.map((x) => x.left)) - L.left) / L.width * 100).toFixed(2) + "% - 3px)"; b.style.right = "calc(" + ((L.right - Math.max(...r.map((x) => x.right))) / L.width * 100).toFixed(2) + "% - 3px)"; t.b = b; } ln.classList.toggle("tint", tints.length > 0); ln.append(...tints.map((t) => t.b)); if (!hit.length) continue; const r = hit.map((x) => x.getBoundingClientRect()); ln.classList.add("kb"); ln.style.setProperty("--ka", ((Math.min(...r.map((x) => x.left)) - L.left) / L.width * 100).toFixed(2) + "%"); ln.style.setProperty("--kz", ((L.right - Math.max(...r.map((x) => x.right))) / L.width * 100).toFixed(2) + "%");
  }
}
const allMarks = () => document.querySelectorAll("#mushaf .pg").forEach(paintMarks), remark2 = () => { marksNo++; allMarks(); if (resting()) dues(); };
new MutationObserver(allMarks).observe($("mushaf"), { childList: true, subtree: true }); document.fonts?.ready.then(() => { if (flat.length) { marksNo++; allMarks(); } });
function settings() {
  const how = (on) => on ? "On: pages move up and down" : "Off: swipe pages sideways", roll = toggle("Scroll up and down", how(P.scroll === "1"), P.scroll === "1", (on) => { roll.querySelector("small").textContent = how(on); setScroll(on); }, "scroll");
  const who = () => RECITERS.find(([v]) => v === P.reciter)[1], voices = el("div", { hidden: true }), voice = opt("Voice", "", () => { voices.hidden = !voices.hidden; paint1(); }), paint1 = () => { voice.lastChild.textContent = who() + (voices.hidden ? " ▾" : " ▴"); voices.replaceChildren(...RECITERS.map(([v, t]) => opt(t, v === P.reciter ? "✓" : "", () => { if (playing) stopAudio(); P.reciter = v; save(); times(); voices.hidden = true; paint1(); }))); }; voice.id = "voice"; paint1();
  menuPage("Settings", "Settings", lab2("Reciter"), grp(voice, voices, toggle("Reciter goes first", "He says an ayah, then you", P.first === "1", (on) => { P.first = on ? "1" : "0"; save(); if (!resting()) home(); }, "first")), lab2("Page"), grp(toggle("Dark page", "Easier at night", P.dark === "1", (on) => { P.dark = on ? "1" : "0"; save(); theme(); }, "dark"), roll), lab2("Help"), grp(opt("Show me around", "›", () => { shutList(); tour(0); }), opt("About the app", "›", () => { shutList(); about(); })));
}
function shutList() { $("golist").hidden = true; $("golist").replaceChildren(); }
/* The two bars float over the page. bare: they are away and only the page shows, with a small Start (or Stop) in the corner. */
let tightT; const isBare = () => document.body.classList.contains("bare");
function clean(on) { if (on === isBare()) return; if (on) { shutDrop(); aim(false); } const c = document.body.classList; c.remove("hear"); c.toggle("bare", on); clearTimeout(tightT); if (!on) return c.remove("tight");
  // The room under the page that the bars needed goes away after they are gone. If they had scrolled into it, the page eases back first.
  const spare = parseFloat(getComputedStyle($("mushaf")).paddingBottom) - (scrolly() ? 60 : 6), top = Math.max(0, document.documentElement.scrollHeight - innerHeight - spare); if (scrollY > top && !scrolly()) scrollTo({ top, behavior: calm.matches ? "instant" : "smooth" });
  tightT = setTimeout(() => { if (isBare()) c.add("tight"); }, 420);
}
/** While he recites the page, the bottom row is his: his name (tap to change him), Pause and Stop. */
const REP = { n: 0, c: 1 }; // the ayah being read: n times in all, this is time c
function player() {
  const who = el("button", { className: "who", id: "who", onclick: () => reciterMenu(who) }, el("b", { textContent: RECITERS.find(([v]) => v === P.reciter)[1].replace(/ \(.*/, "") + " ▾" }), el("small", { id: "whoat" })); let t, held = false;
  const more = ib("loop", "Repeat", () => { if (held) { held = false; return; } REP.n = REP.n >= 10 ? 0 : Math.max(REP.n, REP.c) + 1; if (!REP.n) REP.c = 1; playerAt(); }, { id: "prep" }); more.onpointerdown = () => { held = false; t = setTimeout(() => { held = true; REP.n = 0; REP.c = 1; playerAt(); }, 500); }; more.onpointerup = more.onpointerleave = more.onpointercancel = () => clearTimeout(t); more.oncontextmenu = (e) => e.preventDefault();
  return el("div", { className: "pp", id: "player" }, el("div", { className: "pp1" }, who, el("button", { className: "x", id: "pstop", ariaLabel: "Stop listening", textContent: "✕", onclick: () => { stopAudio(); clean(false); } })), el("div", { className: "pgb" }, el("i", { id: "pbar" })), el("div", { className: "pp2" }, ib("back1", "Ayah back", () => hop(-1), { id: "pback" }), ib("pause", "Pause", () => hold(!playing?.held), { id: "pz", className: "main" }), ib("next1", "Next ayah", () => hop(1), { id: "pnext" }), more));
}
audio.addEventListener("timeupdate", () => { const b = $("pbar"); if (b && playing?.full && audio.duration > 0) b.style.width = Math.min(100, audio.currentTime / audio.duration * 100) + "%"; });
function playerAt() { const q = playing; if (!q?.full || !$("player")) return; const w = q.g && flat[q.g.at]; $("whoat").textContent = (w ? names[w.s - 1][0] + ", ayah " + w.a : "") + (REP.n ? " · " + REP.c + " of " + REP.n : "") + (q.held ? " · paused" : ""); lockCard(w); face($("pz"), q.held ? "go" : "pause", q.held ? "Play" : "Pause"); face($("prep"), "loop", REP.n ? REP.n + " times" : "Repeat"); $("prep").classList.toggle("lit", !!REP.n); }
/** One ayah back or on. Repeat is for one ayah, so it ends here. */
function hop(d) {
  const q = playing, w = q?.full && q.g && flat[q.g.at]; if (!w) return; const k = d < 0 ? q.g.at - 1 : wordAt(w.s, w.a) + q.g.list.length, only = q.full !== true && q.full, f = only || P.focus, to = flat[k], id = to && to.s + ":" + to.a; if (!to) return;
  if (f) { const n = (x) => x.surah * 1000 + x.ayah, v = to.s * 1000 + to.a; if (v < n(f.from) || v > n(f.to)) return; }
  if (!only) { REP.n = 0; REP.c = 1; } const keep = { ...REP }; if (q.held) { q.held = false; awake(); } const l = q.list.findIndex((x) => x[1] === groups.get(id)); if (groups.has(id) && l >= 0) return q.jump(l);
  stopAudio(true); if (!groups.has(id)) { const p = pageOf(to.s, to.a); PK = null; if (p !== P.page) goPage(p, d); } listen({ surah: to.s, ayah: to.a, only }); if (only) { Object.assign(REP, keep); playerAt(); }
}
function hold(on) {
  const q = playing; if (!q || !!q.held === on) return; q.held = on; if (on) { audio.pause(); } else { awake(); const f = q.after; q.after = null; f ? f() : audio.play().catch(() => stopAudio()); } playerAt();
}
/** Another reciter, from the same word. The first one keeps going until the new one is ready. */
async function swap(v) {
  const q = playing, w0 = q?.g && flat[q.g.at]; P.reciter = v; save(); playerAt(); if ($("who")) $("who").querySelector("b").textContent = RECITERS.find(([x]) => x === v)[1].replace(/ \(.*/, "") + " ▾"; if (!q?.full || !w0) return void times();
  await Promise.race([Promise.all([times(v), fetchAhead(url(w0.s, w0.a))]), new Promise((ok) => setTimeout(ok, 4000))]); if (playing !== q || P.reciter !== v) return;
  const w = flat[q.g.at], k = clock[v]?.now && q.box ? Math.max(0, q.g.list.indexOf(q.box)) : 0; const keep = { ...REP }; stopAudio(true); listen({ ...ayahOf(w), word: k, only: q.full !== true && q.full }); Object.assign(REP, keep); playerAt();
}
function corner() {
  if (resting()) {
    const on = !!playing?.full, has = !!$("player"); if (on && !has) $("dock").replaceChildren(player()); if (!on) document.body.classList.remove("hear"); if (!on && has) $("dock").replaceChildren(...(RV ? [revBar()] : restBar())); if (on) playerAt();
    if (!playing && PK !== null) return unpeek(); if (!playing && scrolly()) rolled();
  } if (RV?.fix && RV.heard && !playing && resting()) { RV.heard = false; clean(false); fixPop(); } face($("quick"), playing ? "stop" : "mic", playing ? "Stop" : "Start"); }
/** The part of the screen that nothing covers: [top, bottom]. */
function open2() { const c = document.body.classList; if (c.contains("rest") && c.contains("bare")) return [4, c.contains("hear") ? $("dock").getBoundingClientRect().top : innerHeight - 20]; if (c.contains("slim")) return [0, innerHeight - 36]; return [c.contains("live") ? 4 : $("bar").getBoundingClientRect().bottom, $("dock").getBoundingClientRect().top]; }
const theme = () => { const d = P.dark === "1"; document.documentElement.dataset.theme = d ? "dark" : "light"; document.querySelector("meta[name=theme-color]").content = d ? "#3a2923" : "#F6EEDD"; };
function paintBar() {
  const pg = onScreen(), last = pageWord[pg] ?? flat.length, f = P.focus; sl.paint(); NAV.juz = juz.filter((x) => x < last).length; NAV.next.disabled = pg >= 604; NAV.prev.disabled = pg <= 1;
  NAV.mid.textContent = names[flat[pageWord[pg - 1]].s - 1][0] + " · Page " + pg + " · Juz " + NAV.juz; save(); if (f) NAV.mid.replaceChildren(el("b", { textContent: f.name }), f.repeat ? " · repeating" : "", el("i", { textContent: "✕" })); NAV.mid.classList.toggle("on", !!f); if (RV) { const [a, b] = whereRev(); NAV.mid.replaceChildren(el("b", { textContent: a + " ▾" }), el("small", { textContent: b })); }
  for (const [id, on] of [["tHide", P.hide === "1"]]) $(id).setAttribute("aria-pressed", on);
  $("fbar").hidden = !aiming; if (aiming) $("fbar").replaceChildren(el("span", { id: "aimtext" }, el("b", { textContent: "Tap the ayah" }), " you want in parts"), el("button", { className: "x", ariaLabel: "Never mind", textContent: "✕", onclick: () => aim(false) }));
}
/** Show another mushaf page. Looking around never changes the focus. dir: 1 = the next page, sliding in from the left. from: how far a finger already dragged it. */
/** The page on either side, drawn before it is needed. */
const sides = new Map(); let sideKey = "";
function sidePage(n) {
  if (n < 1 || n > 604) return null; const key = JSON.stringify(P.focus || 0) + P.hide; if (key !== sideKey) { sides.clear(); sideKey = key; }
  let pg = sides.get(n); if (!pg) { const r = pagePart(n), a = r ? wordAt(r.from.surah, r.from.ayah) : 0; pg = pageEl(n, a, r ? lastWord(r.to) + 1 : 0, false); sides.set(n, pg); for (const k of sides.keys()) if (Math.abs(k - onScreen()) > 2) sides.delete(k); } return pg;
}
function goPage(n, dir = 0, from = 0, v = 0) {
  if (busy()) return toast("Finish or stop this round first");
  if (scrolly()) return rollTo(n, dir);
  const m = $("mushaf"), old = m.querySelector(".pg"), up = scrollY, one = m.querySelectorAll(".pg").length === 1; m.getAnimations().forEach((a) => a.cancel());
  P.page = Math.min(604, Math.max(1, Math.round(n) || 1)); home(); scrollTo(0, 0);
  if (dir && one && old) { const g = ghost(old), W = innerWidth; g.style.top = -up + "px"; g.style.left = dir * W + "px"; m.append(g); glide(m, from - dir * W, () => g.remove(), v); }
}
/* Looking ahead while he recites: another page is laid over the one he is on (PK). His page stays underneath (.under), so the sound and the box go on. */
let PK = null; const onScreen = () => PK ?? P.page;
function peek(n, dir = 0, from = 0, v = 0) {
  const m = $("mushaf"), live = inUse(), old = m.querySelector(":scope > .pg:not(.under)"); if (!live || n < 1 || n > 604) return; m.getAnimations().forEach((a) => a.cancel()); m.querySelectorAll(":scope > .ghost").forEach((x) => x.remove());
  const copy = dir && old ? old.cloneNode(true) : null, up = scrollY; m.querySelectorAll(":scope > .pk").forEach((x) => { x.remove(); x.classList.remove("pk", "nb"); });
  if (n === P.page) { PK = null; live.classList.remove("under"); } else { PK = n; live.classList.add("under"); const pg = sidePage(n); pg.classList.add("pk", "nb"); pg.querySelectorAll(".hid").forEach((w) => w.classList.remove("hid")); m.append(pg); }
  paintBar(); if (!dir) return; scrollTo(0, 0); strayed = false;
  if (copy) { const g = ghost(copy), W = innerWidth; g.style.top = -up + "px"; g.style.left = dir * W + "px"; m.append(g); glide(m, from - dir * W, () => g.remove(), v); } setTimeout(() => { if (PK === n) { sidePage(n + 1); sidePage(n - 1); } }, 300);
}
/** He stopped while another page was showing: that page becomes the one in use. */
function unpeek() { if (PK === null) return; P.page = PK; PK = null; sides.clear(); home(); }
let strayed = false; // they scrolled away from his word: leave them there until it is back on screen
for (const k of ["touchmove", "wheel"]) addEventListener(k, (e) => { if (playing && resting() && e.target.closest?.("#mushaf")) strayed = true; }, { passive: true });
const calm = matchMedia("(prefers-reduced-motion: reduce)");
/** A page that is only passing by. It sits exactly as high as the real one, so a swipe never moves up or down. */
function ghost(x) { const g = el("div", { className: "ghost" }, x); g.style.paddingTop = getComputedStyle($("mushaf")).paddingTop; return g; }
/** Slide the page to rest from x. */
function glide(m, x, then, v = 0) { // v: how fast the finger left, so the page carries on at that speed
  const ms = Math.max(140, Math.min(260, v > .2 ? Math.abs(x) / v * 1.6 : 260)), a = m.animate([{ transform: "translateX(" + x + "px)" }, { transform: "none" }], { duration: calm.matches ? 1 : ms, easing: "cubic-bezier(.2,.75,.25,1)" }); a.onfinish = a.oncancel = then; }
const busy = () => S?.mic || (S?.round && !S.round.done) || (S?.test && !S.test.over) || S?.part;
const turn = (d, from, v) => { if (RV) return revStep(d); if (playing && resting() && !scrolly()) return peek(onScreen() + d, d, from, v); const p = P.page + d; if (p >= 1 && p <= 604) goPage(p, d, from, v); };
/* Scroll up and down: the whole mushaf is one long strip with a place (.slot) for every page, all the same height, so a fast
   flick never runs into an end. Pages are drawn as they come near (.nb, only there to look at). Once the scrolling
   rests on one, it becomes the page in use, without moving anything on screen. */
const scrolly = () => P.scroll === "1" && !RV, inUse = () => $("mushaf").querySelector(".pg:not(.nb):not(.ghost .pg)"), slots = []; let slotH = 0, slotKey = "", filling = 0;
const pageTop = () => 6;
/** y: where the top of the page in use should sit on screen. */
function near(y = pageTop()) {
  const m = $("mushaf"), me = inUse(); if (!me || m.querySelectorAll(":scope > .pg").length > 1) return;
  if (!slots.length) for (let p = 1; p <= 604; p++) slots.push(el("div", { className: "slot" }));
  const h = me.offsetHeight + 26, key = JSON.stringify(P.focus || 0), mine = slots[P.page - 1];
  for (const x of slots) { const c = x.firstChild; if (c && c !== me && (key !== slotKey || x === mine || !c.classList.contains("nb"))) c.remove(); } slotKey = key;
  if (h !== slotH || !m.style.getPropertyValue("--sh")) { slotH = h; m.style.setProperty("--sh", h + "px"); } mine.append(me); if (slots[0].parentNode !== m) m.replaceChildren(...slots);
  scrollBy({ top: me.getBoundingClientRect().top - y, behavior: "instant" }); fill(9);
}
/** Draws the pages around the middle of the screen, nearest first, and clears the ones far away. most: how many at once, the rest come in the next frames. */
function fill(most = 2) {
  cancelAnimationFrame(filling); if (slots[0]?.parentNode !== $("mushaf")) return; const on = Math.min(604, Math.max(1, Math.floor((innerHeight / 2 - slots[0].getBoundingClientRect().top) / slotH) + 1));
  for (const d of [0, 1, -1, 2, -2, 3, -3, 4, -4]) {
    const n = on + d, x = slots[n - 1]; if (!x || x.firstChild) continue; if (most-- <= 0) { filling = requestAnimationFrame(() => fill()); break; }
    const r = pagePart(n), a = r ? wordAt(r.from.surah, r.from.ayah) : 0, pg = pageEl(n, a, r ? lastWord(r.to) + 1 : 0, false); pg.classList.add("nb"); pg.dataset.p = n; x.append(pg);
  }
  slots.forEach((x, i) => { if (Math.abs(i + 1 - on) > 9 && x.firstChild?.classList.contains("nb")) x.replaceChildren(); });
}
function noNear() { const m = $("mushaf"); if (slots[0]?.parentNode !== m) return; const me = inUse(), y = me.getBoundingClientRect().top; m.replaceChildren(me); scrollBy({ top: me.getBoundingClientRect().top - y, behavior: "instant" }); }
addEventListener("resize", () => { if (scrolly() && resting() && slots[0]?.parentNode === $("mushaf")) { const me = inUse(); near(me.getBoundingClientRect().top); } });
let still = false;
/** Make page n the one in use. dir: then slide to its top. */
function rollTo(n, dir) {
  n = Math.min(604, Math.max(1, Math.round(n) || 1)); const nb = $("mushaf").querySelector('.nb[data-p="' + n + '"]'), y = (nb ?? (strayed && slots[0]?.parentNode === $("mushaf") ? slots[n - 1] : null))?.getBoundingClientRect().top; P.page = n;
  const mid = strayed && slots[0]?.parentNode === $("mushaf") ? slots.find((x) => x.getBoundingClientRect().bottom > innerHeight / 2) : null, was = mid?.getBoundingClientRect().top;
  still = true; home(); still = false; if (y === undefined || dir === 0) return; near(y); if (mid) scrollBy({ top: mid.getBoundingClientRect().top - was, behavior: "instant" }); // looking ahead: what they are reading does not move
  if (dir && !strayed) scrollBy({ top: y - pageTop(), behavior: calm.matches ? "instant" : "smooth" });
}
let rest1, touching = false;
addEventListener("touchstart", () => { touching = true; }, { passive: true }); for (const k of ["touchend", "touchcancel"]) addEventListener(k, (e) => { touching = e.touches.length > 0; rolled(); }, { passive: true });
function rolled() {
  if (!scrolly()) return; if (resting()) fill(); clearTimeout(rest1); rest1 = setTimeout(() => {
    if (touching || !resting() || playing || !$("tour").hidden) return; const mid = innerHeight / 2;
    const on = [...$("mushaf").querySelectorAll(".nb")].find((x) => { const b = x.getBoundingClientRect(); return b.top <= mid && b.bottom > mid; }); if (on) { rollTo(+on.dataset.p); if (!picked) clean(true); }
  }, 160);
}
addEventListener("scroll", rolled, { passive: true });
new ResizeObserver(() => document.documentElement.style.setProperty("--bh", $("bar").offsetHeight + "px")).observe($("bar"));
function setScroll(on) { P.scroll = on ? "1" : "0"; save(); document.body.classList.toggle("scrolly", on); if (!resting()) return; if (on) near(); else { noNear(); scrollTo(0, 0); } }
let soon, soon2;
/** Listen: tap to play, hold to pick another reciter. */
function listenBtn() {
  const b = ib("hear", "Listen", () => { if (held) { held = false; return; } listen(); }, { id: "listen" }); let t, held = false;
  b.onpointerdown = () => { held = false; if (!playing) t = setTimeout(() => { held = true; reciterMenu(b); }, 450); }; b.onpointerup = b.onpointerleave = b.onpointercancel = () => clearTimeout(t); b.oncontextmenu = (e) => e.preventDefault(); return b;
}
const restBar = () => [bi(listenBtn(), ib("mic", "Start", begin, { id: "start", className: "main" }), ib("cal", "Revision", revision, { id: "revision" }), ib("test", "Test me", testCard, { id: "testme" }))];
/** Resting: the text is showing, nothing is running. */
function home() { PK = null; shutSlip(); if (RV) { shutPop(); P.hide = RV.cover ?? (RV.pile === "new" || RV.look ? "0" : "1"); }
  const r = pagePart(P.page); open("mic", r || pageRange(P.page), !r); paintBar(); status("");
  dues();
  dock(...(RV ? [revBar()] : restBar())); corner();
  clearTimeout(soon); soon = setTimeout(() => { if (resting() && !playing) readyPage(); }, 150); if (!RV && !scrolly()) { clearTimeout(soon2); soon2 = setTimeout(() => { if (resting() && !scrolly()) { sidePage(P.page + 1); setTimeout(() => { if (resting()) sidePage(P.page - 1); }, 30); } }, 60); } // ready for Listen once they settle on a page
  document.body.classList.add("rest"); restCover(); if (scrolly()) near(); if (P.focus && spans.length && !still) requestAnimationFrame(() => resting() && follow(0, { base: 0 })); if (picked) drawPick();
}
/** Ranges whose day has come, above the page. */
function dues() { if (RV) return $("rounds").replaceChildren(); if (S?.round || S?.test || S?.part) return; const due = Object.values(db.ranges).filter((e) => e.due <= day()); $("rounds").replaceChildren(...(P.focus ? [] : due).map((e) => el("button", { textContent: "Today: " + rangeName(e.range), onclick: () => setFocus(e.range) }))); if (kOn() && pageOf(db.khatma.to.s, db.khatma.to.a) === P.page) $("rounds").prepend(el("button", { className: "kp", id: "kpill", textContent: "✓ Khatma day " + db.khatma.day + " done", onclick: () => kRead(db.khatma.to) })); }
/** The reciter goes on page after page. With a focus he stays inside it. */
function listen(at) {
  if (playing) return stopAudio(); if (!at && picked && picked.a === picked.b) { at = ayahOf(picked.a); shutPick(); if (P.focus && !groups.has(at.surah + ":" + at.ayah)) P.focus = null; } // one ayah: he starts there and keeps going
  const only = at ? at.only : picked && pickedRange(), f = only || P.focus; if (only && !at) at = only.from; REP.n = 0; REP.c = 1; if (at?.surah && !groups.has(at.surah + ":" + at.ayah)) goPage(pageOf(at.surah, at.ayah)); const first = f ? pageOf(f.from.surah, f.from.ayah) : 1, last = f ? pageOf(f.to.surah, f.to.ayah) : 604; if (!spans.length) goPage(first);
  if (!(TEST && window.__bars)) { clean(true); document.body.classList.add("hear"); } let skip = at?.surah ? Math.max(0, [...groups.keys()].indexOf(at.surah + ":" + at.ayah)) : 0; // at: the ayah to start on, only for the first page
  let word = at?.word; const go = () => { const l = (only ? ayahUrls().filter(([, g]) => g.at <= wordAt(only.to.surah, only.to.ayah)) : ayahUrls()).slice(skip); if (word && l[0]) l[0].push(word); word = 0; play(l, $("listen"), () => { if (!resting()) return; skip = 0; let to = P.page < last ? P.page + 1 : !only && f && looping() ? first : 0; if (!to && only) { if (REP.c >= REP.n) { REP.n = 0; REP.c = 1; return clean(false); } REP.c++; if (P.page !== first) goPage(first); skip = Math.max(0, [...groups.keys()].indexOf(only.from.surah + ":" + only.from.ayah)); return go(); } if (!to) return; const k = PK, y = scrollY; goPage(to, k === null && to > first ? 1 : 0); if (k !== null) { if (k !== to) peek(k); scrollTo(0, y); } go(); }, (i) => { if (i + skip >= groups.size - 2 && P.page < last) { const w = flat[pageWord[P.page]]; if (w) fetchAhead(url(w.s, w.a)); } }, only || true); }; go();
}
/** Resting with Hide on: the words are covered right away, so the switch does what it says. */
const resting = () => document.body.classList.contains("rest");
function restCover() { if (resting()) [...spans, ...document.querySelectorAll("#mushaf .nb .w")].forEach((s) => s.classList.toggle("hid", covers())); }
/* The page slider: only when the buttons are away. Like the mushaf, page 1 is on the right. */
const sl = (() => {
  const th = el("i"), bb = el("div", { id: "slb", hidden: true }), bar = el("div", { id: "sld" }, el("span"), th); let n = 1, on = false, x0 = 0, n0 = 1; bar.setAttribute("role", "slider"); bar.setAttribute("aria-label", "Go to a page"); bar.setAttribute("aria-valuemin", 1); bar.setAttribute("aria-valuemax", 604);
  const paint = (k = onScreen()) => { n = k; th.style.right = "calc((100% - 26px) * " + (k - 1) / 603 + ")"; bar.setAttribute("aria-valuenow", k); };
  const say = (x) => { const w = flat[pageWord[n - 1]]; bb.replaceChildren(el("b", { textContent: names[w.s - 1][0] }), "Page " + n + " · Juz " + juz.filter((j) => j < (pageWord[n] ?? flat.length)).length); const W = bb.offsetWidth; bb.style.left = Math.max(10, Math.min(innerWidth - W - 10, x - W / 2)) + "px"; };
  const move = (e) => { const b = bar.getBoundingClientRect(), fine = Math.min(1, Math.max(.12, 1 - (b.top - e.clientY - 40) / 160)); n0 = Math.max(1, Math.min(604, n0 - (e.clientX - x0) * 603 / (b.width - 26) * fine)); x0 = e.clientX; paint(Math.round(n0)); say(th.getBoundingClientRect().left + 13); }; // the finger further up: smaller steps
  bar.onpointerdown = (e) => { const t = th.getBoundingClientRect(), b = bar.getBoundingClientRect(); on = true; try { bar.setPointerCapture(e.pointerId); } catch {} n0 = onScreen(); if (Math.abs(e.clientX - t.left - 13) > 26) n0 = Math.max(1, Math.min(604, 1 + (b.right - 13 - e.clientX) / (b.width - 26) * 603)); x0 = e.clientX; bb.hidden = false; bar.classList.add("on"); move(e); e.preventDefault(); };
  bar.onpointermove = (e) => { if (on) move(e); };
  const end = (go) => { if (!on) return; on = false; bb.hidden = true; bar.classList.remove("on"); const k = n; if (!go || k === onScreen()) return paint(); if (!playing) { goPage(k); if (!picked) clean(true); } else if (!scrolly()) { peek(k); scrollTo(0, 0); } else { strayed = true; slots[k - 1].scrollIntoView({ block: "start", behavior: "instant" }); fill(9); } paint(k); };
  bar.onpointerup = () => end(true); bar.onpointercancel = () => end(false); document.body.append(bar, bb); return { paint };
})();
/** A short message above the bottom row. */
let toastT; function toast(t) { const b = $("toast"); b.textContent = t; b.style.bottom = innerHeight - open2()[1] + (isBare() && resting() ? 62 : 10) + "px"; b.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => b.classList.remove("show"), 3200); }
const bi = (...b) => el("div", { className: "bi" }, ...b), run = (left, ...b) => el("div", { className: "run" }, left, ...b);
/* ---------- small drop-down menus under the top buttons ---------- */
let dropFor = null;
function shutDrop() { $("drop").hidden = true; dropFor?.setAttribute("aria-expanded", "false"); dropFor = null; }
function drop(btn, width, ...kids) {
  const d = $("drop"); if (dropFor === btn) return shutDrop(); shutDrop(); dropFor = btn; btn.setAttribute("aria-expanded", "true"); d.replaceChildren(...kids); d.hidden = false;
  const b = btn.getBoundingClientRect(), up = $("dock").contains(btn), w = Math.min(width, innerWidth - 20), mid = b.left + b.width / 2, x = Math.max(10, Math.min(innerWidth - w - 10, mid - w / 2));
  d.className = up ? "up" : ""; d.style.cssText = "width:" + w + "px;left:" + x + "px;" + (up ? "bottom:" + (innerHeight - b.top + 11) : "top:" + (b.bottom + 9)) + "px;--ar:" + (mid - x - 7) + "px";
}
document.addEventListener("pointerdown", (e) => { if (dropFor && !$("drop").contains(e.target) && !dropFor.contains(e.target)) shutDrop(); });
/** A row with an on and off switch. */
function toggle(label, note, on, fn, id) { const b = el("button", { className: "sr", id: id || "", onclick: () => { on = !on; b.setAttribute("aria-checked", on); fn(on); } }, el("span", {}, label, el("small", { textContent: note })), el("i")); b.setAttribute("role", "switch"); b.setAttribute("aria-checked", on); return b; }
const opt = (text, mark, fn) => el("button", { className: "opt" + (mark === "✓" ? " on" : ""), onclick: fn }, el("span", { textContent: text }), el("span", { textContent: mark }));
/** Tap the name to work on it. ✕ takes it off, with a way back while the menu is open. */
function savedRow(e) {
  const key = Object.keys(db.ranges).find((k) => db.ranges[k] === e), name = rangeName(e.range), row = el("div", { className: "sv" }), on = P.focus && P.focus.name === name;
  const full = () => row.replaceChildren(el("button", { className: "nm" + (on ? " on" : ""), onclick: () => { shutList(); setFocus(e.range); } }, el("span", { textContent: name }), el("small", { textContent: (e.due <= day() ? "Due today" : "Due " + when(e.due).replace("Tomorrow", "tomorrow")) + (e.misses ? " · " + plural(e.misses, "mistake") : "") })), el("button", { className: "del", ariaLabel: "Delete " + name, textContent: "✕", onclick: () => { delete db.ranges[key]; save(); gone(); dues(); } }));
  const gone = () => row.replaceChildren(el("span", { className: "nm", textContent: "Deleted" }), el("button", { className: "undo", textContent: "Undo", onclick: () => { db.ranges[key] = e; save(); dues(); row.replaceWith(savedRow(e)); } }));
  full(); swipeDel(row, () => { delete db.ranges[key]; save(); gone(); dues(); }); return row;
}
/** Swipe a row to the left and Delete shows. Only a tap on it deletes; a tap anywhere else closes it. */
function swipeDel(row, fn) {
  const W = 92; let x0 = 0, y0 = 0, x = 0, at = 0, on = false, moved = false; row.classList.add("swipe"); const face1 = () => row.querySelector(".nm"), put = (v, soft) => { x = v; const f = face1(); if (!f) return; f.style.transition = soft ? "transform .22s cubic-bezier(.22,.8,.3,1)" : "none"; f.style.transform = v ? "translateX(" + v + "px)" : ""; row.classList.toggle("open", v < 0); };
  row.shutSwipe = () => put(0, true); const b = row.querySelector(".del"); b.textContent = "Delete"; b.onclick = () => { x = 0; row.classList.remove("open"); fn(); };
  row.onpointerdown = (e) => { document.querySelectorAll(".swipe.open").forEach((o) => o !== row && o.shutSwipe()); if (!row.querySelector(".del")) return; x0 = e.clientX; y0 = e.clientY; at = x; on = true; moved = false; };
  row.onpointermove = (e) => { if (!on) return; const d = e.clientX - x0; if (!moved && Math.abs(d) < 8) return; if (!moved && Math.abs(e.clientY - y0) > Math.abs(d)) { on = false; return; } if (!moved) try { row.setPointerCapture(e.pointerId); } catch {} moved = true; put(Math.max(-W - 14, Math.min(0, at + d))); };
  row.onpointerup = row.onpointercancel = () => { if (!on) return; on = false; if (moved) put(x < -W / 2 ? -W : 0, true); };
  row.addEventListener("click", (e) => { if (e.target.closest(".del")) { if (!moved) return; } else if (!moved && x === 0) return; e.stopPropagation(); e.preventDefault(); if (!moved) put(0, true); moved = false; }, true);
  row.addEventListener("focusin", (e) => { if (e.target.matches(".del:focus-visible")) put(-W, true); });
}
const about = () => ask("About the app", "Version " + VERSION + ". Quran text: Tanzil Project (tanzil.net) and King Fahd Complex, Hafs. Listening: Tilawa, on your phone, so your voice is never sent anywhere. Reciters: everyayah.com, word timings: quran-align. The app checks words, vowels and shadda. Not tajweed. It can miss a mistake or mark a wrong one.", [["Close", null, 1]]);
function reciterMenu(at) {
  const names5 = () => RECITERS.map(([v, t]) => opt(t, v === P.reciter ? "✓" : "", () => { if (playing?.full) { shutDrop(); if (v !== P.reciter) swap(v); return; } if (playing) stopAudio(); P.reciter = v; save(); times(); list.replaceChildren(...names5()); })), list = el("div", {}, ...names5());
  drop(at, 290, list);
}
/** Focus is on: turn it off, go back to it, or make it start over after each round. */
function focusCard() {
  const f = P.focus, away = !pagePart(P.page); if (!resting()) return clearFocus();
  drop(NAV.mid, 300, ...(away ? [opt("Back to " + f.name, "›", () => { shutDrop(); goPage(pageOf(f.from.surah, f.from.ayah)); })] : []), opt("Turn Focus off", "✕", () => { shutDrop(); clearFocus(); }), el("div", { className: "sets" }, toggle("Repeat it", "Starts over after each round", !!f.repeat, (on) => { f.repeat = on; paintBar(); }, "repeat")));
}
/** Where the pickers start: the focus, or the page on screen. */
function pickFrom() {
  const f = P.focus, r = f || pageRange(P.page), one = r.from.surah === r.to.surah, p1 = pageOf(r.from.surah, r.from.ayah), p2 = pageOf(r.to.surah, r.to.ayah), at = (x) => juz.filter((w) => w <= x).length, j1 = at(wordAt(r.from.surah, r.from.ayah)), j2 = at(lastWord(r.to));
  return { by: f?.by || "ayah", juz: Array.from({ length: j2 - j1 + 1 }, (_, i) => j1 + i), s1: r.from.surah, s2: r.to.surah, p1, p2, s: r.from.surah, a1: r.from.ayah, a2: one ? r.to.ayah : counts[r.from.surah] };
}
/** Focus on more than one surah, juz or page. */
function rangePage() {
  const T = pickFrom(); let repeat = looping(); if (T.by === "ayah") T.by = "page";
  const go = el("button", { className: "big", id: "gofocus", textContent: "Focus on this" }), k = picker(T, () => { const js = T.juz, gap = T.by === "juz" && js.length && js.at(-1) - js[0] !== js.length - 1; go.disabled = (T.by === "juz" && !js.length) || gap; go.textContent = gap ? "Pick juz that are side by side" : "Focus on this"; });
  go.onclick = () => { const [rs, name] = k.chosen(); shutList(); setFocus({ from: rs[0].from, to: rs.at(-1).to }, name, repeat, T.by); };
  menuPage("List", "Focus on", el("p", { className: "sub", textContent: "Start and Listen will stay on what you pick." }), grp(el("div", { className: "tst" }, k.tabs, k.body, toggle("Repeat it", "Starts over after each round", repeat, (on) => { repeat = on; }, "repeat"), go))); k.show();
}
/** The ayahs with a slip become the focus. Slips far apart are offered one group at a time. */
function focusMistakes(r) {
  const ks = [...r.miss.keys(), ...r.hints].sort((a, b) => a - b).map((i) => r.words[i]), groupsOf = []; for (const w of ks) { const l = groupsOf.at(-1); if (l && l.to.surah === w.s && w.a - l.to.ayah <= 2) l.to = ayahOf(w); else groupsOf.push({ from: ayahOf(w), to: ayahOf(w) }); }
  if (groupsOf.length === 1) return setFocus(groupsOf[0]); ask("Focus on which one?", "Your mistakes are in different places.", [...groupsOf.slice(0, 12).map((g) => [rangeName(g), () => setFocus(g)]), ["Close"]]);
}
const when = (d) => d === day(1) ? "Tomorrow" : new Date(d + "T12:00").toLocaleDateString(undefined, { month: "short", day: "numeric" });

/* ---------- a short look around, once ---------- */
const TOUR = [["", "As-salamu alaykum", "Recite the Quran out loud, and the app follows you and shows your mistakes. Want a quick look around? It takes 30 seconds."],
  ["start", "Start", "Press this and recite from anywhere. It finds your page, follows each word, and marks mistakes in red."],
  ["tHide", "Hide", "Covers the words. They show up as you say them, so you can test your memory."],
  ["listen", "Listen", "The reciter recites the page, and a box follows his voice."],
  ["revision", "Revision", "Keeps what you memorized. It gives you a few pages to go over every day."],
  ["ayah", "Hold an ayah", "Listen to it, stay on it, or learn it in parts. Then tap another ayah to select a range."],
  ["bMenu", "Menu", "Find a surah, a juz or a page. Test me, your saved ranges and the settings are here too."],
  ["", "Your turn", "Your phone will ask to use the mic. Say yes, so the app can hear you. Your voice stays on your phone."]];
let tourAt = -1;
function tour(i) {
  const t = $("tour"); tourAt = i; if (i < 0) { t.hidden = true; t.replaceChildren(); return; }
  clean(false); if (!i) { shutDrop(); if (!resting()) home(); P.toured = 1; save(); }
  const [id, title, text] = TOUR[i], last = i === TOUR.length - 1, hole = el("div", { className: "hole" }), b = el("div", { className: "bub" }, el("h3", { textContent: title }), el("p", { textContent: matchMedia("(pointer:coarse)").matches ? text : text.replaceAll("our phone", "our computer") })), btn = (c, label, fn) => el("button", { className: c, textContent: label, onclick: fn });
  if (!i) b.append(btn("wide", "Show me around", () => tour(1)), btn("lk", "Skip", () => tour(-1)));
  else if (last) b.append(btn("wide", "Try it with Al-Fatiha", () => { tour(-1); P.first = "0"; setFocus({ from: { surah: 1, ayah: 1 }, to: { surah: 1, ayah: 7 } }, "Al-Faatiha"); begin(); }), btn("lk", "Not now", () => tour(-1)));
  else b.append(el("div", { className: "ft" }, btn("", "Skip", () => tour(-1)), el("div", { className: "dots" }, ...TOUR.slice(1, -1).map((_, k) => el("i", { className: k + 1 === i ? "on" : "" }))), btn("nx", "Next", () => tour(i + 1))));
  b.setAttribute("role", "dialog"); b.setAttribute("aria-label", title);
  if (id) { const r = (id === "ayah" ? spans[Math.min(spans.length - 1, 12)].closest(".ln") : $(id)).getBoundingClientRect(), up = r.top < innerHeight / 2, W = Math.min(innerWidth - 32, 420), x = Math.max(16, Math.min(innerWidth - W - 16, r.left + r.width / 2 - W / 2)); hole.style.cssText = "left:" + (r.left - 5) + "px;top:" + (r.top - 4) + "px;width:" + (r.width + 10) + "px;height:" + (r.height + 8) + "px"; b.classList.add(up ? "up" : "dn"); b.style.cssText = "left:" + x + "px;width:" + W + "px;--ar:" + (r.left + r.width / 2 - x - 8) + "px;" + (up ? "top:" + (r.bottom + 18) : "bottom:" + (innerHeight - r.top + 18)) + "px"; }
  t.className = id ? "" : "full"; t.replaceChildren(...(id ? [hole] : []), b); t.hidden = false; b.tabIndex = -1; b.focus({ preventScroll: true });
}
addEventListener("resize", () => { if (tourAt > 0) tour(tourAt); });

/* ---------- pop-up card ---------- */
function ask(title, text, buttons, extra) {
  const c = $("card"); c.replaceChildren(...(extra ? [extra] : []), el("h2", { textContent: title }), el("p", { textContent: text }));
  for (const [label, fn, main] of buttons) c.append(el("button", { className: main ? "big" : "plain", textContent: label, onclick: () => { shut(); fn?.(); } }));
  $("veil").hidden = false; c.scrollTop = 0; c.querySelector("button")?.focus({ preventScroll: true });
}
let onShut = null; function shut() { $("veil").hidden = true; const f = onShut; onShut = null; f?.(); }
$("veil").onclick = (e) => { if (e.target === $("veil") && !$("card").querySelector("progress")) shut(); };

/* ---------- practice ---------- */
let S = null; // the sitting: range, words, rounds, mic...
let spans = [], groups = new Map(), lock;
function stopAll() { shutSlip(); stopAudio(); if (!S) return; clearInterval(S.timer); S.mic?.close(); S.session?.dispose(); if (S.rec) URL.revokeObjectURL(S.rec); lock?.release?.().catch(() => {}); lock = null; S = null; }
const digits = (n) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);
/** Real mushaf pages: same words on the same 15 lines as the Madani print. Words outside the range are there, but faint. */
function draw() {
  const box = $("mushaf"), f = S.range.from, t = S.range.to, start = wordAt(f.surah, f.ayah), end = start + S.words.length; box.replaceChildren(); spans = []; groups = new Map();
  for (let p = pageOf(f.surah, f.ayah); p <= pageOf(t.surah, t.ayah); p++) box.append(pageEl(p, start, end, true));
  box.firstChild?.classList.add("cur");
}
/** One page. keep: its words are the ones in play; without it, it is only something to look at while a finger drags. */
function pageEl(p, start, end, keep) {
    let at = pageWord[p - 1]; const frame = el("div", { className: "frame" }), top = flat[at];
    for (const l of lines[p - 1]) {
      if (l === "b") { frame.append(el("div", { className: "ln mid bsm", textContent: ayahWords(1, 1).join(" ") })); continue; }
      if (typeof l === "string") { frame.append(el("div", { className: "ln sname" }, el("b", { textContent: names[+l.slice(1) - 1][1] }))); continue; }
      const [n, kind] = Array.isArray(l) ? l : [l, 0], ln = el("div", { className: "ln" + (kind === 1 ? " mid" : "") }); if (kind > 1) { ln.style.setProperty("--k", kind); if (kind > 18.6) ln.classList.add("crowd"); }
      for (const stop = at + n; at < stop; at++) {
        const w = flat[at], i = at - start, on = at >= start && at < end, sp = el("span", { className: on ? "w" : "o", textContent: w.text });
        if (w.pre) ln.append(el("span", { className: "gem", textContent: w.pre }), " ");
        if (w.stop || w.no) sp.append(el("i", { className: "st", textContent: "\u00a0" + (w.stop || w.no) })); // no: "don't stop here", so Parts never cuts there
        ln.append(sp, " ");
        if (w.sajda) ln.append(el("span", { className: "gem", title: "Sajdah", textContent: "۩" }), " ");
        if (on && !keep && covers()) sp.classList.add("hid"); if (on && keep) { sp.dataset.i = i; spans.push(sp); const k = w.s + ":" + w.a; if (!groups.has(k)) groups.set(k, group(wordAt(w.s, w.a))); groups.get(k).list.push(sp); }
        if (w.end) ln.append(el("span", { className: on ? "n" : "n o" }, el("b", { textContent: digits(w.a) })), " ");
      }
      frame.append(ln);
    }
    const sec = el("section", { className: "pg" + (p < 3 ? " open" : "") }, el("div", { className: "ph", dir: "ltr", lang: "en" }, el("span", { textContent: "Juz " + juz.filter((x) => x <= pageWord[p - 1]).length }), ...(RV ? [el("span", { className: "rvm", textContent: whereRev()[1] })] : []), el("span", { textContent: names[top.s - 1][0] })), el("div", { className: "sprig" }), frame, el("div", { className: "pn" }, el("b", { textContent: digits(p) }))); sec.dataset.pg = p; return sec;
}
/** An ayah runs over several lines, so it is handled as a list of words. */
const group = (at) => { const list = []; return { list, at, classList: { add: (c) => list.forEach((x) => x.classList.add(c)), remove: (c) => list.forEach((x) => x.classList.remove(c)) }, scrollIntoView: () => list[0].scrollIntoView({ block: "center", behavior: "smooth" }) }; };
/* A round can cover one ayah of the range; r.base is where its first word sits on the page. */
const fixed = (r, i) => r.fixed.has(i) && !r.miss.has(i) && !r.maybe.has(i), nFixed = (r) => [...r.fixed].filter((i) => fixed(r, i)).length;
const paint = (r, i) => { const c = spans[i + r.base].classList; c.toggle("hid", r.st[i] === "hid" && covers()); c.toggle("hint", r.st[i] === "hint" && !r.miss.has(i)); c.toggle("here", !r.done && r.pos === i); c.toggle("miss", r.miss.has(i)); c.toggle("maybe", r.maybe.has(i) && !r.miss.has(i)); c.toggle("fixed", fixed(r, i)); c.toggle("given", i < r.given); if (r.box) { const k = !r.done && r.st[i] === "hid" && r.box.get(i); c.toggle("boxr", k === "boxr"); c.toggle("boxo", k === "boxo"); } };
/** Words are covered until said, unless Hide is off. A test always covers them. */
const covers = () => P.hide === "1" || !!S?.test || !!S?.part?.mem;
const paintAll = (r) => r.words.forEach((_, i) => paint(r, i));
const status = (t) => { $("status").textContent = t; };
/** While reciting, one page at a time is on screen. */
function showPage(pg) {
  if (!pg || pg.classList.contains("cur")) return; const was = $("mushaf").querySelector(".pg.cur"), live = document.body.classList.contains("live"); was?.classList.remove("cur"); pg.classList.add("cur"); if (!live || !was) return;
  scrollTo(0, 0); const back = was.compareDocumentPosition(pg) & Node.DOCUMENT_POSITION_PRECEDING; if (!calm.matches) pg.animate([{ transform: "translateX(" + (back ? 60 : -60) + "px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 240, easing: "ease-out" });
}
const keepInView = (sp) => { if (!sp) return; showPage(sp.closest(".pg")); if (PK !== null) return; const b = sp.getBoundingClientRect(), [hi, lo] = open2(); if (strayed && playing) { if (b.bottom >= hi && b.top <= lo) strayed = false; return; } if (b.bottom > lo - 30 || b.top < hi + 4) scrollBy({ top: b.top - innerHeight * .35, behavior: "smooth" }); };
function follow(i, r = S.view || S.round) { keepInView(spans[i + (r?.base || 0)]); }
/** Follow the voice. The page turns only once they have said their way into the next one, so its first words never show ahead of them. */
function followVoice(i, r) {
  const sp = spans[i + r.base], pg = sp?.closest(".pg"), cur = $("mushaf").querySelector(".pg.cur");
  if (pg && cur && pg !== cur && cur.compareDocumentPosition(pg) & Node.DOCUMENT_POSITION_FOLLOWING && spans[i + r.base - 1]?.closest(".pg") !== pg && !r.miss.has(i) && !r.offs.has(i) && r.words[i + 1]) return; // only its first word so far
  follow(i, r);
}

function open(input, r, none) {
  stopAll();
  S = { session: null, range: r, words: none ? [] : rangeWords(r), rounds: [], input, streak: 0, view: null };
  $("rounds").replaceChildren(); $("mushaf").classList.remove("test");
  draw(); scrollTo(0, 0);
}
async function begin() {
  shutPop(); if (picked) setFocus(pickedRange()); // the picked ayahs become the focus, so the top shows what it listens for
  if (PREVIEW) return ask("Listening is off in this preview", "This preview page can't use the microphone. You can still see how everything looks.", [["Close"]]);
  let mic; try { mic = (await0()).openMic(P.mic); } catch (e) { return micFail(e); } shutDrop();
  const f = P.focus, step = P.first === "1"; if (f) P.page = pageOf(f.from.surah, f.from.ayah);
  open("mic", f ? { from: f.from, to: f.to } : pageRange(P.page)); S.mic = mic; if (step) unlock();
  const early = S.early = []; let ms0 = 0; if (!step && !(TEST && window.__mute)) mic.onAudio = (d, rate) => { const m = d.length / rate * 1000; early.push([d, rate, m]); ms0 += m; while (ms0 > 20000) ms0 -= early.shift()[2]; }; // what they say while the listener wakes up is kept
  if (!(await getReady(S))) return;
  if (step) { S.step = steps(); S.k = 0; S.slips = 0; return stepListen(); }
  if (!f) return finding(); newRound();
}
/* The engine chunk is fetched ahead of the first tap, so the microphone can open inside the tap itself. */
let L = null; const lib = PREVIEW ? null : import("./listen.js").then((m) => (L = m), () => {});
const await0 = () => { if (!L) throw new Error("loading"); return L; };
async function getReady(me) {
  if (covers()) spans.forEach((s) => s.classList.add("hid")); live(run(el("p", { textContent: "Getting ready…" }), bigStop(home)));
  let part = 0; const line = $("dock").querySelector("p"), t0 = Date.now(), tell = setInterval(() => { if (S !== me) return clearInterval(tell); if (line && part > 0 && part < 1 && Date.now() - t0 > 2500) line.textContent = "Getting ready… " + Math.round(part * 100) + "%"; }, 300); // only slow the very first time: the listener is being loaded
  try {
    await me.mic.ready;
    S === me && (me.engine = await L.loadEngine((p) => { if (Number.isFinite(p.fraction)) part = p.fraction; }));
  } catch (e) { clearInterval(tell); if (S === me) { home(); micFail(e); } return false; }
  clearInterval(tell);
  if (S !== me) return false;
  if (me.mic) me.mic.onCut = cutOff; awake(); if (P.heard !== 1) { P.heard = 1; save(); }
  return true;
}
function micFail(e) {
  console.error(e);
  const denied = e?.name === "NotAllowedError", none = e?.message === "nomic" || e?.name === "NotFoundError", early = e?.message === "loading";
  ask(denied ? "The microphone is blocked" : none ? "No microphone here" : early ? "Still loading" : "The listener didn't start",
    denied ? "Allow the microphone for this site in your phone's settings, then try again." : none ? "Open this page in Safari from its https link." : early ? "Give it a few seconds and tap Start again." : "Check your internet and try again. (" + (e?.message || e) + ")",
    [["Close"]]);
}
function newRound() {
  S.halt = false; stopAudio(); clearInterval(S.timer); const me = S, part = S.step ? S.step[S.k] : S.from || { words: S.words, off: 0, range: S.range }, r = new Round(part.words, (i) => { if (S === me && S.round === r) { paint(r, i); } }, part.ends);
  if (!S.test) { const old = S.rounds.filter((x) => x.graded).at(-1), was = old ? slipMap(old) : RV?.slips && RV.slips.p === pg1() ? RV.slips.m : null; r.box = was && new Map(r.words.map((w, i) => [i, was.get(absOf(w))]).filter(([, k]) => k)); }
  r.base = part.off; r.name = S.step ? "Ayah " + part.words[0].a : ""; if (part.given) r.give(part.given); S.round = r; S.view = null; S.chunks = []; S.rounds.push(r); chips(); paintAll(r); follow(0, r);
  status(S.part ? partName() : S.test ? testName() : S.step ? "Your turn. " + r.name : (looping() ? "Round " + S.rounds.length + ". " : "") + "Listening, go ahead");
  if (S.input === "mic") {
    me.wait = 0; me.dbg = { sec: 0, peak: 0, lag: 0, ev: {}, think: [], late: [] }; 
    me.ring = []; me.ringMs = 0; me.pcm = 0; hear(me, r, part);
    S.mic.onAudio = TEST && window.__mute ? null : (d, rate) => {
      if (S !== me || S.round !== r || r.done || me.hold) return; const ms = d.length / rate * 1000;
      me.ring.push([d, rate, ms]); me.ringMs += ms; while (me.ringMs > 5000) me.ringMs -= me.ring.shift()[2]; // the last 5 seconds, in case we need to listen again
      me.dbg.sec += ms / 1000; feed(me, r, d, rate, ms);
    };
    const early = me.early || []; me.early = null; if (S.mic.onAudio) for (const [d, rate] of early) S.mic.onAudio(d, rate);
    me.lastWord = me.loudAt = me.t0 = Date.now(); const say = el("p", { hidden: true }), pickMic = el("button", { textContent: "Pick another mic", hidden: true, onclick: micCard });
    S.mic.onLevel = TEST && window.__mute ? null : (v) => { const db = Math.max(0, Math.min(1, (20 * Math.log10(v + 1e-6) + 65) / 50)); level(db); me.dbg.peak = Math.max(me.dbg.peak, v); 
      me.floor = Math.min(v, (me.floor ?? v) * 1.003 + 1e-6); if (v > Math.max(0.003, me.floor * 3)) { me.loudAt = Date.now(); me.talk = (me.talk || 0) + 1; } }; // louder than the room means a voice
    me.talk = 0; me.floor = undefined;
    S.timer = setInterval(() => {
      if (me.hold) return; const now = Date.now(); if (!(TEST && window.__mute) && !r.done && (now - me.loudAt > QUIET || now - me.lastWord > QUIET * 4)) { toast("Stopped. It was quiet for a while."); return S.test ? endTest() : halt(); } const still = now - me.loudAt > 500; if (r.atEnd && now - r.atEnd > (r.goal === r.last ? 1400 : 2200) + me.wait && (still || now - r.atEnd > 6000)) return finish();
      if (me.free && r.cur < 12 && r.away !== null && r.where && (me.again0 || 0) < 2) { me.lostAt ??= now; if (now - me.lostAt > 1500) { me.lostAt = null; me.again0 = (me.again0 || 0) + 1; r.finish(); S.rounds.pop(); const w = r.strays.get(r.away) || r.where; return goTo(me, { ...w, word: w.word }, me.ring.slice()); } } else me.lostAt = null; // the wrong copy of a similar ayah: in the first words it may still look again
      if (!r.atEnd && me.talk > 100 && now - me.lastWord > 4000) unstick(me, r, part); // over 2 seconds of voice and no word
      me.dbg.lag = Math.max(me.dbg.lag, me.wait);
      const quiet = now - me.loudAt > 4000, t = me.dbg.peak < 0.003 && quiet ? "I can't hear you." : r.away !== null ? (r.where ? "You're reading " + names[r.where.surah - 1][0] + " " + r.where.ayah + ". " : "That doesn't match. ") + "Go back to the red word." : "";
      const first = now - me.t0 < 2600 && !t && looping() && S.rounds.length > 1 ? "Round " + S.rounds.length : ""; if (t || first) { if (say.textContent !== (t || first)) say.textContent = t || first; } say.hidden = !t && !first; pickMic.hidden = !(me.dbg.peak < 0.003 && quiet);
    }, 200);
    me.heard = el("div", { className: "heard" }, say, pickMic);
  }
  slim(S.heard, ...(S.test ? [ib("test", "Don't know", finish, { id: "dunno" })] : covers() ? [ib("bulb", "Hint", giveHint, { id: "hintb" })] : []), bigStop(S.test ? endTest : halt)); document.body.classList.toggle("told", !!S.test);
}
/** What went wrong in a round, by place in the mushaf. The next try puts a soft box there, without showing the word. */
const absOf = (w) => wordAt(w.s, w.a) + w.w - 1, slipMap = (r) => new Map([...[...r.maybe.keys()].map((i) => [absOf(r.words[i]), "boxo"]), ...[...r.miss.keys()].map((i) => [absOf(r.words[i]), "boxr"])]);
/* ---------- find my place: recite from anywhere, it jumps to the page and carries on ---------- */
const QUIET = 30000; // nobody is reciting: the mic does not stay open forever
function finding() {
  const me = S, t0 = Date.now(); let ring = [], ms = 0, found = false;
  $("rounds").replaceChildren(); status("Recite from anywhere");
  me.free = true; me.wait = 0; me.dbg = { sec: 0, peak: 0, lag: 0, ev: {}, think: [], late: [] };
  const ses = me.session = me.engine.startFreeRecitation(), open1 = P.page, num = (r) => wordAt(r.surah, r.ayah) + r.word - 1, long = (o) => num(o.span.end) - num(o.span.start) + 1;
  ses.subscribe((e) => {
    if (S !== me || found || e.type !== "position" || !e.observed?.length) return;
    // Sure of the place and three words in. Or the words fit several places, but only one is on the page that is open.
    let o = e.state === "locked" && !e.spanHold && long(e.observed[0]) >= 3 ? e.observed[0] : null;
    if (!o) { const here = e.observed.filter((x) => long(x) >= 3 && x.per <= .35 && pageOf(x.span.start.surah, x.span.start.ayah) === open1); if (here.length === 1) o = here[0]; }
    if (!o) return; found = true; const heard = ring; setTimeout(() => S === me && goTo(me, o.span.start, heard, long(o)), 0);
  });
  const take = (d, rate) => { if (S !== me || found || me.hold) return; const m = d.length / rate * 1000; ring.push([d, rate, m]); ms += m; while (ms > 20000) ms -= ring.shift()[2]; ses.pushAudio(d, rate).catch(() => {}); };
  me.mic.onAudio = TEST && window.__mute ? null : take; const early = me.early || []; me.early = null; for (const [d, rate] of early) take(d, rate);
  let floor, loud = t0; me.mic.onLevel = (v) => { level(Math.max(0, Math.min(1, (20 * Math.log10(v + 1e-6) + 65) / 50))); floor = Math.min(v, (floor ?? v) * 1.003 + 1e-6); if (v > Math.max(.003, floor * 3)) loud = Date.now(); };
  me.timer = setInterval(() => { if (me.hold || (TEST && window.__mute)) return; const now = Date.now(); if (now - loud > QUIET || now - t0 > QUIET * 4) { home(); toast(now - loud > QUIET ? "Stopped. It was quiet for a while." : "I couldn't find the place. Press Start to try again."); } }, 1000);
  slim(null, bigStop(home));
}
/** The sound from just before they began to speak. */
function fromVoice(l) {
  const top = l.map(([d]) => { let m = 0; for (let i = 0; i < d.length; i += 8) m = Math.max(m, Math.abs(d[i])); return m; }), lo = Math.max(...top) * .12, k = top.findIndex((x) => x > lo); return k > 12 ? l.slice(k - 12) : l;
}
function goTo(me, at, heard, n = 0) {
  const pg = pageOf(at.surah, at.ayah), a = pageRange(pg), z = pageRange(Math.min(604, pg + 9)); // ten pages ahead, so there is plenty of room to keep going
  const old = me.session; me.session = null; me.mic.onAudio = null; old?.dispose(); clearInterval(me.timer);
  me.range = { from: a.from, to: z.to }; me.words = rangeWords(me.range); draw();
  const off = me.words.findIndex((w) => w.s === at.surah && w.a === at.ayah && w.w === at.word), words = me.words.slice(off);
  me.from = { words, off, range: { from: { surah: at.surah, ayah: at.ayah }, to: z.to }, ends: [words.length - 1] };
  P.page = pg; paintBar();
  newRound(); status("Page " + pg + ", " + names[at.surah - 1][0] + " " + at.ayah); follow(0, S.round);
  for (let k = 0; k < n && k < words.length; k++) spans[k + off]?.classList.remove("hid"); // the words that gave the place away show at once
  for (const [d, rate, m] of fromVoice(heard)) { me.dbg.sec += m / 1000; feed(me, S.round, d, rate, m); } // hear the opening again, now against the right page
}

/** Start the engine on this round. from: the word to pick up at; replay: ms of sound it is about to hear a second time. */
function hear(me, r, part, from = null, replay = 0) {
  const start = from === null ? part.range.from : { surah: r.words[from].s, ayah: r.words[from].a };
  const ses = me.session = me.engine.startMemorization({ from: start, to: part.range.to }, { confirm: { after: "next-word" }, minConfidence: 0.6, pronunciation: { classes: ["short_vowel", "long_vowel", "vowel_length", "consonant_other", "missing_shadda"] } }), pcm = me.chunks, base = me.pcm / 16 - replay; let skip = replay * 16;
  ses.onAudio((x) => { if (skip > 0) { skip -= x.length; return; } const o = new Int16Array(x.length); for (let i = 0; i < x.length; i++) o[i] = Math.max(-1, Math.min(1, x[i])) * 32767; pcm.push(o); me.pcm += o.length; });
  ses.subscribe((e) => {
    if (me.session !== ses) return; const kind = e.type === "position" ? e.state : e.type; me.dbg.ev[kind] = (me.dbg.ev[kind] || 0) + 1;
    if (base && e.timeMs !== undefined) e = { ...e, timeMs: e.timeMs + base };
    const before = r.cur, was = r.pos, end = r.event(e);
    if (S !== me || S.round !== r) return; // late results from a finished round still count
    if (r.done) return refresh(r);
    if (r.cur > before && e.timeMs) me.dbg.late.push(me.dbg.sec * 1000 - e.timeMs);
    if (r.pos !== was && r.pos >= 0) { me.lastWord = Date.now(); me.talk = 0; followVoice(r.pos, r); }
    if (end && (r.goal === r.last || Date.now() - me.loudAt > 500)) finish(); // still talking? then they are going on
  });
}
function feed(me, r, d, rate, ms) {
  const ses = me.session, t = performance.now(), alone = me.wait <= 1; me.wait += ms;
  ses.pushAudio(d, rate).then(() => { if (me.session !== ses) return; me.wait -= ms; const took = performance.now() - t; if (alone && took > 4) me.dbg.think.push(took); }).catch((e) => { if (S === me && me.session === ses && !r.done) { home(); micFail(e); } });
}
/** They are talking but nothing moves: listen afresh from this word, and hear the last seconds again. */
function unstick(me, r, part) {
  const old = me.session, ring = me.ring.slice(), ms = ring.reduce((a, x) => a + x[2], 0); me.dbg.fresh = (me.dbg.fresh || 0) + 1; me.talk = 0; me.lastWord = Date.now(); me.wait = 0;
  r.fresh(); hear(me, r, part, Math.max(0, r.cur), ms); old?.dispose(); for (const [d, rate, m] of ring) feed(me, r, d, rate, m);
}
function giveHint() { if (!S?.round || S.round.done) return; S.round.hint(); follow(S.round.cur); }

async function finish() {
  const me = S, r = S?.round; if (!r || r.done) return; r.finish(); clearInterval(S.timer);
  if (S.mic) S.mic.onAudio = null;
  if (S.session) { status("Checking…"); live(run(el("p", { textContent: "Checking your recitation…" }))); try { await S.session.end(); } catch {} if (S !== me) return; S.session = null; }
  r.settle(); // stopped early? only the part that was recited gets graded
  if (S.test) return testReview(r);
  if (S.part) return partReview(r);
  if (r.cur < 0) { S.rounds.pop(); chips(); closeMic(); status(""); return dock(el("div", { className: "pp" }, el("div", { className: "who" }, el("b", { textContent: "I didn't catch that" }), el("small", { textContent: P.focus && !RV ? "Focus is on " + P.focus.name : "Try again, a little louder" })), ib("x", "Close", home), ...(S.step ? [ib("hear", "Listen", () => again(stepListen))] : []), ib("mic", "Try again", () => again(), { className: "main" }))); }
  r.graded = true; S.streak = r.clean && !r.stopped ? S.streak + 1 : 0;
  if (S.free) { r.stopped = false; const w = r.words[Math.max(0, r.reached - 1)]; P.page = pageOf(w.s, w.a); save(); } // no fixed end here: wherever they stop is the end
  if (S.step) return stepReview(r);
  if (S.free) S.log = null; else if (S.from) S.from = null; else if (!r.stopped && covers() && !RV) S.log = logRound(S.range, r.clean, r.miss.size + r.hints.size); else S.log = null;
  review(r);
}
/** A phone call, the lock screen or another app: the sound and the listening both stop. What was recited so far is kept. */
function cutOff() { const me = S; if (playing) stopAudio(); if (!me?.mic) return; if (me.free && !me.round) return home(); if (me.round && !me.round.done) finish().then(() => S === me && pause()); else if (me.engine) pause(); }
/** The screen stays on while the app is open. Left alone for a minute and a half with nothing going on, the phone may sleep again. */
let usedAt = Date.now(), asking = false;
function awake() { usedAt = Date.now(); if (document.hidden || asking || (lock && !lock.released)) return; asking = true; navigator.wakeLock?.request("screen").then((l) => { asking = false; lock = l; }, () => { asking = false; }); if (!navigator.wakeLock) asking = false; }
for (const k of ["pointerdown", "pointerup", "keydown", "scroll"]) addEventListener(k, () => { if (Date.now() - usedAt > 1000 || !lock || lock.released) awake(); }, { passive: true, capture: true }); document.addEventListener("visibilitychange", () => { if (!document.hidden) awake(); });
setInterval(() => { if (playing && !playing.held || S?.mic) awake(); else if (Date.now() - usedAt > 90000) { lock?.release?.().catch(() => {}); lock = null; } }, 5000);
let micOff = 0; function closeMic() { if (S.mic) micOff = Date.now(); S.mic?.close(); S.mic = null; }
async function again(then = newRound) {
  shutSlip(); if (!S) return; const me = S;
  if (S.input === "mic" && !S.mic) { try { S.mic = L.openMic(P.mic); S.mic.onCut = cutOff; await S.mic.ready; } catch (e) { home(); return micFail(e); } if (S !== me) return; }
  then();
}
const sum = (r) => { const p = []; if (r.miss.size) p.push(plural(r.miss.size, "red word")); if (r.hints.size) p.push(plural(r.hints.size, "hint")); if (r.maybe.size) p.push(plural(r.maybe.size, "maybe")); if (nFixed(r)) p.push(nFixed(r) + " fixed"); return p.join(", ") || "No mistakes caught"; };
function chips() {
  if (S.test || S.part) return $("rounds").replaceChildren();
  const done = S.rounds.filter((r) => r.graded);
  $("rounds").replaceChildren(...(done.length < 2 ? [] : done).map((r, i) => el("button", { className: ((S.view || S.round) === r ? "on " : "") + (r.clean ? "" : "bad"), textContent: (r.name || "Round " + (i + 1)) + ": " + (r.clean ? "clean" : r.miss.size + r.hints.size), onclick: () => { if (S.round && !S.round.done) return; if (S.step) { if (!S.round) return; paintAll(S.round); clearInterval(S.timer); if (S.mic) stepPause(); } else pause(); S.view = r; paintAll(r); chips(); status((r.name || "Round " + (i + 1)) + ". " + sum(r)); } })));
}
function refresh(r) { if (S.session !== null) return; if ((S.view || S.round) === r) { status(sum(r)); chips(); } }
function review(r) {
  S.view = r; status(sum(r)); chips(); if (r.miss.size) follow(Math.min(...r.miss.keys()));
  if (looping() && !r.stopped && !S.free && !S.halt) {
    let n = r.clean ? 3 : 6; const small = el("small"), tick = () => { if (S.hold) return; small.textContent = "Starting over in " + n; if (n-- <= 0) { clearInterval(S.timer); S.view = null; again(); } };
    live(run(verdict(r, small, S.streak), ib("go", "Go now", () => { clearInterval(S.timer); again(); }), ...(r.clean ? [] : [ib("hear", "Listen", () => { pause(); $("hear").click(); })]), bigStop(pause)));
    tick(); S.timer = setInterval(tick, 1000); return;
  }
  pause(); slipsNow(r);
}
/** Review with no countdown. The mic closes here so playback comes out loud on iPhone. */
function pause() {
  if (S.test) return testPause();
  if (S.part) return partDock(S.round?.graded ? S.round : null);
  if (S.step) return stepPause();
  clearInterval(S.timer); closeMic(); const r = S.round;
  keepRec(r); if (RV) return revReview(r);
  const clean = r.clean && !r.stopped, msg = verdict(r, S.free ? spanName(r) : clean && !r.maybe.size ? (S.log ? "Best next step: rest it and come back " + when(S.log.due).toLowerCase() + "." : !covers() ? "Ready? Turn Hide on and say it from memory." : "Now say the whole range from the start.") : r.stopped ? "You stopped early, so this one isn't saved." : clean ? "Tap an orange word if you said it right." : "Tap a red word to hear yourself.");
  const slips = r.miss.size + r.hints.size;
  dock(msg, bi(ib("x", "Close", home), listenTo(() => slipUrls(r)), heard(r), ib("again", "Say it again", () => again(), { className: slips ? "" : "main" }), ...(slips ? [ib("focus", "Focus on mistakes", () => focusMistakes(r), { className: "main wide", id: "drill" })] : [])));
}
const spanName = (r) => rangeName({ from: ayahOf(r.words[0]), to: ayahOf(r.words[Math.max(0, r.reached - 1)]) });
const listenTo = (list, label = "Listen") => { const b = ib("hear", label, () => playing?.b === b ? stopAudio() : timed(() => play(list(), b)), { id: "hear" }); return b; };
/** One big line at the end of every round: right or wrong. */
function verdict(r, note, streak = 0) {
  const bad = r.miss.size, n = r.maybe.size, [cls, big] = bad ? ["no", plural(bad, "mistake")] : r.hints.size ? ["ask", plural(r.hints.size, "hint") + " used"] : r.stopped ? ["ask", "Not finished"] : n ? ["ask", "Check " + plural(n, "word")] : ["yes", streak > 1 ? "Clean! " + streak + " in a row" : "Clean!"];
  const more = [bad && r.hints.size ? plural(r.hints.size, "hint") : "", (bad || r.hints.size) && n ? plural(n, "word") + " to check" : "", nFixed(r) ? "you slipped and fixed " + plural(nFixed(r), "word") : ""].filter(Boolean).join(", ").replace(/^y/, "Y");
  return el("div", { className: "verdict " + cls }, el("b", { textContent: big }), ...(more ? [el("small", { textContent: more })] : []), typeof note === "string" ? el("small", { textContent: note }) : note);
}
const where = (w) => names[w.s - 1][0] + " " + w.a, dock = (...k) => { mode(false); $("dock").replaceChildren(...k); }, live = (...k) => { mode(true); $("dock").replaceChildren(...k); };
/** Reciting: only a small Stop in the corner, with a ring that moves with the voice. Words show beside it only when there is something to say. */
const wave = () => { const w = el("div", { id: "wv" }, ...[0, 1, 2, 3, 4].map(() => el("i"))); w.setAttribute("aria-label", "Listening"); return w; }; // moves with the voice
const slim = (heard, ...btns) => { mode(true); document.body.classList.add("slim"); $("dock").replaceChildren(...(heard ? [heard] : []), wave(), ...btns); };
const level = (v) => $("dock").style.setProperty("--lv", v.toFixed(2));
/** Reciting: the top bar goes away. Hold the text still when it comes or goes. */
function mode(on) {
  noNear();
  const c = document.body.classList; c.remove("rest", "slim"); if (c.contains("live") === on) return; const m = $("mushaf").querySelector(".pg.cur") || $("mushaf"), y = m.getBoundingClientRect().top, down = scrollY > 0 || m.previousElementSibling;
  c.toggle("live", on); if (down) scrollBy(0, m.getBoundingClientRect().top - y);
}
const bigStop = (fn) => ib("stop", "Stop", fn, { className: "main stop" });
/** Stop: grade what was said, then rest. No countdown, no next ayah. */
function halt() { S.halt = true; finish(); }

const keepRec = (r) => { if (S.input === "mic" && S.chunks?.length && S.recFor !== r) { if (S.rec) URL.revokeObjectURL(S.rec); S.rec = L.wav(S.chunks); S.recFor = r; } };

/* ---------- reciter first, one ayah at a time ---------- */
function steps() {
  const out = []; S.words.forEach((w, i) => { if (w.w === 1) out.push({ words: [], off: i, range: { from: { surah: w.s, ayah: w.a }, to: { surah: w.s, ayah: w.a } } }); }); // each step runs on to the end of the range, so the reader can simply keep going
  const stops = [...out.slice(1).map((x) => x.off - 1), S.words.length - 1];
  out.forEach((x, k) => { x.words = S.words.slice(x.off); x.len = stops[k] - x.off + 1; x.ends = stops.slice(k).map((e) => e - x.off); x.range.to = S.range.to; }); return out;
}
/* ---------- test me: random spots from a range ---------- */
/** The juz, surah, ayahs and pages picker that Focus and Test me share. T holds the choice; note runs after every change. */
function picker(T, note) {
  const list = (n, f = (i) => i) => Array.from({ length: n }, (_, i) => new Option(f(i + 1), i + 1)), surahs = () => list(114, (i) => i + ". " + names[i - 1][0]);
  const sel = (label, opts, key, set) => { const e = el("select", { ariaLabel: label }); e.replaceChildren(...opts); e.value = T[key]; e.onchange = () => { T[key] = +e.value; set?.(); show(); }; return e; };
  const page = (label, key) => el("input", { type: "number", inputMode: "numeric", min: 1, max: 604, ariaLabel: label, value: T[key], onfocus: (e) => e.target.select(), oninput: (e) => { T[key] = Math.min(604, Math.max(1, Math.round(+e.target.value) || 1)); note(); } });
  const tabs = el("div", { className: "tabs" }), body = el("div", { className: "tbody" });
  /** -> [ranges, name] */
  const chosen = () => {
    if (T.by === "juz") return [T.juz.map((j) => ({ from: ayahOf(flat[juz[j - 1]]), to: ayahOf(flat[(juz[j] ?? flat.length) - 1]) })), "Juz " + runs(T.juz)];
    if (T.by === "surah") { const [x, y] = [T.s1, T.s2].sort((p, q) => p - q); return [[{ from: { surah: x, ayah: 1 }, to: { surah: y, ayah: counts[y] } }], names[x - 1][0] + (x === y ? "" : " to " + names[y - 1][0])]; }
    if (T.by === "page") { const [x, y] = [T.p1, T.p2].sort((p, q) => p - q); return [[{ from: pageRange(x).from, to: pageRange(y).to }], x === y ? "Page " + x : "Pages " + x + " to " + y]; }
    const r = { from: { surah: T.s, ayah: T.a1 }, to: { surah: T.s, ayah: T.a2 } }; return [[r], rangeName(r)];
  };
  function show() {
    tabs.replaceChildren(...[["juz", "Juz"], ["surah", "Surah"], ["ayah", "Ayahs"], ["page", "Pages"]].map(([k, t]) => el("button", { className: T.by === k ? "on" : "", ariaPressed: String(T.by === k), textContent: t, onclick: () => { T.by = k; show(); } })));
    if (T.by === "juz") body.replaceChildren(el("div", { className: "juzes" }, ...Array.from({ length: 30 }, (_, i) => i + 1).map((j) => el("button", { className: T.juz.includes(j) ? "on" : "", ariaLabel: "Juz " + j, ariaPressed: String(T.juz.includes(j)), textContent: j, onclick: () => { T.juz = T.juz.includes(j) ? T.juz.filter((x) => x !== j) : [...T.juz, j].sort((x, y) => x - y); show(); } }))));
    else if (T.by === "surah") body.replaceChildren(el("div", { className: "pages" }, sel("From surah", surahs(), "s1", () => { if (T.s2 < T.s1) T.s2 = T.s1; }), "to", sel("To surah", surahs(), "s2", () => { if (T.s2 < T.s1) T.s1 = T.s2; })));
    else if (T.by === "ayah") { const n = counts[T.s], a = sel("From ayah", list(n), "a1", () => { if (T.a2 < T.a1) T.a2 = T.a1; }), b = sel("To ayah", list(n), "a2", () => { if (T.a2 < T.a1) T.a1 = T.a2; }); a.className = b.className = "num"; body.replaceChildren(el("div", { className: "pages" }, sel("Surah", surahs(), "s", () => { T.a1 = 1; T.a2 = counts[T.s]; }), a, "to", b)); }
    else body.replaceChildren(el("div", { className: "pages" }, "Page", page("From page", "p1"), "to", page("To page", "p2")));
    note();
  }
  return { tabs, body, chosen, show };
}
/** Every test they made, with how far they are. */
function testCard() {
  if (!db.tests?.length) return newTest(); if (playing) stopAudio(); shutPick();
  const card = (t) => {
    const n = t.qs.length, did = t.qs.filter((q) => q.first !== undefined).length, good = t.qs.filter((q) => q.first).length, over = t.i >= t.order.length, bar = el("i"); bar.style.width = Math.round(did / n * 100) + "%";
    const row = el("div", { className: "sv" }, el("button", { className: "nm", onclick: () => { shutList(); startTest(t.rs, t.name, new Set(t.used), t); } }, el("span", { className: "tl" }, el("strong", { textContent: t.name }), el("em", { textContent: over ? "Again ›" : did ? "Continue ›" : "Start ›" })), el("small", { textContent: over ? "Finished, " + good + " of " + n + " right" : did === n ? "All asked. Now the ones you missed" : did + " of " + plural(n, "question") + " done" }), el("div", { className: "pgb" }, bar)), el("button", { className: "del", ariaLabel: "Delete " + t.name }));
    swipeDel(row, () => { db.tests = db.tests.filter((x) => x !== t); save(); db.tests.length ? testCard() : newTest(); }); const g = grp(row); g.classList.add("plan", "tcard"); return g;
  };
  menuPage("Test me", "Test me", el("button", { className: "big", id: "newtest", textContent: "+ New test", onclick: newTest }), ...db.tests.map(card), el("p", { className: "tip", textContent: "Swipe left to delete a test." }));
}
/** Keeps the test where it is. Questions are saved by their place, not their words. */
function keepTest(done) {
  const t = S?.test, k = t?.rec; if (!k) return; const uniq = [...new Set(t.qs)]; let i = t.i; const order = t.qs.map((q) => uniq.indexOf(q)), now = S.round?.graded ? spotOk(S.round) : null;
  if (!done && now !== null && i < order.length) { if (!now) order.push(order[i]); i++; } // stopped while looking at the answer: this one is over
  Object.assign(k, { qs: uniq.map(({ key, given, ends, range, first, tell }) => ({ key, given, ends, range, first, tell })), order, i: done ? order.length : i, used: [...t.used].slice(-400) }); db.tests = [k, ...(db.tests || []).filter((x) => x !== k)]; save();
}
function newTest() {
  if (playing) stopAudio(); shutPick();
  const T = { ...(P.focus ? {} : P.test), ...Object.fromEntries(Object.entries(pickFrom()).filter(([k]) => P.focus || !P.test || /^(s|a1|a2)$/.test(k))) }; if (!P.focus && !P.test) T.by = "juz"; let n = P.per || 5;
  const go = el("button", { className: "big", id: "gotest", textContent: "Start the test" }), many = el("div", { className: "chs", role: "group" }), each = el("div", { className: "aq" }), sum = el("div", { className: "sum" }); many.style.gridTemplateColumns = "repeat(5,1fr)";
  const of = () => T.by === "juz" ? [T.juz.length, "juz", "juz"] : T.by === "surah" ? [Math.abs(T.s2 - T.s1) + 1, "surah", "surahs"] : [1];
  const k = picker(T, () => count()), count = () => {
    const [c, one, more] = of(), none = !c; go.disabled = none; each.textContent = one ? "Questions for each " + one : "Questions"; sum.textContent = none ? "Tap at least one juz" : one ? c + " " + (c === 1 ? one : more) + " × " + n + " = " + plural(c * n, "question") : plural(n, "question");
    many.replaceChildren(...[1, 3, 5, 10, 20].map((x) => el("button", { className: x === n ? "on" : "", ariaPressed: String(x === n), textContent: x, onclick: () => { n = P.per = x; save(); count(); } })));
  };
  go.onclick = () => { const [rs, name] = k.chosen(); if (!P.focus) P.test = { by: T.by, juz: T.juz, s1: T.s1, s2: T.s2, p1: T.p1, p2: T.p2 }; save(); shutList(); startTest(T.by === "surah" ? rs.flatMap((r) => Array.from({ length: r.to.surah - r.from.surah + 1 }, (_, i) => ({ from: { surah: r.from.surah + i, ayah: 1 }, to: { surah: r.from.surah + i, ayah: counts[r.from.surah + i] } }))) : rs, name); };
  menuPage("Test me", "New test", el("div", { className: "tst2" }, k.tabs, k.body, each, many, grp(toggle("Reciter starts for me", "He reads the first words, you carry on", P.lead !== "0", (on) => { P.lead = on ? "1" : "0"; save(); }, "lead")), sum, go)); k.show();
}
/** 1,2,3,5 -> "1 to 3, 5" */
function runs(a) { const o = []; for (const x of a) { const l = o.at(-1); if (l && l[1] === x - 1) l[1] = x; else o.push([x, x]); } return o.map(([x, y]) => x === y ? x : y === x + 1 ? x + ", " + y : x + " to " + y).join(", "); }
const mix = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/** Random spots, spread over the range. The words shown are enough to know which ayah it is. */
/** How every ayah starts, its first 12 words without the vowels, going on into the next ayahs when it is short. */
let opens; const openings = () => opens ??= (() => { const text = [], at = new Map(), plain = flat.map((w) => bare(w.text)); flat.forEach((w, i) => { if (i && !flat[i - 1].end) return; let z = i; while (z < i + 12 && flat[z]?.s === w.s) z++; at.set(w.s + ":" + w.a, text.length); text.push(plain.slice(i, z).join(" ") + " "); }); return { text, at }; })();
function spots(words, n, used) {
  const starts = []; words.forEach((w, i) => { if (w.w === 1) starts.push(i); }); const all = openings();
  const make = (i, strict) => {
    let end = i; const tail = (k) => { while (k + 1 < words.length && words[k + 1].w !== 1) k++; return k; }; end = tail(i);
    // About 30 words: 2 or 3 ayahs, up to 6 when they are short, 1 when it is long. Never past the chosen part or into another surah.
    for (let n = 1; n < 6 && end - i < 29; n++) { const x = words[end + 1]; if (!x || x.s !== words[end].s || x.a !== words[end].a + 1) break; const to = tail(end + 1); if (to - i > 64 && end - i > 14) break; end = to; }
    const q = words.slice(i, end + 1), last = q.length - 1; if (q.length < 4) return null;
    // Enough words that only this place in the whole Quran starts that way ("Ya Bani Israel" alone fits many), and no more than that.
    const me = all.at.get(q[0].s + ":" + q[0].a), line = all.text[me].split(" "), most = Math.min(12, q.length - 3); let g = Math.min(3, most), tell = false; const same = (g) => { const x = line.slice(0, g).join(" ") + " "; return all.text.some((t, o) => o !== me && t.startsWith(x)); };
    while (same(g)) if (++g > most) { if (strict) return null; g = Math.min(3, most); tell = true; break; } // the same from start to end: the name of the place is shown instead
    // A very long ayah: stopping at a stop sign after about 40 words is enough.
    const at = wordAt(q[0].s, q[0].a); let cut = -1; if (q.length > 55) for (let k = g + 34; k < last - 5; k++) if (flat[at + k].stop) { cut = k; break; }
    return { key: q[0].s + ":" + q[0].a, words: q, given: g, ...(tell ? { tell } : {}), ends: cut > 0 ? [cut, last] : [last], range: { from: ayahOf(q[0]), to: ayahOf(q[last]) } };
  };
  const out = [];
  for (const strict of [true, false]) for (const old of [false, true]) {
    if (out.length >= n) break; const left = starts.filter((i) => used.has(words[i].s + ":" + words[i].a) === old), want = n - out.length, size = left.length / want;
    const order = []; for (let k = 0; k < want; k++) order.push(mix(left.slice(Math.floor(k * size), Math.floor((k + 1) * size)))); // one from each part first
    const picks = []; for (let d = 0; order.some((o) => o.length > d); d++) for (const o of order) if (o.length > d) picks.push(o[d]);
    for (const i of picks) { if (out.length >= n) break; if (out.some((q) => q.key === words[i].s + ":" + words[i].a)) continue; const q = make(i, strict); if (q) out.push(q); }
  }
  return mix(out);
}
async function startTest(rs, label, used = new Set(), rec) {
  if (P.lead !== "0") { unlock(); times(); }
  const on = rec && rec.i < rec.order.length, per = rec?.per || P.per || 5, old = on && rec.qs.map((q) => ({ ...q, words: rangeWords(q.range) })), qs = on ? rec.order.map((k) => old[k]) : mix(rs.flatMap((r) => spots(rangeWords(r), per, used))); if (!qs.length) return ask("That's too short to test", "Pick a few more ayahs, or test the whole surah.", [["Close", null, 1]]);
  if (PREVIEW) return begin("mic"); let mic; try { mic = (await0()).openMic(P.mic); } catch (e) { return micFail(e); }
  qs.forEach((q) => used.add(q.key)); const i = on ? rec.i : 0; open("mic", qs[i].range); S.mic = mic; S.test = { rs, label, used, qs, i, over: false, rec: rec || (db.tests || []).find((t) => t.name === label && t.i >= t.order.length) || { name: label, rs, per } }; S.test.rec.per = per; keepTest();
  if (P.lead !== "0") { const me = S; leadReady(qs[i]).then(() => leadReady(qs[i + 1])); mic.ready.then(() => { if (S === me && me.mic === mic) closeMic(); }, () => {}); } // the mic only asks for permission here. His voice is fetched while the listener wakes up.
  if (!(await getReady(S))) return; askSpot();
}
const testName = () => { const t = S.test, q = t.qs[t.i]; return t.label + ". " + (q.first === undefined ? "Spot " + (t.i + 1) + " of " + new Set(t.qs).size : "Once more") + (q.tell ? ". This is " + rangeName({ from: q.range.from, to: q.range.from }) : "") + ". Carry on from here"; };
function askSpot() {
  const q = S.test.qs[S.test.i]; S.range = q.range; S.words = q.words; S.from = { words: q.words, off: 0, range: q.range, ends: q.ends, given: q.given };
  $("mushaf").classList.add("test"); draw(); scrollTo(0, 0); P.lead === "0" ? newRound() : lead();
}
/** The recordings he reads from: [surah, ayah, first word, last word]. */
const leadRuns = (q) => { const o = []; for (const w of q.words.slice(0, q.given)) { const l = o.at(-1); if (l && l[0] === w.s && l[1] === w.a) l[3] = w.w - 1; else o.push([w.s, w.a, w.w - 1, w.w - 1]); } return o; };
/** His voice for a spot, cut and ready before the spot shows. */
async function leadReady(q) {
  if (!q) return; const T = await times(); if (!T) return;
  for (const [s, a, x, z] of leadRuns(q)) { const at = wordAt(s, a), [from, to] = edges(T, at, ayahWords(s, a).length, x, z); await (from || to !== Infinity ? clip(url(s, a), from, to) : fetchAhead(url(s, a))); }
}
/** The reciter reads the words that are shown, then it is the student's turn. No sound (offline): their turn right away. */
async function lead() {
  const me = S, t = S.test, q = t.qs[t.i], i0 = t.i; clearInterval(S.timer); stopAudio(); closeMic(); S.round = S.view = null; chips(); spans.forEach((s, i) => { s.className = i < q.given ? "w" : "w hid"; }); follow(0, { base: 0 });
  const here = () => S === me && me.test === t && t.i === i0 && !t.over && !me.round, turn = () => { clearInterval(me.timer); stopAudio(); if (!here() || gone) return; gone = true; again(() => { if (here()) newRound(); }); }; let gone = false; // an iPhone plays nothing out loud while the mic is open, so it is off until their turn
  const say = el("p", { textContent: "Getting his voice…" }), on = () => { if (!audio.src.startsWith("data:")) { say.textContent = "Listen. Then it's your turn."; audio.removeEventListener("playing", on); } }; audio.addEventListener("playing", on);
  status(testName()); live(run(say, ib("mic", "My turn", turn, { id: "myturn" }), bigStop(endTest)));
  const ok = clock[P.reciter]?.now || await times(); if (!here()) return; if (!ok) return turn();
  const wait = 250 - (Date.now() - micOff); if (wait > 0) await new Promise((ok) => setTimeout(ok, wait)); if (!here() || gone) return; // an iPhone needs a moment after the mic closes
  play(leadRuns(q).map(([s, a, x, z]) => [url(s, a), groups.get(s + ":" + a), x, z])); me.timer = setInterval(() => { if (!here()) return clearInterval(me.timer); if (!playing && !me.hold) turn(); }, 250); leadReady(t.qs[i0 + 1]);
}
const spotOk = (r) => r.clean && !r.stopped;
function testReview(r) {
  $("mushaf").classList.remove("test"); r.graded = true; S.view = r; r.reveal(0, r.last); status(where(r.words[0])); if (r.miss.size) follow(Math.min(...r.miss.keys()));
  if (!spotOk(r)) return testPause();
  live(run(verdict(r, r.maybe.size ? "Tap an orange word if you said it right." : "Next spot coming up."), bigStop(endTest)));
  const me = S; if (P.lead !== "0") closeMic(); S.timer = setInterval(() => { if (me.hold) return; clearInterval(me.timer); if (S === me && !me.test.over) nextSpot(); }, r.maybe.size ? 5000 : 1800);
}
function testPause() {
  if (S.test.over) return testDone(); clearInterval(S.timer); stopAudio(); closeMic(); const r = S.round; keepRec(r); const ok = spotOk(r);
  live(el("div", { className: "verdict " + (ok ? "yes" : "no") }, el("b", { textContent: ok ? "Right" : "Missed it" }), el("small", { textContent: ok ? "Ready for the next one." : "Look at the answer. This one comes back at the end." })),
    bi(ib("x", "Stop", endTest), listenTo(ayahUrls), ib("right", "Next", nextSpot, { className: "main", id: "nextspot" }), heard(r)));
}
/** Write down how this spot went. The first try is the one that counts for the score. */
function noteSpot() { const t = S.test, q = t.qs[t.i], r = S.round; if (!q || !r?.graded) return true; const ok = spotOk(r); q.first ??= ok; return ok; }
function nextSpot() { const t = S.test; stopAudio(); if (!noteSpot()) t.qs.push(t.qs[t.i]); t.i++; S.round = null; keepTest(); if (t.i >= t.qs.length) return endTest(true); P.lead === "0" ? again(askSpot) : askSpot(); }
function endTest(done) {
  const t = S.test; if (done !== true) noteSpot(); keepTest(done === true); clearInterval(S.timer); stopAudio(); if (S.mic) S.mic.onAudio = null; const old = S.session; S.session = null; S.round?.finish(); old?.dispose(); closeMic(); t.over = true;
  if (![...t.qs].some((q) => q.first !== undefined)) return home(); testDone();
}
function testDone() {
  const t = S.test, asked = [...new Set(t.qs)].filter((q) => q.first !== undefined), good = asked.filter((q) => q.first).length, bad = asked.filter((q) => !q.first); $("mushaf").classList.remove("test"); status("Test on " + t.label);
  dock(el("div", { className: "verdict " + (bad.length ? "ask" : "yes") }, el("b", { textContent: good + " of " + asked.length }), el("small", { textContent: bad.length ? "right the first time. Tap one you missed to revise it:" : "All right the first time." })),
    ...(bad.length ? [el("div", { className: "spots" }, ...bad.map((q) => el("button", { textContent: rangeName(q.range), onclick: () => setFocus(q.range) })))] : []),
    bi(ib("x", "Close", home), ib("test", t.i < t.qs.length ? "Go on" : "New spots", () => startTest(t.rs, t.label, t.used, t.rec), { className: "main" })));
}

/* ---------- the switches ---------- */
/** Off: the page stays readable and the box follows along. */
function flipHide() { P.hide = P.hide === "1" ? "0" : "1"; if (RV) RV.cover = P.hide; paintBar(); if (!resting()) home(); else if (!playing) restCover(); toast(P.hide === "1" ? "Hide is on. Words show up as you say them." : "Hide is off. The box follows you as you recite."); }
const list = () => Object.values(db.ranges).sort((a, b) => a.due < b.due ? -1 : 1);
/** iPhones only let a page start sound by itself if a tap already started some. */
function unlock() { audio.src = "data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAgD4AAAB9AAACABAAZGF0YQIAAAAAAA=="; audio.play().catch(() => {}); }
const stepUrl = () => { const w = S.step[S.k].words[0]; return [url(w.s, w.a), groups.get(w.s + ":" + w.a)]; };
function stepListen() {
  S.halt = false; const me = S, k = S.k, st = S.step[k]; clearInterval(S.timer); if (S.mic) S.mic.onAudio = null; S.round = S.view = null; chips();
  for (let i = st.off; i < spans.length; i++) spans[i].className = i < st.off + st.len || !covers() ? "w" : "w hid";
  const here = () => S === me && S.step && S.k === k && !S.round, turn = () => { stopAudio(); if (here()) again(); };
  status("Listen. Ayah " + st.words[0].a + (S.step.length > 1 ? " (" + (k + 1) + " of " + S.step.length + ")" : ""));
  const go = () => play([stepUrl()], null, () => setTimeout(() => here() && !playing && turn(), 350));
  live(run(el("p", { textContent: "Listen, then it's your turn." }), ib("again", "Play again", go), ib("mic", "My turn", turn, { id: "myturn" }), bigStop(stepPause))); go();
}
function stepReview(r) {
  S.view = r; chips(); status(sum(r)); S.slips += r.clean ? 0 : 1; if (r.miss.size) follow(Math.min(...r.miss.keys()));
  r.kEnd = S.k + Math.max(0, r.ends.indexOf(r.goal)); if (r.kEnd > S.k) { r.name = "Ayah " + S.step[S.k].words[0].a + " to " + S.step[r.kEnd].words[0].a; chips(); }
  if (r.clean && !r.stopped) {
    if (r.kEnd >= S.step.length - 1) return stepDone();
    if (S.halt) return stepPause();
    live(run(verdict(r, "Next: ayah " + S.step[r.kEnd + 1].words[0].a + ". The reciter goes first."), bigStop(stepPause)));
    const me = S; S.timer = setInterval(() => { if (me.hold) return; clearInterval(me.timer); if (S === me) nextStep(); }, r.maybe.size ? 5000 : 1800); return;
  }
  stepPause();
}
function nextStep() { const k = S.round?.kEnd ?? S.k; if (k >= S.step.length - 1) return stepDone(); S.k = k + 1; again(stepListen); }
function stepPause() {
  clearInterval(S.timer); stopAudio(); closeMic(); const r = S.round;
  // Left the page while the reciter was playing.
  if (!r) return dock(run(el("p", { textContent: "Paused." }), ib("x", "Close", home), ib("go", "Keep going", () => again(stepListen), { className: "main" })));
  keepRec(r); const ok = r.clean && !r.stopped, last = (r.kEnd ?? S.k) >= S.step.length - 1;
  const retry = ib("again", "Say it again", () => again(), { className: ok ? "" : "main" }), on = ib(!last ? "left" : ok ? "ok" : "x", !last ? "Next ayah" : ok ? "Finish" : "Close", last && !ok ? home : nextStep, { className: ok ? "main" : "" });
  dock(verdict(r, ok ? (r.maybe.size ? "Tap an orange word if you said it right." : "Ready for the next one.") : r.clean ? "Say it again, all the way to the end." : "Tap a red word to hear yourself."),
    bi(...(last && !ok ? [] : [ib("x", "Close", home)]), listenTo(() => r.miss.size || r.hints.size ? slipUrls(r) : [stepUrl()]), ...(ok ? [on, retry] : [retry, on]), heard(r)));
}
function stepDone() {
  clearInterval(S.timer); S.log = logFirst(S.range, S.slips); const n = S.step.length; S.streak = S.slips ? 0 : S.streak + 1; S.slips = 0;
  const big = el("b", { textContent: n > 1 ? "You did all " + n + " ayahs." : "Clean!" }), small = el("small"), box = el("div", { className: "verdict yes" }, big, small);
  const over = () => { clearInterval(S.timer); S.k = 0; S.rounds = []; again(stepListen); };
  if (looping() && !S.halt) {
    let left = 3; const tick = () => { if (S.hold) return; small.textContent = "Starting over in " + left; if (left-- <= 0) over(); };
    live(run(box, ib("go", "Go now", over), bigStop(home))); tick(); S.timer = setInterval(tick, 1000); return;
  }
  closeMic(); status(""); small.textContent = "Now try it without the reciter.";
  dock(box, bi(ib("x", "Close", home), ib("hear", "Hear it again", over), ib("mic", "My turn alone", () => { P.first = "0"; paintBar(); S.step = null; S.rounds = []; S.streak = 0; again(); }, { className: "main" })));
}

const mine = (r) => { const t = (k) => r.words[k].a + ":" + r.words[k].w + " " + r.words[k].text, a = [...r.miss].filter(([, w]) => w === "self").map(([k]) => t(k)), b = [...(r.cleared || [])].map(t); return (a.length ? ". It missed: " + a.join("; ") : "") + (b.length ? ". Wrong marks: " + b.join("; ") : ""); };
const avg = (a) => (a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length) : 0);
function report(r, g) {
  const marks = [...r.events.values()].map((e) => { const i = r.idx(e.location); return (i === undefined ? "outside" : e.location.ayah + ":" + e.location.word + " " + r.words[i].text) + " " + e.errorClass.replace("_", " ") + " (" + e.state + (e.confidence ? " " + Math.round(e.confidence * 100) + "%" : "") + ")"; });
  return "Report: heard " + g.sec.toFixed(0) + "s, loudest " + Math.round(20 * Math.log10(g.peak + 1e-6)) + " dB, words show " + avg(g.late) + " ms late, thinking " + avg(g.think) + " ms, " + (g.lag / 1000).toFixed(1) + "s behind at most, restarts " + (g.fresh || 0) + ". Suspected: " + (marks.join("; ") || "nothing") + mine(r) + ". Version " + VERSION + ".";
}
const heard = (r) => ib("list", "Mistakes", () => mistakes(r), { id: "mistakes" });
/** Plain list of what went wrong; the tech line at the bottom is only for a screenshot when something looks off. */
function mistakes(r) {
  const say = { off: "you said something else", wrong_word: "it heard a different word", omitted_word: "you left it out", added_word: "it heard an extra word", skipped_passage: "you skipped it", self: "you marked it", unclear: "it wasn't sure", short_vowel: "a vowel sounded different", long_vowel: "a vowel sounded different", missing_shadda: "check the shadda" };
  const line = (k, why, cls) => el("li", {}, el("b", { className: cls, lang: "ar", textContent: r.words[k].text }), " " + why);
  const all = [...[...r.miss].map(([k, w]) => [k, say[w], "no"]), ...[...r.hints].map((k) => [k, "you used a hint", "ask"]), ...[...r.maybe].map(([k, w]) => [k, VOWEL.has(w) ? "check the vowel" : w === "missing_shadda" ? say[w] : "it wasn't sure", "ask"]), ...[...r.fixed].filter((k) => fixed(r, k)).map((k) => [k, "you slipped, then fixed it", "yes"])].sort((a, b) => a[0] - b[0]);
  ask("My mistakes", all.length ? "Tap a word on the page to hear yourself say it." : "None this round.", [["Close", null, 1]]);
  $("card").querySelector("h2").after(el("ul", { className: "errs" }, ...all.map((x) => line(...x)))); $("card").append(el("p", { className: "tech", textContent: report(r, S.dbg) }));
}
async function micCard() {
  if (PREVIEW) return begin("mic");
  const me = S, live = !!(me.mic && (me.step || (me.round && !me.round.done))); let all = [];
  try {
    const get = async () => (await navigator.mediaDevices.enumerateDevices()).filter((d) => d.kind === "audioinput" && d.deviceId !== "communications");
    all = await get(); if (!all.some((d) => d.label)) { (await navigator.mediaDevices.getUserMedia({ audio: true })).getTracks().forEach((t) => t.stop()); all = await get(); } // names only show once the mic is allowed
  } catch (e) { return micFail(e); }
  if (S !== me) return; const now = me.mic?.label || all.find((d) => d.deviceId === P.mic)?.label || all[0]?.label; me.hold = true; onShut = () => { me.hold = false; };
  ask("Which mic should I use?", "Now: " + (now || "none") + "." + (live ? " Picking a new one starts this round over." : ""), [...all.map((d) => [d.label || "Microphone", () => {
    P.mic = d.deviceId; save(); if (S !== me || !live) return; clearInterval(S.timer); stopAudio(); const old = S.session, listen = S.step && !S.round; S.session = null; if (S.round && !S.round.done) S.rounds.pop(); old?.dispose(); closeMic(); again(listen ? stepListen : undefined);
  }]), ["Close", null, 1]]);
}

/* ---------- sound ---------- */
const p3 = (n) => String(n).padStart(3, "0"), url = (s, a) => "https://everyayah.com/data/" + P.reciter + "/" + p3(s) + p3(a) + ".mp3";
/** Only the ayahs with a slip in them, or the whole range if there were none. */
/** Playing a few words needs to know when each one is said. */
function timed(fn) { if (clock[P.reciter]?.now) return fn(); const me = S; unlock(); times().then(() => S === me && !S?.mic && fn()); }
/** Only the words around each mistake, two before and two after, not the whole ayah. */
function around(r) {
  const by = new Map(), all = ayahUrls(), keys = [...groups.keys()]; if (!clock[P.reciter]?.now) return null;
  for (const i of [...new Set([...r.miss.keys(), ...r.hints])].sort((x, y) => x - y)) { const w = r.words[i], id = w.s + ":" + w.a, n = groups.get(id)?.list.length; if (!n) continue; const l = by.get(id) || by.set(id, []).get(id), a = Math.max(0, w.w - 3), z = Math.min(n - 1, w.w + 1), e = l.at(-1); if (e && a <= e[1] + 1) e[1] = Math.max(e[1], z); else l.push([a, z]); }
  return [...by].flatMap(([id, l]) => { const [u, g] = all[keys.indexOf(id)]; return l.map(([a, z]) => [u, g, a, z]); });
}
const slipUrls = (r) => { const few = around(r); if (few?.length) return few; const k = new Set([...r.miss.keys(), ...r.hints].map((i) => r.words[i].s + ":" + r.words[i].a)), all = ayahUrls(); if (!k.size && S.free) r.words.slice(0, r.reached).forEach((w) => k.add(w.s + ":" + w.a)); return k.size ? all.filter((_, i) => k.has([...groups.keys()][i])) : all; };
const ayahUrls = () => [...groups].map(([k, g]) => { const [s, a] = k.split(":"); return [url(s, a), g]; });
let playing = null;
/** Stop for good: with the recording unloaded, a car, Bluetooth or the lock screen has nothing left to start again. */
function hush() { audio.pause(); audio.removeAttribute("src"); audio.load(); }
audio.addEventListener("play", () => { if (!playing && !audio.src.startsWith("data:")) hush(); });
if (navigator.mediaSession) for (const [k, f] of [["play", () => { if (playing?.full) hold(false); else if (playing) audio.play().catch(() => {}); }], ["pause", () => { playing?.full ? hold(true) : stopAudio(); }], ["stop", () => stopAudio()], ["nexttrack", () => hop(1)], ["previoustrack", () => hop(-1)]]) try { navigator.mediaSession.setActionHandler(k, f); } catch { /* not on this browser */ }
/* A phone call pauses him from outside: show Play, so one tap goes on from there. */
audio.addEventListener("pause", () => setTimeout(() => { const q = playing; if (q?.full && !q.held && !q.cut && audio.paused && !audio.ended && audio.currentTime > 0) { q.held = true; playerAt(); } }, 400));
/** What the lock screen shows. */
function lockCard(w) { const m = navigator.mediaSession; if (!m || !window.MediaMetadata || !w) return; try { m.metadata = new MediaMetadata({ title: names[w.s - 1][0] + ", ayah " + w.a, artist: RECITERS.find(([v]) => v === P.reciter)[1], album: "Hifz Loop" }); m.playbackState = playing?.held ? "paused" : "playing"; } catch { /* not on this browser */ } }
/** keep: the next page is about to play, so leave the sound open. */
function stopAudio(keep) { if (!playing) return; const q = playing; playing = null; setTimeout(() => { corner(); }, 0); clearInterval(q.tick); audio.onended = audio.onerror = audio.onloadedmetadata = audio.onseeked = null; audio.muted = false; audio.volume = 1; keep === true ? audio.pause() : hush(); q.g?.classList.remove("playing"); q.box?.classList.remove("say"); if (q.b) { q.b.innerHTML = q.face; q.b.classList.remove("lit"); } restCover(); }
/** When each word is said: [gap, length] per word, in 10 ms steps. One file per reciter, loaded the first time it is needed. */
const clock = {};
function times(who = P.reciter) {
  return (clock[who] ??= fetch("data/times/" + who + ".json" + "?v=" + VERSION).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(([gap, len]) => {
    const from = new Float32Array(gap.length), to = new Float32Array(gap.length); let t = 0; for (let i = 0; i < gap.length; i++) { if (!i || flat[i - 1].end) t = 0; from[i] = t += gap[i] * 10; to[i] = t += len[i] * 10; } return (clock[who].now = { from, to });
  }).catch(() => { delete clock[who]; return null; }));
}
/** list: [url, group of words, first word, last word]. The last two only for a part of an ayah. b: the button that turns into Stop. */
/** A piece of an ayah as its own sound, with soft ends. The fade is in the sound itself, because an iPhone ignores audio.volume. Null if the recording can't be read. */
const raw = new Map(), clips = new Map(); let noClip = false;
const making = new Map(), skips = new Map(); // skips: how much silence was left out at the start of a piece
function clip(src, from, to) { const key = src + "|" + from + "|" + to; if (!making.has(key)) making.set(key, clip1(key, src, from, to).finally(() => making.delete(key))); return making.get(key); }
/** From word x to word z of an ayah, in ms. */
const edges = (T, at, n, x, z) => [x ? Math.max(T.to[at + x - 1], T.from[at + x] - 60) : 0, z !== undefined && z < n - 1 ? Math.min(T.to[at + z] + 140, Math.max(T.to[at + z], T.from[at + z + 1] - 20)) : Infinity];
async function clip1(key, src, from, to) {
  if (clips.has(key)) return clips.get(key); if (noClip) return null;
  try {
    if (!raw.has(src)) { const res = await fetch(src, { signal: AbortSignal.timeout(8000) }); if (!res.ok) return null; const d = await new OfflineAudioContext(1, 1, 22050).decodeAudioData(await res.arrayBuffer()); if (raw.size > 5) raw.delete(raw.keys().next().value); raw.set(src, d); }
    const d = raw.get(src), R = d.sampleRate, hush1 = from ? 0 : silence(d.getChannelData(0), R), s0 = Math.floor((from + hush1) * R / 1000), out = d.getChannelData(0).slice(s0, to === Infinity ? undefined : Math.ceil(to * R / 1000)), n = out.length; if (!n) return null;
    const soft = (ms, f) => { const k = Math.min(n >> 1, Math.round(ms * R / 1000)); for (let i = 0; i < k; i++) f(i, (1 - Math.cos(Math.PI * i / k)) / 2); };
    if (s0) soft(40, (i, v) => { out[i] *= v; }); if (to !== Infinity) soft(FADE, (i, v) => { out[n - 1 - i] *= v; });
    const url = L.wav([Int16Array.from(out, (v) => Math.max(-1, Math.min(1, v)) * 32767)], R); if (clips.size > 11) { const [k, u] = clips.entries().next().value; clips.delete(k); URL.revokeObjectURL(u); } clips.set(key, url); skips.set(url, hush1); return url;
  } catch (e) { if (e.name !== "TimeoutError") noClip = true; return null; }
}
const FADE = 220;
/** The silence a recording opens with, in ms. A tenth of a second of it stays, so no letter is cut. */
function silence(x, R) { const n = Math.round(R / 100), most = Math.min(x.length, R * 3); let top = 0; for (let i = 0; i < x.length; i += 7) top = Math.max(top, Math.abs(x[i])); for (let i = 0; i < most; i += n) { let p = 0; for (let k = i; k < i + n && k < most; k++) p = Math.max(p, Math.abs(x[k])); if (p > Math.max(.004, top * .03)) return Math.max(0, i / R * 1000 - 100); } return 0; }
/** Ayahs fetched ahead of time, so the reciter starts at once and goes from one ayah to the next with no wait. */
const ahead = new Map(); let started = false; audio.addEventListener("playing", () => { started = true; });
/** Reads a recording bit by bit, so it is known how much is still missing. */
async function load(r, e) {
  e.all = +r.headers.get("content-length") || 0; e.t = performance.now(); if (!r.body || !e.all) return r.arrayBuffer(); const rd = r.body.getReader(), parts = [];
  for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); e.got += value.length; } return new Blob(parts).arrayBuffer();
}
/** Pressed Listen before the ayah is in: wait for it only if that is quicker than starting over and playing it while it loads. */
async function nearly(src, e, silence) {
  const t0 = performance.now(), most = 300 + Math.max(0, silence - 180);
  for (;;) {
    const t = performance.now(), ms = e.got ? (e.all - e.got) * Math.max(1, t - e.t) / e.got : 0; if (e.u || ahead.get(src) !== e) return;
    if (t - t0 + ms > most || (!e.all && t - t0 > 200)) { ahead.delete(src); e.stop.abort(); return; } await Promise.race([e.p, new Promise((r) => setTimeout(r, 40))]);
  }
}
/** This page first, then the first ayah of the page on each side. */
async function readyPage() {
  const p = P.page, l = ayahUrls(); await fetchAhead(l[0]?.[0]); if (P.page !== p || playing) return; await fetchAhead(l[1]?.[0]);
  for (const k of [p, p - 2]) { const w = flat[pageWord[k]]; if (w && P.page === p && !playing) await fetchAhead(url(w.s, w.a)); }
}
/** Most recordings open with silence. Finds where the voice really starts, by the sound itself, and how much can be left out: [bytes, ms]. It keeps a little of the silence, so no letter is ever cut. */
async function quiet(buf) {
  try {
    const d = new Uint8Array(buf); let i = 0; if (d[0] === 73 && d[1] === 68 && d[2] === 51) i = 10 + (d[6] << 21 | d[7] << 14 | d[8] << 7 | d[9]);
    const frame = (i) => { // one piece of an mp3: [bytes, ms]
      if (d[i] !== 255 || (d[i + 1] & 0xe6) !== 0xe2) return null; const v = d[i + 1] >> 3 & 3, b = d[i + 2] >> 4, h = d[i + 2] >> 2 & 3; if (v === 1 || h === 3 || !b || b === 15) return null;
      const one = v === 3, rate = [44100, 48000, 32000][h] / (one ? 1 : v === 2 ? 2 : 4), kb = (one ? [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320] : [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160])[b];
      return [Math.floor((one ? 144000 : 72000) * kb / rate) + (d[i + 2] >> 1 & 1), (one ? 1152 : 576) / rate * 1000];
    };
    const at = []; let t = 0; for (let j = i; t < 3000;) { const f = frame(j); if (!f || j + f[0] > d.length) break; at.push([j, t]); j += f[0]; t += f[1]; } if (at.length < 20) return [0, 0];
    const a = await new OfflineAudioContext(1, 1, 22050).decodeAudioData(buf.slice(i, at.at(-1)[0])), x = a.getChannelData(0), n = Math.round(a.sampleRate / 100), loud = []; let top = 0;
    for (let k = 0; k + n <= x.length; k += n) { let m = 0; for (let q = k; q < k + n; q++) m += x[q] * x[q]; loud.push(m = Math.sqrt(m / n)); top = Math.max(top, m); }
    if (top < 0.01) return [0, 0]; const on = loud.findIndex((m) => m > Math.max(0.0015, top * 0.02)) * 10 - 180; if (on < 100) return [0, 0];
    return at.findLast(([, t]) => t <= on);
  } catch { return [0, 0]; }
}
function fetchAhead(src) {
  if (!src || !src.startsWith("https:")) return; if (ahead.has(src)) return ahead.get(src).p; const e = { u: null, off: 0, got: 0, all: 0, stop: new AbortController() }; ahead.set(src, e);
  return e.p = fetch(src, { signal: e.stop.signal, cache: "force-cache" }).then((r) => { if (!r.ok) throw new Error(r.status); return load(r, e); }).then(async (x) => { const [at, off] = await quiet(x); if (ahead.get(src) === e) { e.off = off; e.u = URL.createObjectURL(new Blob([at ? x.slice(at) : x], { type: "audio/mpeg" })); } }).catch(() => { if (ahead.get(src) === e) ahead.delete(src); });
  for (const [k, o] of ahead) { if (ahead.size <= 14) break; if (k === src || (o.u && audio.src === o.u)) continue; ahead.delete(k); if (o.u) URL.revokeObjectURL(o.u); }
}
function play(list, b, done, each, full) {
  const same = b && playing && playing.b === b; stopAudio(); if (same) return;
  if (resting()) spans.forEach((s) => s.classList.remove("hid")); // listening: read along
  strayed = strayed && !!full && scrolly(); let i = 0; const q = playing = { b, face: b?.innerHTML, full, list, jump: (n) => { i = n; go(true); } }; if (full === true) { REP.n = 0; REP.c = 1; } awake(); corner(); if (b?.classList.contains("ib")) { face(b, "stop", "Stop"); b.classList.add("lit"); } const who = P.reciter; times(who);
  const go = async (hopped) => {
    if (playing !== q) return; const turn = q.turn = (q.turn || 0) + 1; if (q.held) { q.after = () => go(hopped); return; } q.on = q.cut = false; audio.volume = 1; clearInterval(q.tick); q.g?.classList.remove("playing"); q.box?.classList.remove("say"); q.box = null; if (full === true && hopped !== true && i > 0 && REP.n) { if (REP.c < REP.n) { REP.c++; i--; list[i] = list[i].slice(0, 2); } else { REP.n = 0; REP.c = 1; } } if (i >= list.length) { stopAudio(true); done?.(); if (!playing) hush(); return; }
    const [src, g, a, z] = list[i]; each?.(i); i++; const next = list.slice(i, i + 2), more = () => { for (const x of next) if (x[2] === undefined) fetchAhead(x[0]); }; if (ahead.get(src)?.u) more(); else audio.addEventListener("playing", more, { once: true }); q.g = g; playerAt(); /* not loaded yet: this ayah gets the whole connection */ const T = () => clock[who]?.now, at = g?.at, n = g?.list.length;
    if (g && !T()) g.classList.add("playing"); if (g) keepInView(g.list[a ?? 0]);
    const [from, to] = T() ? edges(T(), at, n, a, z) : [0, Infinity];
    audio.onloadedmetadata = audio.onseeked = null; let ready = !from, off = 0, u = null;
    if (g && (from || to !== Infinity)) { if (i === 1 && !noClip) { audio.onended = null; unlock(); } u = await clip(src, from, to); if (playing !== q || q.turn !== turn) return; }
    if (u) { ready = true; off = from + (skips.get(u) || 0); q.src = null; audio.muted = false; audio.onended = () => { clearInterval(q.tick); q.box?.classList.remove("say"); setTimeout(() => q.turn === turn && go(), document.hidden ? 0 : 450); }; audio.src = u; }
    else {
      audio.onended = () => go(); const seek = () => { audio.onseeked = () => { audio.onseeked = null; audio.muted = false; ready = true; }; audio.currentTime = Math.max(0, from - off) / 1000; };
      audio.muted = !!from; if (q.src === src && audio.readyState >= 1) { off = q.off; if (from) seek(); else audio.currentTime = 0; } else {
        const e = ahead.get(src); if (e && !e.u && started) { await nearly(src, e, g && T() ? T().from[at] : 0); if (playing !== q || q.turn !== turn) return; }
        q.src = src; if (from) audio.onloadedmetadata = seek; const e2 = ahead.get(src); off = q.off = e2?.u ? e2.off : 0; audio.src = e2?.u || src; }
    }
    if (q.held) q.after = () => audio.play().catch(() => {}); else audio.play().catch((e) => { if (e.name !== "AbortError") fail(); });
    if (g) q.tick = setInterval(() => {
      const t = audio.currentTime * 1000 + off, c = T(); if (playing !== q || !c || !ready) return; if (!u && to - t < FADE) audio.volume = Math.max(0, Math.min(1, (to - t) / FADE)); if (!u && t >= to) { clearInterval(q.tick); q.cut = true; audio.pause(); q.box?.classList.remove("say"); setTimeout(() => q.turn === turn && go(), document.hidden ? 0 : 450); return; }
      let k = a ?? 0; while (k + 1 < n && c.from[at + k + 1] <= t + 40) k++; const box = t + 40 < c.from[at + (a ?? 0)] ? null : g.list[k]; if (box === q.box) return;
      g.classList.remove("playing"); q.box?.classList.remove("say"); q.box = box; if (box) { box.classList.add("say"); keepInView(box); }
    }, 45);
  };
  const fail = () => { if (playing !== q) return; stopAudio(); status(PREVIEW ? "Sound is off in this preview" : "Couldn't play the sound. Check your internet."); };
  audio.onended = null; audio.onerror = fail; go();
}

/* ---------- part of an ayah: pick it, hear it on repeat, say it, join the parts ---------- */
const REPS = [1, 2, 3, 5, 10];
/** r: one ayah, from the Focus menu. It is cut at the stop signs; tapping two words makes a part of your own. */
function partStart(r) {
  const pg = pageOf(r.from.surah, r.from.ayah); if (P.page !== pg) P.page = pg; const p = pageRange(pg); open("mic", p); paintBar(); times(); const find = (x) => S.words.findIndex((w) => w.s === x.surah && w.a === x.ayah), lo = find(r.from), z = find(r.to), hi = z < 0 ? S.words.length - 1 : ayahSpan(z, z)[1];
  S.part = { list: cut(lo, hi), x: 0, y: 0, tip: null, all: [lo, hi], rest: z < 0 ? { from: ayahOf(flat[pageWord[pg]]), to: r.to } : null }; partDock(); follow(lo, { base: 0 }); // a range that goes over the page: the next page comes after the last piece
}
function partTap(i) {
  const p = S.part; S.round = S.view = null;
  if (!p.own) { const k = p.list.findIndex(([a, b]) => i >= a && i <= b); if (k >= 0) partGo(k, k); return; }
  const [lo, hi] = ayahSpan(p.list[0][0], p.list[0][0]); if (i < lo || i > hi) return; stopAudio();
  if (p.tip === null) { p.list = [[lo, hi]]; p.picked = false; partDock(); spans.forEach((s, k) => { if (k >= lo && k <= hi) s.className = "w mid"; }); p.tip = i; spans[i].className = "w tip"; $("psay").textContent = "Now tap the last word."; ["hear", "reps", "myturn"].forEach((k) => { $(k).disabled = true; }); return; }
  p.list = [[p.tip, i].sort((x, y) => x - y)]; p.tip = null; p.picked = true; partDock();
}
function partMode(own) { const p = S.part, c = p.list[p.x][0], [lo, hi] = own ? ayahSpan(c, c) : p.all, l = own ? [[lo, hi]] : cut(lo, hi), k = own ? 0 : Math.max(0, l.findIndex(([x, y]) => c >= x && c <= y)); stopAudio(); S.round = S.view = null; Object.assign(p, { own, picked: false, tip: null, x: k, y: k, list: l }); partDock(); follow(l[k][0], { base: 0 }); }
/** The whole ayahs around words a to b. */
const ayahSpan = (a, b) => { while (a > 0 && S.words[a].w !== 1) a--; while (b + 1 < S.words.length && S.words[b + 1].w !== 1) b++; return [a, b]; };
/** Cut words lo to hi at the stop signs. Long stretches are halved, and tiny ones join the one before. */
function cut(lo, hi) {
  if (hi < lo) return []; const out = []; let a = lo; const base = wordAt(S.words[0].s, S.words[0].a);
  for (let i = lo; i <= hi; i++) if (i === hi || flat[base + i].stop || flat[base + i].end) { const n = i - a + 1, k = Math.ceil(n / 16); if (n < 3 && out.length && S.words[a].w !== 1) out.at(-1)[1] = i; else for (let j = 0; j < k; j++) out.push([a + Math.round(n * j / k), a + Math.round(n * (j + 1) / k) - 1]); a = i + 1; }
  return out;
}
/** All the pieces at once: the last step, said from memory. */
const joined = (p) => !p.own && p.list.length > 1 && p.x === 0 && p.y === p.list.length - 1;
const partName = () => { const p = S.part, n = p.list.length; if (joined(p)) return rangeName({ from: ayahOf(S.words[p.list[0][0]]), to: ayahOf(S.words[p.list[n - 1][1]]) }) + ", all of it"; return where(S.words[p.list[p.x][0]]) + (p.own ? p.picked ? ", your piece" : "" : n > 1 ? ", piece " + (p.x + 1) + " of " + n : ""); };
function partPaint() { const p = S.part, a = p.list[p.x][0], b = p.list[p.y][1], [lo, hi] = ayahSpan(a, a); spans.forEach((s, i) => { s.className = "w" + (i >= a && i <= b ? "" : i >= lo && i <= hi ? " mid" : " dim"); }); return [a, b]; }
function partGo(x, y) { const p = S.part; stopAudio(); p.mem = false; p.tip = null; p.x = x; p.y = y; S.round = S.view = null; partDock(); follow(p.list[x][0], { base: 0 }); }
function partDock(r) {
  const p = S.part, n = p.list.length; stopAudio(); closeMic(); if (!r) partPaint(); else keepRec(r); P.reps ??= 3; status(partName());
  const b = ib("hear", "Listen", () => partHear(b), { id: "hear" }), rep = el("button", { className: "ib rep", id: "reps", ariaLabel: "How many times the reciter repeats", onclick: () => { P.reps = REPS[(REPS.indexOf(P.reps) + 1) % REPS.length]; save(); rep.firstChild.textContent = P.reps + "×"; } }, el("b", { textContent: P.reps + "×" }), el("small", { textContent: "Repeat" }));
  live(...(r ? [verdict(r, r.maybe.size ? "Tap an orange word if you said it right." : r.clean && !r.stopped ? joined(p) ? "You said all of it from memory." : p.y < n - 1 ? "Press Next when you're ready." : n > 1 && !p.own ? "Now put it all together." : "" : r.stopped && r.clean ? "Say this piece to the end." : "Tap a red word to hear yourself.")] : []), el("div", { className: "tabs seg" }, ...[["At the stop signs", false], ["My own piece", true]].map(([t, own]) => el("button", { className: !!p.own === own ? "on" : "", textContent: t, onclick: () => partMode(own) }))),
    ...(r ? [] : [el("p", { id: "psay", textContent: p.own ? p.picked ? "That's your piece. Tap a new first word to change it." : "Tap the first word of your piece." : joined(p) ? "Now say all of it from memory." : n > 1 ? "Tap another piece to move to it." : "This ayah is one piece." })]),
    bi(ib("x", "Close", home), b, rep, ib("mic", "My turn", partTurn, { className: "main", id: "myturn" }), ...(p.own || (n < 2 && !p.rest) ? [] : [n > 1 && p.y >= n - 1 && !joined(p) ? ib("right", "All of it", () => partGo(0, n - 1), { id: "nextpart" }) : ib("right", p.y >= n - 1 && p.rest ? "Next page" : "Next", () => p.y >= n - 1 ? partStart(p.rest) : partGo(p.y + 1, p.y + 1), { id: "nextpart", disabled: p.y >= n - 1 && !p.rest })])));
}
async function partHear(b) {
  const me = S, p = S.part; if (playing) return stopAudio(); if (!clock[P.reciter]?.now) { unlock(); status("Getting the reciter ready…"); const ok = await times(); if (S !== me || !p.list || S.mic) return; status(partName()); if (!ok) return status("Couldn't load the reciter's timing. Check your internet."); }
  const [a, z] = partPaint(), one = []; S.round = S.view = null;
  for (let i = a; i <= z;) { const w = S.words[i], g = groups.get(w.s + ":" + w.a), last = Math.min(z, i + g.list.length - w.w); one.push([url(w.s, w.a), g, w.w - 1, last - i + w.w - 1]); i = last + 1; }
  const list = Array.from({ length: P.reps }, () => one).flat();
  play(list, b, () => S === me && status(partName()), (i) => status(partName() + (P.reps > 1 ? ". Playing " + (Math.floor(i / one.length) + 1) + " of " + P.reps : "")));
}
async function partTurn() {
  if (RV) P.hide = "1"; // say the piece from memory
  const me = S; stopAudio(); let mic; try { mic = await0().openMic(P.mic); } catch (e) { return micFail(e); } S.mic = mic;
  if (!S.engine) { if (!(await getReady(S))) return; } else { try { await mic.ready; } catch (e) { home(); return micFail(e); } if (S !== me) return; }
  S.part.mem = joined(S.part); const [a, z] = partPaint(), words = S.words.slice(a, z + 1); S.from = { words, off: a, range: { from: ayahOf(words[0]), to: ayahOf(words.at(-1)) }, ends: [words.length - 1] }; newRound();
}
function partReview(r) { S.from = null; S.part.mem = false; if (r.cur >= 0) paintAll(r); if (r.cur < 0) { S.rounds.pop(); S.round = null; partDock(); return status("I didn't hear this part. Try again."); } r.graded = true; S.view = r; partDock(r); if (r.miss.size) follow(Math.min(...r.miss.keys())); }

/* ---------- tap an ayah: a small card says what you can do with it ---------- */
let picked = null, aiming = false, inking = false; // inking: the colors are showing above the card
/** Parts, on top: the next ayah tapped opens in parts. Turning the page to find it is fine. */
function aim(on) { if (aiming === on) return; aiming = on; document.body.classList.toggle("aiming", on); paintBar(); }
function partsPick() { if (picked && picked.a === picked.b) { const o = ayahOf(picked.a); shutPick(); return partStart({ from: o, to: o }); } shutPick(); shutDrop(); if (aiming) return aim(false); if (!resting() || playing) { stopAudio(); home(); } aim(true); }
const akey = (w) => w.s * 1000 + w.a;
const pickedRange = () => ({ from: ayahOf(picked.a), to: ayahOf(picked.b) });
/** Lets the range go. Turning the page does not: only its X, or using it. */
function shutPick() { inking = false; if (!picked) return; picked = null; document.body.classList.remove("picking"); stopAudio(); $("sheet").hidden = true; document.querySelectorAll("#mushaf .sel").forEach((s) => s.classList.remove("sel")); }
/** t: the word under the finger. fresh: a long press, so a new range starts here. */
function pick(t, fresh) {
  const wordsIn = (x) => [...x.querySelectorAll(".w,.o")]; let sp = t.closest(".w,.o"); if (!sp) return;
  const side = sp.closest(".nb"); if (side) { const k = wordsIn(side).indexOf(sp); if (playing) stopAudio(); rollTo(+side.dataset.p, 0); sp = wordsIn(inUse())[k]; } // on the page above or below
  const w = flat[pageWord[P.page - 1] + wordsIn(inUse()).indexOf(sp)]; if (!w) return; stopAudio(); shutDrop(); if (aiming) { aim(false); return partStart({ from: ayahOf(w), to: ayahOf(w) }); }
  const k = flat[wordAt(w.s, w.a)]; if (MORE) { if (akey(k) < akey(MORE.a)) return toast("Your lesson starts at ayah " + MORE.a.a); picked = { a: MORE.a, b: k }; return drawPick(); } picked = !picked || fresh ? { a: k, b: k } : akey(k) < akey(picked.a) ? { a: k, b: picked.b } : { a: picked.a, b: k }; fetchAhead(url(picked.a.s, picked.a.a)); drawPick();
  const d = $("sheet").getBoundingClientRect().top - 12, y = sp.getBoundingClientRect(); if (y.bottom > d && sp.isConnected) scrollBy({ top: y.bottom - d, behavior: calm.matches ? "instant" : "smooth" }); // the card never covers what they just touched
}
/** The picked ayahs are marked on every page, and the card says what you can do with them. */
function drawPick() {
  const { a, b } = picked, one = a === b, r = pickedRange(), at = pageWord[P.page - 1], sh = $("sheet"), tile = (icon, label, note, fn, id) => { const x = el("button", { id, onclick: fn }); x.innerHTML = svg(icon) + "<b></b><small></small>"; x.querySelector("b").textContent = label; x.querySelector("small").textContent = note; return x; };
  const on = new Set(); inUse()?.querySelectorAll(".w,.o").forEach((s, k) => { const x = akey(flat[at + k]); if (x >= akey(a) && x <= akey(b)) on.add(s); });
  for (const ln of inUse()?.querySelectorAll(".ln") || []) { // one soft band per line, kept in % so it follows the text size
    const L = ln.getBoundingClientRect(), r = [...ln.children].filter((x) => on.has(x) || (x.classList.contains("n") && on.has(x.previousElementSibling))).map((x) => x.getBoundingClientRect()); ln.classList.toggle("sel", r.length > 0); if (!r.length) continue;
    ln.style.setProperty("--a", ((Math.min(...r.map((x) => x.left)) - L.left) / L.width * 100).toFixed(2) + "%"); ln.style.setProperty("--b", ((L.right - Math.max(...r.map((x) => x.right))) / L.width * 100).toFixed(2) + "%");
  }
  if (MORE) { const n = flat[wordAt(b.s, b.a) + groupLen(b)]; sh.replaceChildren(el("div", { className: "dh" }, el("span", {}, "You finished " + rangeName(r), el("small", { textContent: "Tap the last ayah you finished" }), el("small", { id: "mnext", textContent: n ? "Next lesson starts at " + (n.s !== b.s ? names[n.s - 1][0] + " " : "ayah ") + n.a : "That is the end of the mushaf" }))), el("div", { className: "acts duo" }, btn2("Back", () => moreEnd(false)), btn2("Save", () => moreEnd(true), 1))); sh.hidden = false; document.body.classList.add("picking"); return; }
  const round = (icon, label, on, fn, id) => { const x = el("button", { id, className: "rd" + (on ? " lit1" : ""), ariaLabel: label, title: label, onclick: fn }); x.innerHTML = svg(icon); x.setAttribute("aria-pressed", on); return x; }, ws = ayahsIn(r);
  const bubble = el("div", { className: "strip", hidden: !inking }, ...Object.entries(COLORS).map(([c, name]) => { const on = ws.every((w) => db.hl?.[hk(w)] === c), x = el("button", { className: "hc-" + c + (on ? " on" : ""), ariaLabel: name, onclick: () => { setHl(ws, on ? null : c); shutPick(); } }); x.setAttribute("aria-pressed", on); return x; }));
  const pen = round("hl", "Highlight", inking, () => { inking = !inking; bubble.hidden = !inking; pen.classList.toggle("lit1", inking); pen.setAttribute("aria-pressed", inking); }, "pickhl");
  sh.replaceChildren(el("div", { className: "dh" }, el("span", {}, rangeName(r), el("small", { textContent: "Tap another ayah to " + (one ? "select a range" : "change it") })), el("button", { className: "x", ariaLabel: "Close", textContent: "✕", onclick: shutPick })),
    el("div", { className: "acts" }, tile("hear", "Listen", one ? "from here on" : "only these", () => listen(), "pickhear"),
      tile("parts", "Parts", "in pieces", () => { shutPick(); partStart(r); }, "pickparts"), tile("focus", "Focus", one ? "stay on this" : "stay on it", () => setFocus(r), "pickfocus"), round("saved", "Bookmark", markAt(a) >= 0, () => { const on = flipMark(a); shutPick(); toast(on ? "Bookmarked. It's in Menu, Saved" : "Bookmark removed"); }, "pickmark"), pen),
    bubble,
    ...(kOn() && wordAt(b.s, b.a) >= wi(db.khatma.at) ? [el("button", { className: "kh1", id: "pickread", textContent: "Khatma: I read to ayah " + b.a, onclick: () => { shutPick(); kRead({ s: b.s, a: b.a }); } })] : []));
  sh.hidden = false; document.body.classList.add("picking");
}
document.addEventListener("pointerdown", (e) => { if (aiming && e.target.closest("#start,#listen,#bMenu,#rounds")) aim(false); });

/* ---------- taps on the page ---------- */
let lastTap = 0, foldTap = false; document.addEventListener("pointerdown", () => { foldTap = !!dropFor; }, true); // a tap that closes a menu does only that
/** The word under the finger, or the one right beside it: the gaps between words are small. */
function nearWord(e) {
  const t = e.target.closest(".w,.o"); if (t) return t; const ln = e.target.closest(".ln"); if (!ln) return null; let best = null, d = 9;
  for (const w of ln.querySelectorAll(".w,.o:not(.n)")) { const b = w.getBoundingClientRect(), x = Math.max(b.left - e.clientX, e.clientX - b.right, 0); if (x < d) { d = x; best = w; } } return best;
}
/* Hold an ayah to pick it. The finger has to stay still, so a swipe or a scroll never picks. */
let held = false; {
  const m = $("mushaf"); let t = 0, x = 0, y = 0; const off = () => { clearTimeout(t); t = 0; };
  m.addEventListener("pointerdown", (e) => { off(); held = false; if (!e.isPrimary || e.button || !resting() || RV || busy() || S?.round || aiming) return; x = e.clientX; y = e.clientY; const w = nearWord(e); if (w) t = setTimeout(() => { t = 0; if (!resting() || busy() || !w.isConnected) return; held = true; stopSwipe(); if (isBare()) clean(false); pick(w, true); try { navigator.vibrate?.(15); } catch {} }, 450); });
  m.addEventListener("pointermove", (e) => { if (t && Math.hypot(e.clientX - x, e.clientY - y) > 9) off(); }); for (const k of ["pointerup", "pointercancel", "pointerleave"]) m.addEventListener(k, off); addEventListener("scroll", off, { passive: true }); m.addEventListener("contextmenu", (e) => e.preventDefault());
}
let stopSwipe = () => {};
$("mushaf").addEventListener("click", (e) => {
  if (held) { held = false; return; }
  if (S?.part && !S.mic) { const t = e.target.closest(".w"), i = t ? +t.dataset.i : -1, p = S.part; if (!S.round || (S.round.done && t && (i < p.list[p.x][0] || i > p.list[p.y][1]))) { if (t) partTap(i); return; } }
  if (playing && resting()) { if (document.body.classList.contains("hear")) return document.body.classList.remove("hear"); return clean(!isBare()); } // listening: a tap only shows or hides the buttons, he keeps reciting
  if (!S?.round && resting() && !busy()) {
    if (RV && !aiming) { if (foldTap) return; if (!$("pop").hidden) return shutPop(); return clean(!isBare()); }
    if (foldTap) return; const t = nearWord(e); if (picked || aiming) return t ? pick(t) : undefined; // a range is being made: a tap picks where it ends
    return clean(!isBare()); // any other tap only shows or hides the buttons
  }
  if (!S?.round) return;
  if (!S.round.done) { const now = Date.now(); if (now - lastTap < 380) { lastTap = 0; giveHint(); } else lastTap = now; return; }
  const sp = nearWord(e); if (!sp?.classList.contains("w")) return; const r = S.view || S.round, i = +sp.dataset.i - r.base; if (!r.words[i] || (SP && !r.miss.has(i) && !r.maybe.has(i))) return; // with the pop-up open, only another red or orange word moves it
  if (S.timer) pause(); slip(r, i);
});
function fix(r, i) { paint(r, i); if (!RV && !S.test && !S.part && covers() && !S.step && !S.free && !r.base && r === S.round && !r.stopped) S.log = logRound(S.range, r.clean, r.miss.size + r.hints.size); S.view = r; refresh(r); if (r === S.round) pause(); }

/* ---------- the mistake pop-up: what was heard, what is right, and two answers ---------- */
const MARK = { a: "\u064e", i: "\u0650", u: "\u064f" }, LONG = { "ā": "\u064e\u0627", "ī": "\u0650\u064a", "ū": "\u064f\u0648" }, SAME = { "ɫ": "ل", "ʀ": "ر", "ŋ": "ن", "ɱ": "م", Q: "ق", T: "ط", B: "ب", J: "ج", D: "د" };
/** The sounds that were heard, as Arabic letters. Sounds, not spelling. */
function spell(t) {
  let out = ""; const c = [...(t || "")].filter((x) => x !== "§"), vowel = (x) => MARK[x] || LONG[x];
  for (let k = 0; k < c.length; k++) { const x = c[k]; if (vowel(x)) { out += vowel(x); continue; } const l = SAME[x] || x, n = c[k + 1]; out += l; if (n && !vowel(n) && (SAME[n] || n) === l) { out += "\u0651"; k++; } else if (n && !vowel(n)) out += "\u0652"; }
  return out;
}
/** The right word with only the wrong short vowel changed, so it looks like the page. Null if that can't be done for sure. */
function nearSpell(word, a, b) {
  const x = [...(a || "")], y = [...(b || "")]; if (!x.length || x.length !== y.length) return null; const d = x.map((_, k) => k).filter((k) => x[k] !== y[k]); if (d.length !== 1 || !MARK[x[d[0]]] || !MARK[y[d[0]]]) return null;
  const v = x[d[0]], nth = x.slice(0, d[0] + 1).filter((c) => c === v).length; let n = 0, out = ""; for (const c of word) out += c === MARK[v] && ++n === nth ? MARK[y[d[0]]] : c;
  return n === x.filter((c) => c === v).length ? out : null;
}
let SP = null; // { r, i }: the word the pop-up is about
const slipsOf = (r) => [...new Set([...r.miss.keys(), ...r.maybe.keys()])].filter((i) => !r.ok?.has(i)).sort((a, b) => a - b);
function shutSlip() { if (!SP) return; SP = null; $("slip").hidden = true; document.body.classList.remove("slipping"); document.querySelectorAll("#mushaf .asked").forEach((x) => x.classList.remove("asked")); }
function slip(r, i) {
  const w = r.words[i], why = r.miss.get(i) ?? r.maybe.get(i), sure = r.miss.has(i), all = slipsOf(r), k = all.indexOf(i), red = (t, c = "r") => el("span", { className: c, textContent: t }), side = (j) => (r.words[j]?.s === w.s && r.words[j]?.a === w.a ? r.words[j].text : "");
  const e = [...r.events.values()].filter((x) => r.idx(x.location) === i && x.errorClass === why).at(-1); let said = null, alone = false, title = "Did you miss this word?";
  if (fixed(r, i)) title = r.strays.has(i) ? "You read " + names[r.strays.get(i).surah - 1][0] + " " + r.strays.get(i).ayah + ", then fixed it" : "You slipped, then fixed it";
  else if (why === "self") title = "You marked this one";
  else if (why === "omitted_word" || why === "skipped_passage") { title = "Missed word"; said = [red("left out", "gone")]; }
  else if (why === "off") { const q = r.strays.get(i); title = q ? "You read " + names[q.surah - 1][0] + " " + q.ayah : "Different words"; if (q) { const k = wordAt(q.surah, q.ayah) + q.word - 1; alone = true; said = [red(flat.slice(k, k + 4).map((x) => x.text).join(" "))]; } else said = [red("something else", "gone")]; }
  else if (why === "added_word") { title = "Extra word"; said = [e?.observed ? red(spell(e.observed)) : red("extra word", "gone"), " " + w.text]; }
  else if (why === "missing_shadda") { title = "Light shadda"; said = [red(w.text.replace("\u0651", ""))]; }
  else if (why === "unclear") { title = "Not clear"; said = [red("not clear", "gone")]; }
  else if (why) { const t = nearSpell(w.text, e?.expected, e?.observed) || spell(e?.observed); title = VOWEL.has(why) ? "Wrong vowel" : "Wrong word"; said = [t ? red(t) : red("not clear", "gone")]; }
  if (why && !sure) title += "?"; const line = (mid, only) => el("div", { className: "ar", lang: "ar", dir: "rtl" }, ...(only ? mid : [side(i - 1) + " ", ...mid, " " + side(i + 1)]));
  const mine = r === S.round && S.chunks?.length && r.t.size ? ib("go", "You", () => { const [a, b] = r.clip(i), out = []; let n = 0; for (const c of S.chunks) { const ms = n / 16; if (ms + c.length / 16 > a && ms < b) out.push(c); n += c.length; } if (out.length) { S.clip && URL.revokeObjectURL(S.clip); play([[S.clip = L.wav(out)]], mine); } }, { id: "spme" }) : null;
  const his = ib("go", "Reciter", () => { const g = groups.get(w.s + ":" + w.a), u = url(w.s, w.a); playing?.b === his ? stopAudio() : timed(() => play([clock[P.reciter]?.now && g ? [u, g, Math.max(0, w.w - 3), Math.min(g.list.length - 1, w.w + 1)] : [u, g]], his)); }, { id: "sphis" });
  const go = (d) => { const n = all[k + d]; stopAudio(); if (n !== undefined) slip(r, n); };
  const answer = (ok) => { stopAudio(); const next = k < 0 ? undefined : all[k + 1] ?? all.find((x) => x !== i); (r.ok ??= new Set()).add(i); if (ok) r.clear(i); else if (!sure) { if (r.st[i] === "hid") r.st[i] = "show"; r.maybe.delete(i); r.mark(i, "self"); } fix(r, i); next === undefined ? shutSlip() : slip(r, next); };
  $("slip").replaceChildren(el("div", { className: "hd" }, el("span", {}, el("b", { textContent: title }), el("small", { textContent: names[w.s - 1][0] + " " + w.a + (k >= 0 && all.length > 1 ? " · " + (k + 1) + " of " + all.length : "") })), ib("x", "Close", () => { stopAudio(); shutSlip(); }, { className: "cl", id: "spx" })),
    ...(said || mine ? [el("div", { className: "rw2" }, el("div", {}, el("small", { textContent: "You said" }), line(said || [w.text], alone)), mine || "")] : []),
    el("div", { className: "rw2" }, el("div", {}, el("small", { textContent: "Correct" }), line([red(w.text, "gw")])), his),
    el("div", { className: "two" }, ib("left", "Back", () => go(-1), { className: "ar2", id: "spback", disabled: k <= 0 }), el("button", { id: "spok", textContent: "I said it right", onclick: () => answer(true) }), el("button", { className: "m", id: "spno", textContent: "My mistake", onclick: () => answer(false) }), ib("right", "Next", () => go(1), { className: "ar2", id: "spnext", disabled: k < 0 || k >= all.length - 1 })));
  SP = { r, i }; times(); fetchAhead(url(w.s, w.a)); $("slip").hidden = false; document.body.classList.add("slipping"); document.querySelectorAll("#mushaf .asked").forEach((x) => x.classList.remove("asked")); const sp = spans[i + r.base]; sp?.classList.add("asked"); showPage(sp?.closest(".pg"));
  document.documentElement.style.setProperty("--sp", $("slip").offsetHeight + "px"); requestAnimationFrame(() => { if (!SP || !sp) return; const b = sp.getBoundingClientRect(), lo = $("slip").getBoundingClientRect().top, hi = $("bar").getBoundingClientRect().bottom; if (b.bottom > lo - 14 || b.top < hi + 8) scrollBy({ top: b.top - (hi + (lo - hi) * .45), behavior: calm.matches ? "instant" : "smooth" }); });
}
/** When a recitation is over and something was off, the pop-up opens by itself on the first one. */
function slipsNow(r) { if (S?.round !== r || S.test || S.part || S.step || RV?.fix || !$("veil").hidden) return; const a = slipsOf(r); if (a.length) slip(r, a[0]); }

/* ---------- start up ---------- */
/* ---------- Revision: three piles a day (New, Recent, Old). Optional, from the Menu. The rules are in plan.js. ---------- */
let RV = null; // { pile, i, look, mark }: where they are right now. Everything that must last is in db.rev.
const PILES = ["new", "recent", "old"], TITLE = { new: "New", recent: "Recent", old: "Old" }, rev = () => db.rev, startOf = (p) => pageOf(flat[pageWord[p - 1]].s, 1);
/* More than one plan: the one in use is db.rev, the rest wait in db.plans. */
const plans = () => [...(db.rev?.set ? [db.rev] : []), ...(db.plans || [])].sort((x, y) => (x.no || 0) - (y.no || 0)), planName = (p) => p.name || "My hifz";
function usePlan(p) { if (p === db.rev) return; if (RV) leaveRev(); putBack(); db.plans = [...(db.rev?.set ? [db.rev] : []), ...(db.plans || [])].filter((x) => x !== p); db.rev = p; save(); }
/** What one plan asks for today: [new, recent, old] as [pages, done]. */
function today(p) {
  if (p.page && !p.start) { p.start = startOf(p.page); if (p.day?.date === day()) refreshDay(p); } startDay(p, day()); { const d = p.day.recent, l = recentPages(p).filter((q) => !p.need?.includes(q)); if (d.state === "go" && !Object.keys(d.seen).length && l.some((q) => !d.list.includes(q))) refreshDay(p); } const n = p.page && !p.paused ? lesson(p).length : 0;
  return [[n, p.day.newDone ? n : 0], ...["recent", "old"].map((k) => { const d = p.day[k], l = d.list.length; return [l, d.state === "go" ? d.list.filter((x) => d.seen[x]).length : l - d.list.filter((x) => d.marks[x] && !d.fixed[x]).length, d.state]; })];
}
const listOf = (k) => k === "new" ? (rev().page && !rev().paused ? lesson(rev()).map((x) => x.p) : []) : rev().day[k].list, doneWith = (k) => k === "new" ? rev().day.newDone || !listOf("new").length : rev().day[k].state === "done" || !listOf(k).length;
const pg1 = () => listOf(RV.pile)[RV.i], halfOf = (x) => x?.c ? ", from ayah " + x.c.a : x?.h ? (x.h === 2 ? ", bottom half" : ", top half") : "";
/** "Page 106, top half", "Pages 106 and 107", "Page 106 and the top half of 107" */
function lessonName(l) {
  if (l.length < 2) return "Page " + l[0].p + halfOf(l[0]); if (!l.some((x) => x.h || x.c)) return "Pages " + runs(l.map((x) => x.p)).replace(", ", " and ");
  const one = (x, i) => x.c ? (i ? "page " : "Page ") + x.p + " from ayah " + x.c.a : x.h ? (i ? "the " : "The ") + (x.h === 2 ? "bottom" : "top") + " half of " + x.p : (i ? "page " : "Page ") + x.p; return l.map(one).join(" and ");
}
const newName = () => lessonName(lesson(rev()));
/** Revision opens on what there is to do today. The first time it says what it is. */
function revision() {
  shutDrop(); shutPick(); if (playing) stopAudio(); const r = rev(), card = (mark, name, text) => { const i = el("i", { textContent: mark }); return el("div", { className: "tc" }, i, el("span", {}, el("b", { textContent: name }), el("small", { textContent: text }))); };
  if (!r?.set) return menuPage("Revision", "Revision", el("p", { className: "sub", textContent: "Keep what you memorized, a few pages a day." }), card(1, "New", "The page you are learning now"), card(5, "Recent", "The pages right before it, every day"), card(3, "Old", "The rest, a few at a time, in order"), el("button", { className: "big", id: "revgo", textContent: "Set up my plan", onclick: () => setup(1) }), ...(oldPlan ? [undoPlan()] : []));
  menuPage("Revision", "Revision", ...(oldPlan ? [undoPlan()] : []), ...plans().map(planCard), el("button", { className: "ad", id: "newplan", textContent: "+ New plan", onclick: () => setup(1, blank()) }), el("p", { className: "tip", textContent: "Swipe left to delete a plan." })); save();
}
/** One plan: tap it to start the day, the pencil changes it, a swipe deletes it. New, Recent and Old are parts of it. */
let oldPlan = null;
function planCard(p) {
  const now = p === db.rev, t = today(p), all = t.reduce((n, x) => n + x[0], 0), did = t.reduce((n, x) => n + x[1], 0), over = all > 0 && t.every((x, k) => !x[0] || (k ? x[2] === "done" : x[1] === x[0]));
  const after = structuredClone(p); if (after.day.old.state === "go") check(after, "old"); const [first, then] = tomorrow(after), next = [...first, ...then], small = (c, s) => el("small", { className: c, textContent: s }), bar = el("i"); bar.style.width = (all ? Math.round(did / all * 100) : 0) + "%";
  const go = () => { usePlan(p); shutList(); enterRev(); }, start = el("button", { className: "pgo", ariaLabel: (did && !over ? "Continue " : "Start ") + planName(p), onclick: (e) => { e.stopPropagation(); go(); } }, over ? "Open" : did ? "Continue" : "Start"), pen = el("button", { className: "pch", ariaLabel: "Change " + planName(p), onclick: (e) => { e.stopPropagation(); usePlan(p); setup("all"); } }); start.insertAdjacentHTML("beforeend", svg("right")); pen.innerHTML = svg("pen") + "Change";
  const part = (x, k) => (k ? TITLE[PILES[k]] : "New") + " " + (!k && p.paused ? "paused" : !x[0] ? "–" : (k ? x[2] === "done" : x[1] === x[0]) ? "✓" : x[0]);
  const say = over ? "All done for today" : p.ready && p.ready !== day() ? "Did your teacher pass it?" : did ? did + " of " + plural(all, "page") + " done" : all ? plural(all, "page") + " today" : "Nothing to revise yet";
  const row = el("div", { className: "sv" }, el("div", { className: "nm", onclick: go }, el("div", { className: "pln" }, el("span", {}, el("strong", { textContent: planName(p) }), small("", say)), start), el("div", { className: "pgb" }, bar), el("div", { className: "pln low" }, el("span", {}, small("pp3", t.map(part).join(" · ")), ...(p.day.old.state === "go" && p.day.old.list.length ? [small("tm now", "Old today: " + (p.day.old.list.length > 1 ? "pages " : "page ") + runs(p.day.old.list))] : []), ...(next.length ? [small("tm", "Tomorrow: " + (next.length > 1 ? "pages " : "page ") + runs(next))] : [])), pen), ...(all && !over ? [el("button", { className: "mk", id: now ? "daydone" : "", textContent: "Mark today done", onclick: (e) => { e.stopPropagation(); usePlan(p); dayCard(); } })] : over && p.undo?.date === day() ? [el("button", { className: "mk quiet", id: "dayundo", textContent: "Undo", onclick: (e) => { e.stopPropagation(); usePlan(p); const was = JSON.parse(p.undo.was); for (const k of Object.keys(p)) delete p[k]; Object.assign(p, was); save(); revision(); } })] : [])), el("button", { className: "del", ariaLabel: "Delete " + planName(p) })); if (now) { start.id = "plan"; pen.id = "planedit"; }
  swipeDel(row, () => { if (now) { if (RV) leaveRev(); putBack(); delete db.rev; if (db.plans?.length) db.rev = db.plans.shift(); } else db.plans = db.plans.filter((x) => x !== p); oldPlan = p; save(); revision(); }); const g = grp(row); g.classList.add("plan"); return g;
}
/** They revised from a paper mushaf: one window logs the whole day. The next pages come tomorrow, so nobody is given two days at once. */
function dayCard() {
  const r = rev(), d = r.day, ks = ["recent", "old"].filter((k) => d[k].state === "go" && d[k].list.length), bad = {}, c = $("card"), nw = r.page && !r.paused, more = extraOld(r, 604); let passed = false, x = 0;
  const pagesIn = (k) => k === "old" ? [...d.old.list, ...more.slice(0, x)] : d[k].list;
  const chips2 = (k) => { bad[k] = new Set(d[k].list.filter((p) => d[k].marks[p])); const box = el("div", { className: "dg" }); box.fill = () => box.replaceChildren(...pagesIn(k).map((p) => { const b = el("button", { textContent: p, onclick: () => { bad[k].has(p) ? bad[k].delete(p) : bad[k].add(p); paint(); } }), paint = () => { b.className = bad[k].has(p) ? "on" : ""; b.setAttribute("aria-pressed", bad[k].has(p)); }; paint(); return b; })); box.fill(); return box; };
  /* They did more than today's old pages: + adds the next ones in order. */
  const head = (k, box) => {
    if (k !== "old" || !more.length) return lab2(TITLE[k]); const n = el("b"), less = el("button", { textContent: "−", ariaLabel: "One page less", id: "oldless", onclick: () => go(-1) }), plus = el("button", { textContent: "+", ariaLabel: "One more page", id: "oldmore", onclick: () => go(1) });
    const go = (s) => { if (s < 0) bad.old.delete(more[x - 1]); x = Math.max(0, Math.min(more.length, x + s)); n.textContent = d.old.list.length + x; less.disabled = !x; plus.disabled = x >= more.length; box.fill(); if (s > 0) box.scrollTop = box.scrollHeight; }; go(0); return el("div", { className: "dh2" }, lab2("Old"), el("span", { textContent: "Pages you did" }), el("div", { className: "num3" }, less, n, plus));
  };
  const no = btn2("Not yet", () => { passed = false; paint2(); }), yes = btn2("Passed", () => { passed = true; paint2(); }, 0, "daypass"), paint2 = () => { no.className = passed ? "" : "fill"; yes.className = passed ? "fill" : ""; }; paint2();
  const done = () => {
    shut(); delete r.undo; const was = JSON.stringify(r); if (ks.includes("old") && x) { const e = more.slice(0, x); d.old.list.push(...e); d.old.fresh = [...d.old.fresh, ...e]; }
    for (const k of ks) { d[k].marks = Object.fromEntries([...bad[k]].map((p) => [p, 1])); d[k].fixed = {}; check(r, k); } if (passed) pass(r);
    d.newDone = true; for (const k of ["recent", "old"]) { d[k].state = "done"; d[k].fixed = { ...d[k].marks }; } r.undo = { date: day(), was }; save(); if (RV) leaveRev(); revision();
    if (r.stuck >= 3 && r.page && !r.paused) ask("Pause new pages for now?", "Pages " + sayList(d.old.list) + " needed work 3 days in a row.", [["Pause", () => { r.stuck = 0; r.paused = true; save(); revision(); }, 1], ["Keep going", () => { r.stuck = 0; save(); }]]);
  };
  c.replaceChildren(el("div", { className: "dayc" }, el("h2", { textContent: "How did today go?" }), ...(ks.length ? [el("p", { textContent: "Tap any page that needs work" })] : []), ...ks.flatMap((k) => { const box = chips2(k); return [head(k, box), box]; }), ...(nw ? [lab2("New: " + newName().replace(/^P/, "p").replace(/^T/, "t")), two(no, yes)] : []), el("hr"), two(btn2("Cancel", shut), btn2("Done", done, 1, "dayok")))); $("veil").hidden = false; c.scrollTop = 0;
}
const undoPlan = () => grp(el("div", { className: "sv" }, el("span", { className: "nm", textContent: "Plan deleted" }), el("button", { className: "undo", textContent: "Undo", onclick: () => { if (db.rev?.set) db.plans = [...(db.plans || []), oldPlan]; else db.rev = oldPlan; oldPlan = null; save(); revision(); } })));
function enterRev(k) {
  stopAll(); aim(false); clean(false); const r = rev(); delete r.undo; r.back ??= { page: P.page, focus: P.focus || null, hide: P.hide, first: P.first }; P.first = "0"; RV = { pile: "new", i: 0 }; document.body.classList.add("rev"); document.body.classList.remove("scrolly"); startDay(r, day()); save(); if (k === "new" && r.paused) { nextPile(); return unpausePop(); } k ? openPile(k) : nextPile();
}
/** Back to the normal page, just as they left it. */
function putBack() { const b = db.rev?.back; if (!b) return; Object.assign(P, b); delete db.rev.back; save(); }
function leaveRev() { RV = null; shutPop(); document.body.classList.remove("rev"); document.body.classList.toggle("scrolly", P.scroll === "1"); putBack(); document.body.classList.toggle("scrolly", scrolly()); clean(false); home(); }
/** The first pile that is not finished, or the end of the day. */
function nextPile() { startDay(rev(), day()); const k = PILES.find((x) => !doneWith(x)); if (k) openPile(k); else allDone(); }
/** Learned it from a paper mushaf? A new page that was not recited in the app goes to the end of today's recent pages, so it is said once here too. */
function joinRecent() { const d = rev().day, l = listOf("new").filter((p) => !d.said?.[p] && !d.recent.list.includes(p)); if (!l.length || d.recent.state !== "go") return; d.recent.list.push(...l); save(); }
function openPile(k, i) {
  if (k === "recent" && RV.pile === "new" && !doneWith("new")) joinRecent();
  startDay(rev(), day()); shutPop(); const d = rev().day[k], list = listOf(k); RV.pile = k; RV.fix = null; RV.over = false;
  if (k === "new") { if (!list.length) return; showRev(0); if (rev().ready && rev().ready !== day()) passPop(); return; }
  if (d.state === "fix" && i === undefined) return fixNext(); showRev(i ?? Math.max(0, d.state === "go" ? list.findIndex((p) => !d.seen[p]) : 0));
}
/** Only the ayahs they know on a page: Al-Baqara 1 to 249 ends in the middle of one, and so does a surah they never learned the next one of. */
function knownPart(p, r) {
  const k = rev().known.filter((x) => p >= x.from && p <= x.to); if (!k.length || k.some((x) => !x.s) || rev().learned?.includes(p)) return r;
  const a = pageWord[p - 1], z = (pageWord[p] ?? flat.length) - 1, lo = Math.max(a, Math.min(...k.map((x) => wordAt(x.s, x.a1)))), hi = Math.min(z, Math.max(...k.map((x) => (x.a2 < counts[x.s] ? wordAt(x.s, x.a2 + 1) : x.s < 114 ? wordAt(x.s + 1, 1) : flat.length) - 1)));
  return lo <= hi ? { from: ayahOf(flat[lo]), to: ayahOf(flat[hi]) } : r;
}
/** The ayahs of a page, or of the half being learned: cut at the ayah closest to the middle. */
function revRange(p) {
  const r = pageRange(p), x = lesson(rev()).find((y) => y.p === p); if (RV.pile !== "new" && !x) return knownPart(p, r); if (!x) return r; const c = halfCut(p), half = !x.h || c === null ? r : x.h === 2 ? { from: ayahOf(flat[c + 1]), to: r.to } : { from: r.from, to: ayahOf(flat[c]) };
  return x.c && wordAt(x.c.s, x.c.a) > wordAt(half.from.surah, half.from.ayah) && wordAt(x.c.s, x.c.a) <= wordAt(half.to.surah, half.to.ayah) ? { from: { surah: x.c.s, ayah: x.c.a }, to: half.to } : half;
}
/** The last word of the top half: the ayah that ends nearest to the middle. null when the page is one ayah. */
function halfCut(p) { const a = pageWord[p - 1], z = pageWord[p] ?? flat.length, mid = (a + z) / 2; let c = null; for (let i = a; i < z - 1; i++) if (flat[i].end && (c === null || Math.abs(i + 1 - mid) < Math.abs(c + 1 - mid))) c = i; return c; }
/** Where a lesson that starts at this ayah sits: the page, the half, and the ayah itself when it is not the first one there. A last bit of the top half that is too small goes with the bottom half. */
function placeAt(s, a) {
  const page = pageOf(s, a), i = wordAt(s, a), from = pageWord[page - 1], z = pageWord[page] ?? flat.length, c = halfCut(page); if (i <= from) return { page, part: 1, cut: null };
  const part = c !== null && (i > c || c + 1 - i < (z - from) * .2) ? 2 : 1; return { page, part, cut: c !== null && i === c + 1 ? null : { s, a } };
}
function showRev(i, look = false) { RV.i = i; RV.look = look; RV.cover = null; shutPop(); shutDrop(); const p = pg1(), r = revRange(p); P.page = p; P.focus = { from: r.from, to: r.to, name: "Page " + p, repeat: false, by: "page" }; clean(false); home(); }
/** Where they are, for the name on top and the small line on the page. */
function whereRev() { if (RV.over) return ["All done", "Revision"]; const l = listOf(RV.pile); return RV.pile === "new" ? ["Page " + pg1() + halfOf(lesson(rev())[RV.i]), "Revision · New" + (l.length > 1 ? ", " + (RV.i + 1) + " of " + l.length : "")] : ["Page " + pg1(), "Revision · " + TITLE[RV.pile] + ", " + (RV.i + 1) + " of " + l.length]; }
const ROW = el("div", { id: "rbar" });
function pilesDrop() { paintRow(); drop(NAV.mid, 600, ROW); ROW.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" }); }
/** The piles, under the name: the one they are on is open, finished ones are a check mark. */
function paintRow() {
  const d = rev().day, chip = (p, cls, text = p, fn) => el("button", { className: cls, textContent: text, onclick: fn }), tick = () => { const s = el("span", { className: "d" }); s.innerHTML = svg("ok"); return s; };
  const box = (k) => {
    const on = RV.pile === k && !RV.over, list = listOf(k), q = el("div", { className: "q" });
    if (k === "new") { if (rev().paused) q.append(el("span", { textContent: "Paused" })); else if (on) q.append(...lesson(rev()).map((x, i, l) => chip(0, i === RV.i ? "now" : "", l.length > 1 ? x.p : "Page " + x.p + halfOf(x), () => showRev(i)))); else q.append(d.newDone ? tick() : el("span", { textContent: lesson(rev()).length > 1 ? lesson(rev()).length : rev().page })); }
    else if (on) q.append(...list.map((p, i) => chip(p, (i === RV.i ? "now" : d[k].marks[p] && !d[k].fixed[p] ? "r" : d[k].seen[p] || d[k].state !== "go" ? "d" : "") + (d[k].marks[p] ? " bad" : ""), p, () => { RV.fix = null; showRev(i); if (d[k].state !== "go" && !d[k].fresh.includes(p)) markPop(k, p); })));
    else q.append(doneWith(k) ? tick() : el("span", { textContent: list.length }));
    const b = el("div", { className: "pile" + (on ? " wide1" : ""), role: on ? "group" : "button", ariaLabel: TITLE[k] }, TITLE[k], q); if (!on) b.onclick = () => { shutDrop(); k === "new" && rev().paused ? unpausePop() : openPile(k); }; return b;
  };
  ROW.replaceChildren(...PILES.filter((k) => k === "new" ? rev().page : listOf(k).length).map(box)); paintBar();
}
/** The bottom row: the arrow to the next pile, Recite, and the way back to the mushaf. New also has Listen and Parts. A swipe turns the pages. */
function revBar() {
  paintRow(); NAV.next.disabled = false; NAV.prev.disabled = RV.i <= 0; const to = RV.over ? null : stageAfter(), done = ib(to ? "right" : "ok", to ? TITLE[to] : "Done", revDone, { id: "rdone", className: "main" }), say = ib("mic", "Recite", revStart, { id: "recite" }), mushaf = ib("x", "Exit", leaveRev, { id: "back1" }); const prev = PILES.slice(0, PILES.indexOf(RV.pile)).reverse().find((k) => listOf(k).length); // back to the pile before, whatever was done there stays done
  if (RV.pile !== "new") return bi(mushaf, ...(prev ? [ib("left", TITLE[prev], () => { if (!busy()) openPile(prev, 0); }, { id: "rback" })] : []), say, done);
  return bi(mushaf, listenBtn(), ib("parts", "Parts", partsPick, { id: "rparts" }), say, done); // in the order they are used: hear it, take it in pieces, say it all
}
/** The pile that comes after this one, or nothing when this is the last one left. */
const stageAfter = () => PILES.find((k) => k !== RV.pile && !doneWith(k));
/** Done with this pile, whether it was gone over here or in a real mushaf: its question, then the next pile. */
function revDone() {
  if (busy()) return; if (RV.over) return allDone(); if (RV.fix) return goodPop(); if (RV.pile === "new") return readyPop(); const st = rev().day[RV.pile].state; if (st === "go") return checkPop(); if (st === "fix") return fixNext(); nextPile();
}
function revStart() { shutPop(); P.hide = "1"; begin(); }
const seeIt = () => { const d = rev().day[RV.pile]; if (d) { d.seen[pg1()] = 1; save(); } };
function revStep(dir) {
  if (busy()) return; seeIt(); if (RV.fix) return dir > 0 ? goodPop() : undefined; const n = RV.i + dir, list = listOf(RV.pile); if (n < 0) return; if (n < list.length) return showRev(n);
  if (RV.pile === "new") return readyPop(); if (rev().day[RV.pile].state === "go") return checkPop(); if (rev().day[RV.pile].state === "fix") return fixNext(); nextPile();
}
/** After reciting: what was heard. It only helps them decide, so it never marks a page. */
function revReview(r) {
  seeIt(); RV.slips = { p: pg1(), m: slipMap(r) }; if (RV.pile === "new" && !r.stopped) { (rev().day.said ??= {})[pg1()] = 1; save(); } dock(verdict(r, r.stopped ? "You stopped early." : r.clean && !r.maybe.size ? "" : r.miss.size ? "Tap a red word to see what was heard." : "Tap an orange word if you said it right."), revBar()); if (RV.fix && !r.stopped) goodPop();
}
/* the small cards above the bottom row */
function pop(title, small, ...kids) { const b = $("pop"); b.replaceChildren(el("p", { textContent: title }), ...(small ? [el("small", { textContent: small })] : []), ...kids.filter(Boolean)); b.hidden = false; clean(false); }
function shutPop() { $("pop").hidden = true; }
const btn2 = (label, fn, fill, id) => el("button", { className: fill ? "fill" : "", textContent: label, onclick: fn, id: id || "" }), two = (...b) => el("div", { className: "b2" }, ...b);
function readyPop() { const end = (yes) => { rev().ready = yes ? day() : null; joinRecent(); rev().day.newDone = true; save(); nextPile(); }; pop("Ready for class?", newName(), two(btn2("Yes", () => end(true), 1), btn2("Not yet", () => end(false)))); }
function passPop() { pop("Did your teacher pass it?", newName(), two(btn2("Not yet", () => { rev().ready = null; save(); shutPop(); }), btn2("Passed", () => { pass(rev()); save(); if (!rev().page) return nextPile(); openPile("new"); toast("Next lesson: " + newName()); }, 1)), btn2("I did more", moreStart)); }
/** They did more than the lesson: on the open mushaf they tap the last ayah they finished. */
let MORE = null;
function moreStart() {
  const l = lesson(rev()), a = revRange(l[0].p).from, z = revRange(l.at(-1).p).to, first = flat[wordAt(a.surah, a.ayah)], last = flat[wordAt(z.surah, z.ayah)]; shutPop(); leaveRev();
  MORE = { a: first, was: { page: P.page, focus: P.focus || null, hide: P.hide } }; P.focus = null; P.hide = "0"; document.body.classList.add("more"); P.page = pageOf(last.s, last.a); picked = { a: first, b: last }; home();
}
function moreEnd(yes) {
  const b = picked.b, n = flat[wordAt(b.s, b.a) + groupLen(b)]; Object.assign(P, MORE.was); MORE = null; document.body.classList.remove("more"); shutPick(); if (yes) { passTo(rev(), n ? placeAt(n.s, n.a) : null); save(); } home(); enterRev(); if (yes) toast(rev().page ? "Next lesson: " + newName() : "You finished the last page");
}
/** How many words this ayah has. */
const groupLen = (w) => { let i = wordAt(w.s, w.a), n = 1; while (!flat[i++].end) n++; return n; };
function checkPop() {
  const k = RV.pile, d = rev().day[k]; pop("How did these go?", "Tap any page that needs work", el("div", { className: "g" }, ...d.list.map((p) => { const b = el("button", { className: d.marks[p] ? "k" : "", textContent: p, ariaPressed: String(!!d.marks[p]), onclick: () => { if (d.marks[p]) delete d.marks[p]; else { d.marks[p] = 1; delete d.fixed[p]; } b.className = d.marks[p] ? "k" : ""; b.setAttribute("aria-pressed", !!d.marks[p]); save(); } }); return b; })),
    btn2("Done", () => { check(rev(), k); save(); if (k === "old" && rev().stuck >= 3 && rev().page && !rev().paused) return pausePop(); fixNext(); }, 1, "checked"));
}
function pausePop() { const l = rev().day.old.list, end = (yes) => { rev().stuck = 0; if (yes) { rev().paused = true; } save(); fixNext(); }; paintRow(); pop("Pause new pages for now?", "Pages " + sayList(l) + " needed work 3 days in a row", two(btn2("Pause", () => end(true), 1), btn2("Keep going", () => end(false)))); }
function unpausePop() { pop("Start new pages again?", newName(), two(btn2("Yes", () => { rev().paused = false; rev().day.newDone = false; save(); openPile("new"); }, 1), btn2("Not yet", shutPop))); }
/** Needs work: look or listen, then recite it hidden, until they say it is good. */
function fixNext() { const d = rev().day[RV.pile], i = d.list.findIndex((p) => d.marks[p] && !d.fixed[p]); if (i < 0) { d.state = "done"; save(); return nextPile(); } RV.fix = d.list[i]; showRev(i); fixPop(); }
function fixPop() { pop("Page " + RV.fix + " needs work", "Look or listen, then recite it hidden", two(btn2("Look", () => showRev(RV.i, true)), btn2("Listen", () => { shutPop(); RV.heard = true; listen(); })), btn2("Recite it again", revStart, 1)); }
function goodPop() { pop("Is page " + RV.fix + " good now?", "", two(btn2("Yes", () => { rev().day[RV.pile].fixed[RV.fix] = 1; RV.fix = null; save(); fixNext(); }, 1), btn2("Not yet", () => { showRev(RV.i); fixPop(); }))); }
function markPop(k, p) { const bad = !!rev().day[k].marks[p], set = (b) => { remark(rev(), k, p, b); save(); if (b) { RV.pile = k; return fixNext(); } shutPop(); paintRow(); }; pop("Page " + p, "Change its mark", two(btn2("Good", () => set(false), !bad), btn2("Needs work", () => set(true), bad))); }
const sayList = (a) => a.length < 2 ? "" + a : a.slice(0, -1).join(", ") + " and " + a.at(-1);
function allDone() {
  RV.fix = null; const [first, then] = tomorrow(rev()), t = first.length ? "Tomorrow: " + sayList(first) + (then.length ? " first, then " + sayList(then) : " again") : then.length ? "Tomorrow: " + sayList(then) : "See you tomorrow"; const k = ["old", "recent", "new"].find((x) => listOf(x).length);
  if (k) { RV.pile = k; RV.over = false; showRev(Math.max(0, listOf(k).length - 1)); RV.over = true; paintRow(); } else home();
  pop("All done for today", t, two(...(rev().day.old.list.length && canAdd(rev()) ? [btn2("A few more", () => { const p = addMore(rev()); save(); RV.over = false; openPile("old", rev().day.old.list.indexOf(p)); }, 1)] : []), btn2("Finish", leaveRev)));
}
/* setup: three short screens, and any time later from the Menu. Surahs, juz and pages are ticked in place: nothing has to be added by hand. */
const pagesOf = (s, a, z) => ({ from: pageOf(s, a), to: pageOf(s, z) }), plain3 = (t) => t.toLowerCase().replace(/[^a-z0-9]/g, "").replace(/(.)\1+/g, "$1").replace(/h$/, "");
const juzPages = (j) => { const a = flat[juz[j - 1]], z = flat[(juz[j] ?? flat.length) - 1]; return { from: pageOf(a.s, a.a), to: pageOf(z.s, z.a) }; };
/** What they ticked, as the plan keeps it: { name, from, to } and where it came from. */
const ticked = (D) => [...Object.entries(D.sur).map(([s, [a, z]]) => ({ name: names[s - 1][0] + (a === 1 && z === counts[s] ? "" : ", " + a + "–" + z), ...pagesOf(+s, a, z), s: +s, a1: a, a2: z })), ...D.juz.map((j) => ({ name: "Juz " + j, ...juzPages(j), j })), ...D.pgs];
/** An older plan kept only names and pages. */
function unticked(known) {
  const D = { sur: {}, juz: [], pgs: [] };
  for (const k of known) {
    const j = k.j || +(/^Juz (\d+)$/.exec(k.name)?.[1] || 0), i = names.findIndex((n) => n[0] === k.name) + 1;
    if (k.s) D.sur[k.s] = [k.a1, k.a2]; else if (j) D.juz.push(j); else if (i) D.sur[i] = [1, counts[i]]; else D.pgs.push({ name: k.name, from: k.from, to: k.to });
  }
  return D;
}
/** The surahs, with a box to find one. row(s) draws one line. */
function surahList(row, only) {
  const box = el("div", { className: "slist" }), list = names.map((n, i) => i + 1).filter((s) => !only || only.includes(s)), rows = list.map((s) => [row(s), s + " " + plain3(names[s - 1][0]) + " " + plain3(names[s - 1][0].replace(/^[A-Za-z]+-/, ""))]), none = el("p", { className: "tip", textContent: "No surah with that name.", hidden: true });
  const find = el("input", { className: "sfind", type: "search", placeholder: "Find a surah", ariaLabel: "Find a surah", autocomplete: "off", oninput: () => { const q = plain3(find.value); let n = 0; for (const [r, t] of rows) n += !(r.hidden = !!q && !t.split(" ").some((x) => x.startsWith(q))); none.hidden = n > 0; } });
  box.append(...rows.map((r) => r[0])); return [find, box, none];
}
const blank = () => ({ page: P.page, size: 1, sur: {}, juz: [], pgs: [], learned: [], recent: 5, old: 3, at: 0, last: 0, name: plans().length ? "Plan " + (plans().length + 1) : "My hifz" });
function setup(step, D) {
  shutDrop(); shutPick(); stopAudio(); const r = rev(), box = $("golist"), home1 = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  const all1 = step === "all", fromPlan = () => ({ edit: true, name: planName(r), page: r.page, size: sizeOf(r), ...unticked(r.known), learned: [...(r.learned || [])], recent: r.recent, old: r.old, at: r.at, last: r.last, was: r.page, ...(r.cut ? { s: r.cut.s, a: r.cut.a } : r.page && r.part === 2 && halfCut(r.page) !== null ? (({ surah, ayah }) => ({ s: surah, a: ayah }))(ayahOf(flat[halfCut(r.page) + 1])) : {}) }); D ??= r?.set ? fromPlan() : blank();
  const tabs = (opts, now, fn) => el("div", { className: "tabs" }, ...opts.map(([k, t]) => el("button", { className: k === now ? "on" : "", textContent: t, onclick: () => fn(k) }))), ask1 = (t, small) => el("div", { className: "aq", textContent: t }, ...(small ? [el("small", { textContent: small })] : []));
  const chips = (label, opts, now, fn, cols = opts.length) => { const c = el("div", { className: "chs", role: "group", ariaLabel: label }, ...opts.map(([v, t, small]) => el("button", { className: v === now ? "on" : "", ariaPressed: String(v === now), ariaLabel: small || t, textContent: t, onclick: () => fn(v) }, ...(small ? [el("small", { textContent: small })] : [])))); c.style.gridTemplateColumns = `repeat(${cols},1fr)`; return c; };
  const go = (t, fn, off) => el("button", { className: "big", id: "sgo", textContent: t, onclick: fn, disabled: !!off }), sum = el("div", { className: "sum" });
  const put = (title, kids, foot, back) => { const top = box.querySelector(".su")?.dataset.t === title ? box.querySelector(".su").scrollTop : 0; box.replaceChildren(el("div", { className: "gh" }, back || +step > 1 ? el("button", { className: "back", textContent: "Back", onclick: back || (() => setup(step - 1, D)) }) : el("span", { className: "back" }), el("b", { textContent: back ? "" : all1 ? title : step + " of 3" }), el("button", { className: "x", ariaLabel: "Close", textContent: "✕", onclick: shutList })), el("div", { className: "su" + (all1 && !back ? " one" : "") }, ...(all1 && !back ? [] : [el("h3", { textContent: title })]), ...kids.filter(Boolean)), ...(foot ? [el("div", { className: "sf" }, sum, foot)] : [])); box.className = ""; box.hidden = false; const su = box.querySelector(".su"); su.dataset.t = title; su.scrollTop = top; };
  const tmp = () => ({ ...D, start: D.page && D.s ? pageOf(D.s, 1) : 0, need: [], known: ticked(D), page: D.page });
  /** One tap on a surah, then back to where they were. */
  const pickOne = (title, fn, only) => put(title, surahList((s) => el("button", { className: "li", onclick: () => fn(s) }, el("i", { textContent: s }), el("span", {}, el("b", { textContent: names[s - 1][0] }), el("small", { textContent: counts[s] + " ayahs" }))), only), null, () => setup(step, D));
  const nameBox = (show) => show ? el("label", { className: "fl" }, el("small", { textContent: "Name" }), el("input", { type: "text", ariaLabel: "Name of this plan", maxLength: 40, autocomplete: "off", value: D.name, oninput: (e) => { D.name = e.target.value; } })) : null;
  let redo = () => {};
  const where1 = () => {
    if (D.page && (!D.s || pageOf(D.s, D.a) !== D.page)) { const w = flat[pageWord[D.page - 1]]; D.s = w.s; D.a = w.a; }
    const where = el("span"), say = () => { if (D.page) { const i = pageWord[D.page - 1]; where.textContent = "That is page " + D.page + ", Juz " + juz.filter((x) => x <= i).length; } }; say();
    const ayah = D.page && el("input", { type: "number", inputMode: "numeric", min: 1, max: counts[D.s], ariaLabel: "Ayah", value: D.a, onfocus: (e) => e.target.select(), oninput: () => { D.a = Math.min(counts[D.s], Math.max(1, Math.round(+ayah.value) || 1)); D.page = pageOf(D.s, D.a); say(); redo(); }, onchange: () => { ayah.value = D.a; } });
    return [...(D.page ? [el("div", { className: "f2" }, el("button", { className: "fl", id: "psur", onclick: () => pickOne("Which surah?", (s) => { D.s = s; D.a = 1; D.page = pageOf(s, 1); setup(step, D); }) }, el("span", {}, el("small", { textContent: "Surah" }), names[D.s - 1][0]), "▾"), el("label", { className: "fl" }, el("small", { textContent: "Ayah" }), ayah)),
      el("div", { className: "lnk" }, where, D.page === P.page ? "" : el("button", { textContent: "Use the open page", onclick: () => { D.page = P.page; D.s = 0; setup(step, D); } })),
      ask1(all1 ? "One lesson, in pages" : "How much is one lesson?"), chips("How much is one lesson?", [[.5, "½", "Half a page"], [1, "1", "One page"], [1.5, "1½", "Page and a half"], [2, "2", "Two pages"], [3, "3", "Three pages"], [5, "5", "Five pages"]].map((x) => all1 ? x.slice(0, 2) : x), D.size, (v) => { D.size = v; setup(step, D); }, all1 ? 6 : 3)] : []),
      el("button", { className: "ad" + (all1 ? " mini" : "") + (D.page ? "" : " on"), textContent: "I'm not learning new pages", onclick: () => { D.page = D.page ? (D.was = D.page, null) : D.was || P.page; setup(step, D); } }), all1 || home1 || !matchMedia("(pointer: coarse)").matches ? null : el("p", { className: "tip", textContent: "On your phone, add this app to your Home Screen first and set it up there, so your place is saved." })];
  };
  // Says what is ticked, by name, so a wrong number is easy to track down: "Al-Faatiha to An-Nisaa, Al-Maaida 1 to 2, Juz 30"
  const sayKnown = () => {
    const full = Object.keys(D.sur).map(Number).filter((s) => D.sur[s][0] === 1 && D.sur[s][1] === counts[s]).sort((x, y) => x - y), out = []; for (let i = 0; i < full.length;) { let k = i; while (full[k + 1] === full[k] + 1) k++; out.push(names[full[i] - 1][0] + (k > i ? (k > i + 1 ? " to " : " and ") + names[full[k] - 1][0] : "")); i = k + 1; }
    for (const [s, [x, y]] of Object.entries(D.sur)) if (!full.includes(+s)) out.push(names[s - 1][0] + " " + x + " to " + y); if (D.juz.length) out.push("Juz " + runs(D.juz)); out.push(...D.pgs.map((k) => k.name)); if (D.learned.length) out.push(plural(D.learned.length, "page") + " passed here"); return out.join(", ") || "Nothing yet";
  };
  if (step === 1) { const k = where1(); return put("Where are you now?", [nameBox(plans().length > 0), ...k], go("Next", () => setup(2, D))); }
  if (step === 2) {
    D.by ??= D.juz.length && !Object.keys(D.sur).length ? "juz" : "surah"; const next = go(D.edit ? "Done" : "Next", () => { addPages?.(); setup(D.edit ? "all" : 3, D); }); let body = [], addPages;
    const count = () => { const n = Object.keys(D.sur).length, pgs = knownPages(tmp()).length, t = [n ? plural(n, "surah") : "", D.juz.length ? "Juz " + runs(D.juz) : "", pgs ? plural(pgs, "page") : ""].filter(Boolean); sum.textContent = t.join(" · ") || (D.page ? "Nothing yet? Press Next." : "Tick at least one."); next.disabled = !D.page && !pgs; };
    if (D.by === "surah") body = surahList((s) => {
      const line = el("div", { className: "sl" }), n = counts[s]; let open = false;
      const draw = () => {
        const v = D.sur[s], part = v && (v[0] > 1 || v[1] < n), num = (label, i) => { const e = el("input", { type: "number", inputMode: "numeric", min: 1, max: n, ariaLabel: label + " of " + names[s - 1][0], value: v[i], onfocus: () => e.select(), oninput: () => { const x = Math.min(n, Math.max(1, Math.round(+e.value) || (i ? n : 1))); v[i] = x; if (v[0] > v[1]) v[1 - i] = x; small.textContent = said(); count(); }, onchange: () => draw() }); return e; }, said = () => v && (v[0] > 1 || v[1] < n) ? "Ayah " + v[0] + " to " + v[1] : plural(n, "ayah"), small = el("small", { textContent: said() }), tick = el("i"); if (v) tick.innerHTML = svg("ok");
        const main = el("button", { className: "li", role: "checkbox", ariaChecked: String(!!v), onclick: () => { if (v) delete D.sur[s]; else D.sur[s] = [1, n]; open = false; draw(); count(); } }, tick, el("span", {}, el("b", { textContent: names[s - 1][0] }), small)); line.className = "sl" + (v ? " on" : "");
        line.replaceChildren(main, ...(v && n > 1 ? [el("button", { className: "prt", textContent: open ? "All of it" : "Part of it", onclick: () => { open = !open; if (!open) D.sur[s] = [1, n]; draw(); count(); if (open) line.querySelector("input:last-of-type").focus({ preventScroll: true }); } })] : []), ...(v && open ? [el("div", { className: "ptr" }, "From", num("From ayah", 0), "to", num("To ayah", 1))] : []));
        if (part && !open) line.querySelector(".prt").onclick = () => { open = true; draw(); };
      };
      draw(); return line;
    });
    else if (D.by === "juz") {
      const g = el("div", { className: "jzs" }), b = Array.from({ length: 30 }, (_, i) => el("button", { textContent: i + 1, ariaLabel: "Juz " + (i + 1) })), paint1 = () => { b.forEach((x, i) => { const on = D.juz.includes(i + 1); x.className = on ? "on" : ""; x.setAttribute("aria-pressed", on); }); count(); }, set = (j, on) => { D.juz = on ? [...new Set([...D.juz, j])].sort((x, y) => x - y) : D.juz.filter((x) => x !== j); paint1(); };
      // A slide does to every box what the first one did: tick them, or untick them.
      let on = null, at = 0; const over = (e) => { const x = b.indexOf(document.elementFromPoint(e.clientX, e.clientY)) + 1; if (on === null || !x || x === at) return; at = x; set(x, on); };
      g.onpointerdown = (e) => { const j = b.indexOf(e.target) + 1; if (!j || e.button) return; on = !D.juz.includes(j); at = j; set(j, on); g.setPointerCapture?.(e.pointerId); }; g.onpointermove = over; g.onpointerup = g.onpointercancel = () => { on = null; };
      g.onclick = (e) => { if (e.detail === 0) { const j = b.indexOf(e.target) + 1; if (j) set(j, !D.juz.includes(j)); } }; // the keyboard and screen readers
      g.append(...b); body = [g, el("p", { className: "tip", textContent: "Tap one, or slide your finger over many." })]; paint1();
    } else {
      let a = "", z = ""; const num = (label, fn) => el("input", { type: "number", inputMode: "numeric", min: 1, max: 604, ariaLabel: label, oninput: (e) => fn(Math.min(604, Math.max(0, Math.round(+e.target.value) || 0))) });
      addPages = () => { if (!a && !z) return false; const [x, y] = [a || z, z || a].sort((p, q) => p - q); if (!D.pgs.some((k) => k.from === x && k.to === y)) D.pgs.push({ name: x === y ? "Page " + x : "Pages " + x + "–" + y, from: x, to: y }); a = z = ""; return true; };
      body = [el("div", { className: "pages" }, el("span", { textContent: "Page" }), num("From page", (v) => { a = v; }), "to", num("To page", (v) => { z = v; }), el("button", { className: "more", id: "addk", textContent: "Add", onclick: () => { if (addPages()) setup(2, D); } })), ...D.pgs.map((k, i) => el("div", { className: "rw" }, el("span", {}, k.name), el("button", { className: "x", ariaLabel: "Remove " + k.name, textContent: "✕", onclick: () => { D.pgs.splice(i, 1); setup(2, D); } }))),
        ...(D.learned.length ? [el("div", { className: "rw" }, el("span", {}, "Passed in the app: " + plural(D.learned.length, "page")), el("button", { className: "x", ariaLabel: "Remove passed pages", textContent: "✕", onclick: () => { D.learned = []; setup(2, D); } }))] : [])];
    }
    count(); return put("What have you memorized?", [tabs([["surah", "Surah"], ["juz", "Juz"], ["page", "Pages"]], D.by, (v) => { addPages?.(); D.by = v; setup(2, D); }), ...body], next, D.edit ? () => { addPages?.(); setup("all", D); } : undefined);
  }
  const whole = ticked(D).filter((k) => !k.s), onPage = (p) => { const a = flat[pageWord[p - 1]].s, z = flat[(pageWord[p] ?? flat.length) - 1].s, l = Array.from({ length: z - a + 1 }, (_, i) => a + i), mine = l.filter((s) => D.sur[s] || D.learned.includes(p) || whole.some((k) => p >= k.from && p <= k.to)); return mine.length ? mine : l; }, surahsOf = (list) => [...new Set(list.flatMap(onPage))], inS = (list, s) => list.filter((p) => p >= pageOf(s, 1) && p <= pageOf(s, counts[s])), nameAt = (p) => names[onPage(p)[0] - 1][0] + ", page " + p;
  const row = (title, id, value, fn, more = "▾") => el("button", { className: "fl", id, onclick: fn }, el("span", {}, el("small", { textContent: title }), value), el("span", { className: "mo", textContent: more }));
  const num = (key, title, small, min) => { const e = el("input", { type: "number", inputMode: "numeric", min, max: 99, ariaLabel: title + " pages a day", value: D[key], onfocus: () => e.select(), oninput: () => { D[key] = Math.min(99, Math.max(min, Math.round(+e.value) || min)); redo(); }, onchange: () => { e.value = D[key]; } }); return el("label", {}, el("b", { textContent: title }), ...(small ? [el("small", { textContent: small })] : []), e, ...(small ? [el("p", { textContent: "pages a day" })] : [])); };
  // Typing only redraws what is under the numbers, so the keyboard stays and Save is never pulled away from under a finger.
  const first = el("div"), plan = el("div", { className: "pl" }); redo = () => {
    const all = knownPages(tmp()); if (!D.page && !all.includes(D.last)) D.last = all.at(-1); const olds = oldPages(tmp()), rec = recentPages(tmp()); if (!olds.includes(D.at)) D.at = olds.find((p) => p >= D.at) ?? olds[0] ?? 0;
    const pick = () => pickOne("Start from which surah?", (s) => { D.at = inS(olds, s)[0]; setup(step, D); }, surahsOf(olds)), les = D.page ? lesson({ ...tmp(), ...placeAt(D.s, D.a) }) : [], daily = les.length + rec.length + Math.min(D.old, olds.length);
    first.replaceChildren(...(D.page ? [] : all.length ? [row("Last one you learned", "plast", nameAt(D.last), () => pickOne("Last surah you learned?", (s) => { D.last = inS(all, s).at(-1); setup(step, D); }, surahsOf(all)))] : []), ...(!olds.length ? [] : all1 ? [ask1("Old pages start from"), row("Page " + D.at, "pold", names[onPage(D.at)[0] - 1][0], pick)] : [ask1("Start the old pages from"), chips("Start the old pages from", [[1, "First page"], [2, D.at === olds[0] ? "Pick a surah" : nameAt(D.at)]], D.at === olds[0] ? 1 : 2, (v) => { if (v === 1) { D.at = olds[0]; return redo(); } pick(); })]));
    plan.replaceChildren(...[D.page ? "New: " + lessonName(les).replace(/^P/, "p") : "", rec.length ? "Recent: " + (rec.length > 1 ? "pages " : "page ") + runs(rec) : D.recent ? "Recent: none yet" : "", olds.length ? plural(daily, "page") + " a day, all old pages in " + plural(Math.ceil(olds.length / D.old), "day") : plural(daily, "page") + " a day, no old pages yet"].filter(Boolean).map((t) => el("div", { textContent: t }))); const b = $("sgo"); if (b && (all1 || step === 3)) b.disabled = !D.page && !all.length;
  };
  const done = () => {
    let n = D.edit ? db.rev : null; if (!n) { const no = Math.max(0, ...plans().map((p) => p.no || 0)) + 1; n = { need: [], stuck: 0, same: "", ready: null, paused: false, day: null, no }; if (RV) leaveRev(); putBack(); if (db.rev?.set) db.plans = [db.rev, ...(db.plans || [])]; db.rev = n; }
    const to = D.page ? placeAt(D.s, D.a) : { part: 1, cut: null }; if (n.page !== D.page) Object.assign(n, { ready: null, paused: false }); if (n.day && n.page !== D.page) n.day.newDone = false; Object.assign(n, { part: to.part, cut: to.cut });
    Object.assign(n, { set: true, name: D.name.trim() || "My hifz", page: D.page, start: tmp().start, size: D.size, half: D.size === .5, known: ticked(D), learned: D.learned, recent: D.recent, old: D.old, at: D.at, last: D.last }); if (n.day?.date === day()) refreshDay(n); oldPlan = null; save(); if (RV && D.edit) leaveRev(); revision();
  };
  if (all1) {
    const k = where1(); redo(); return put("My plan", [nameBox(true), ask1("Where you are now"), ...k, ask1("What you memorized"), row(plural(knownPages(tmp()).length, "page"), "pknown", sayKnown(), () => setup(2, D), "Change"), ask1("Pages a day"), el("div", { className: "zn two" }, num("recent", "Recent", "", 0), num("old", "Old", "", 1)), first, plan], go("Save", done));
  }
  redo(); return put("How much a day?", [el("div", { className: "zn" }, num("recent", "Recent", "Last ones you learned", 0), num("old", "Old", "Everything before", 1)), first, plan], go("Start revising", () => { done(); shutList(); enterRev(); }));
}
/** The Home Screen app can hold on to an old copy for a long time. Each time it opens or comes back, it asks which version is the newest and loads that one. Never in the middle of anything. */
let asked = 0;
async function newest() {
  if (PREVIEW || Date.now() - asked < 20000) return; asked = Date.now();
  try {
    const { v } = await (await fetch("version.json?t=" + Date.now(), { cache: "no-store" })).json(); if (!v || +v <= +VERSION) return;
    const free = () => resting() && !playing && !picked && $("golist").hidden && $("veil").hidden && $("tour").hidden && !dropFor; if (!free() || sessionStorage.getItem("went") === v) return;
    sessionStorage.setItem("went", v); await fetch(location.pathname, { cache: "reload" }); if (free()) location.reload(); // the page itself first, past the saved copy
  } catch { /* offline: carry on with what is here */ }
}
async function boot() {
  $("quick").onclick = () => { if (playing) return stopAudio(); clean(false); if (RV) return revStart(); begin(); }; new ResizeObserver(() => document.documentElement.style.setProperty("--dh", $("dock").offsetHeight + "px")).observe($("dock"));
  $("mid").replaceWith(NAV.mid);
  try { await loadData(); } catch (e) { console.error(e); $("status").textContent = "The Quran text didn't load. Check your internet and reload."; return; }
  // Turn pages like a real mushaf: the page follows the finger from the very first move. Dragging to the right brings the next page. Never while reciting.
  // The pages on both sides are drawn ahead of time, so a swipe has nothing left to build. A new swipe can start while the last one is still gliding.
  const m = $("mushaf"); let g = null; stopSwipe = () => { g = null; };
  m.addEventListener("touchstart", (e) => {
    const t = e.touches[0]; g = null; if ((RV && (playing || RV.over || !$("pop").hidden)) || e.touches.length !== 1 || t.clientX < 16 || t.clientX > innerWidth - 16 || busy() || scrolly() || m.querySelectorAll(":scope > .pg:not(.under)").length !== 1) return;
    g = { x: t.clientX, y: t.clientY, last: [], dx: 0, go: false };
  }, { passive: true });
  m.addEventListener("touchmove", (e) => {
    if (!g) return; const t = e.touches[0], mx = t.clientX - g.x, my = t.clientY - g.y; if (e.touches.length > 1) return letGo(false);
    if (!g.go) { if (Math.abs(my) > 8 && Math.abs(my) > Math.abs(mx) * 1.3) { g = null; return; } if (Math.abs(mx) < 4) return; g.go = true; m.getAnimations().forEach((a) => a.cancel()); m.querySelectorAll(".ghost").forEach((x) => x.remove()); // the last page is still gliding in? it lands at once
      document.body.classList.add("drag"); }
    if (e.cancelable) e.preventDefault(); // sideways only: the page may not scroll up or down under the same finger
    const x = t.clientX - g.x, dir = x > 0 ? 1 : -1; g.last.push([e.timeStamp, x]); while (g.last.length > 2 && e.timeStamp - g.last[0][0] > 90) g.last.shift();
    if (dir !== g.dir) { g.side?.remove(); g.dir = dir; const n = RV ? listOf(RV.pile)[RV.i + dir] : onScreen() + dir, pg = RV ? n && (() => { const x = pageEl(n, pageWord[n - 1], pageWord[n] ?? flat.length, false); if (RV.pile !== "new") x.querySelectorAll(".w").forEach((w) => w.classList.add("hid")); return x; })() : n === P.page ? inUse().cloneNode(true) : sidePage(n); pg?.classList.remove("under"); g.side = pg ? ghost(pg) : null; if (g.side) { g.side.style.top = scrollY + "px"; g.side.style.left = -dir * innerWidth + "px"; m.append(g.side); } }
    g.dx = g.side ? x : x * .25; m.style.transform = "translateX(" + g.dx + "px)";
  }, { passive: false });
  const letGo = (may) => {
    const d = g; g = null; if (!d) return; if (!d.go) return; document.body.classList.remove("drag"); m.style.transform = "";
    const [a, z] = [d.last[0], d.last.at(-1)], v = a && z[0] > a[0] ? (z[1] - a[1]) / (z[0] - a[0]) : 0; // how fast the finger was going at the end, in px per ms
    const flick = v * d.dir > .18 && Math.abs(d.dx) > 12, far = Math.abs(d.dx) > innerWidth * .3 && v * d.dir > -.15; // a short quick flick is enough
    if (may && RV && (flick || Math.abs(d.dx) > innerWidth * (d.side ? .3 : .12))) { d.side?.remove(); const was = P.page, old = inUse().cloneNode(true), up = scrollY; revStep(d.dir); if (P.page === was) return d.side ? undefined : glide(m, d.dx, () => {}); scrollTo(0, 0); const o = ghost(old); o.style.top = -up + "px"; o.style.left = d.dir * innerWidth + "px"; m.append(o); return glide(m, d.dx - d.dir * innerWidth, () => o.remove(), Math.abs(v)); }
    if (may && d.side && (flick || far)) { d.side.remove(); if (!picked) clean(true); return turn(d.dir, d.dx, Math.abs(v)); } glide(m, d.dx, () => d.side?.remove());
  };
  m.addEventListener("touchend", () => letGo(true), { passive: true }); m.addEventListener("touchcancel", () => letGo(false), { passive: true });
  document.addEventListener("keydown", (e) => { if (/^(INPUT|SELECT)$/.test(e.target.tagName) || e.altKey || e.metaKey || e.ctrlKey || !$("veil").hidden || !$("golist").hidden || dropFor || busy()) return; if (e.key === "ArrowLeft") turn(1); if (e.key === "ArrowRight") turn(-1); });
  for (const [id, icon, label, fn] of [["tHide", "hide", "Hide", flipHide], ["bMenu", "menu", "Menu", () => goCard()], ["bPlan", "cal", "Plan", revision]]) { face($(id), icon, label); $(id).onclick = fn; }
  // On a phone, leaving the page ends the round. On a computer another window may just be on top, so keep listening.
  document.addEventListener("visibilitychange", () => { if (!document.hidden) newest(); }); addEventListener("pageshow", (e) => { if (e.persisted) newest(); }); setTimeout(newest, 1500); if (P.heard === 1 && !TEST) setTimeout(() => lib?.then(() => L?.loadEngine().catch(() => {})), 2500); // they have used Start before: have the listener ready for it
  document.addEventListener("visibilitychange", () => { if (document.hidden && matchMedia("(pointer: coarse)").matches && !(playing?.full && !S?.mic)) cutOff(); }); // Listen carries on behind other apps and the lock screen; the mic never does
  // The phone paused the sound itself (a call, headphones pulled out): the button must not go on saying Stop.
  audio.addEventListener("playing", () => { if (playing) playing.on = true; }); audio.addEventListener("pause", () => { const q = playing; if (q?.on && !q.full && !q.cut && !q.held && audio.paused && !audio.ended) stopAudio(); });
  if (P.v !== 25) { P.v = 25; P.hide = P.first = "0"; if (P.by === "ayah" && P.surah) P.page = pageOf(P.surah, P.from || 1); for (const k of ["vowels", "loop", "mode", "by", "surah", "from", "to"]) delete P[k]; } // from here on the app opens as a free page
  if (!RECITERS.some(([v]) => v === P.reciter)) P.reciter = { Abdul_Basit_Murattal_192kbps: "Abdul_Basit_Murattal_64kbps" }[P.reciter] || "Husary_64kbps"; theme(); putBack(); document.body.classList.toggle("scrolly", scrolly()); home(); if (!P.toured && !PREVIEW) document.fonts.ready.then(() => tour(0)); if (TEST) window.__t = { get S() { return S; }, get RV() { return RV; }, startDay, pr: (a, z) => ({ from: pageRange(a).from, to: pageRange(z).to }), draw, cut, clock, home, goPage, setFocus, clearFocus, P, db, spots, rangeWords, flat, juz, counts };
}
boot();
