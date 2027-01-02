// The rules of Revision mode: which pages come today, what happens to them, and what comes tomorrow. No screens here.
// rev: { page, size, half, part, known: [{ name, from, to }], learned: [pages], recent, old, last, at, need, stuck, same, ready, paused, day }
const uniq = (a) => [...new Set(a)].sort((x, y) => x - y);
/** How much one lesson is, in pages: half, 1, 1.5, 2, 3 or 5. Older plans only say half or not. */
export const sizeOf = (rev) => rev.size ?? (rev.half ? .5 : 1);
/** Today's lesson from where they are: [{ p, h }], h is 1 for the top half, 2 for the bottom half, 0 for the whole page. */
function walk(rev) {
  const all = new Set(knownPages(rev)), size = sizeOf(rev), out = []; let n = size * 2, p = rev.page, h = rev.part || 1; const on = () => { h = 1; p++; while (all.has(p)) p++; };
  while (n > 0 && p && p <= 604) { if (h === 1 && n > 1) { out.push({ p, h: 0 }); n -= 2; on(); } else { out.push({ p, h }); n--; if (h === 1) h = 2; else on(); } }
  if (out.length && rev.cut) out[0].c = rev.cut; // mid-page: this lesson starts at that ayah
  return { out, p: p <= 604 ? p : null, h };
}
export const lesson = (rev) => rev.page ? walk(rev).out : [];
/** Every page they know, in page order. The page being learned is not one of them yet. */
export const knownPages = (rev) => uniq([...rev.known.flatMap((k) => Array.from({ length: k.to - k.from + 1 }, (_, i) => k.from + i)), ...(rev.learned || [])]).filter((p) => p !== rev.page);
/** The pages right before the new one, always as many as they asked for, ticked or not: whoever is on this page has done those. Only someone who knows nothing before it (a beginner at Juz 30) gets none from another surah. Not learning: the last ones they learned. */
export function recentPages(rev) {
  const known = knownPages(rev), all = new Set(known), out = [], any = rev.page && known.some((p) => p < rev.page), from = rev.page && rev.start ? rev.start : Infinity; for (let p = rev.page ? rev.page - 1 : rev.last; p > 0 && out.length < rev.recent && (any || p >= from || all.has(p)); p--) out.unshift(p); return out;
}
export const oldPages = (rev) => { const r = new Set(recentPages(rev)); return knownPages(rev).filter((p) => !r.has(p)); };
export const daysAround = (rev) => Math.ceil(oldPages(rev).length / rev.old);
/** Old pages from the bookmark on, going around to the beginning, leaving out the ones in skip. */
function fromBookmark(rev, count, skip) {
  const all = oldPages(rev), s = new Set(skip), i = Math.max(0, all.findIndex((p) => p >= rev.at)); return [...all.slice(i), ...all.slice(0, i)].filter((p) => !s.has(p)).slice(0, Math.max(0, count));
}
/** Pages that needed work come first and take the place of others, so the day never gets longer. */
function drawOld(rev) { const all = new Set(oldPages(rev)), need = rev.need.filter((p) => all.has(p)), first = need.slice(0, rev.old), fresh = fromBookmark(rev, rev.old - first.length, need); return { list: [...first, ...fresh], fresh }; }
const pile = (list, fresh = []) => ({ list, fresh, marks: {}, seen: {}, fixed: {}, state: "go" });
/** A new day starts from where they stopped. Missed days add nothing. */
export function startDay(rev, today) {
  if (rev.day?.date === today) return; const o = drawOld(rev); rev.day = { date: today, newDone: false, recent: pile(recentPages(rev)), old: pile(o.list, o.fresh) };
}
/** The plan or the new page changed: piles that were not checked yet are made again. */
export function refreshDay(rev) { const d = rev.day; if (!d) return; if (d.recent.state === "go") d.recent = pile(recentPages(rev)); if (d.old.state === "go" && !d.counted) { const o = drawOld(rev); d.old = pile(o.list, o.fresh); } }
/** The student pressed Done on the check. */
export function check(rev, which) {
  const p = rev.day[which], bad = p.list.filter((x) => p.marks[x]); p.state = bad.some((x) => !p.fixed[x]) ? "fix" : "done"; if (which !== "old") return;
  rev.need = [...bad, ...rev.need.filter((x) => !p.list.includes(x))];
  if (p.fresh.length) { const all = oldPages(rev), i = all.indexOf(p.fresh.at(-1)); rev.at = all[(i + 1) % all.length] ?? rev.at; p.fresh = []; }
  if (!rev.day.counted) { rev.day.counted = true; const all = bad.length && bad.length === p.list.length, key = [...p.list].sort((a, b) => a - b).join(); rev.stuck = all ? (rev.same === key ? rev.stuck + 1 : 1) : 0; rev.same = all ? key : ""; }
}
/** Change a mark after the check. */
export function remark(rev, which, page, bad) {
  const p = rev.day[which]; if (bad) { p.marks[page] = 1; delete p.fixed[page]; p.state = "fix"; } else { delete p.marks[page]; if (!p.list.some((x) => p.marks[x] && !p.fixed[x])) p.state = "done"; }
  if (which === "old") { rev.need = rev.need.filter((x) => x !== page); if (bad) rev.need.unshift(page); }
}
/** The n old pages that come after today's. */
export const extraOld = (rev, n) => fromBookmark(rev, n, [...rev.day.old.list, ...rev.need]);
/** More old pages on a day with more time. They join today's pile and one check covers them all. */
export const canAdd = (rev) => fromBookmark(rev, 1, [...rev.day.old.list, ...rev.need]).length > 0;
export function addMore(rev) { const p = rev.day.old, more = fromBookmark(rev, rev.old, [...p.list, ...rev.need]); p.list.push(...more); p.fresh = more; p.state = "go"; return more[0]; }
/** The teacher passed it: the pages that are finished join the recent ones, and the next lesson starts where this one stopped. */
export function pass(rev) {
  rev.ready = null; rev.day.newDone = false; const { out, p, h } = walk(rev), done = out.filter((x) => x.h !== 1).map((x) => x.p); rev.part = h; rev.cut = null; if (!done.length) return;
  rev.learned = uniq([...(rev.learned || []), ...recentPages(rev), ...done]); rev.last = done.at(-1); rev.page = p; refreshDay(rev);
}
/** They did more than the lesson: to = { page, part, cut } is where the next one starts, or null after the last page. Every page before it is learned. */
export function passTo(rev, to) {
  const done = [], all = new Set(knownPages(rev)); for (let p = rev.page; p < (to ? to.page : 605); p++) if (!all.has(p)) done.push(p); let p = to?.page ?? null; if (p && !to.cut) while (all.has(p)) p++;
  if (done.length) { rev.learned = uniq([...(rev.learned || []), ...recentPages(rev), ...done]); rev.last = done.at(-1); } Object.assign(rev, { ready: null, page: p && p <= 604 ? p : null, part: to?.part || 1, cut: to?.cut || null }); rev.day.newDone = false; refreshDay(rev);
}
/** -> [pages that come back first, the ones after them] */
export function tomorrow(rev) { const { list, fresh } = drawOld(rev); return [list.slice(0, list.length - fresh.length), fresh]; }
