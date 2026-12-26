# One substitution from WHITE D

Lowercase letters denote flats. Centers are pitch names. KEY is relative to D. Tritones follow first appearance in scale order.

| Destination | KEY | Swap | F–B | New pair | Unchanged triads |
| --- | --- | --- | --- | --- | --- |
| WHITE G | 5 | B → b | lost | b–E | DFA, FAC, ACE, CEG |
| WHITE A | 7 | F → g | lost | C–g | EGB, GBD, ACE, CEG |
| BLUE G | 5 | E → e | reversed | A–e | DFA, FAC, GBD, BDF |
| BLUE A | 7 | C → d | reversed | d–G | DFA, EGB, GBD, BDF |
| GREEN D | 0 | G → a | kept | D–a | DFA, FAC, ACE, BDF |
| PINK D | 0 | A → a | kept | D–a | EGB, GBD, BDF, CEG |

## Identifying the destination

Each cell shows one shortest pitch set including the incoming note. The JSON lists every shortest set. All evidence must belong to the destination.

| Destination | Among six neighbors | Among all seven-note parents |
| --- | --- | --- |
| WHITE G | b | bACDEF |
| WHITE A | g | gBCDEG |
| BLUE G | e | eGABF |
| BLUE A | d | dABFG |
| GREEN D | aA | aDEFAC |
| PINK D | aG | aDEFGB |

## Keeping both tritones in view

Pitch sets accumulate within each branch. Only pitch membership is tested. No orientation or named center is assumed in the evidence.

| Branch | Pitches | Among six neighbors | Among all seven-note parents |
| --- | --- | --- | --- |
| GREEN D | DaFB | GREEN D, PINK D | GREEN D, GREEN F, GREEN a, GREEN B, PINK D, PINK F, PINK a, PINK B |
| GREEN D | DaFBA | GREEN D | GREEN D, GREEN B, PINK B |
| GREEN D | DaFBAC | GREEN D | GREEN D |
| PINK D | DaFB | GREEN D, PINK D | GREEN D, GREEN F, GREEN a, GREEN B, PINK D, PINK F, PINK a, PINK B |
| PINK D | DaFBG | PINK D | GREEN F, PINK D, PINK F |
| PINK D | DaFBGE | PINK D | PINK D |

## Triad changes and distances

Steps give the two ascending intervals in semitones. Each distance sums the numbers of ascending thirds from the triad root to the two endpoints of one tritone. Values follow the pair order above each table. Compare matching pairs individually.

### WHITE G

F–B → b–E

| Before | After | Steps before | Steps after | Distance before | Distances after |
| --- | --- | --- | --- | --- | --- |
| DFA | DFA | 3+4 | 3+4 | 7 | 10 |
| EGB | EGb | 3+4 | 3+3 | 6 | 2 |
| FAC | FAC | 4+3 | 4+3 | 5 | 8 |
| GBD | GbD | 4+3 | 3+4 | 4 | 7 |
| ACE | ACE | 3+4 | 3+4 | 10 | 6 |
| BDF | bDF | 3+3 | 4+3 | 2 | 5 |
| CEG | CEG | 4+3 | 4+3 | 8 | 4 |

### WHITE A

F–B → C–g

| Before | After | Steps before | Steps after | Distance before | Distances after |
| --- | --- | --- | --- | --- | --- |
| DFA | DgA | 3+4 | 4+3 | 7 | 4 |
| EGB | EGB | 3+4 | 3+4 | 6 | 10 |
| FAC | gAC | 4+3 | 3+3 | 5 | 2 |
| GBD | GBD | 4+3 | 4+3 | 4 | 8 |
| ACE | ACE | 3+4 | 3+4 | 10 | 7 |
| BDF | BDg | 3+3 | 3+4 | 2 | 6 |
| CEG | CEG | 4+3 | 4+3 | 8 | 5 |

### BLUE G

F–B → A–e, B–F

| Before | After | Steps before | Steps after | Distance before | Distances after |
| --- | --- | --- | --- | --- | --- |
| DFA | DFA | 3+4 | 3+4 | 7 | 6, 7 |
| EGB | eGB | 3+4 | 4+4 | 6 | 5, 6 |
| FAC | FAC | 4+3 | 4+3 | 5 | 4, 5 |
| GBD | GBD | 4+3 | 4+3 | 4 | 10, 4 |
| ACE | ACe | 3+4 | 3+3 | 10 | 2, 10 |
| BDF | BDF | 3+3 | 3+3 | 2 | 8, 2 |
| CEG | CeG | 4+3 | 3+4 | 8 | 7, 8 |

### BLUE A

F–B → B–F, d–G

| Before | After | Steps before | Steps after | Distance before | Distances after |
| --- | --- | --- | --- | --- | --- |
| DFA | DFA | 3+4 | 3+4 | 7 | 7, 8 |
| EGB | EGB | 3+4 | 3+4 | 6 | 6, 7 |
| FAC | FAd | 4+3 | 4+4 | 5 | 5, 6 |
| GBD | GBD | 4+3 | 4+3 | 4 | 4, 5 |
| ACE | AdE | 3+4 | 4+3 | 10 | 10, 4 |
| BDF | BDF | 3+3 | 3+3 | 2 | 2, 10 |
| CEG | dEG | 4+3 | 3+3 | 8 | 8, 2 |

### GREEN D

F–B → D–a, F–B

| Before | After | Steps before | Steps after | Distance before | Distances after |
| --- | --- | --- | --- | --- | --- |
| DFA | DFA | 3+4 | 3+4 | 7 | 5, 7 |
| EGB | EaB | 3+4 | 4+3 | 6 | 4, 6 |
| FAC | FAC | 4+3 | 4+3 | 5 | 10, 5 |
| GBD | aBD | 4+3 | 3+3 | 4 | 2, 4 |
| ACE | ACE | 3+4 | 3+4 | 10 | 8, 10 |
| BDF | BDF | 3+3 | 3+3 | 2 | 7, 2 |
| CEG | CEa | 4+3 | 4+4 | 8 | 6, 8 |

### PINK D

F–B → D–a, F–B

| Before | After | Steps before | Steps after | Distance before | Distances after |
| --- | --- | --- | --- | --- | --- |
| DFA | DFa | 3+4 | 3+3 | 7 | 2, 7 |
| EGB | EGB | 3+4 | 3+4 | 6 | 8, 6 |
| FAC | FaC | 4+3 | 3+4 | 5 | 7, 5 |
| GBD | GBD | 4+3 | 4+3 | 4 | 6, 4 |
| ACE | aCE | 3+4 | 4+4 | 10 | 5, 10 |
| BDF | BDF | 3+3 | 3+3 | 2 | 4, 2 |
| CEG | CEG | 4+3 | 4+3 | 8 | 10, 8 |
