// Everything saved lives on this phone only.
const KEY = "hifzloop.v1", GAPS = [1, 1, 3, 7, 14, 30];
export const db = { prefs: { page: 1, hide: "0", first: "0", reciter: "Husary_64kbps" }, ranges: {} };
try { const d = JSON.parse(localStorage.getItem(KEY)); if (d) { Object.assign(db.prefs, d.prefs); db.ranges = d.ranges || {}; if (d.rev) db.rev = d.rev; if (d.plans) db.plans = d.plans; if (d.tests) db.tests = d.tests; if (d.khatma) db.khatma = d.khatma; if (d.marks) db.marks = d.marks; if (d.hl) db.hl = d.hl; } } catch {}
export const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch {} };
export const day = (plus = 0) => { const d = new Date(); d.setDate(d.getDate() + plus); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
const id = (r) => [r.from.surah, r.from.ayah, r.to.surah, r.to.ayah].join("-");
/** A clean round today pushes the next visit further out. No clean round yet: come back tomorrow. */
export function logRound(range, clean, misses) {
  const k = id(range), old = db.ranges[k] || { range, step: -1, due: day(1) };
  const e = { ...old, range, last: day(), misses };
  if (clean && old.cleanOn !== day()) { e.step = Math.min(old.step + 1, GAPS.length - 1); e.cleanOn = day(); e.due = day(GAPS[e.step]); }
  else if (!clean && old.cleanOn !== day()) { e.step = -1; e.due = day(1); }
  db.ranges[k] = e; save(); return e;
}
/** Learned it ayah by ayah today: just make sure it comes back tomorrow. */
export function logFirst(range, misses) { const k = id(range), old = db.ranges[k]; db.ranges[k] = old ? { ...old, last: day(), misses } : { range, step: -1, due: day(1), last: day(), misses }; save(); return db.ranges[k]; }
export const forget = (range) => { delete db.ranges[id(range)]; save(); };
