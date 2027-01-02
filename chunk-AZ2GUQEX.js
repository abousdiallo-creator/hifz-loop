var __defProp = Object.defineProperty;
var __require = /* @__PURE__ */ ((x) => typeof require < "u" ? require : typeof Proxy < "u" ? new Proxy(x, {
  get: (a, b) => (typeof require < "u" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require < "u") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: !0 });
};

// src/data.js
var ref, pages, names, lines, flat = [], pageWord = [], juz = [], first = /* @__PURE__ */ new Map(), ayahs = /* @__PURE__ */ new Map(), counts = [];
async function loadData() {
  let get = async (u) => {
    let r = await fetch(u + "?v=62");
    if (!r.ok) throw new Error(u + " " + r.status);
    return r.json();
  }, disp;
  [ref, pages, names, lines, disp] = await Promise.all([get("data/ref.json"), get("data/pages.json"), get("data/surahs.json"), get("data/lines.json"), get("data/disp.json")]);
  let shown = disp.w.split(" ");
  for (let [s, a, ids] of ref.packedAyahs)
    ayahs.set(s + ":" + a, ids.map((i) => ref.dict[i][0])), counts[s] = a, first.set(s + ":" + a, flat.length), ids.forEach((d, i) => flat.push({ s, a, text: shown[flat.length], end: i === ids.length - 1 }));
  for (let [i, t] of disp.marks) {
    let w = flat[i], sign = disp.signs[t];
    disp.before.includes(t) ? w.pre = sign : sign === "\u06E9" ? w.sajda = !0 : sign === "\u06D9" ? w.no = sign : w.stop = (w.stop || "") + sign;
  }
  juz.push(...disp.juz);
  for (let [k, ids] of ayahs) {
    let i = first.get(k);
    ayahs.set(k, ids.map((_, n) => shown[i + n]));
  }
  let at = 0;
  for (let p of lines) {
    pageWord.push(at);
    for (let l of p) at += typeof l == "string" ? 0 : l[0] ?? l;
  }
}
var wordAt = (s, a) => first.get(s + ":" + a), ayahWords = (s, a) => ayahs.get(s + ":" + a);
function rangeWords(r) {
  let out = [];
  for (let s = r.from.surah; s <= r.to.surah; s++)
    for (let a = s === r.from.surah ? r.from.ayah : 1; a <= (s === r.to.surah ? r.to.ayah : counts[s]); a++)
      ayahWords(s, a).forEach((text, i) => out.push({ s, a, w: i + 1, text }));
  return out;
}
var pageRange = (n) => {
  let [s, a, s2, a2] = pages[n - 1];
  return { from: { surah: s, ayah: a }, to: { surah: s2, ayah: a2 }, page: n };
};
function rangeName(r) {
  let { from: f, to: t } = r;
  return r.page ? "Page " + r.page + ", " + names[f.surah - 1][0] : t.surah !== f.surah ? names[f.surah - 1][0] + " " + f.ayah + " to " + names[t.surah - 1][0] + " " + t.ayah : names[f.surah - 1][0] + " " + f.ayah + (t.ayah === f.ayah ? "" : " to " + t.ayah);
}
function pageOf(s, a) {
  let v = (x, y) => x * 1e3 + y, n = 1;
  return pages.forEach((p, i) => {
    v(p[0], p[1]) <= v(s, a) && (n = i + 1);
  }), n;
}

export {
  __require,
  __export,
  ref,
  names,
  lines,
  flat,
  pageWord,
  juz,
  counts,
  loadData,
  wordAt,
  ayahWords,
  rangeWords,
  pageRange,
  rangeName,
  pageOf
};
