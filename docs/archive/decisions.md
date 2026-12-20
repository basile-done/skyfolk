# Decisions: archive

This file holds superseded text moved out of `docs/DECISIONS.md`: what used to be true, what a rule replaced, and dated change notes. Nothing in it is a current rule. The current rules are in `docs/DECISIONS.md`.

The text is grouped under the heading of the section it came from.

## The sky

- **Headings** (#118, 0.3.1): the light or dark heading colour judged on the sky as drawn replaced light headings at night, dusk judged on the gradient's colour stops, and the theme's own colours by day.
- **Clock sun** (11 December 2026, 0.3.1): until then, without a usable location, the sky stayed in the afternoon.
- **A view's own background:** before 11 December 2026 (the 0.3.1 review) any background that painted counted as covering the sky; the rule was then narrowed to a background painted over the whole view, opaque, at full opacity. The entry also said, before its correction on 11 December 2026, that an opacity of 0 does not cover.

## Show files

- **Calendar facts and `about`:** the core's calendar facts held a short `about` (one or two sentences on what the day is, about 13 KB of the 30 KB they had reached) for the "what's on today" card until every show had its about file (6 December 2026).
- **Size budget history:** the show file warning was at 70 KB until 6 December 2026. The today card's line was 20 KB until the about files (6 December 2026): reading them (matching the day, each scene once under the phases it plays in, the sources line, the closing note) took the file from about 18.6 KB to about 31 KB; nothing was moved out for it. The editor's budget was 60 KB, then 100 KB when the editor took the calendars and the one list with its filters (about 85 KB). The core's budget was raised from 150 KB raw and 50 KB gzipped when the helpers the shows had copied moved into the core, then to 220 KB and 75 KB when puddles, the shared firefly and the editor's shell came together (about 211 KB and 71 KB), then to 900 KB with the gzipped limit dropped (December 2026). At the time, all 76 about files together came to 376 KB.

### Helper files

- **Measured before the split:** the core was 240 KB; the six families were the group on a route (`groupPass` and its legs, about 8 KB, 8 shows), the shared firefly and swarm (about 10 KB, 3), tiled strips along a card edge (about 3 KB, 5), wind and sway (about 1.6 KB, 8), little pictures on cards (`cardSpots`, about 1.4 KB, 5) and followers on a trail (`followTrail`, about 2.8 KB, 3). After the split the core was 211 KB.

## Rules for every show

- **Snow caps follow the weather:** snow caps used to be on by default only for shows in December to February, so snow on 1 June or Sânziene left the cards bare.

## Content rules

- **Always a character, and nothing controversial or insulting** (4 December 2026) replaced the earlier rule "no clergy, no sacred figures".
- **Drink that belongs to a custom stays in it** (2 December 2026) replaced the earlier unwritten habit of leaving drink out.

## Calendar

- **Overlap rule:** taking turns from a random start (5 December 2026) replaced the start the clock gave, which depended on the run-and-pause rhythm.
- **Pasen:** its own show `pasen-nl` (4 December 2026) replaced the earlier idea of one Western Easter show the Netherlands would share with Germany.

## Choosing shows

- The model of 5 December 2026 (a switch on a group follows it for good; a checkbox is one holiday) replaced the "a calendar preselects its holidays" model and the "Check all" list.
- **Which calendars a card follows:** until 0.3.1 (11 December 2026), no `shows.cultures` meant `[romania]` on every home.

## Visual editor

- The editor plan of 5 December 2026 replaced the proposal of #9 and its working answers.
- **Calendars:** the editor once had a "Show in list" control; it was removed when the list came to open on the followed calendars.
- **"Reset all":** until 0.3.1 the stub wrote the home's calendar, or `cultures: []`.
- **"With these settings":** the panel replaced a collapsed "Coming up" list.

### The 'what's on today' card

- **Tapped, it explains the day:** printing each scene once under one heading listing its phases (6 December 2026) replaced neighbouring phases merged and "As told under … above" cross-references.
- **No calendar chosen:** the card once read the dashboard's mode for its own texts.

## Structure

- **A holiday is exactly four files:** it was three until the about files (6 December 2026).

## Tests

- **More than 80 cards in view** was a known gap until 0.3.0 (#57): the suite kept the expectation that every card gets its cap at 4K and 6K full of cards as a `todo` test, which ran and reported its failure without failing the run.
- **Shards, history:** before the Portuguese shows (December 2026), a 16-shard run of 76 shows had 7 shards stopped at the then 35-minute limit, keep-clear alone taking 30 minutes in one shard; then 25 shards after the benchmark of 5 December 2026; locally 32 shards for a few hours before 200 (6 December 2026).
- **The plan's model:** the earlier model, 2 s a file, under-predicted by a median of 11%, up to 33%.
- **Local jobs:** 20 shards at once earlier on 6 December 2026, before 40 the same day.

## Christmas, New Year and Easter in France, Germany, the Netherlands, the USA and Serbia

- **One show per country and feast** (4 December 2026) replaced two earlier ideas: one Western Easter show for every Western calendar (#28), and one show played on a second date for another calendar.
- **A show's name for people:** Crăciun was listed as "Christmas" until 0.3.0 (it was the only Romanian show with an English name), so `christmas-us` was "Christmas (United States)" in 0.2.8.
- **Ids:** the 26 Romanian holidays shipped as `christmas`, `anul-nou`, `paste`, … through 0.2.x.

## Options and developer switches

- The neutral sky for a configured weather entity that does not exist was built so and awaited the maintainer's confirmation before 5 December 2026.

## Christmas, New Year and Easter in France, Germany, the Netherlands, the USA and Serbia (helper families)

Done by 0.3.0: every show it names now uses the families.

- **Existing shows are not touched now.** Crăciun, Anul Nou and Paște, and the fireworks inside 1 Decembrie and the national days of other countries, keep their own code until the families have landed; then they move onto the families one at a time, each a small change with before-and-after screenshots and no visible change wanted. Reason: nothing already reviewed changes while several countries are being built at once. Until then the same fireworks exist in several shows and in the family; accepted for a few weeks.
