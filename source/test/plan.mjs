import * as P from "../src/plan.js";
const rev = { page: 106, half: false, part: 1, known: [{ name: "1-105", from: 1, to: 105 }], learned: [], recent: 5, old: 3, at: 1, need: [], stuck: 0, same: "", day: null };
const row = (d, bad = [], more = 0) => { P.startDay(rev, d); for (let k = 0; k < more; k++) { P.check(rev, "old"); P.addMore(rev); } for (const b of bad) rev.day.old.marks[b] = 1; P.check(rev, "recent"); P.check(rev, "old"); console.log(d.padEnd(5), rev.page, rev.day.recent.list.join(), "| old", rev.day.old.list.join(), "| tomorrow", JSON.stringify(P.tomorrow(rev)), "at", rev.at, "stuck", rev.stuck); };
const pass = (d) => { P.startDay(rev, d); P.pass(rev); };
row("Sun", [3]); row("Mon"); row("Tue"); pass("Wed"); row("Wed"); row("Thu"); row("Sat", [], 2); pass("Sun2"); row("Sun2");
console.log("-- 2 and 3 need work"); Object.assign(rev, { at: 1, need: [], day: null }); row("a", [2, 3]); row("b");
console.log("-- free day, 7 needs work"); Object.assign(rev, { at: 1, need: [], day: null, old: 5 }); row("c", [7], 1); rev.old = 3; row("d");
console.log("-- all stuck"); for (const d of ["e", "f", "g"]) { P.startDay(rev, d); row(d, [...rev.day.old.list]); }
console.log("-- loop around and recent grows"); const r2 = { page: 4, half: true, part: 1, known: [{ from: 2, to: 3 }, { from: 582, to: 586 }], learned: [], recent: 5, old: 3, at: 584, need: [], stuck: 0, same: "", day: null };
for (const d of ["1", "2", "3", "4"]) { P.startDay(r2, d); console.log(d, "new", r2.page, "part", r2.part, "recent", r2.day.recent.list.join(), "old", r2.day.old.list.join(), "days", P.daysAround(r2)); P.check(r2, "old"); P.pass(r2); }
console.log("-- fewer old pages than a day's number"); const r3 = { page: null, last: 604, half: false, known: [{ from: 598, to: 604 }], recent: 5, old: 3, at: 1, need: [], stuck: 0, same: "", day: null }; P.startDay(r3, "x"); console.log(r3.day.recent.list.join(), "|", r3.day.old.list.join(), "can add", P.canAdd(r3)); P.check(r3, "old"); console.log(JSON.stringify(P.tomorrow(r3)));
