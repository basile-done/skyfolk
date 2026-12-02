# France: holiday research report

Research only; nothing in `src/` or `docs/` was changed. Data: `research/france/holidays.json` (schema 1, validated: it parses, every source id resolves, every explanation is 80 to 150 words, every non-fixed sample date matches its rule). 88 sources, 86 of them read on a fetched page (V) on 2 December 2026 and 2 seen in search results only (S).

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
- **French variants of existing shows**, without new shows: the flying bells for Easter; the donkey and its carrot for Saint Nicholas; shoes under the tree and the log cake for Christmas; Saint Barbara's wheat, sown on 4 December and taller each day, as a Provençal countdown to Christmas; mistletoe at midnight for New Year.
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

## Proposed windows (for your decision)

Lead-up and afterglow days; main days are in each entry's date rule.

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

## Questions for the maintainer

1. **Which become shows, and in what order?** The picks above are a proposal only.
2. **Memorial days.** Three entries are days of mourning or remembrance with living customs: `toussaint` (chrysanthemums and candles), `vingt-deux-me` and `fet-kaf` (the abolition of slavery, marked with drums). Plus 11 November in `unverified`. A quiet show is possible for each; for the two abolition days I recommend asking someone from Martinique and La Réunion before deciding.
3. **Devils and Death in the Creole carnivals.** The red devil of Mardi gras is the best-known mask of both carnivals and is traced by the school authority to West African initiation masks. Is a devil mask acceptable? The Death mask of French Guiana is marked as left out.
4. **Soot-darkened faces.** They occur in five traditions here (Père Fouettard, Olentzero, Sant'Andria, and two carnival figures). The entries leave them out or reduce them to smudges. Confirm that as a standing rule.
5. **Sainte-Catherine.** Is a show about unmarried women of 25 acceptable if it is only about the hat?
6. **Marianne and the tricolour** on 14 July: allowed as plain symbols, or left out as for the flag in other sets?
7. **Regional variants of existing shows** (Easter bells, the Saint Nicholas donkey, Saint Barbara's wheat): variants inside the existing shows, or shows of their own as was decided for Serbian Christmas?
8. **Saint John's fires**: one national show, or the Canigou flame as its own regional show? The Catalan one has the better story and a political edge (the entry leaves out the flag).
9. **Second pass**, if wanted, in this order: 11 November and the Bleuet, the Bessières giant omelette (Easter Monday), Schieweschlawe (burning discs in Alsace), a second source for the beet lanterns of Moselle, Guadeloupe.
