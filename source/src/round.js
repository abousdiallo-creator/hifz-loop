// One pass through the range: which words are showing, which were missed.
export class Round {
  constructor(words, onChange) {
    this.words = words; this.at = new Map(words.map((w, i) => [w.s + ":" + w.a + ":" + w.w, i]));
    this.st = words.map(() => "hid"); this.miss = new Map(); this.hints = new Set(); this.byId = new Map();
    this.cur = -1; this.spanStart = -1; this.onChange = onChange; this.done = false; this.atEnd = 0;
  }
  idx(r) { return r ? this.at.get(r.surah + ":" + r.ayah + ":" + r.word) : undefined; }
  show(i) { for (let k = this.cur + 1; k <= i; k++) if (this.st[k] === "hid") { this.st[k] = "show"; this.onChange(k); } if (i > this.cur) this.cur = i; }
  hint() { const i = this.cur + 1; if (i >= this.words.length) return; this.hints.add(i); this.st[i] = "hint"; this.cur = i; this.onChange(i); }
  mark(i, why) { this.miss.set(i, why); this.onChange(i); }
  unmark(i) { this.miss.delete(i); this.onChange(i); }
  /** Returns true when the last word of the range has been recited. */
  event(e) {
    if (e.type === "position" && e.state === "locked" && e.observed[0]) {
      const o = e.observed[0], i = this.idx(o.word), last = this.words.length - 1;
      if (i === undefined) { const b = this.idx(o.span.start); if (b !== undefined && this.cur >= last - 1) { this.show(last); return true; } return false; }
      this.spanStart = this.idx(o.span.start) ?? this.spanStart;
      // Wait until about half the word is heard, so the app never gives a word away early.
      const full = !o.support || !o.support.length || o.support.covered / o.support.length >= 0.5;
      this.show(full ? i : i - 1);
      if (i === last) { this.atEnd ||= Date.now(); if (full && e.audioMs - e.speechMs > 1100) return true; }
      else if (i < last - 1) this.atEnd = 0;
    }
    if (e.type === "checker") {
      const i = this.idx(e.location); if (i === undefined) return false;
      if (e.state === "confirmed" || (e.state === "suspected" && e.due)) {
        const list = [i];
        if (e.errorClass === "skipped_passage") for (let k = i + 1; k < this.spanStart; k++) list.push(k);
        this.byId.set(e.id, list); for (const k of list) { this.show(k); this.mark(k, e.errorClass); }
      } else if (e.state === "resolved" || e.state === "uncertain") { for (const k of this.byId.get(e.id) || []) this.unmark(k); this.byId.delete(e.id); }
    }
    return false;
  }
  finish() { if (this.atEnd) this.show(this.words.length - 1); this.done = true; }
  get clean() { return !this.miss.size && !this.hints.size; }
}
