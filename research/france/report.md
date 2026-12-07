# France: holiday research report

Research only; nothing in `src/` or `docs/` was changed. Data: `research/france/holidays.json` (schema 1, validated: it parses, every source id resolves, every explanation is 80 to 150 words, every non-fixed sample date matches its rule). 99 sources: 88 from 2 December 2026 (86 read on a fetched page, V, and 2 seen in search results only, S) and 11 from the top-up of 4 December 2026 described at the end (10 V, 1 S).

| List | Entries |
|---|---|
| national | 16 (6 of the 11 legal holidays, 10 widely kept customs; 3 marked as covered by an existing show) |
| regional | 16 (10 in mainland regions and Corsica, 6 overseas; 2 marked as covered by an existing show) |
| skipped | 12 lines (4 more legal holidays, the two Alsace-Moselle days, and others) |
| unverified | 17 lines (including the eleventh legal holiday, 11 November) |

**Computable-date rule.** All 32 entries pass. 23 are fixed dates and 5 follow Western Easter, all 28 with rules the card has today. Four need a small addition: two "Sunday after a date" rules, one "day before the first Sunday", and Mother's Day's Pentecost exception. Nothing rests on a yearly announcement.

## Top picks, in order

1. **La Chandeleur, 2 February** (`chandeleur`). The crêpe tossed with a coin in the other hand, and five sourced rhymes that read the day's sky: sun, dew, rain and snow each foretell the rest of winter. Green, one day, nothing to leave out.
2. **Saint Martin's lantern walk, 10 November** (`saint-martin`, Dunkirk and French Flanders). Children with lanterns carved from beets search the dusk for the saint's lost donkey and are paid in buns. A plot, a character that is not the saint, and wind and rain as the lanterns' enemies.
3. **Le 8 décembre in Lyon** (`fete-des-lumieres`). Rows of small candles in glasses on every windowsill. The founding story is a storm that cleared at nightfall, which the card can replay from the real sky; rows of lights on ledges suit the edges of dashboard cards.
4. **Poisson d'avril, 1 April** (`poisson-d-avril`). Paper fish stuck in secret on people's backs. Green, harmless, and the fish could ride on the backs of the cards themselves.
5. **Matari'i i ni'a, 20 November** (`matarii-i-nia`, French Polynesia). The Pleiades rise at dusk and open the season of rain and abundance; flowers are fed to a fire on the beach. A holiday about the evening sky, in which rain is good news.
6. **Fêtes de Gayant, the Sunday after 5 July** (`gayant`, Douai). A family of five wicker giants walks the town for three days, and on the last night the crowd will not let them go home. Characters that are neither people nor sacred. Needs a new date rule.
7. **La Saint-Médard, 8 June** (`saint-medard`) and **the Ice Saints, 11 to 13 May** (`saints-de-glace`). Two sayings and no feast: rain on 8 June means forty wet days unless the 11th is fine; frost in mid-May is the gardener's last fear. Few props, but the card itself supplies the story, as with Groundhog Day in the USA set.
8. **Fête de la musique, 21 June** (`fete-de-la-musique`). Secular and modern: anyone may play in the street from dusk. Rain is the twist.
9. **Sainte-Catherine, 25 November** (`sainte-catherine`). A wildly decorated green and yellow hat made by friends. Very drawable; the premise (unmarried at 25) needs your view.
10. **Épiphanie** (`epiphanie`). The youngest child under the table calling the slices, the hidden charm, the paper crown. Needs the Sunday rule, or 6 January as a fallback.
11. **Sant'Andria, 30 November** (`sant-andria`, Corsica) and **Rommelbootzennaat, 31 October** (`rommelbootzennaat`, Moselle). Two native answers to Halloween: a door-to-door round that ends with everything shared equally, and grimacing beet lanterns on windowsills and wells.
12. **The carnivals**: Dunkirk (`carnaval-de-dunkerque`: arm-in-arm rows, herrings thrown from the town hall), Martinique (`vaval`: four days, four colours, a puppet king who is burned) and French Guiana (`touloulou`: a lady masked from head to toe whom no man may refuse a dance). Each is rich and each needs care; see the questions.

Also sound: the midsummer fires (`saint-jean`, and its Catalan form `flamme-du-canigou`, a relay of one flame from a mountain top), `olentzero` (the Basque charcoal burner), `braderie-de-lille` (a growing heap of mussel shells), `premier-mai` (lily of the valley), `quatorze-juillet` (the firemen's ball on the eve). Weak or duplicate: `fete-des-meres`, `mardi-gras` as a national entry. Solemn: `toussaint`, `vingt-deux-me`, `fet-kaf`.

## What the core would need

- **`weekday_near`** (new rule kind): Épiphanie (first Sunday on or after 2 January) and Gayant (the Sunday after 5 July). The Serbian set already asks for it.
- **`nth_weekday` with an offset**: the Braderie de Lille starts the day before the first Sunday of September.
- **An exception clause**: Mother's Day is the last Sunday of May unless that is Pentecost, then the first Sunday of June (next in 2034).
- **Western Easter for existing shows**: French Easter is the Western date; the existing `paste` show is Orthodox. The USA set raised the same point.
- **French scenes for existing shows**, without new shows: the flying bells for Easter; the donkey and its carrot for Saint Nicholas; shoes under the tree and the log cake for Christmas; Saint Barbara's wheat, sown on 4 December and taller each day, as a Provençal countdown to Christmas; mistletoe at midnight for New Year.
- **A second scene on a date the card already has**: 30 November (Sant'Andria, against `sf-andrei`) and 23 to 24 June (bonfires, against `sanziene`).
- **A weekly rhythm inside a season** (idea, not a need): in French Guiana the cake is on Friday, the ball on Saturday night and the parade on Sunday, every week from Epiphany to Lent.
- **Hemisphere**: two entries are in the southern tropics (La Réunion, 20 December, in midsummer; Polynesia, where November opens the wet season). They are a live test of the rule that a show may not assume a season.

## Gaps

- **11 November** is in `unverified`, not in the lists: the official pages on its ceremonies would not load, so the cornflower badge (Bleuet de France) rests on one source.
- **Wikipedia is one of the two sources almost everywhere**, as in the USA set. The second is institutional for 21 of the 32 entries (heritage inventory files for Nancy, Douai and Cayenne; UNESCO; museums; city, departmental and territorial bodies; the Basque cultural institute; a municipal library; a school authority) and press for the others.
- **Thin entries**: `rommelbootzennaat` (an encyclopedia article and a folklore blog); `sant-andria` (three of five sources are one Corsican news site); `saint-martin` (a tourist office and the département, no ethnographic source); `vingt-deux-me` and `fet-kaf` (programmes and press files, nothing that says how people at home keep the day).
- **Windows are short.** 13 entries come out with no lead-up and 26 with no afterglow, because French sources describe the day and rarely the days around it. Only Provençal Christmas has a long documented run-up.
- **Sample dates.** Checked against published calendars: Easter Sunday and Monday for 2027 to 2029, Shrove Tuesday 2029, Épiphanie 2027 and 2028, Mother's Day 2027 and 2028. Computed from the rule and checked against one past or current year only: Dunkirk (2026), Gayant (2026, from a search result), the Braderie (2022). Computed only: Épiphanie 2029, Mother's Day 2029.
- **Pages that would not load**: French Wikipedia's pages on Christmas in Provence, the Canigou flame, the Gayant festival, Saint Martin's Day, the Saintes-Maries pilgrimage and the abolition commemorations; two education-ministry pages on 11 November; Lyon's city and tourist pages; an academic paper on the Saintes-Maries pilgrimage; the Martinique programme of 22 May.
- **Not researched**: Guadeloupe, Mayotte, New Caledonia, Wallis and Futuna, Saint-Pierre-et-Miquelon; the community holidays (Eid, Lunar New Year, Hanukkah, Diwali); Brittany beyond one line; the carnivals on announced dates (Nice, Menton, Limoux).
- Pages were read in summary, not line by line, so details such as a count or a plant name deserve a second look before art is drawn. Common customs that the pages read did not carry (the burning of a carnival effigy, chocolate fish on 1 April, tree planting on Saint Catherine's Day, the Provençal log ritual) are left out and named in the entries.

## Windows from the evidence

Lead-up and afterglow days as the sources support them, in each entry's `window` object; main days are in each entry's date rule. The decided lengths are in the next section.

| Entry | Lead | After | Evidence |
|---|---|---|---|
| `noel-provencal` | 7 | 2 | Wheat sown on 4 December and watered daily; crib until 2 February |
| `noel` | 2 | 2 | Advent and the eve; visits after, crib until 2 February |
| `gayant` | 2 | 1 | Collectors' round and dressing of the giants; the fair continues |
| `flamme-du-canigou` | 2 | 0 | Bundles carried up the mountain; the flame leaves on the 22nd |
| `touloulou` | 2 | 0 | Friday cake, Saturday-night ball |
| `paques` | 2 | 0 | The bells leave two or three days before |
| `saint-medard` | 0 | 3 | The verdict is confirmed or cancelled on 11 June |
| `saints-de-glace`, `jour-de-l-an` | 0 | 1 | Planting out afterwards; wishes continue |
| `saint-nicolas`, `saint-martin`, `saint-jean`, `quatorze-juillet`, `toussaint`, `sainte-catherine`, `fete-des-meres`, `fete-des-lumieres`, `olentzero`, `braderie-de-lille`, `carnaval-de-dunkerque`, `fet-kaf`, `matarii-i-nia` | 1 | 0 | One eve or one preparation each |
| the other 10 | 0 | 0 | Nothing documented around the day |

## Decisions (3 December 2026)

The maintainer asked the researcher to decide as a local would. These are judgement, not sourced fact; each is also in the entry's `decision` object in the JSON, beside the evidence-based `window` proposal. The order differs from the top picks above on purpose: the picks rank by how well a holiday draws, the decisions by what a French household actually keeps.

**Shows to build, in order, with lead-up and afterglow days:**

| # | Holiday | Lead | After | Why |
|---|---|---|---|---|
| 1 | La Chandeleur | 0 | 0 | Crêpes in every home, and sayings that read the real sky. |
| 2 | Le 14 juillet | 1 | 0 | The firemen's ball on the eve; nothing follows. |
| 3 | Poisson d'avril | 0 | 0 | One day; the joke is over by evening. |
| 4 | Le 1er mai (lily of the valley) | 0 | 0 | Given on this one day and on no other. |
| 5 | Fête de la musique | 0 | 0 | The evening only; rain is the story. |
| 6 | Le 8 décembre (Lyon) | 1 | 0 | One day to set out the candles; no statue. |
| 7 | Saint Martin's lantern walk (Dunkirk, Flanders) | 1 | 0 | Children, beet lanterns and the donkey; the saint is not shown. |
| 8 | La Saint-Médard | 0 | 3 | Three days after, so the 11th can confirm or cancel the verdict. |
| 9 | The Ice Saints | 0 | 1 | The three days, and the morning after for planting out. |
| 10 | Carnaval de Dunkerque | 1 | 0 | One day to dress up; herrings and rows, no drink, no darkened faces. |
| 11 | Flama del Canigó (Northern Catalonia) | 2 | 0 | Two days for carrying the bundles up; no flag. |
| 12 | Olentzero (Basque Country) | 1 | 0 | Takes turns with Christmas on 24 December. |
| 13 | Noël provençal | 7 | 2 | The wheat grows day by day; village figures only in the crib. |
| 14 | Matari'i i ni'a (French Polynesia) | 1 | 0 | Stars, flowers and fire, without the ceremony; a Polynesian reader first. |
| 15 | Carnival of Martinique | 0 | 0 | Four days of colours and the puppet king; a Martinican reader first. |
| 16 | Épiphanie | 0 | 0 | After the Sunday rule exists; then it ranks third. |
| 17 | Fêtes de Gayant (Douai) | 2 | 1 | After the Sunday rule exists. |

**Later, in this order:** Toussaint, the Saint John's fires, Mother's Day, Sainte-Catherine, the Braderie de Lille, the carnival of French Guiana, Sant'Andria, Rommelbootzennaat, 22 May in Martinique, 20 December in La Réunion. Toussaint waits for a rule for a quiet show, and 11 November joins it once it is verified. Sant'Andria and Rommelbootzennaat wait for better sources. The carnival of French Guiana and the two abolition days wait for a reader from the community; the abolition days are not for an outsider to design alone.

**Existing shows, kept with their windows:** New Year, Easter (on the Western date), Christmas, Saint Nicholas.

**Not building:** Mardi gras as a national show of its own. The regional carnivals carry the day, and the shared Mardi Gras show from the USA set can be switched on in France.

**The other questions:**

- **Devils and Death in the Creole carnivals:** no devil mask and no Death mask, as for Halloween in the USA set. In Martinique the red of Shrove Tuesday carries the day without the mask.
- **Soot-darkened faces:** a standing rule. Never a darkened face; at most a smudge on a cheek, with the soot on clothes, hands and sack. Père Fouettard and the blackened carnival costumes are left out entirely. Olentzero keeps his sack and beret and loses his pipe and wine.
- **Sainte-Catherine:** acceptable as a show about the hat alone, with no word about marriage. Low priority, because the custom is fading.
- **14 July:** the three colours as bunting only. No Marianne, no flag as a flag, no army. The fireworks are slow and soft, under the no-flash rule.
- **No variants:** the Easter bells and the French Christmas details belong to the national Easter and Christmas shows of the French calendar. Saint Nicholas is a regional show (the existing show, with the donkey). Provençal Christmas is a regional show of its own, as for Serbian Christmas, because the growing wheat needs its own run-up.
- **Saint John's fires:** the Canigou flame is its own regional show and comes first. A national bonfire show can follow later and share its fire.
- **Épiphanie** is not moved to 6 January to avoid the new rule: families keep it on the Sunday.
- **Windows:** where the sources were silent the day stands alone; nothing was given a default length to fill it. The decided lengths match the evidence table above.
- **The French calendar:** every holiday is either national or regional, with no variants and no further split by region, department or city. Picking the French calendar preselects the national shows: `chandeleur`, `quatorze-juillet`, `poisson-d-avril`, `premier-mai`, `fete-de-la-musique`, `saint-medard`, `saints-de-glace` and, once built, `epiphanie`, plus the existing New Year, Easter and Christmas. The regional shows (`fete-des-lumieres`, `saint-martin`, `carnaval-de-dunkerque`, `flamme-du-canigou`, `olentzero`, `noel-provencal`, `matarii-i-nia`, `vaval`, `gayant` and `saint-nicolas`) follow the same rules as every calendar's regional shows: off until the user enables them, one by one or all together.
- **Same-date pairs** (Olentzero and Provençal Christmas with Christmas, the Canigou flame with the existing midsummer show) stay separate shows and take turns under the card's existing overlap rule.
- **Second pass**, when wanted, in this order: 11 November and the Bleuet, a second source for the beet lanterns of Moselle and for Sant'Andria, the Bessières giant omelette, Schieweschlawe, Guadeloupe.

Left for the maintainer: nothing blocks a build of numbers 1 to 13. The readers for the Polynesian, Martinican, Guianese and Réunionese shows are the one thing the research cannot supply.

## Top-up, 4 December 2026: Christmas props (hotte, tree topper)

Asked for by the 0.2.7 build (`noel-fr`), which found two props not covered by this research. 11 new sources (s89 to s99), 10 read on a fetched page and 1 seen in search results only. The findings are in `holidays.json` under `noel`: two new actions, a longer note on the Père Noël figure, and a `top_up` block with the evidence and limits for each prop. Nothing else in the file changed.

| Prop | Verdict | Read in |
|---|---|---|
| Père Noël's hotte: a tall basket on his back, held by two straps, toys showing over the rim | **Real and standard. Keep.** | The Trésor de la Langue Française (CNRS), which gives "la hotte du père Noël" as a stock example of the word; French Wikipedia; a University of Reims folklorist in Revue Silène (2024); the national library's review of her book |
| A star on the top of the tree, put on by the youngest child | **Real and common. Keep.** | French Wikipedia; Aleteia (French press); a regional blog as support |

### What a designer must know

- **The hotte is a basket, not a sack.** The dictionary defines it as a large basket, often shaped like a cone or pyramid cut off at the base, fixed on the back with straps. French Wikipedia adds that his hotte may also be drawn as a large brown sack, so the basket is the French-looking choice, not the only correct one.
- **The topper has three French forms:** the star (the usual one), a pointe (a glass spire), and an angel. The angel is a sacred figure under the content rules, so use the star, or the pointe as a second choice. The town of Sélestat's history of the tree records a gilded-paper angel on the tip in old Alsace.

### Not found, or thinner than it looks

- **The basket's material and colour.** No source read says wicker or gives a colour. One magazine for English speakers compares it to a grape-picker's basket; that is one page.
- **Five points on the star:** from one web page that names no sources. The others say only "a star" or "a gold star".
- **How many households use which topper:** no survey found.
- **When the tree goes up:** not sourced, so the star is best shown already in place.
- **A paper on HAL titled "Le Père Noël : une très vieille histoire de hotte"** could not be read (the archive refused the fetch). It is listed as S and nothing rests on it.
- Pages were read through a summarising fetch tool, as in the main research.
