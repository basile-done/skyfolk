# Security policy

## Supported versions

Only the latest release of Skyfolk receives fixes.

## Reporting a vulnerability

Please do not open a public issue for a security problem.

Report it privately through GitHub: open the **Security** tab of this
repository and choose **Report a vulnerability**. Include what you found,
the Skyfolk version, your Home Assistant version and browser, and the steps
to reproduce it.

You should get a first reply within a week. Once a fix is released, the
report is published as a security advisory, with credit to you if you want it.

## Scope

Skyfolk is a set of front-end JavaScript files that run in the browser,
inside the Home Assistant dashboard: a core file, `skyfolk.js`, and the
files it loads when they are needed (the shows, their helpers and texts, the
calendars, the "what's on today" card and the visual editor). They all ship
together in one release and are installed in one folder.

- It creates no entities, controls no devices and stores nothing.
- It loads only its own files, from its own folder, and contacts no other
  server.
- It makes at most one request to Home Assistant per page load: the last
  4 hours of its weather entity's history, to know whether the ground is
  still wet. `puddles: false` turns this off.
- It never saves the dashboard. The visual editor hands the card's settings
  to Home Assistant's edit dialog (the card's, or the ready-made
  dashboard's), which writes them when you select Save.

Anything that breaks one of these points is worth a report. Problems in Home
Assistant itself belong to the Home Assistant project.

## Downloads

Skyfolk is only distributed through the Home Assistant Marketplace and the
releases page of this repository. Nobody connected to this project will ever
post a patch, fix or download in an issue or comment. Do not open such files;
report the comment instead.
