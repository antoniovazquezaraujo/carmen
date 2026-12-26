# Comparing shortest modulation routes

Each pair of distinct scales is counted once. Tied means at least two shortest paths.

| Steps | Endpoint pairs | Shortest paths | Tied pairs |
| --- | --- | --- | --- |
| 1 | 132 | 132 | 0 |
| 2 | 324 | 468 | 144 |
| 3 | 528 | 1248 | 312 |
| 4 | 552 | 2280 | 456 |
| 5 | 228 | 2496 | 216 |
| 6 | 6 | 48 | 6 |
| Total | 1770 | 6672 | 1134 |

## When the choice changes a property

Counts are endpoint pairs with different values among shortest routes. Categories overlap.

| Property | 1 step | 2 steps | 3 steps | 4 steps | 5 steps | 6 steps | Total |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Persistent pitch set | 0 | 0 | 0 | 24 | 138 | 6 | 168 |
| Persistent rooted triad set | 0 | 0 | 0 | 0 | 84 | 0 | 84 |
| Persistent oriented tritone set | 0 | 12 | 12 | 12 | 12 | 0 | 48 |
| Total pitch displacement | 0 | 0 | 0 | 0 | 96 | 6 | 102 |
| Total center travel | 0 | 72 | 240 | 324 | 216 | 6 | 858 |
| Number of adjacent pair reversals | 0 | 96 | 276 | 384 | 216 | 6 | 978 |

## Keeping all shared triads

Among endpoints with at least one rooted triad in common, every shortest route keeps them all for 780 pairs. Only some shortest routes do for 84 pairs. The remaining 24 require a detour.

| Origin | Destination | Shared triads | Minimum steps | Steps if held | Routes if held |
| --- | --- | --- | --- | --- | --- |
| RED C | GREEN B | dFa | 4 | 6 | 6 |
| RED C | PINK d | EGB | 4 | 6 | 6 |
| RED d | GREEN C | DgA | 4 | 6 | 6 |
| RED d | PINK D | FaC | 4 | 6 | 6 |
| RED D | GREEN d | eGb | 4 | 6 | 6 |
| RED D | PINK e | gAd | 4 | 6 | 6 |
| RED e | GREEN D | EaB | 4 | 6 | 6 |
| RED e | PINK E | GbD | 4 | 6 | 6 |
| RED E | GREEN e | FAC | 4 | 6 | 6 |
| RED E | PINK F | aBe | 4 | 6 | 6 |
| RED F | GREEN E | gbd | 4 | 6 | 6 |
| RED F | PINK g | ACE | 4 | 6 | 6 |
| RED g | GREEN F | GBD | 4 | 6 | 6 |
| RED g | PINK G | bdF | 4 | 6 | 6 |
| RED G | GREEN g | aCe | 4 | 6 | 6 |
| RED G | PINK a | BDg | 4 | 6 | 6 |
| RED a | GREEN G | AdE | 4 | 6 | 6 |
| RED a | PINK A | CeG | 4 | 6 | 6 |
| RED A | GREEN a | bDF | 4 | 6 | 6 |
| RED A | PINK b | dEa | 4 | 6 | 6 |
| RED b | GREEN A | Beg | 4 | 6 | 6 |
| RED b | PINK B | DFA | 4 | 6 | 6 |
| RED B | GREEN b | CEG | 4 | 6 | 6 |
| RED B | PINK C | egb | 4 | 6 | 6 |

## Keeping a triad and an oriented tritone together

Count each selection of two endpoints, one shared rooted triad and one shared oriented pair once. Allow paths of any length.

- Both constraints together are feasible in 420 cases.
- The ordered pair alone blocks 84 cases.
- In 36 cases each constraint is feasible separately but the combination is impossible. Of those, 36 still fail if the pair can reverse.

## Examples

Lowercase letters are flats. Travel and displacement use semitones. Triad columns show distances to each tritone in the order of the Pairs column. A dash marks an unavailable rooted triad. Each distance sums the two ascending third counts. See the [method](README.md#comparing-shortest-routes).

### WHITE D → GREEN F

Pitch displacement = 2 · center travel = 7 · reversals = 2.
Held throughout · pitches DFGBC · triads GBD, BDF · oriented pairs —.

| Scale | Swap | Pairs | GBD | BDF |
| --- | --- | --- | --- | --- |
| WHITE D | — | FB | 4 | 2 |
| BLUE G | E → e | Ae, BF | 10, 4 | 8, 2 |
| GREEN F | A → a | FB, aD | 4, 6 | 2, 4 |

Pitch displacement = 2 · center travel = 3 · reversals = 1.
Held throughout · pitches DFGBC · triads GBD, BDF · oriented pairs FB.

| Scale | Swap | Pairs | GBD | BDF |
| --- | --- | --- | --- | --- |
| WHITE D | — | FB | 4 | 2 |
| PINK D | A → a | Da, FB | 6, 4 | 4, 2 |
| GREEN F | E → e | FB, aD | 4, 6 | 2, 4 |

### RED E → RED F

Pitch displacement = 5 · center travel = 9 · reversals = 0.
Held throughout · pitches EFAC · triads FAC, ACE · oriented pairs —.

| Scale | Swap | Pairs | FAC | ACE |
| --- | --- | --- | --- | --- |
| RED E | — | FB, Ae | 5, 7 | 10, 5 |
| GREEN D | e → D | Da, FB | 10, 5 | 8, 10 |
| WHITE D | a → G | FB | 5 | 10 |
| WHITE G | B → b | bE | 8 | 6 |
| PINK G | D → d | Gd, bE | 10, 8 | 8, 6 |
| RED F | G → g | gC, bE | 6, 8 | 4, 6 |

Pitch displacement = 7 · center travel = 7 · reversals = 1.
Held throughout · pitches AC · triads — · oriented pairs —.

| Scale | Swap | Pairs | FAC | ACE |
| --- | --- | --- | --- | --- |
| RED E | — | FB, Ae | 5, 7 | 10, 5 |
| PINK g | F → g | gC, Ae | — | 7, 5 |
| GREEN g | B → d | gC, Ae | — | — |
| PINK e | E → F | eA, gC | — | — |
| GREEN e | a → b | eA, gC | 4, 6 | — |
| RED F | e → E | gC, bE | 6, 8 | 4, 6 |

### WHITE D → BLUE D

Pitch displacement = 2 · center travel = 10 · reversals = 1.
Held throughout · pitches DEGAC · triads ACE, CEG · oriented pairs —.

| Scale | Swap | Pairs | ACE | CEG |
| --- | --- | --- | --- | --- |
| WHITE D | — | FB | 10 | 8 |
| WHITE G | B → b | bE | 6 | 4 |
| BLUE D | F → g | Eb, gC | 6, 7 | 4, 5 |

Pitch displacement = 2 · center travel = 10 · reversals = 1.
Held throughout · pitches DEGAC · triads ACE, CEG · oriented pairs —.

| Scale | Swap | Pairs | ACE | CEG |
| --- | --- | --- | --- | --- |
| WHITE D | — | FB | 10 | 8 |
| WHITE A | F → g | Cg | 7 | 5 |
| BLUE D | B → b | Eb, gC | 6, 7 | 4, 5 |
