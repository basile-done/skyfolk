// diary: what a show's date has seen so far, kept on the card across its windows (diaryOf, diaryMark)
// Loaded by the shows that use one of its names (docs/DECISIONS.md, "Helper files"); dev/SEASONS.md, "What the date has seen".

// The show's record for today, kept on the card (run.owner[key], a key of
// the show's own) from one window to the next and started afresh on another
// day: { day, st: {} (the marks), ...init } (init may hold st: the first
// marks, and the show's own fields). → the record.
function diaryOf(run, key, init) {
  const o = run.owner, had = o[key];
  return had && had.day === run.day ? had : (o[key] = { day: run.day, st: {}, ...init });
}
// Mark what the date has now seen (a new st each time, so a plan that was
// handed the old marks keeps them): D.st[mark] = v.
const diaryMark = (D, mark, v = true) => { D.st = { ...D.st, [mark]: v }; };
