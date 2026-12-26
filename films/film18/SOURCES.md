# film18 — the 2003 Northeast blackout (14 Aug 2003): the silent alarm

Every narrated fact, checked 2026-12-26:

| Narration | Source(s) |
|---|---|
| 50 million people lost power; cascade 4:10 → 4:13 pm (about three minutes) | FERC blackout presentation (interim report: "Over 50 million people…", cascade ended 4:13 pm); IEEE Spectrum "Darkness Falls" timeline (4:10:38 → "essentially complete" by 4:13); History.com (50 million, began 4:10 pm); Wikipedia (55 million, 4:10:34–4:13) |
| August 14, 2003, Ohio (FirstEnergy) | FERC presentation; History.com; Wikipedia |
| ~2:14 pm the alarm system was lost, operators did not realize | FERC presentation ("FirstEnergy lost its system condition alarm system around 2:14pm"); Wikipedia (alarm failed 2:14 pm, operators unaware for over an hour) |
| Two parts of the code grab the same data at once (race condition) → stuck in a loop | SecurityFocus via attrition.org ISN archive, GE Energy's Mike Unum: "a couple of processes that were in contention for a common data structure… the alarm event application getting into an infinite loop"; bad.technology summary (race condition in GE XA/21, infinite loop) |
| Then the backup computer failed too | SecurityFocus (backup server kicked in but also failed); Computerworld (backup server failed 2:54 pm) |
| Screens still looked normal, nobody knew | Task force via SecurityFocus: "Unaware of the loss of alarms… they made no alternate arrangements"; Computerworld |
| 3:05 pm: a 345 kV line sagged into an overgrown tree and tripped; then more lines (three 345 kV lines) | FERC presentation ("Starting at 3:05 pm EDT, three 345 kV lines in FE's system failed" from contact with overgrown trees); Wikipedia (overgrown trees in Walton Hills, Ohio); History.com (overgrown trees) |
| Other grid centers called; "We have no clue." | Sun Journal / AP (4 Sep 2003, released transcripts): MISO called FirstEnergy; reply "We have no clue. Our computer is giving us fits, too."; SecurityFocus (operators discounted phone calls) |
| 3:42 pm they became aware; alarms dead for over an hour | FERC presentation ("remained unaware of any problem until 3:42pm"); Computerworld (3:42 pm, an operator noticed); Wikipedia (unaware for over an hour) |
| 4:10 pm the overload jumps grid to grid | IEEE Spectrum timeline (4:10:38 power reversal surges around Lake Erie, Pennsylvania, New York, Ontario, New England) |
| Detroit, Cleveland, Toronto, New York | History.com (New York, Cleveland, Detroit, Toronto, Ottawa) |
| Over 260 power plants shut down | FERC presentation (263 plants / 531 units); Wikipedia (265 plants / 508 units, final report) |
| Subway stopped; thousands walked home across the bridges | History.com ("more than two hours for passengers to be evacuated from stalled subway trains", "thousands of people started to make their way home on foot over bridges"); NPR 2013 (thousands walking over the Brooklyn Bridge) |
| People saw stars they never see in the city | NASA APOD 18 Aug 2003 ("brought unfamiliar celestial wonders to many who looked up"); Wikipedia (Milky Way and satellites visible in metro areas) |
| The cause: overgrown trees + a software bug that took weeks to find | Task force final report categories via Wikipedia (tree trimming + software failure); SecurityFocus (GE found the bug ~8 weeks later; FirstEnergy: "took them weeks of poring through millions of lines of code") |

Links:
- https://ferc.gov/sites/default/files/2020-08/blackout-presentation.pdf
- https://spectrum.ieee.org/darkness-falls-a-timeline-of-the-blackout-of-2003
- https://en.wikipedia.org/wiki/Northeast_blackout_of_2003
- https://attrition.org/pipermail/isn/2004-April/000051.html (SecurityFocus, "Tracking the blackout bug", April 2004)
- https://www.computerworld.com/article/1323183/software-failure-cited-in-august-blackout-investigation.html
- https://bad.technology/articles/northeast-blackout-2003-software-alarm-failure-leaves-55-million-without-power.html
- https://www.sunjournal.com/2003/09/04/confusion-preceded-blackout/
- https://history.com/this-day-in-history/blackout-hits-northeast-united-states
- https://www.npr.org/2013/08/11/210700217/how-a-massive-power-outage-sent-people-dancing-in-the-street
- https://science.nasa.gov/image-article/apod-2003-august-18-bright-lights-dark-city/

Characters are generic cartoon people (no likeness). No company logos; FirstEnergy and GE are not named on screen.
