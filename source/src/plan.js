// The rules of Revision mode: which pages come today, what happens to them, and what comes tomorrow. No screens here.
// rev: { page, half, part, known: [{ name, from, to }], learned: [pages], recent, old, last, at, need, stuck, same, ready, paused, day }
const uniq = (a) => [...new Set(a)].sort((x, y) => x - y);
/** Every page they know, in page order. The page being learned is not one of them yet. */
export const knownPages = (rev) => uniq([...rev.known.flatMap((k) => Array.from({ length: k.to - k.from + 1 }, (_, i) => k.from + i)), ...(rev.learned || [])]).filter((p) => p !== rev.page);
/** The pages right before the new one. Fewer if they know fewer. Not learning: the last ones they learned. */
export function recentPages(rev) { const all = new Set(knownPages(rev)), out = []; for (let p = rev.page ? rev.page - 1 : rev.last; out.length < rev.recent && all.has(p); p--) out.unshift(p); return out; }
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
/** More old pages on a day with more time. They join today's pile and one check covers them all. */
export const canAdd = (rev) => fromBookmark(rev, 1, [...rev.day.old.list, ...rev.need]).length > 0;
export function addMore(rev) { const p = rev.day.old, more = fromBookmark(rev, rev.old, [...p.list, ...rev.need]); p.list.push(...more); p.fresh = more; p.state = "go"; return more[0]; }
/** The teacher passed it: the page (or its second half) joins the recent ones and the next page is the new one. */
export function pass(rev) {
  rev.ready = null; if (rev.half && rev.part !== 2) { rev.part = 2; rev.day.newDone = false; return; }
  const was = rev.page; rev.part = 1; const all = new Set([...knownPages(rev), was]); let n = was + 1; while (all.has(n)) n++; rev.learned = uniq([...(rev.learned || []), was]); rev.last = was; rev.page = n <= 604 ? n : null; rev.day.newDone = false; refreshDay(rev);
}
/** -> [pages that come back first, the ones after them] */
export function tomorrow(rev) { const { list, fresh } = drawOld(rev); return [list.slice(0, list.length - fresh.length), fresh]; }
