# Tritone changes across single substitutions

There are 132 undirected connections. Each is counted in both directions. IDs give the four counts in column order. A reversed pair is counted once, separately from kept pairs.

| ID | Effect | Kept | Reversed | Removed | Added | Moves | Inverse ID | Families |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0011 | replace | 0 | 0 | 1 | 1 | 24 | 0011 | WHITE → WHITE |
| 0101 | add | 0 | 1 | 0 | 1 | 24 | 0110 | WHITE → BLUE |
| 1001 | add | 1 | 0 | 0 | 1 | 24 | 1010 | WHITE → GREEN, WHITE → PINK |
| 0110 | remove | 0 | 1 | 1 | 0 | 24 | 0101 | BLUE → WHITE |
| 0111 | replace | 0 | 1 | 1 | 1 | 24 | 0111 | BLUE → GREEN, GREEN → BLUE |
| 1011 | replace | 1 | 0 | 1 | 1 | 72 | 1011 | BLUE → PINK, RED → GREEN, RED → PINK, GREEN → RED, PINK → BLUE, PINK → RED |
| 1010 | remove | 1 | 0 | 1 | 0 | 24 | 1001 | GREEN → WHITE, PINK → WHITE |
| 2000 | retain | 2 | 0 | 0 | 0 | 24 | 2000 | GREEN → PINK, PINK → GREEN |
| 1100 | retain | 1 | 1 | 0 | 0 | 24 | 1100 | GREEN → PINK, PINK → GREEN |

## All exits at KEY 0

Each row represents twelve transpositions. The center follows the family name. Lowercase letters are flats. Pair order is scale order. For a replacement, alignment compares the translated endpoints with the new pair order.

| Origin | Target | Swap | Before | After | ID | Alignment | Rooted triads retained |
| --- | --- | --- | --- | --- | --- | --- | --- |
| WHITE D | WHITE G | B → b | FB | bE | 0011 | swapped | DFA, FAC, ACE, CEG |
| WHITE D | WHITE A | F → g | FB | Cg | 0011 | swapped | EGB, GBD, ACE, CEG |
| WHITE D | BLUE G | E → e | FB | Ae, BF | 0101 | — | DFA, FAC, GBD, BDF |
| WHITE D | BLUE A | C → d | FB | BF, dG | 0101 | — | DFA, EGB, GBD, BDF |
| WHITE D | GREEN D | G → a | FB | Da, FB | 1001 | — | DFA, FAC, ACE, BDF |
| WHITE D | PINK D | A → a | FB | Da, FB | 1001 | — | EGB, GBD, BDF, CEG |
| BLUE D | WHITE G | g → F | Eb, gC | bE | 0110 | — | EGb, GbD, ACE, CEG |
| BLUE D | WHITE A | b → B | Eb, gC | Cg | 0110 | — | DgA, gAC, ACE, CEG |
| BLUE D | GREEN C | E → e | Eb, gC | Cg, eA | 0111 | aligned | DgA, gAC, GbD, bDg |
| BLUE D | PINK E | C → d | Eb, gC | Eb, Gd | 1011 | aligned | DgA, EGb, GbD, bDg |
| RED D | GREEN C | d → C | eA, Gd | Cg, eA | 1011 | swapped | DgA, eGb, GbD, bDg |
| RED D | PINK E | e → E | eA, Gd | Eb, Gd | 1011 | aligned | DgA, gAd, GbD, bDg |
| GREEN D | WHITE D | a → G | Da, FB | FB | 1010 | — | DFA, FAC, ACE, BDF |
| GREEN D | BLUE E | F → g | Da, FB | gC, aD | 0111 | aligned | EaB, aBD, ACE, CEa |
| GREEN D | RED E | D → e | Da, FB | FB, Ae | 1011 | swapped | EaB, FAC, ACE, CEa |
| GREEN D | PINK D | A → G | Da, FB | Da, FB | 2000 | — | BDF |
| GREEN D | PINK B | C → d | Da, FB | BF, Da | 1100 | — | DFA, EaB, aBD, BDF |
| PINK D | WHITE D | a → A | Da, FB | FB | 1010 | — | EGB, GBD, BDF, CEG |
| PINK D | BLUE C | B → b | Da, FB | Da, Eb | 1011 | aligned | DFa, FaC, aCE, CEG |
| PINK D | RED C | D → d | Da, FB | dG, FB | 1011 | aligned | EGB, FaC, aCE, CEG |
| PINK D | GREEN D | G → A | Da, FB | Da, FB | 2000 | — | BDF |
| PINK D | GREEN F | E → e | Da, FB | FB, aD | 1100 | — | DFa, FaC, GBD, BDF |

## Every directed move

Reversals name the source pair. Regrouped lists source triads whose pitches remain but cease to form a stack from that root.

### From WHITE

| From | To | Swap | ID | Kept | Reversed | Removed | Added | Alignment | Regrouped |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| WHITE C | WHITE F | A → a | 0011 | — | — | eA | aD | swapped | — |
| WHITE C | WHITE G | e → E | 0011 | — | — | eA | bE | swapped | — |
| WHITE C | BLUE F | D → d | 0101 | — | eA | — | Gd | — | — |
| WHITE C | BLUE G | b → B | 0101 | — | eA | — | BF | — | — |
| WHITE C | GREEN C | F → g | 1001 | eA | — | — | Cg | — | — |
| WHITE C | PINK C | G → g | 1001 | eA | — | — | Cg | — | — |
| WHITE d | WHITE g | b → A | 0011 | — | — | Eb | Ae | swapped | — |
| WHITE d | WHITE a | E → F | 0011 | — | — | Eb | BF | swapped | — |
| WHITE d | BLUE g | e → D | 0101 | — | Eb | — | aD | — | — |
| WHITE d | BLUE a | B → C | 0101 | — | Eb | — | Cg | — | — |
| WHITE d | GREEN d | g → G | 1001 | Eb | — | — | dG | — | — |
| WHITE d | PINK d | a → G | 1001 | Eb | — | — | dG | — | — |
| WHITE D | WHITE G | B → b | 0011 | — | — | FB | bE | swapped | — |
| WHITE D | WHITE A | F → g | 0011 | — | — | FB | Cg | swapped | — |
| WHITE D | BLUE G | E → e | 0101 | — | FB | — | Ae | — | — |
| WHITE D | BLUE A | C → d | 0101 | — | FB | — | dG | — | — |
| WHITE D | GREEN D | G → a | 1001 | FB | — | — | Da | — | — |
| WHITE D | PINK D | A → a | 1001 | FB | — | — | Da | — | — |
| WHITE e | WHITE a | C → B | 0011 | — | — | gC | BF | swapped | — |
| WHITE e | WHITE b | g → G | 0011 | — | — | gC | dG | swapped | — |
| WHITE e | BLUE a | F → E | 0101 | — | gC | — | bE | — | — |
| WHITE e | BLUE b | d → D | 0101 | — | gC | — | Da | — | — |
| WHITE e | GREEN e | a → A | 1001 | gC | — | — | eA | — | — |
| WHITE e | PINK e | b → A | 1001 | gC | — | — | eA | — | — |
| WHITE E | WHITE A | d → C | 0011 | — | — | Gd | Cg | swapped | — |
| WHITE E | WHITE B | G → a | 0011 | — | — | Gd | Da | swapped | — |
| WHITE E | BLUE A | g → F | 0101 | — | Gd | — | BF | — | — |
| WHITE E | BLUE B | D → e | 0101 | — | Gd | — | eA | — | — |
| WHITE E | GREEN E | A → b | 1001 | Gd | — | — | Eb | — | — |
| WHITE E | PINK E | B → b | 1001 | Gd | — | — | Eb | — | — |
| WHITE F | WHITE C | a → A | 0011 | — | — | aD | eA | swapped | — |
| WHITE F | WHITE b | D → d | 0011 | — | — | aD | dG | swapped | — |
| WHITE F | BLUE C | e → E | 0101 | — | aD | — | Eb | — | — |
| WHITE F | BLUE b | G → g | 0101 | — | aD | — | Cg | — | — |
| WHITE F | GREEN F | b → B | 1001 | aD | — | — | FB | — | — |
| WHITE F | PINK F | C → B | 1001 | aD | — | — | FB | — | — |
| WHITE g | WHITE d | A → b | 0011 | — | — | Ae | Eb | swapped | — |
| WHITE g | WHITE B | e → D | 0011 | — | — | Ae | Da | swapped | — |
| WHITE g | BLUE d | E → F | 0101 | — | Ae | — | FB | — | — |
| WHITE g | BLUE B | a → G | 0101 | — | Ae | — | dG | — | — |
| WHITE g | GREEN g | B → C | 1001 | Ae | — | — | gC | — | — |
| WHITE g | PINK g | d → C | 1001 | Ae | — | — | gC | — | — |
| WHITE G | WHITE C | E → e | 0011 | — | — | bE | eA | swapped | — |
| WHITE G | WHITE D | b → B | 0011 | — | — | bE | FB | swapped | — |
| WHITE G | BLUE C | A → a | 0101 | — | bE | — | Da | — | — |
| WHITE G | BLUE D | F → g | 0101 | — | bE | — | gC | — | — |
| WHITE G | GREEN G | C → d | 1001 | bE | — | — | Gd | — | — |
| WHITE G | PINK G | D → d | 1001 | bE | — | — | Gd | — | — |
| WHITE a | WHITE d | F → E | 0011 | — | — | BF | Eb | swapped | — |
| WHITE a | WHITE e | B → C | 0011 | — | — | BF | gC | swapped | — |
| WHITE a | BLUE d | b → A | 0101 | — | BF | — | eA | — | — |
| WHITE a | BLUE e | g → G | 0101 | — | BF | — | Gd | — | — |
| WHITE a | GREEN a | d → D | 1001 | BF | — | — | aD | — | — |
| WHITE a | PINK a | e → D | 1001 | BF | — | — | aD | — | — |
| WHITE A | WHITE D | g → F | 0011 | — | — | Cg | FB | swapped | — |
| WHITE A | WHITE E | C → d | 0011 | — | — | Cg | Gd | swapped | — |
| WHITE A | BLUE D | B → b | 0101 | — | Cg | — | Eb | — | — |
| WHITE A | BLUE E | G → a | 0101 | — | Cg | — | aD | — | — |
| WHITE A | GREEN A | D → e | 1001 | Cg | — | — | Ae | — | — |
| WHITE A | PINK A | E → e | 1001 | Cg | — | — | Ae | — | — |
| WHITE b | WHITE e | G → g | 0011 | — | — | dG | gC | swapped | — |
| WHITE b | WHITE F | d → D | 0011 | — | — | dG | aD | swapped | — |
| WHITE b | BLUE e | C → B | 0101 | — | dG | — | FB | — | — |
| WHITE b | BLUE F | a → A | 0101 | — | dG | — | Ae | — | — |
| WHITE b | GREEN b | e → E | 1001 | dG | — | — | bE | — | — |
| WHITE b | PINK b | F → E | 1001 | dG | — | — | bE | — | — |
| WHITE B | WHITE E | a → G | 0011 | — | — | Da | Gd | swapped | — |
| WHITE B | WHITE g | D → e | 0011 | — | — | Da | Ae | swapped | — |
| WHITE B | BLUE E | d → C | 0101 | — | Da | — | gC | — | — |
| WHITE B | BLUE g | A → b | 0101 | — | Da | — | bE | — | — |
| WHITE B | GREEN B | E → F | 1001 | Da | — | — | BF | — | — |
| WHITE B | PINK B | g → F | 1001 | Da | — | — | BF | — | — |

### From BLUE

| From | To | Swap | ID | Kept | Reversed | Removed | Added | Alignment | Regrouped |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| BLUE C | WHITE F | E → e | 0110 | — | Da | Eb | — | — | — |
| BLUE C | WHITE G | a → A | 0110 | — | Eb | Da | — | — | — |
| BLUE C | GREEN b | D → d | 0111 | — | Eb | Da | dG | aligned | — |
| BLUE C | PINK D | b → B | 1011 | Da | — | Eb | FB | aligned | — |
| BLUE d | WHITE g | F → E | 0110 | — | eA | FB | — | — | — |
| BLUE d | WHITE a | A → b | 0110 | — | FB | eA | — | — | — |
| BLUE d | GREEN B | e → D | 0111 | — | FB | eA | Da | aligned | — |
| BLUE d | PINK e | B → C | 1011 | eA | — | FB | gC | aligned | — |
| BLUE D | WHITE G | g → F | 0110 | — | Eb | gC | — | — | — |
| BLUE D | WHITE A | b → B | 0110 | — | gC | Eb | — | — | — |
| BLUE D | GREEN C | E → e | 0111 | — | gC | Eb | eA | aligned | — |
| BLUE D | PINK E | C → d | 1011 | Eb | — | gC | Gd | aligned | — |
| BLUE e | WHITE a | G → g | 0110 | — | FB | Gd | — | — | — |
| BLUE e | WHITE b | B → C | 0110 | — | Gd | FB | — | — | — |
| BLUE e | GREEN d | F → E | 0111 | — | Gd | FB | Eb | aligned | — |
| BLUE e | PINK F | d → D | 1011 | FB | — | Gd | aD | aligned | — |
| BLUE E | WHITE A | a → G | 0110 | — | gC | aD | — | — | — |
| BLUE E | WHITE B | C → d | 0110 | — | aD | gC | — | — | — |
| BLUE E | GREEN D | g → F | 0111 | — | aD | gC | FB | aligned | — |
| BLUE E | PINK g | D → e | 1011 | gC | — | aD | Ae | aligned | — |
| BLUE F | WHITE C | d → D | 0110 | — | Ae | Gd | — | — | — |
| BLUE F | WHITE b | A → a | 0110 | — | Gd | Ae | — | — | — |
| BLUE F | GREEN e | G → g | 0111 | — | Ae | Gd | gC | aligned | — |
| BLUE F | PINK G | e → E | 1011 | Gd | — | Ae | bE | aligned | — |
| BLUE g | WHITE d | D → e | 0110 | — | bE | aD | — | — | — |
| BLUE g | WHITE B | b → A | 0110 | — | aD | bE | — | — | — |
| BLUE g | GREEN E | a → G | 0111 | — | bE | aD | Gd | aligned | — |
| BLUE g | PINK a | E → F | 1011 | aD | — | bE | BF | aligned | — |
| BLUE G | WHITE C | B → b | 0110 | — | Ae | BF | — | — | — |
| BLUE G | WHITE D | e → E | 0110 | — | BF | Ae | — | — | — |
| BLUE G | GREEN F | A → a | 0111 | — | BF | Ae | aD | aligned | — |
| BLUE G | PINK A | F → g | 1011 | Ae | — | BF | Cg | aligned | — |
| BLUE a | WHITE d | C → B | 0110 | — | bE | Cg | — | — | — |
| BLUE a | WHITE e | E → F | 0110 | — | Cg | bE | — | — | — |
| BLUE a | GREEN g | b → A | 0111 | — | Cg | bE | Ae | aligned | — |
| BLUE a | PINK b | g → G | 1011 | bE | — | Cg | dG | aligned | — |
| BLUE A | WHITE D | d → C | 0110 | — | BF | dG | — | — | — |
| BLUE A | WHITE E | F → g | 0110 | — | dG | BF | — | — | — |
| BLUE A | GREEN G | B → b | 0111 | — | dG | BF | bE | aligned | — |
| BLUE A | PINK B | G → a | 1011 | BF | — | dG | Da | aligned | — |
| BLUE b | WHITE e | D → d | 0110 | — | Cg | Da | — | — | — |
| BLUE b | WHITE F | g → G | 0110 | — | Da | Cg | — | — | — |
| BLUE b | GREEN a | C → B | 0111 | — | Da | Cg | BF | aligned | — |
| BLUE b | PINK C | a → A | 1011 | Cg | — | Da | eA | aligned | — |
| BLUE B | WHITE E | e → D | 0110 | — | dG | eA | — | — | — |
| BLUE B | WHITE g | G → a | 0110 | — | eA | dG | — | — | — |
| BLUE B | GREEN A | d → C | 0111 | — | eA | dG | Cg | aligned | — |
| BLUE B | PINK d | A → b | 1011 | dG | — | eA | Eb | aligned | — |

### From RED

| From | To | Swap | ID | Kept | Reversed | Removed | Added | Alignment | Regrouped |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| RED C | GREEN b | B → b | 1011 | dG | — | FB | bE | swapped | — |
| RED C | PINK D | d → D | 1011 | FB | — | dG | Da | aligned | — |
| RED d | GREEN B | C → B | 1011 | Da | — | gC | BF | swapped | — |
| RED d | PINK e | D → e | 1011 | gC | — | Da | eA | aligned | — |
| RED D | GREEN C | d → C | 1011 | eA | — | Gd | Cg | swapped | — |
| RED D | PINK E | e → E | 1011 | Gd | — | eA | Eb | aligned | — |
| RED e | GREEN d | D → d | 1011 | Eb | — | aD | dG | swapped | — |
| RED e | PINK F | E → F | 1011 | aD | — | Eb | FB | aligned | — |
| RED E | GREEN D | e → D | 1011 | FB | — | Ae | Da | swapped | — |
| RED E | PINK g | F → g | 1011 | Ae | — | FB | gC | aligned | — |
| RED F | GREEN e | E → e | 1011 | gC | — | bE | eA | swapped | — |
| RED F | PINK G | g → G | 1011 | bE | — | gC | Gd | aligned | — |
| RED g | GREEN E | F → E | 1011 | Gd | — | BF | Eb | swapped | — |
| RED g | PINK a | G → a | 1011 | BF | — | Gd | aD | aligned | — |
| RED G | GREEN F | g → F | 1011 | aD | — | Cg | FB | swapped | — |
| RED G | PINK A | a → A | 1011 | Cg | — | aD | Ae | aligned | — |
| RED a | GREEN g | G → g | 1011 | Ae | — | dG | gC | swapped | — |
| RED a | PINK b | A → b | 1011 | dG | — | Ae | bE | aligned | — |
| RED A | GREEN G | a → G | 1011 | bE | — | Da | Gd | swapped | — |
| RED A | PINK B | b → B | 1011 | Da | — | bE | BF | aligned | — |
| RED b | GREEN a | A → a | 1011 | BF | — | eA | aD | swapped | — |
| RED b | PINK C | B → C | 1011 | eA | — | BF | Cg | aligned | — |
| RED B | GREEN A | b → A | 1011 | Cg | — | Eb | Ae | swapped | — |
| RED B | PINK d | C → d | 1011 | Eb | — | Cg | dG | aligned | — |

### From GREEN

| From | To | Swap | ID | Kept | Reversed | Removed | Added | Alignment | Regrouped |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| GREEN C | WHITE C | g → F | 1010 | eA | — | Cg | — | — | — |
| GREEN C | BLUE D | e → E | 0111 | — | Cg | eA | Eb | aligned | — |
| GREEN C | RED D | C → d | 1011 | eA | — | Cg | Gd | swapped | — |
| GREEN C | PINK C | G → F | 2000 | Cg, eA | — | — | — | — | DgA, gAC, bDg |
| GREEN C | PINK A | b → B | 1100 | Cg | eA | — | — | — | — |
| GREEN d | WHITE d | G → g | 1010 | Eb | — | dG | — | — | — |
| GREEN d | BLUE e | E → F | 0111 | — | dG | Eb | FB | aligned | — |
| GREEN d | RED e | d → D | 1011 | Eb | — | dG | aD | swapped | — |
| GREEN d | PINK d | a → g | 2000 | dG, Eb | — | — | — | — | eGb, Gbd, BeG |
| GREEN d | PINK b | B → C | 1100 | dG | Eb | — | — | — | — |
| GREEN D | WHITE D | a → G | 1010 | FB | — | Da | — | — | — |
| GREEN D | BLUE E | F → g | 0111 | — | Da | FB | gC | aligned | — |
| GREEN D | RED E | D → e | 1011 | FB | — | Da | Ae | swapped | — |
| GREEN D | PINK D | A → G | 2000 | Da, FB | — | — | — | — | EaB, aBD, CEa |
| GREEN D | PINK B | C → d | 1100 | Da | FB | — | — | — | — |
| GREEN e | WHITE e | A → a | 1010 | gC | — | eA | — | — | — |
| GREEN e | BLUE F | g → G | 0111 | — | eA | gC | Gd | aligned | — |
| GREEN e | RED F | e → E | 1011 | gC | — | eA | bE | swapped | — |
| GREEN e | PINK C | d → D | 1100 | eA | gC | — | — | — | — |
| GREEN e | PINK e | b → a | 2000 | eA, gC | — | — | — | — | FAC, ACe, dFA |
| GREEN E | WHITE E | b → A | 1010 | Gd | — | Eb | — | — | — |
| GREEN E | BLUE g | G → a | 0111 | — | Eb | Gd | aD | aligned | — |
| GREEN E | RED g | E → F | 1011 | Gd | — | Eb | BF | swapped | — |
| GREEN E | PINK d | D → e | 1100 | Eb | Gd | — | — | — | — |
| GREEN E | PINK E | B → A | 2000 | Eb, Gd | — | — | — | — | gbd, bdE, Dgb |
| GREEN F | WHITE F | B → b | 1010 | aD | — | FB | — | — | — |
| GREEN F | BLUE G | a → A | 0111 | — | FB | aD | Ae | aligned | — |
| GREEN F | RED G | F → g | 1011 | aD | — | FB | Cg | swapped | — |
| GREEN F | PINK D | e → E | 1100 | FB | aD | — | — | — | — |
| GREEN F | PINK F | C → b | 2000 | FB, aD | — | — | — | — | GBD, BDF, eGB |
| GREEN g | WHITE g | C → B | 1010 | Ae | — | gC | — | — | — |
| GREEN g | BLUE a | A → b | 0111 | — | gC | Ae | bE | aligned | — |
| GREEN g | RED a | g → G | 1011 | Ae | — | gC | dG | swapped | — |
| GREEN g | PINK e | E → F | 1100 | gC | Ae | — | — | — | — |
| GREEN g | PINK g | d → B | 2000 | gC, Ae | — | — | — | — | aCe, Ceg, EaC |
| GREEN G | WHITE G | d → C | 1010 | bE | — | Gd | — | — | — |
| GREEN G | BLUE A | b → B | 0111 | — | Gd | bE | BF | aligned | — |
| GREEN G | RED A | G → a | 1011 | bE | — | Gd | Da | swapped | — |
| GREEN G | PINK E | F → g | 1100 | Gd | bE | — | — | — | — |
| GREEN G | PINK G | D → C | 2000 | Gd, bE | — | — | — | — | AdE, dEG, FAd |
| GREEN a | WHITE a | D → d | 1010 | BF | — | aD | — | — | — |
| GREEN a | BLUE b | B → C | 0111 | — | aD | BF | Cg | aligned | — |
| GREEN a | RED b | a → A | 1011 | BF | — | aD | eA | swapped | — |
| GREEN a | PINK F | g → G | 1100 | aD | BF | — | — | — | — |
| GREEN a | PINK a | e → d | 2000 | aD, BF | — | — | — | — | bDF, DFa, gbD |
| GREEN A | WHITE A | e → D | 1010 | Cg | — | Ae | — | — | — |
| GREEN A | BLUE B | C → d | 0111 | — | Ae | Cg | dG | aligned | — |
| GREEN A | RED B | A → b | 1011 | Cg | — | Ae | Eb | swapped | — |
| GREEN A | PINK g | G → a | 1100 | Ae | Cg | — | — | — | — |
| GREEN A | PINK A | E → D | 2000 | Ae, Cg | — | — | — | — | Beg, egA, GBe |
| GREEN b | WHITE b | E → e | 1010 | dG | — | bE | — | — | — |
| GREEN b | BLUE C | d → D | 0111 | — | bE | dG | Da | aligned | — |
| GREEN b | RED C | b → B | 1011 | dG | — | bE | FB | swapped | — |
| GREEN b | PINK G | a → A | 1100 | bE | dG | — | — | — | — |
| GREEN b | PINK b | F → e | 2000 | bE, dG | — | — | — | — | CEG, EGb, aCE |
| GREEN B | WHITE B | F → E | 1010 | Da | — | BF | — | — | — |
| GREEN B | BLUE d | D → e | 0111 | — | BF | Da | eA | aligned | — |
| GREEN B | RED d | B → C | 1011 | Da | — | BF | gC | swapped | — |
| GREEN B | PINK a | A → b | 1100 | BF | Da | — | — | — | — |
| GREEN B | PINK B | g → E | 2000 | BF, Da | — | — | — | — | dFa, FaB, AdF |

### From PINK

| From | To | Swap | ID | Kept | Reversed | Removed | Added | Alignment | Regrouped |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| PINK C | WHITE C | g → G | 1010 | eA | — | Cg | — | — | — |
| PINK C | BLUE b | A → a | 1011 | Cg | — | eA | Da | aligned | — |
| PINK C | RED b | C → B | 1011 | eA | — | Cg | BF | aligned | — |
| PINK C | GREEN C | F → G | 2000 | Cg, eA | — | — | — | — | Ceg, egb, gbD |
| PINK C | GREEN e | D → d | 1100 | eA | Cg | — | — | — | — |
| PINK d | WHITE d | G → a | 1010 | Eb | — | dG | — | — | — |
| PINK d | BLUE B | b → A | 1011 | dG | — | Eb | eA | aligned | — |
| PINK d | RED B | d → C | 1011 | Eb | — | dG | Cg | aligned | — |
| PINK d | GREEN d | g → a | 2000 | dG, Eb | — | — | — | — | dEG, EGB, GBe |
| PINK d | GREEN E | e → D | 1100 | Eb | dG | — | — | — | — |
| PINK D | WHITE D | a → A | 1010 | FB | — | Da | — | — | — |
| PINK D | BLUE C | B → b | 1011 | Da | — | FB | Eb | aligned | — |
| PINK D | RED C | D → d | 1011 | FB | — | Da | dG | aligned | — |
| PINK D | GREEN D | G → A | 2000 | Da, FB | — | — | — | — | DFa, FaC, aCE |
| PINK D | GREEN F | E → e | 1100 | FB | Da | — | — | — | — |
| PINK e | WHITE e | A → b | 1010 | gC | — | eA | — | — | — |
| PINK e | BLUE d | C → B | 1011 | eA | — | gC | FB | aligned | — |
| PINK e | RED d | e → D | 1011 | gC | — | eA | Da | aligned | — |
| PINK e | GREEN e | a → b | 2000 | eA, gC | — | — | — | — | egA, gAd, AdF |
| PINK e | GREEN g | F → E | 1100 | gC | eA | — | — | — | — |
| PINK E | WHITE E | b → B | 1010 | Gd | — | Eb | — | — | — |
| PINK E | BLUE D | d → C | 1011 | Eb | — | Gd | gC | aligned | — |
| PINK E | RED D | E → e | 1011 | Gd | — | Eb | eA | aligned | — |
| PINK E | GREEN E | A → B | 2000 | Eb, Gd | — | — | — | — | EGb, GbD, bDg |
| PINK E | GREEN G | g → F | 1100 | Gd | Eb | — | — | — | — |
| PINK F | WHITE F | B → C | 1010 | aD | — | FB | — | — | — |
| PINK F | BLUE e | D → d | 1011 | FB | — | aD | Gd | aligned | — |
| PINK F | RED e | F → E | 1011 | aD | — | FB | Eb | aligned | — |
| PINK F | GREEN F | b → C | 2000 | FB, aD | — | — | — | — | FaB, aBe, BeG |
| PINK F | GREEN a | G → g | 1100 | aD | FB | — | — | — | — |
| PINK g | WHITE g | C → d | 1010 | Ae | — | gC | — | — | — |
| PINK g | BLUE E | e → D | 1011 | gC | — | Ae | aD | aligned | — |
| PINK g | RED E | g → F | 1011 | Ae | — | gC | FB | aligned | — |
| PINK g | GREEN g | B → d | 2000 | gC, Ae | — | — | — | — | gAC, ACE, CEa |
| PINK g | GREEN A | a → G | 1100 | Ae | gC | — | — | — | — |
| PINK G | WHITE G | d → D | 1010 | bE | — | Gd | — | — | — |
| PINK G | BLUE F | E → e | 1011 | Gd | — | bE | Ae | aligned | — |
| PINK G | RED F | G → g | 1011 | bE | — | Gd | gC | aligned | — |
| PINK G | GREEN G | C → D | 2000 | Gd, bE | — | — | — | — | Gbd, bdF, dFA |
| PINK G | GREEN b | A → a | 1100 | bE | Gd | — | — | — | — |
| PINK a | WHITE a | D → e | 1010 | BF | — | aD | — | — | — |
| PINK a | BLUE g | F → E | 1011 | aD | — | BF | bE | aligned | — |
| PINK a | RED g | a → G | 1011 | BF | — | aD | Gd | aligned | — |
| PINK a | GREEN a | d → e | 2000 | aD, BF | — | — | — | — | aBD, BDg, Dgb |
| PINK a | GREEN B | b → A | 1100 | BF | aD | — | — | — | — |
| PINK A | WHITE A | e → E | 1010 | Cg | — | Ae | — | — | — |
| PINK A | BLUE G | g → F | 1011 | Ae | — | Cg | BF | aligned | — |
| PINK A | RED G | A → a | 1011 | Cg | — | Ae | aD | aligned | — |
| PINK A | GREEN C | B → b | 1100 | Cg | Ae | — | — | — | — |
| PINK A | GREEN A | D → E | 2000 | Ae, Cg | — | — | — | — | ACe, CeG, eGB |
| PINK b | WHITE b | E → F | 1010 | dG | — | bE | — | — | — |
| PINK b | BLUE a | G → g | 1011 | bE | — | dG | Cg | aligned | — |
| PINK b | RED a | b → A | 1011 | dG | — | bE | Ae | aligned | — |
| PINK b | GREEN d | C → B | 1100 | dG | bE | — | — | — | — |
| PINK b | GREEN b | e → F | 2000 | bE, dG | — | — | — | — | bdE, dEa, EaC |
| PINK B | WHITE B | F → g | 1010 | Da | — | BF | — | — | — |
| PINK B | BLUE A | a → G | 1011 | BF | — | Da | dG | aligned | — |
| PINK B | RED A | B → b | 1011 | Da | — | BF | bE | aligned | — |
| PINK B | GREEN D | d → C | 1100 | Da | BF | — | — | — | — |
| PINK B | GREEN B | E → g | 2000 | BF, Da | — | — | — | — | BDF, DFA, FAd |
