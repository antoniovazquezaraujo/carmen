# Single-note modulation atlas

Centers are pitch names. Lowercase letters are flats. KEY 0 is D. Every edge exchanges one pitch class. Parentheses show the departing and incoming pitches.

## Neighbors by family

All centers transpose the following examples.

| Origin | Exits | Destinations and swaps |
| --- | --- | --- |
| WHITE D | 6 | WHITE G (B → b) · WHITE A (F → g) · BLUE G (E → e) · BLUE A (C → d) · GREEN D (G → a) · PINK D (A → a) |
| BLUE D | 4 | WHITE G (g → F) · WHITE A (b → B) · GREEN C (E → e) · PINK E (C → d) |
| RED D | 2 | GREEN C (d → C) · PINK E (e → E) |
| GREEN D | 5 | WHITE D (a → G) · BLUE E (F → g) · RED E (D → e) · PINK D (A → G) · PINK B (C → d) |
| PINK D | 5 | WHITE D (a → A) · BLUE C (B → b) · RED C (D → d) · GREEN D (G → A) · GREEN F (E → e) |

## Connectivity

Each component size counts compatible scales reachable from each other. Distances count unordered pairs. A dash in the constraint column allows every scale.

| Constraint | Swap | Components | Edges | 1 | 2 | 3 | 4 | 5 | 6 | Disconnected |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| — | Any | 60 | 132 | 132 | 324 | 528 | 552 | 228 | 6 | 0 |
| — | Semitone | 60 | 120 | 120 | 264 | 408 | 444 | 372 | 162 | 0 |
| F and B | Any | 18 | 24 | 24 | 38 | 40 | 32 | 17 | 2 | 0 |
| F and B | Semitone | 9 + 9 | 20 | 20 | 24 | 20 | 8 | 0 | 0 | 81 |
| F → B | Any | 8 + 1 | 8 | 8 | 9 | 6 | 4 | 1 | 0 | 8 |
| F → B | Semitone | 6 + 2 + 1 | 6 | 6 | 5 | 3 | 2 | 0 | 0 | 20 |
| CeG | Any | 11 | 14 | 14 | 17 | 12 | 7 | 4 | 1 | 0 |
| CeG | Semitone | 11 | 14 | 14 | 17 | 12 | 7 | 4 | 1 | 0 |
| ACE | Any | 11 | 14 | 14 | 17 | 12 | 7 | 4 | 1 | 0 |
| ACE | Semitone | 11 | 14 | 14 | 17 | 12 | 7 | 4 | 1 | 0 |
| BDF | Any | 7 | 9 | 9 | 9 | 3 | 0 | 0 | 0 | 0 |
| BDF | Semitone | 7 | 8 | 8 | 8 | 4 | 1 | 0 | 0 | 0 |
| CEG | Any | 11 | 14 | 14 | 17 | 12 | 7 | 4 | 1 | 0 |
| CEG | Semitone | 11 | 14 | 14 | 17 | 12 | 7 | 4 | 1 | 0 |
| Ceg | Any | 7 | 9 | 9 | 9 | 3 | 0 | 0 | 0 | 0 |
| Ceg | Semitone | 7 | 8 | 8 | 8 | 4 | 1 | 0 | 0 | 0 |
| CEa | Any | 4 | 4 | 4 | 2 | 0 | 0 | 0 | 0 | 0 |
| CEa | Semitone | 4 | 4 | 4 | 2 | 0 | 0 | 0 | 0 | 0 |
| CDg | Any | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| CDg | Semitone | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| CEg | Any | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| CEg | Semitone | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

## Keeping F → B

Dashed edges exchange pitches two semitones apart. All edges work in either direction.

```mermaid
graph LR
  n2["WHITE D"]
  n15["BLUE e"]
  n24["RED C"]
  n28["RED E"]
  n38["GREEN D"]
  n41["GREEN F"]
  n50["PINK D"]
  n53["PINK F"]
  n13["BLUE d"]
  n2 --- n38
  n2 --- n50
  n15 --- n53
  n24 --- n50
  n28 --- n38
  n38 -.- n50
  n41 --- n50
  n41 -.- n53
```

## Distances from WHITE D

Columns give the target center. Zero denotes the starting node.

| Family | C | d | D | e | E | F | g | G | a | A | b | B |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| WHITE | 2 | 5 | 0 | 5 | 2 | 3 | 4 | 1 | 5 | 1 | 4 | 3 |
| BLUE | 2 | 4 | 2 | 4 | 2 | 3 | 4 | 1 | 5 | 1 | 4 | 3 |
| RED | 2 | 4 | 4 | 4 | 2 | 3 | 4 | 3 | 5 | 3 | 4 | 3 |
| GREEN | 3 | 5 | 1 | 4 | 3 | 2 | 4 | 2 | 4 | 2 | 3 | 3 |
| PINK | 3 | 4 | 1 | 5 | 3 | 3 | 3 | 2 | 4 | 2 | 4 | 2 |

## Shortest routes from WHITE D

### RED E with F → B and ACE

- WHITE D — (G → a) → GREEN D — (D → e) → RED E

### RED C with F → B and CEG

- WHITE D — (A → a) → PINK D — (D → d) → RED C

### BLUE e with F → B

- WHITE D — (A → a) → PINK D — (E → e) → GREEN F — (C → b) → PINK F — (D → d) → BLUE e

### BLUE d with F and B in either order

- WHITE D — (C → d) → BLUE A — (G → a) → PINK B — (E → g) → GREEN B — (D → e) → BLUE d
- WHITE D — (G → a) → GREEN D — (C → d) → PINK B — (E → g) → GREEN B — (D → e) → BLUE d
