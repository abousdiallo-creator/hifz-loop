// Quran text (Tanzil, Hafs) comes from the same reference file the listening engine uses,
// so word numbers always match what the engine reports.
export let ref, pages, names, lines;
export const flat = [], pageWord = [], juz = []; // every word in order; the first word of each page
const first = new Map();
const ayahs = new Map(); // "s:a" -> [word text]
export const counts = [];
export async function loadData() {
  const get = async (u) => { const r = await fetch(u + "?v=" + VERSION); // the version in the address, so a new layout never mixes with an old saved one
    if (!r.ok) throw new Error(u + " " + r.status); return r.json(); };
  let disp; [ref, pages, names, lines, disp] = await Promise.all([get("data/ref.json"), get("data/pages.json"), get("data/surahs.json"), get("data/lines.json"), get("data/disp.json")]);
  const shown = disp.w.split(" ");
  for (const [s, a, ids] of ref.packedAyahs) { ayahs.set(s + ":" + a, ids.map((i) => ref.dict[i][0])); counts[s] = a; first.set(s + ":" + a, flat.length); ids.forEach((d, i) => flat.push({ s, a, text: shown[flat.length], end: i === ids.length - 1 })); }
  for (const [i, t] of disp.marks) { const w = flat[i], sign = disp.signs[t]; if (disp.before.includes(t)) w.pre = sign; else if (sign === "۩") w.sajda = true; else if (sign === "ۙ") w.no = sign; else w.stop = (w.stop || "") + sign; }
  juz.push(...disp.juz);
  for (const [k, ids] of ayahs) { const i = first.get(k); ayahs.set(k, ids.map((_, n) => shown[i + n])); }
  let at = 0; for (const p of lines) { pageWord.push(at); for (const l of p) at += typeof l === "string" ? 0 : l[0] ?? l; }
}
export const wordAt = (s, a) => first.get(s + ":" + a);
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
  if (t.surah !== f.surah) return names[f.surah - 1][0] + " " + f.ayah + " to " + names[t.surah - 1][0] + " " + t.ayah;
  return names[f.surah - 1][0] + " " + f.ayah + (t.ayah === f.ayah ? "" : " to " + t.ayah);
}
/** The mushaf page an ayah is on. */
export function pageOf(s, a) { const v = (x, y) => x * 1000 + y; let n = 1; pages.forEach((p, i) => { if (v(p[0], p[1]) <= v(s, a)) n = i + 1; }); return n; }
