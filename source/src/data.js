// Quran text (Tanzil, Hafs) comes from the same reference file the listening engine uses,
// so word numbers always match what the engine reports.
export let ref, pages, names;
const ayahs = new Map(); // "s:a" -> [word text]
export const counts = [];
export async function loadData() {
  const get = async (u) => { const r = await fetch(u); if (!r.ok) throw new Error(u + " " + r.status); return r.json(); };
  [ref, pages, names] = await Promise.all([get("data/ref.json"), get("data/pages.json"), get("data/surahs.json")]);
  for (const [s, a, ids] of ref.packedAyahs) { ayahs.set(s + ":" + a, ids.map((i) => ref.dict[i][0])); counts[s] = a; }
}
export const ayahWords = (s, a) => ayahs.get(s + ":" + a);
/** {from:{surah,ayah},to:{surah,ayah}} -> flat list of words */
export function rangeWords(r) {
  const out = [];
  for (let s = r.from.surah; s <= r.to.surah; s++)
    for (let a = s === r.from.surah ? r.from.ayah : 1; a <= (s === r.to.surah ? r.to.ayah : counts[s]); a++)
      ayahWords(s, a).forEach((text, i) => out.push({ s, a, w: i + 1, text }));
  return out;
}
export const pageRange = (n) => { const [s, a, s2, a2] = pages[n - 1]; return { from: { surah: s, ayah: a }, to: { surah: s2, ayah: a2 }, page: n }; };
export function rangeName(r) {
  const { from: f, to: t } = r;
  if (r.page) return "Page " + r.page + ", " + names[f.surah - 1][0];
  return names[f.surah - 1][0] + " " + f.ayah + (t.ayah === f.ayah ? "" : " to " + t.ayah);
}
/** The mushaf page an ayah is on. */
export function pageOf(s, a) { const v = (x, y) => x * 1000 + y; let n = 1; pages.forEach((p, i) => { if (v(p[0], p[1]) <= v(s, a)) n = i + 1; }); return n; }
