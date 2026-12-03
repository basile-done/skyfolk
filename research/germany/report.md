# Germany: holiday research report

Research only; nothing in the repository's source or documentation was changed. Data: `research/germany/holidays.json` (schema 1, validated: it parses, every source id resolves, every explanation is 80 to 150 words, every sample date matches its rule). 104 sources, 103 of them read (V) and 1 seen in a search result only (S).

| List | Entries |
|---|---|
| national | 17 (6 of them marked as covered by an existing show) |
| regional | 20 (4 of them covered by an existing show) |
| skipped | 13 |
| unverified | 13 |

Germany keeps western Easter and the Gregorian calendar. Only 3 October is a federal holiday; all others are state law, so nine days are holidays everywhere and eleven more only in some states or, in one case, one city.

## Top picks, in order

1. **Martinstag, 11 November** (`martinstag`). Children with lanterns on sticks walk through the dark behind a white horse to a bonfire and are given a bread man with a clay pipe; then they sing at doors for sweets. Kept in every region and by every confession, and it falls in the wettest, windiest weeks of the year. The saint is left out; the lanterns, the horse and a cackling goose carry it.
2. **Vogelhochzeit, 25 January** (`vogelhochzeit`, regional: the Sorbs of Lusatia). The birds marry and thank the children who fed them: an empty plate on the windowsill at dusk, sweet magpies and nests on it in the morning, and a wedding party of children dressed as birds. Nothing in it that we may not show.
3. **Siebenschläfertag, 27 June** (`siebenschlaefer`). Whatever the weather does today it is said to do for seven weeks. The real sky is the whole plot, and the dormouse that shares the day's name is a ready character. One day, very cheap.
4. **Eisheilige, 11 to 15 May** (`eisheilige`). Nothing tender is planted before Cold Sophie. A gardener, trays of seedlings and the real night temperature. Saints not shown.
5. **Erster Mai, 30 April and 1 May** (`erster-mai`). The maypole is raised, guarded, stolen and ransomed, and a ribboned birch is planted at a sweetheart's house and stands for a month. The labour rallies and the witch doll are left out.
6. **Karneval, six days before Lent** (`karneval`), with the masked south-western form (`fastnacht`, regional) as its variant: ties cut on Thursday, sweets thrown from floats on Monday, a straw doll burned on Tuesday, purses washed on Ash Wednesday. The richest date in the west and south, and the one that needs most care with costumes.
7. **Vatertag, Ascension Thursday** (`vatertag`). A handcart pulled through the fields to an inn. One prop, and any weather makes it funnier. Drinking is left out.
8. **Biikebrennen, 21 February** (`biikebrennen`, regional: North Frisia). Beacon fires on the North Sea coast built from the saved Christmas trees, a speech in Frisian, kale afterwards.
9. **Fronleichnam, 60 days after Easter** (`fronleichnam`, regional: six states). A carpet of petals laid on the street before sunrise, with wind and rain as the enemy. The show ends before the procession arrives.
10. **Sternsinger, 6 January** (`sternsinger`). Children in paper crowns chalk a blessing over the door, and the chalk stays all year. Never a darkened face.
11. **Kräuterbuschen, 15 August** (`mariae-himmelfahrt`, regional: Bavaria and Saarland). A herb bundle round a tall mullein, dried and thrown on the hearth when a thunderstorm comes: the best storm hook found.
12. **Erntedank, first Sunday in October** (`erntedank`), **Leonhardifahrt, 6 November** (`leonhardifahrt`, four-horse wagons, Upper Bavaria), **Funkenfeuer** (`funkenfeuer`, the guarded fire tower of the south-west), **Rummelpottlaufen** (`rummelpottlaufen`, costumed children with a growling pot on New Year's Eve in the north) and **Osterbrunnen** (`osterbrunnen`, wells dressed with thousands of eggs) are all drawable; each has a caveat in its `fit.note`.

Also worth a look: **Allerheiligen** (`allerheiligen`), a still scene of grave lights at dusk, which needs your view first because it is a day of mourning; and **Barbaratag** (`barbaratag`), a bare branch cut on 4 December that blooms on Christmas Eve, which may be a prop for the Christmas show.

## What the core would need

- **`weekday_near`** (new rule kind, already asked for by Serbia): the first Sunday of Advent, used by `erzgebirge-weihnacht` and by any Advent wreath in the Christmas show. It would also serve Oktoberfest and the Saxon Day of Repentance if those were ever wanted.
- **`lunar`, Islamic** (new rule kind, already asked for by Serbia and the USA): `zuckerfest`.
- **Western Easter for existing shows**: `ostern` and `pfingsten` are the existing Easter and Pentecost shows on the western date.
- **A show on a second date, or with regional scenes**: `kindertag` (1 June in the east, 20 September in Thuringia), `karneval` with `fastnacht`, `erster-mai` with `walpurgis-harz`, the Christmas show with `erzgebirge-weihnacht`, and 15 August with the herb bundle.
- **Long windows**: the sweetheart's birch stands until 1 June, the Easter wells for two weeks, the Barbara branch for twenty days. The table's limit of seven days was applied.
- Every other rule maps to `DATE.fixed`, `DATE.westernEaster` or `DATE.nthWeekday` as they are. No entry in `national` or `regional` depends on an announced date.

## Gaps

- The list of holidays by state was read on a trade-union overview, a published calendar and the Interior Ministry's page for the nine nationwide days, not in the sixteen state laws.
- Sample dates were checked against published calendars for 2027 to 2029, except `kirchweih` (computed only) and `funkenfeuer` (the published Ash Wednesday plus four days). Published dates for `zuckerfest` were found for 2027 to 2030 only, and which authority fixes the day for mosques in Germany was not found.
- `kirchweih` rests on one detailed source for its customs; `reformationstag` rests on one source for its only drawable object; `walpurgis-harz` has its history sourced but not what visitors wear. None of the three should be drawn from before a second look.
- `frauentag` records the legal status and the east-west history only; what people do on the day was not researched.
- Not found in any source read, although widely believed: the chimney sweep as a New Year charm, weather sayings for St Martin's Day, the number of wheels at Lügde, sweets called by their Cologne names, storm cancellations of carnival parades. They are left out.
- Not researched: Hanukkah and Eid al-Adha in Germany, the Danish minority, Sinti and Roma, Candlemas, the summer Schützenfest season (local dates), Advent customs of single towns.
- Pages were read through a summarising fetch tool, not as raw text, so wording details (a count, a plant name) deserve a second look before art is drawn. Two pages could not be fetched (the Schleswig-Holstein page on Biike and one broadcaster page on Advent); neither left an entry short of sources.

## Questions for the maintainer

Answered in `decisions.md`.

1. **Martinstag without the rider?** The man on the horse plays a saint, so he is marked as not shown. Is a riderless white horse at the head of the lanterns acceptable, or should the horse go too?
2. **Carnival: one show or two?** The Rhenish parade and the south-western masks share their dates and little else. One slot with a regional switch, or two shows?
3. **Witches.** Costumed witches are part of Walpurgis night and the south-western carnival. The entries allow them as costumes and never on a fire. Is that the line you want, or none at all?
4. **Allerheiligen.** Would you accept a quiet show of lights for a day of mourning? No source says it would be welcome; none says it would offend.
5. **The Sorbian entries.** `vogelhochzeit` is safe with birds alone. May children in Sorbian wedding dress appear if the dress is drawn from a Sorbian source, and should `osterreiten` (a religious ride) be a show at all?
6. **Weather-rule days as shows.** `siebenschlaefer` and `eisheilige` are not holidays in any sense, only days everyone knows. Do such days belong in the set?
7. **Lead-up and afterglow.** Proposed numbers are in each entry's `window`. Most are short, because a day went into a window only where a source documents something drawable on it. The ones that are a judgement call: `erster-mai` (1 and 2), `osterbrunnen` (2 and 7), `barbaratag` (0 and 2), `fronleichnam` (2 and 0).
