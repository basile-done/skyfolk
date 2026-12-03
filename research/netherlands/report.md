# Netherlands: holiday research report

Research only; nothing in the repository's source or documentation was changed. Data: `research/netherlands/holidays.json` (schema 1, validated: it parses, every source id resolves, every explanation is 80 to 150 words, every non-fixed sample date matches its rule). 80 sources, all read on a fetched page (V) on 3 December 2026.

| List | Entries |
|---|---|
| national | 12 (the official holidays and 5 widely kept customs; 4 marked as covered by an existing show) |
| regional | 17 (15 by province, 1 on Bonaire, 1 community) |
| skipped | 11 lines |
| unverified | 10 lines |

The Netherlands keeps Western Easter and the Gregorian calendar. The government lists eleven official holiday dates, but no law makes any of them a day off; that is left to contracts. Every regional entry is attached to whole provinces (or to Bonaire) and to nothing smaller: a holiday is national or regional, with no further split.

**Computable-date rule.** All 29 entries pass. 17 are fixed dates, 7 follow Western Easter, 4 are an nth weekday of a month and 1 is the first Sunday of Advent. 27 use rules the card has today. Two need a small addition: King's Day's Sunday exception and the Advent Sunday. Nothing rests on a yearly announcement.

## Top picks, in order

1. **Koningsdag, 27 April** (`koningsdag`). The whole country in orange, and children selling old toys from a blanket on the pavement. Blankets of wares suit the edges of dashboard cards, and wind and rain (2019 was both) have a ready reaction. The King is not shown.
2. **De Vierdaagse, four days from the third Tuesday of July** (`vierdaagse`, regional: Gelderland). Forty thousand walkers who start at dawn, and gladioli on the last street. Heat, rain and thunder have changed real editions, so the card's own weather is the plot.
3. **Sint-Maarten, 11 November** (`sint-maarten`). Children with home-made lanterns sing at the neighbours' doors for sweets. The Dutch form has no horse and no fire, only the doorstep. The saint is not shown.
4. **Dauwtrappen, Ascension Day** (`dauwtrappen`). Up before sunrise to walk or cycle through the wet grass. A dawn show the card can time from the sun, with dew, mist, drizzle or frost.
5. **Carnaval, the three days before Lent** (`carnaval`, regional: Limburg and Noord-Brabant). The key handed to a mock prince, floats, brass bands, the blue smock, a figure buried on Tuesday at midnight, herring on Wednesday.
6. **Luilak, the Saturday before Pentecost** (`luilak`, regional: Noord-Holland). Children wake the street before dawn with saucepans and strings of tin cans. Green, and a joke anyone gets.
7. **Dierendag, 4 October** (`dierendag`). The pets' own day: a bone, a fish, an extra carrot. All characters and nothing to leave out.
8. **1 April in Brielle** (`een-april-brielle`, regional: Zuid-Holland). Jokes chalked on every window in the night, and a pair of lost spectacles from the rhyme every Dutch child knows. The chalk could sit on the dashboard cards and wash off in rain.
9. **Paasvuren, Easter Sunday evening** (`paasvuren`, regional: Overijssel, Gelderland, Drenthe). A stack of branches that grows for two weeks, is measured on Saturday and lit on Sunday.
10. **Leidens Ontzet, 3 October** (`leidens-ontzet`, regional: Zuid-Holland). Carrot-and-onion mash on the eve, herring and white bread at dawn, and a founding storm the card can replay.
11. **Bloemencorso Zundert, first Sunday of September** (`bloemencorso-zundert`, regional: Noord-Brabant). A giant float that fills with dahlias over three days.
12. **Midwinterhoornblazen, from the first Sunday of Advent** (`midwinterhoorn`, regional: Overijssel and Gelderland). A long wooden horn blown over a well at dusk, and another farm answering.

Also sound: `ijsheiligen` (11 to 14 May here, four days where Germany counts five), `bevrijdingsdag` (a flame carried through the night by runners), `driekoningen` (star singers of Noord-Brabant), `pinksterbruidjes` (girls dancing under flowered arches in Borne), `meierblis` and `ouwe-sunderklaas` (Texel), `sint-piter` (Grou), `prinsjesdag` (hats, a glass coach and a briefcase). Need a reader from the community first: `keti-koti`, `dia-di-rincon`. Weak or unsuitable as shows: `carbidschieten`, `oud-limburgs-schuttersfeest`.

## What the core would need

- **A Sunday exception for a fixed date**: King's Day is 27 April, but 26 April when the 27th is a Sunday (next in 2031).
- **`weekday_near`** (already asked for by Serbia, Germany and France): the first Sunday of Advent for `midwinterhoorn`.
- **Western Easter for existing shows**: `pasen` is the existing Easter show on the Western date.
- **A different main day for an existing show**: the Dutch St Nicholas feast is the evening of 5 December, with the 6th as the day he leaves.
- **Shared shows across countries**: the lantern evening (with Germany and French Flanders), the Ice Saints (Germany, France), carnival (Germany), the star singers (Germany), and fire art for `paasvuren` and `meierblis`.
- **A day on which nothing plays**: 4 May, the evening of remembrance before Liberation Day.
- **Dawn timing**: `dauwtrappen`, `luilak` and the start of `vierdaagse` happen at sunrise, which the card already knows.
- **Any latitude**: Bonaire is tropical and dry, a live test for `dia-di-rincon` and for King's Day there.
- Every other rule maps to `DATE.fixed`, `DATE.westernEaster` or `DATE.nthWeekday` as they are.

## Gaps

- **Dutch Wikipedia could not be read**; English Wikipedia is one of the two sources for about half the entries. The second is institutional for 25 of the 29 (the national intangible-heritage centre for 18, the government, the weather service, two museums, a youth institute, a municipality) and Dutch public broadcasters or press for the other four (`dierendag`, `luilak`, `vierdaagse`, `dia-di-rincon`).
- **Thin entries**: `pinksterbruidjes` (the heritage file, plus an account of 1871 about the wider custom, not about Borne); `ijsheiligen` (the saying is sourced, what gardeners do with it is my reading); `kerst` (two short press pages); `prinsjesdag` (the route and the hats from one page each); `dia-di-rincon` and `keti-koti` (dress, music and food named, not described).
- **Sample dates.** Checked against published calendars: Easter, Ascension and Pentecost for 2027 (government list), Easter 2028, and Ash Wednesday, Palm Sunday, Easter, Ascension, Pentecost and the first Advent Sunday for 2029. Computed only: Ascension and Pentecost 2028, and every year for Prinsjesdag, the Vierdaagse, Zundert, the Limburg marksmen's festival, Luilak and Advent 2027 and 2028.
- **Leiden's Sunday rule** was not found; one source says the festival sometimes ends on 4 October.
- **Not found in any page read, although widely told**: the Luilak bun and the last sleeper's forfeit, orange hats and pea soup at the New Year's dive, the Christmas table grill, the St Margaret rain saying, weather trouble at the Zundert parade. They are left out and listed under `unverified`.
- **One good candidate is in `unverified`** for want of a second source: Groningens Ontzet (28 August, horses and a fair). Straô, the beach ride on Schouwen, is there because the rule for its Saturdays was not on the page.
- **Not researched**: Sint Eustatius and Saba, the community holidays (Eid, Holi-Phagwa, Divali, Lunar New Year, Hanukkah), Flevoland, most of Zeeland and Groningen.
- Pages were read in summary, not line by line, so details such as a count or a plant name deserve a second look before art is drawn.

## Windows from the evidence

Lead-up and afterglow days as the sources support them, in each entry's `window` object; main days are in each entry's date rule.

| Entry | Lead | After | Evidence |
|---|---|---|---|
| `sinterklaas` | 7 | 1 | The shoe set out for weeks after the arrival; he leaves on the 6th |
| `carnaval` | 2 | 1 | Thursday and Friday starts; herring on Ash Wednesday |
| `bloemencorso-zundert` | 2 | 1 | Flowers go on from Thursday; floats on show on Monday |
| `paasvuren`, `pinksterbruidjes`, `meierblis`, `sint-piter`, `pasen` | 2 | 0 | Two different preparations each |
| `koningsdag`, `sint-maarten`, `een-april-brielle`, `leidens-ontzet`, `palmpasen`, `dia-di-rincon` | 1 | 0 | One eve or one preparation each |
| `kerst` | 0 | 2 | The tree stays until Epiphany |
| `oud-en-nieuw`, `ijsheiligen`, `ouwe-sunderklaas` | 0 | 1 | One follow-up beat each |
| the other 10 | 0 | 0 | Nothing documented around the day; for `bevrijdingsdag` the eve is a day of mourning |

## Decisions (3 December 2026)

The maintainer asked the researcher to decide as a local would. These are judgement calls, not sourced facts; each is also in the entry's `decision` object in the JSON, beside the evidence-based `window` proposal. The order differs from the top picks on purpose: the picks rank by how well a holiday draws, the decisions by what a Dutch household actually keeps. National and regional shows are ranked separately.

**National shows to build, in order:**

| # | Holiday | Lead | After | Why |
|---|---|---|---|---|
| 1 | Koningsdag | 1 | 0 | The day every household keeps. The eve is real; the 28th is a working day. |
| 2 | Sint-Maarten | 1 | 0 | One day for making the lanterns. One show with the German lantern walk. |
| 3 | Dauwtrappen | 0 | 0 | One sunrise, and it reads the real weather. |
| 4 | Dierendag | 0 | 0 | Every child knows it; animals are what the card draws best. |
| 5 | IJsheiligen | 0 | 1 | Shared with Germany and France; 11 to 14 May here, planting out on the 15th. |
| 6 | Bevrijdingsdag | 0 | 0 | The flame arriving on the 5th. The 4th stays empty on purpose. |
| 7 | Prinsjesdag | 0 | 0 | Later: watched on the news, not kept at home. |

**Regional shows to build, in order:**

| # | Holiday | Provinces | Lead | After | Why |
|---|---|---|---|---|---|
| 1 | Carnaval | Limburg, Noord-Brabant | 2 | 1 | The biggest date of the year in the south; shares art with the German show. |
| 2 | De Vierdaagse | Gelderland | 0 | 0 | Four main days, each different because the sky is. |
| 3 | Paasvuren | Overijssel, Gelderland, Drenthe | 2 | 0 | The stack grows, is measured, burns. Takes turns with Easter. |
| 4 | 1 April in Brielle | Zuid-Holland | 1 | 0 | The night of chalk, then the day. |
| 5 | Driekoningen | Noord-Brabant | 0 | 0 | The same show as the German star singers. |
| 6 | Luilak | Noord-Holland | 0 | 0 | One dawn. |
| 7 | Bloemencorso Zundert | Noord-Brabant | 2 | 1 | Two days of flowers, the parade, Monday's display. |
| 8 | Leidens Ontzet | Zuid-Holland | 1 | 0 | Hutspot on the eve, herring at dawn. |
| 9 | Midwinterhoornblazen | Overijssel, Gelderland | 0 | 0 | After the Sunday rule exists. Dusk only. |

**Later, in this order:** Pinksterbruidjes (Overijssel, 2 and 0), Meierblis (Noord-Holland, 2 and 0), Sint Piter (Friesland, 2 and 0), Ouwe Sunderklaas (Noord-Holland, 0 and 1), Keti Koti (0 and 0), Dia di Rincon (Bonaire, 1 and 0). The first four are one-town or one-island customs offered to their province. The last two wait for a reader from the community; they are not for an outsider to design alone.

**Existing shows, kept:** New Year, Easter (on the Western date), St Nicholas, Christmas. St Nicholas in a Dutch set has its main day on 5 December, with the shoe and the carrot through the seven days before and the 6th as afterglow.

**Not shows:** `palmpasen` (the stick with the bread rooster is a detail of the Easter lead-up), `carbidschieten` (a detail of New Year at most, and only without a flash), `oud-limburgs-schuttersfeest` (rifles at its centre), 4 May (a day of silence).

**The other calls:**

- **The St Nicholas helper:** no helper of any kind is drawn. Not with a darkened face, and not with soot smudges either, so that the show takes no side in the dispute. The saint is never seen, as in the existing show; the shoe, the carrot, the riderless white horse, the sack on the step and the steamboat carry it. The same goes for Sint Piter in Grou and his former helper.
- **Painted faces elsewhere:** never. That covers the Epiphany kings, carnival costumes, and the charcoal and soot smearing at the Easter fires and on Texel.
- **Royalty and politicians:** not shown. King's Day is the street market; Prinsjesdag is hats, horses and a briefcase.
- **Flags:** only as a small flag on a house (with the orange pennant on King's Day, without it on 5 May). No flag as a flag.
- **Fires and fireworks:** steady flames only. The closing fireworks of King's Day, Leiden and New Year are left out.
- **Regions:** provinces only. A custom of one town is offered to its whole province, and the entry says where it really lives.
- **Sint-Maarten is national**, although the sources name some provinces and not others: those provinces lie in the north, the south and the middle, and a household that does not keep it can switch it off.
- **Same-date pairs** take turns under the card's overlap rule: `paasvuren` with Easter, `carbidschieten` with New Year, `meierblis` with `dia-di-rincon`, and `dauwtrappen` with `ijsheiligen` or `bevrijdingsdag` in the years they meet.
- **Second pass**, when wanted, in this order: Groningens Ontzet, Straô, the Luilak bun, a Dutch source for each entry that leans on English Wikipedia, Sint Eustatius and Saba.

Left for the maintainer: nothing blocks a build of the national shows 1 to 6 or the regional shows 1 to 8.
