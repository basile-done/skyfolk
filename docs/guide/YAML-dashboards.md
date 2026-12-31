# Setup for YAML dashboards

For dashboards kept in YAML files, where Home Assistant opens no card
editor. Written as exact steps, so that a person or an automated assistant
can follow them as they are. Skyfolk needs nothing outside the dashboard
and, in step 1, the resource list.

**Facts to rely on**

- Card types: `custom:skyfolk-card` (the sky and the shows) and
  `custom:skyfolk-today-card` (the "what's on today" card, optional).
- One resource loads both cards: `skyfolk.js`, type `module`. Never add a
  resource for any other Skyfolk file; `skyfolk.js` loads them from its own
  folder.
- Every setting goes on the `custom:skyfolk-card` entry. The today card
  takes no options and reads the Skyfolk card on the same view.
- Calendars for `shows: cultures:` are `romania`, `france`, `germany`,
  `netherlands`, `portugal`, `serbia`, `sweden`, `uk`, `usa`, or one half of one, such as
  `romania/national` or `romania/regional`. Without `shows: cultures:` the
  card follows the calendar of the home's country (Home Assistant's
  Settings → System → General) when Skyfolk has one, else none (none
  either when no country is set); but a card with `shows: holidays:` or
  `seasons:` entries and no `cultures` follows `romania` (0.3.0's
  default), and so does one with `shows: everyday:` entries. Every change
  made in the editor writes `cultures` down.

**Steps**

1. **The resource.** With a Marketplace install and resources managed in
   the UI (**Settings → Dashboards → ⋮ → Resources**), it is already
   listed as `/local/community/skyfolk/skyfolk.js`: change nothing. If
   resources are kept in YAML (`lovelace:` → `resources:` in
   `configuration.yaml`), make sure exactly one Skyfolk entry exists, add
   it if missing, then restart Home Assistant:

   ```yaml
   lovelace:
     resources:
       - url: /local/community/skyfolk/skyfolk.js   # manual install: /local/skyfolk/skyfolk.js?v=1
         type: module
   ```

   Check the file exists: `config/www/community/skyfolk/skyfolk.js`
   (manual install: `config/www/skyfolk/skyfolk.js`), with
   `skyfolk-today.js`, the `skyfolk-calendar-*.js` and the
   `skyfolk-show-*.js` files next to it.
2. **The cards.** In each view that should have the sky, make
   `custom:skyfolk-card` the first card (in a sections view, the first
   card of the first section) and add `custom:skyfolk-today-card` anywhere
   in the same view. If a `custom:skyfolk-card` entry exists already, keep
   its options as they are.

   ```yaml
   views:
     - title: Home
       cards:
         - type: custom:skyfolk-card
           entity: weather.home     # optional; default: the first weather.* entity
           shows:
             cultures: [usa]        # optional; for example [france] or [germany, romania]
         - type: custom:skyfolk-today-card
         # … the view's other cards, unchanged
   ```

   Other options (all optional) are in [Configuration](Settings.md).
3. **Check.** Reload the dashboard in the browser (a YAML dashboard is read
   again on reload; no restart needed for it). Expected:
   - the sky fills the view behind the cards, and the slim weather strip
     shows the condition and temperature (not "No weather entity");
   - the "what's on today" card names today's show, or says that no
     holiday plays today; tapped, it lists what plays in each part of the day;
   - the browser console has no errors that mention `skyfolk`.

   If the today card says it "could not be loaded", `skyfolk-today.js` is
   missing next to `skyfolk.js`. If it says it is "from another version",
   reload the page; for a manual install, copy every `.js` file of the
   release and bump `?v=`.
