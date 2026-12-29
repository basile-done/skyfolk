# Manual install

Most people do not need this page: the [Quick start](https://github.com/basile-done/skyfolk#quick-start) installs Skyfolk from the Marketplace.

## By hand

1. Download `skyfolk.zip` from the release's assets and unpack it, or
   download every `.js` file of the release (from the release's assets, or
   from `dist/`): `skyfolk.js`, every `skyfolk-calendar-<calendar>.js`,
   every `skyfolk-show-<id>.js`, every `skyfolk-helpers-<name>.js`,
   `skyfolk-editor.js`, `skyfolk-today.js`, every `skyfolk-about-<id>.js`
   and `skyfolk-selftest.js`.
2. Copy them all into one folder, `www/skyfolk/` in your Home Assistant
   configuration folder (`config/www/skyfolk/`; `www` is served as
   `/local/`, so the folder is `/local/skyfolk/`).
3. Add the resource: **Settings → Dashboards → ⋮ → Resources → Add
   resource**, URL `/local/skyfolk/skyfolk.js?v=1`, type **JavaScript
   module**.
4. After every update, copy every `.js` file of the new release over the old
   ones and bump the number (`?v=2`, `?v=3`, …): browsers cache the files,
   and the card finds its show files with the same `?v=` as itself.

**Upgrading a single-file install** (0.1.0, resource `/local/skyfolk.js`):
copy every `.js` file of the release next to your existing `skyfolk.js` (in
`www/`) and bump `?v=`; or move to the folder above, change the resource to
`/local/skyfolk/skyfolk.js?v=N` and delete the old files from `www/`.

The Marketplace adds its own version tag; for a manual install bump `?v=`.

## The files

Skyfolk is a set of JavaScript files that live together in one folder: the
card itself, `skyfolk.js`, loaded as a dashboard resource; one file per
calendar, `skyfolk-calendar-<calendar>.js`, the dates and facts of that
calendar's holidays, which the card loads from its own folder when it
follows that calendar (and all of them when you open the visual editor);
one file per show, `skyfolk-show-<id>.js`, which the card loads from its
own folder when that show is due; a few `skyfolk-helpers-<name>.js` files, shared pieces that
only some shows use, loaded once with the first show that needs one;
`skyfolk-editor.js`, the visual editor, loaded only when you
open the card's editor; `skyfolk-today.js`, the optional "what's on today"
card, loaded only where that card is placed; `skyfolk-about-<id>.js` files,
the text that card shows about each show, loaded only when you open it on
the show's day (or open that holiday's row in the visual editor); and `skyfolk-selftest.js`, loaded only when you run
the live self-test. Install every `.js` file of a release, always all of them
together: the card plays no show from a file of another version.

## What the Marketplace does for you

Skyfolk is in the default catalog, so there is no link to add and no GitHub
account to connect. The Marketplace puts
every file of the release into `www/community/skyfolk/` (from 2026.12 it takes
them in one download, the release's `skyfolk.zip`) and adds the dashboard
resource `/local/community/skyfolk/skyfolk.js` for you, with a version tag
that changes on every update. Updates need nothing more than a browser reload.

If you manage dashboard resources in YAML, the Marketplace cannot add the
resource itself: the install dialog shows the entry to add to your
configuration (type `module`).
