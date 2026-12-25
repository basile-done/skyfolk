# Building shows for Skyfolk

Instructions for anyone, person or tool, who builds a batch of shows on a
branch of this repository and hands it back for review. The maintainer
plans each batch, reviews it, fixes what the review finds, merges and
releases. You build, test and report.

Skyfolk is a Home Assistant dashboard card: a weather sky behind the
dashboard, and small pixel-art **shows** that play on the dashboard's cards
around holidays and react to the real weather, daylight and temperature.
In the code a show is a `season`; in every public text it is a "show".

This file holds only the batch workflow. Every rule a show must follow (its
files, product and content rules, tests, privacy) is in `dev/BUILDER.md`,
which is generated from the guides where each rule is written once.

## Read first, in this order

1. **The batch brief** you were given. It names your branch, the shows,
   their dates and lengths, the research to build from, and any limits.
   Where the brief and the repository differ, the brief wins for that batch.
2. `dev/BUILDER.md`, all of it.
3. Only the sections of `dev/SEASONS.md` and `docs/DECISIONS.md` that your
   shows need: `dev/BUILDER.md` links each rule to its source, and its
   "Where to look things up" list names the toolkit sections.
4. Two or three existing shows that the brief names as models, in
   `src/seasons/`, with their tests and about files. Skim them for scale and
   idiom; do not copy them.

## Where you work

- Work only on the branch the brief names, `test/<batch>`, made from
  `main` at the commit the brief gives.
- Never commit to `main`, push to `main`, rewrite pushed history,
  force-push, create tags or releases, open or merge pull requests, or
  change issues, labels, the project board or repository settings. The
  maintainer does all of that.
- Push only to your own `test/<batch>` branch, and only through the
  privacy check (below, "Pushing").

## Facts come from the research only

The brief points to the approved research for your batch: one entry per
holiday, with its date rule and checked sample dates, a sourced timeline,
the customs and props, and a sensitivity block.

- What a show may draw and say from it is in `dev/BUILDER.md` (from
  `docs/DECISIONS.md`, "Content rules").
- If the research does not cover something the show needs (a phase of the
  day, a weather), keep the scene simple and list the gap in your report.

## Building one show

1. Write a short design note first, in the hand-back folder (not in the
   repository): id, public name, the `DATE` call, the parts, the research
   facts used, the content check, the dates for the next five years and any
   clashes with shows already on `main`, the cast and sprites, the story per
   part and per phase of the day, what changes in each weather and
   temperature band, and one checkable line for each review link (each line
   you will write in `tools/links/<id>.txt`): who is on screen, wearing
   what, holding what, where they stand, and how they leave.
2. Build the show from your design, following `dev/BUILDER.md` and
   `dev/SEASONS.md`, "Step by step".
3. Shoot your whole links file in one command, three of its lines also at
   phone width (`--links=<id> --phone=<n,n,n>`), and look at every picture
   yourself. After a fix, shoot again only the lines it touched, in one
   command (`--only=<n,n,…>`); not one command per link (`tools/README.md`,
   "Shooting a test link"). Keep the pictures in the hand-back folder,
   never in the repository.

## Commits

- One commit per show, with the subject `dev/BUILDER.md` gives and a short
  body saying what plays in each part.
- Fixes after the first commit are separate commits on the same branch,
  each saying what changed.
- No `Fixes #N` line unless the brief gives the issue number.

## Pushing

- The privacy check needs the private word list `.privacy-local` in the
  repository root (`tools/README.md`, "Privacy check"). Where you work
  without it (a fresh clone, a hosted environment), commit there but do not
  push: hand the commits back (the branch as a bundle or patch series, as
  the brief says), and they are checked and pushed from a clone that has
  the list.
- If the check blocks a push, fix the cause; if you cannot, stop and report
  it.

## Before you hand back

- [ ] Every rule of `dev/BUILDER.md` holds for every show of the batch;
      `git diff --stat origin/main...HEAD` lists only their files.
- [ ] The tests `dev/BUILDER.md` names pass, run in their quiet forms.
- [ ] Every link was shot and looked at: the whole links file in one
      command, three lines also at phone width, and after each fix only the
      lines it touched, with `--only`, in one command.
- [ ] The branch is pushed to `test/<batch>` through the hook, or, where
      the word list is missing, handed back unpushed as the brief says.
- [ ] The test output (the summary lines of each run) and the report are
      saved in the hand-back folder.

## The report

Write `REPORT.md` in the hand-back folder, under 400 words a show:

1. The branch and the commit of each show; each show file's size.
2. The story: what each part shows, per phase, and how it reacts to
   weather, daylight and temperature; the character, or the stand-in and
   why.
3. Dates: the rule, the lead-up and afterglow lengths, the sample dates
   checked, any clash with shows on `main`.
4. Tests: the commands run and their totals; any failure left and why.
5. What you looked at in the pictures and what you changed after.
6. **Promote:** helpers written inside a show that look shared (name, what
   it does, which shows could use it).
7. Gaps in the research, deviations from the brief and why, and anything
   you could not do within these rules.
