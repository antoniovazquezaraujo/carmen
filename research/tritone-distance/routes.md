# Exit routes at KEY 0

Higher scores mean greater modeled distance. Lowercase letters are flats. Each local step retains two pitches. A lone chord has no strictly improving local move. Parentheses give the first gain. Tied routes share a cell.

## WHITE

### Steepest local routes

| Start | Arithmetic | Geometric | Harmonic | Order −2 |
| --- | --- | --- | --- | --- |
| DFA | DFA | DFA | DFA | DFA |
| FAC | FAC → ACE (+5.000) | FAC → ACE (+5.000) | FAC → ACE (+5.000) | FAC → ACE (+5.000) |
| ACE | ACE | ACE | ACE | ACE |
| CEG | CEG → ACE (+2.000) | CEG → ACE (+2.000) | CEG → ACE (+2.000) | CEG → ACE (+2.000) |
| EGB | EGB → CEG → ACE (+2.000) | EGB → CEG → ACE (+2.000) | EGB → CEG → ACE (+2.000) | EGB → CEG → ACE (+2.000) |
| GBD | GBD → EGB → CEG → ACE (+2.000) | GBD → EGB → CEG → ACE (+2.000) | GBD → EGB → CEG → ACE (+2.000) | GBD → EGB → CEG → ACE (+2.000) |
| BDF | BDF → DFA (+5.000) | BDF → DFA (+5.000) | BDF → DFA (+5.000) | BDF → DFA (+5.000) |

### All destinations

Pareto lists every move that increases at least one pair distance without reducing any. A dash means no such move. Model columns give the best improving destination or stay.

| Start | Pareto | Arithmetic | Geometric | Harmonic | Order −2 |
| --- | --- | --- | --- | --- | --- |
| DFA | ACE, CEG | ACE | ACE | ACE | ACE |
| FAC | DFA, ACE, CEG, EGB | ACE | ACE | ACE | ACE |
| ACE | — | stay | stay | stay | stay |
| CEG | ACE | ACE | ACE | ACE | ACE |
| EGB | DFA, ACE, CEG | ACE | ACE | ACE | ACE |
| GBD | DFA, FAC, ACE, CEG, EGB | ACE | ACE | ACE | ACE |
| BDF | DFA, FAC, ACE, CEG, EGB, GBD | ACE | ACE | ACE | ACE |

### Changes for each move

Pair changes follow F–B. Scores are compared before rounding.

| Move | Shared | Pair changes | Arithmetic | Geometric | Harmonic | Order −2 |
| --- | --- | --- | --- | --- | --- | --- |
| DFA → FAC | 2 | -2 | -2.000 | -2.000 | -2.000 | -2.000 |
| DFA → ACE | 1 | 3 | 3.000 | 3.000 | 3.000 | 3.000 |
| DFA → CEG | 0 | 1 | 1.000 | 1.000 | 1.000 | 1.000 |
| DFA → EGB | 0 | -1 | -1.000 | -1.000 | -1.000 | -1.000 |
| DFA → GBD | 1 | -3 | -3.000 | -3.000 | -3.000 | -3.000 |
| DFA → BDF | 2 | -5 | -5.000 | -5.000 | -5.000 | -5.000 |
| FAC → DFA | 2 | 2 | 2.000 | 2.000 | 2.000 | 2.000 |
| FAC → ACE | 2 | 5 | 5.000 | 5.000 | 5.000 | 5.000 |
| FAC → CEG | 1 | 3 | 3.000 | 3.000 | 3.000 | 3.000 |
| FAC → EGB | 0 | 1 | 1.000 | 1.000 | 1.000 | 1.000 |
| FAC → GBD | 0 | -1 | -1.000 | -1.000 | -1.000 | -1.000 |
| FAC → BDF | 1 | -3 | -3.000 | -3.000 | -3.000 | -3.000 |
| ACE → DFA | 1 | -3 | -3.000 | -3.000 | -3.000 | -3.000 |
| ACE → FAC | 2 | -5 | -5.000 | -5.000 | -5.000 | -5.000 |
| ACE → CEG | 2 | -2 | -2.000 | -2.000 | -2.000 | -2.000 |
| ACE → EGB | 1 | -4 | -4.000 | -4.000 | -4.000 | -4.000 |
| ACE → GBD | 0 | -6 | -6.000 | -6.000 | -6.000 | -6.000 |
| ACE → BDF | 0 | -8 | -8.000 | -8.000 | -8.000 | -8.000 |
| CEG → DFA | 0 | -1 | -1.000 | -1.000 | -1.000 | -1.000 |
| CEG → FAC | 1 | -3 | -3.000 | -3.000 | -3.000 | -3.000 |
| CEG → ACE | 2 | 2 | 2.000 | 2.000 | 2.000 | 2.000 |
| CEG → EGB | 2 | -2 | -2.000 | -2.000 | -2.000 | -2.000 |
| CEG → GBD | 1 | -4 | -4.000 | -4.000 | -4.000 | -4.000 |
| CEG → BDF | 0 | -6 | -6.000 | -6.000 | -6.000 | -6.000 |
| EGB → DFA | 0 | 1 | 1.000 | 1.000 | 1.000 | 1.000 |
| EGB → FAC | 0 | -1 | -1.000 | -1.000 | -1.000 | -1.000 |
| EGB → ACE | 1 | 4 | 4.000 | 4.000 | 4.000 | 4.000 |
| EGB → CEG | 2 | 2 | 2.000 | 2.000 | 2.000 | 2.000 |
| EGB → GBD | 2 | -2 | -2.000 | -2.000 | -2.000 | -2.000 |
| EGB → BDF | 1 | -4 | -4.000 | -4.000 | -4.000 | -4.000 |
| GBD → DFA | 1 | 3 | 3.000 | 3.000 | 3.000 | 3.000 |
| GBD → FAC | 0 | 1 | 1.000 | 1.000 | 1.000 | 1.000 |
| GBD → ACE | 0 | 6 | 6.000 | 6.000 | 6.000 | 6.000 |
| GBD → CEG | 1 | 4 | 4.000 | 4.000 | 4.000 | 4.000 |
| GBD → EGB | 2 | 2 | 2.000 | 2.000 | 2.000 | 2.000 |
| GBD → BDF | 2 | -2 | -2.000 | -2.000 | -2.000 | -2.000 |
| BDF → DFA | 2 | 5 | 5.000 | 5.000 | 5.000 | 5.000 |
| BDF → FAC | 1 | 3 | 3.000 | 3.000 | 3.000 | 3.000 |
| BDF → ACE | 0 | 8 | 8.000 | 8.000 | 8.000 | 8.000 |
| BDF → CEG | 0 | 6 | 6.000 | 6.000 | 6.000 | 6.000 |
| BDF → EGB | 1 | 4 | 4.000 | 4.000 | 4.000 | 4.000 |
| BDF → GBD | 2 | 2 | 2.000 | 2.000 | 2.000 | 2.000 |

## BLUE

### Steepest local routes

| Start | Arithmetic | Geometric | Harmonic | Order −2 |
| --- | --- | --- | --- | --- |
| DgA | DgA | DgA | DgA | DgA → bDg → GbD (+0.180) |
| gAC | gAC → DgA (+2.000) | gAC → ACE (+2.481) | gAC → ACE (+3.262) | gAC → ACE (+3.699) |
| ACE | ACE | ACE | ACE | ACE |
| CEG | CEG → ACE (+2.000) | CEG → ACE (+2.009) | CEG → ACE (+2.017) | CEG → ACE (+2.025) |
| EGb | EGb → GbD (+1.500) | EGb → GbD (+3.011) | EGb → GbD (+4.133) | EGb → GbD (+4.677) |
| GbD | GbD | GbD | GbD | GbD |
| bDg | bDg → GbD (+2.000) | bDg → GbD (+2.006) | bDg → GbD (+2.012) | bDg → GbD (+2.018) |

### All destinations

Pareto lists every move that increases at least one pair distance without reducing any. A dash means no such move. Model columns give the best improving destination or stay.

| Start | Pareto | Arithmetic | Geometric | Harmonic | Order −2 |
| --- | --- | --- | --- | --- | --- |
| DgA | — | GbD | GbD | GbD | GbD |
| gAC | DgA | GbD | GbD | GbD | GbD |
| ACE | GbD | GbD | GbD | GbD | GbD |
| CEG | ACE, GbD, bDg | GbD | GbD | GbD | GbD |
| EGb | — | GbD | GbD | GbD | GbD |
| GbD | — | stay | stay | stay | stay |
| bDg | ACE, GbD | GbD | GbD | GbD | GbD |

### Changes for each move

Pair changes follow E–b, g–C. Scores are compared before rounding.

| Move | Shared | Pair changes | Arithmetic | Geometric | Harmonic | Order −2 |
| --- | --- | --- | --- | --- | --- | --- |
| DgA → gAC | 2 | -2, -2 | -2.000 | -2.325 | -2.514 | -2.508 |
| DgA → ACE | 1 | -4, 3 | -0.500 | 0.156 | 0.747 | 1.190 |
| DgA → CEG | 0 | -6, 1 | -2.500 | -1.852 | -1.270 | -0.835 |
| DgA → EGb | 0 | -8, 6 | -1.000 | -1.852 | -2.381 | -2.479 |
| DgA → GbD | 1 | -3, 4 | 0.500 | 1.159 | 1.752 | 2.198 |
| DgA → bDg | 2 | -5, 2 | -1.500 | -0.847 | -0.260 | 0.180 |
| gAC → DgA | 2 | 2, 2 | 2.000 | 2.325 | 2.514 | 2.508 |
| gAC → ACE | 2 | -2, 5 | 1.500 | 2.481 | 3.262 | 3.699 |
| gAC → CEG | 1 | -4, 3 | -0.500 | 0.472 | 1.244 | 1.673 |
| gAC → EGb | 0 | -6, 8 | 1.000 | 0.472 | 0.133 | 0.030 |
| gAC → GbD | 0 | -1, 6 | 2.500 | 3.483 | 4.267 | 4.706 |
| gAC → bDg | 1 | -3, 4 | 0.500 | 1.477 | 2.255 | 2.688 |
| ACE → DgA | 1 | 4, -3 | 0.500 | -0.156 | -0.747 | -1.190 |
| ACE → gAC | 2 | 2, -5 | -1.500 | -2.481 | -3.262 | -3.699 |
| ACE → CEG | 2 | -2, -2 | -2.000 | -2.009 | -2.017 | -2.025 |
| ACE → EGb | 1 | -4, 3 | -0.500 | -2.009 | -3.128 | -3.669 |
| ACE → GbD | 0 | 1, 1 | 1.000 | 1.003 | 1.005 | 1.008 |
| ACE → bDg | 0 | -1, -1 | -1.000 | -1.004 | -1.007 | -1.010 |
| CEG → DgA | 0 | 6, -1 | 2.500 | 1.852 | 1.270 | 0.835 |
| CEG → gAC | 1 | 4, -3 | 0.500 | -0.472 | -1.244 | -1.673 |
| CEG → ACE | 2 | 2, 2 | 2.000 | 2.009 | 2.017 | 2.025 |
| CEG → EGb | 2 | -2, 5 | 1.500 | 0.000 | -1.111 | -1.644 |
| CEG → GbD | 1 | 3, 3 | 3.000 | 3.011 | 3.022 | 3.033 |
| CEG → bDg | 0 | 1, 1 | 1.000 | 1.005 | 1.010 | 1.015 |
| EGb → DgA | 0 | 8, -6 | 1.000 | 1.852 | 2.381 | 2.479 |
| EGb → gAC | 0 | 6, -8 | -1.000 | -0.472 | -0.133 | -0.030 |
| EGb → ACE | 1 | 4, -3 | 0.500 | 2.009 | 3.128 | 3.669 |
| EGb → CEG | 2 | 2, -5 | -1.500 | 0.000 | 1.111 | 1.644 |
| EGb → GbD | 2 | 5, -2 | 1.500 | 3.011 | 4.133 | 4.677 |
| EGb → bDg | 1 | 3, -4 | -0.500 | 1.005 | 2.121 | 2.659 |
| GbD → DgA | 1 | 3, -4 | -0.500 | -1.159 | -1.752 | -2.198 |
| GbD → gAC | 0 | 1, -6 | -2.500 | -3.483 | -4.267 | -4.706 |
| GbD → ACE | 0 | -1, -1 | -1.000 | -1.003 | -1.005 | -1.008 |
| GbD → CEG | 1 | -3, -3 | -3.000 | -3.011 | -3.022 | -3.033 |
| GbD → EGb | 2 | -5, 2 | -1.500 | -3.011 | -4.133 | -4.677 |
| GbD → bDg | 2 | -2, -2 | -2.000 | -2.006 | -2.012 | -2.018 |
| bDg → DgA | 2 | 5, -2 | 1.500 | 0.847 | 0.260 | -0.180 |
| bDg → gAC | 1 | 3, -4 | -0.500 | -1.477 | -2.255 | -2.688 |
| bDg → ACE | 0 | 1, 1 | 1.000 | 1.004 | 1.007 | 1.010 |
| bDg → CEG | 0 | -1, -1 | -1.000 | -1.005 | -1.010 | -1.015 |
| bDg → EGb | 1 | -3, 4 | 0.500 | -1.005 | -2.121 | -2.659 |
| bDg → GbD | 2 | 2, 2 | 2.000 | 2.006 | 2.012 | 2.018 |

## GREEN

### Steepest local routes

| Start | Arithmetic | Geometric | Harmonic | Order −2 |
| --- | --- | --- | --- | --- |
| DFA | DFA → FAC → ACE (+1.500) | DFA → FAC → ACE (+1.155) | DFA → FAC → ACE (+0.833) | DFA → FAC → ACE (+0.571) |
| FAC | FAC → ACE (+1.500) | FAC → ACE (+1.873) | FAC → ACE (+2.222) | FAC → ACE (+2.510) |
| ACE | ACE | ACE | ACE | ACE |
| CEa | CEa → ACE (+2.000) | CEa → ACE (+2.016) | CEa → ACE (+2.032) | CEa → ACE (+2.046) |
| EaB | EaB → CEa → ACE (+2.000) | EaB → CEa → ACE (+2.029) | EaB → CEa → ACE (+2.057) | EaB → CEa → ACE (+2.081) |
| aBD | aBD → EaB → CEa → ACE (+2.000) | aBD → EaB → CEa → ACE (+2.071) | aBD → EaB → CEa → ACE (+2.133) | aBD → EaB → CEa → ACE (+2.177) |
| BDF | BDF → DFA → FAC → ACE (+1.500) | BDF → DFA → FAC → ACE (+2.174) | BDF → DFA → FAC → ACE (+2.722) | BDF → DFA → FAC → ACE (+3.034) |

### All destinations

Pareto lists every move that increases at least one pair distance without reducing any. A dash means no such move. Model columns give the best improving destination or stay.

| Start | Pareto | Arithmetic | Geometric | Harmonic | Order −2 |
| --- | --- | --- | --- | --- | --- |
| DFA | ACE, CEa | ACE | ACE | ACE | ACE |
| FAC | — | ACE | ACE | ACE | ACE |
| ACE | — | stay | stay | stay | stay |
| CEa | ACE | ACE | ACE | ACE | ACE |
| EaB | DFA, ACE, CEa | ACE | ACE | ACE | ACE |
| aBD | DFA, FAC, ACE, CEa, EaB | ACE | ACE | ACE | ACE |
| BDF | FAC, ACE | ACE | ACE | ACE | ACE |

### Changes for each move

Pair changes follow D–a, F–B. Scores are compared before rounding.

| Move | Shared | Pair changes | Arithmetic | Geometric | Harmonic | Order −2 |
| --- | --- | --- | --- | --- | --- | --- |
| DFA → FAC | 2 | 5, -2 | 1.500 | 1.155 | 0.833 | 0.571 |
| DFA → ACE | 1 | 3, 3 | 3.000 | 3.028 | 3.056 | 3.081 |
| DFA → CEa | 0 | 1, 1 | 1.000 | 1.012 | 1.024 | 1.034 |
| DFA → EaB | 0 | -1, -1 | -1.000 | -1.017 | -1.033 | -1.047 |
| DFA → aBD | 1 | -3, -3 | -3.000 | -3.088 | -3.167 | -3.224 |
| DFA → BDF | 2 | 2, -5 | -1.500 | -2.174 | -2.722 | -3.034 |
| FAC → DFA | 2 | -5, 2 | -1.500 | -1.155 | -0.833 | -0.571 |
| FAC → ACE | 2 | -2, 5 | 1.500 | 1.873 | 2.222 | 2.510 |
| FAC → CEa | 1 | -4, 3 | -0.500 | -0.143 | 0.190 | 0.464 |
| FAC → EaB | 0 | -6, 1 | -2.500 | -2.172 | -1.867 | -1.618 |
| FAC → aBD | 0 | -8, -1 | -4.500 | -4.243 | -4.000 | -3.795 |
| FAC → BDF | 1 | -3, -3 | -3.000 | -3.329 | -3.556 | -3.605 |
| ACE → DFA | 1 | -3, -3 | -3.000 | -3.028 | -3.056 | -3.081 |
| ACE → FAC | 2 | 2, -5 | -1.500 | -1.873 | -2.222 | -2.510 |
| ACE → CEa | 2 | -2, -2 | -2.000 | -2.016 | -2.032 | -2.046 |
| ACE → EaB | 1 | -4, -4 | -4.000 | -4.045 | -4.089 | -4.128 |
| ACE → aBD | 0 | -6, -6 | -6.000 | -6.116 | -6.222 | -6.305 |
| ACE → BDF | 0 | -1, -8 | -4.500 | -5.203 | -5.778 | -6.115 |
| CEa → DFA | 0 | -1, -1 | -1.000 | -1.012 | -1.024 | -1.034 |
| CEa → FAC | 1 | 4, -3 | 0.500 | 0.143 | -0.190 | -0.464 |
| CEa → ACE | 2 | 2, 2 | 2.000 | 2.016 | 2.032 | 2.046 |
| CEa → EaB | 2 | -2, -2 | -2.000 | -2.029 | -2.057 | -2.081 |
| CEa → aBD | 1 | -4, -4 | -4.000 | -4.100 | -4.190 | -4.258 |
| CEa → BDF | 0 | 1, -6 | -2.500 | -3.187 | -3.746 | -4.069 |
| EaB → DFA | 0 | 1, 1 | 1.000 | 1.017 | 1.033 | 1.047 |
| EaB → FAC | 0 | 6, -1 | 2.500 | 2.172 | 1.867 | 1.618 |
| EaB → ACE | 1 | 4, 4 | 4.000 | 4.045 | 4.089 | 4.128 |
| EaB → CEa | 2 | 2, 2 | 2.000 | 2.029 | 2.057 | 2.081 |
| EaB → aBD | 2 | -2, -2 | -2.000 | -2.071 | -2.133 | -2.177 |
| EaB → BDF | 1 | 3, -4 | -0.500 | -1.157 | -1.689 | -1.987 |
| aBD → DFA | 1 | 3, 3 | 3.000 | 3.088 | 3.167 | 3.224 |
| aBD → FAC | 0 | 8, 1 | 4.500 | 4.243 | 4.000 | 3.795 |
| aBD → ACE | 0 | 6, 6 | 6.000 | 6.116 | 6.222 | 6.305 |
| aBD → CEa | 1 | 4, 4 | 4.000 | 4.100 | 4.190 | 4.258 |
| aBD → EaB | 2 | 2, 2 | 2.000 | 2.071 | 2.133 | 2.177 |
| aBD → BDF | 2 | 5, -2 | 1.500 | 0.913 | 0.444 | 0.190 |
| BDF → DFA | 2 | -2, 5 | 1.500 | 2.174 | 2.722 | 3.034 |
| BDF → FAC | 1 | 3, 3 | 3.000 | 3.329 | 3.556 | 3.605 |
| BDF → ACE | 0 | 1, 8 | 4.500 | 5.203 | 5.778 | 6.115 |
| BDF → CEa | 0 | -1, 6 | 2.500 | 3.187 | 3.746 | 4.069 |
| BDF → EaB | 1 | -3, 4 | 0.500 | 1.157 | 1.689 | 1.987 |
| BDF → aBD | 2 | -5, 2 | -1.500 | -0.913 | -0.444 | -0.190 |

## PINK

### Steepest local routes

| Start | Arithmetic | Geometric | Harmonic | Order −2 |
| --- | --- | --- | --- | --- |
| DFa | DFa → FaC → aCE → CEG (+1.500) | DFa → FaC → aCE → CEG (+2.174) | DFa → FaC → aCE → CEG (+2.722) | DFa → FaC → aCE → CEG (+3.034) |
| FaC | FaC → aCE → CEG (+1.500) | FaC → aCE → CEG (+1.155) | FaC → aCE → CEG (+0.833) | FaC → aCE → CEG (+0.571) |
| aCE | aCE → CEG (+1.500) | aCE → CEG (+1.873) | aCE → CEG (+2.222) | aCE → CEG (+2.510) |
| CEG | CEG | CEG | CEG | CEG |
| EGB | EGB → CEG (+2.000) | EGB → CEG (+2.016) | EGB → CEG (+2.032) | EGB → CEG (+2.046) |
| GBD | GBD → EGB → CEG (+2.000) | GBD → EGB → CEG (+2.029) | GBD → EGB → CEG (+2.057) | GBD → EGB → CEG (+2.081) |
| BDF | BDF → GBD → EGB → CEG (+2.000) | BDF → GBD → EGB → CEG (+2.071) | BDF → GBD → EGB → CEG (+2.133) | BDF → GBD → EGB → CEG (+2.177) |

### All destinations

Pareto lists every move that increases at least one pair distance without reducing any. A dash means no such move. Model columns give the best improving destination or stay.

| Start | Pareto | Arithmetic | Geometric | Harmonic | Order −2 |
| --- | --- | --- | --- | --- | --- |
| DFa | aCE, CEG | CEG | CEG | CEG | CEG |
| FaC | CEG, EGB | CEG | CEG | CEG | CEG |
| aCE | — | CEG | CEG | CEG | CEG |
| CEG | — | stay | stay | stay | stay |
| EGB | CEG | CEG | CEG | CEG | CEG |
| GBD | FaC, CEG, EGB | CEG | CEG | CEG | CEG |
| BDF | FaC, aCE, CEG, EGB, GBD | CEG | CEG | CEG | CEG |

### Changes for each move

Pair changes follow D–a, F–B. Scores are compared before rounding.

| Move | Shared | Pair changes | Arithmetic | Geometric | Harmonic | Order −2 |
| --- | --- | --- | --- | --- | --- | --- |
| DFa → FaC | 2 | 5, -2 | 1.500 | 2.174 | 2.722 | 3.034 |
| DFa → aCE | 1 | 3, 3 | 3.000 | 3.329 | 3.556 | 3.605 |
| DFa → CEG | 0 | 8, 1 | 4.500 | 5.203 | 5.778 | 6.115 |
| DFa → EGB | 0 | 6, -1 | 2.500 | 3.187 | 3.746 | 4.069 |
| DFa → GBD | 1 | 4, -3 | 0.500 | 1.157 | 1.689 | 1.987 |
| DFa → BDF | 2 | 2, -5 | -1.500 | -0.913 | -0.444 | -0.190 |
| FaC → DFa | 2 | -5, 2 | -1.500 | -2.174 | -2.722 | -3.034 |
| FaC → aCE | 2 | -2, 5 | 1.500 | 1.155 | 0.833 | 0.571 |
| FaC → CEG | 1 | 3, 3 | 3.000 | 3.028 | 3.056 | 3.081 |
| FaC → EGB | 0 | 1, 1 | 1.000 | 1.012 | 1.024 | 1.034 |
| FaC → GBD | 0 | -1, -1 | -1.000 | -1.017 | -1.033 | -1.047 |
| FaC → BDF | 1 | -3, -3 | -3.000 | -3.088 | -3.167 | -3.224 |
| aCE → DFa | 1 | -3, -3 | -3.000 | -3.329 | -3.556 | -3.605 |
| aCE → FaC | 2 | 2, -5 | -1.500 | -1.155 | -0.833 | -0.571 |
| aCE → CEG | 2 | 5, -2 | 1.500 | 1.873 | 2.222 | 2.510 |
| aCE → EGB | 1 | 3, -4 | -0.500 | -0.143 | 0.190 | 0.464 |
| aCE → GBD | 0 | 1, -6 | -2.500 | -2.172 | -1.867 | -1.618 |
| aCE → BDF | 0 | -1, -8 | -4.500 | -4.243 | -4.000 | -3.795 |
| CEG → DFa | 0 | -8, -1 | -4.500 | -5.203 | -5.778 | -6.115 |
| CEG → FaC | 1 | -3, -3 | -3.000 | -3.028 | -3.056 | -3.081 |
| CEG → aCE | 2 | -5, 2 | -1.500 | -1.873 | -2.222 | -2.510 |
| CEG → EGB | 2 | -2, -2 | -2.000 | -2.016 | -2.032 | -2.046 |
| CEG → GBD | 1 | -4, -4 | -4.000 | -4.045 | -4.089 | -4.128 |
| CEG → BDF | 0 | -6, -6 | -6.000 | -6.116 | -6.222 | -6.305 |
| EGB → DFa | 0 | -6, 1 | -2.500 | -3.187 | -3.746 | -4.069 |
| EGB → FaC | 0 | -1, -1 | -1.000 | -1.012 | -1.024 | -1.034 |
| EGB → aCE | 1 | -3, 4 | 0.500 | 0.143 | -0.190 | -0.464 |
| EGB → CEG | 2 | 2, 2 | 2.000 | 2.016 | 2.032 | 2.046 |
| EGB → GBD | 2 | -2, -2 | -2.000 | -2.029 | -2.057 | -2.081 |
| EGB → BDF | 1 | -4, -4 | -4.000 | -4.100 | -4.190 | -4.258 |
| GBD → DFa | 1 | -4, 3 | -0.500 | -1.157 | -1.689 | -1.987 |
| GBD → FaC | 0 | 1, 1 | 1.000 | 1.017 | 1.033 | 1.047 |
| GBD → aCE | 0 | -1, 6 | 2.500 | 2.172 | 1.867 | 1.618 |
| GBD → CEG | 1 | 4, 4 | 4.000 | 4.045 | 4.089 | 4.128 |
| GBD → EGB | 2 | 2, 2 | 2.000 | 2.029 | 2.057 | 2.081 |
| GBD → BDF | 2 | -2, -2 | -2.000 | -2.071 | -2.133 | -2.177 |
| BDF → DFa | 2 | -2, 5 | 1.500 | 0.913 | 0.444 | 0.190 |
| BDF → FaC | 1 | 3, 3 | 3.000 | 3.088 | 3.167 | 3.224 |
| BDF → aCE | 0 | 1, 8 | 4.500 | 4.243 | 4.000 | 3.795 |
| BDF → CEG | 0 | 6, 6 | 6.000 | 6.116 | 6.222 | 6.305 |
| BDF → EGB | 1 | 4, 4 | 4.000 | 4.100 | 4.190 | 4.258 |
| BDF → GBD | 2 | 2, 2 | 2.000 | 2.071 | 2.133 | 2.177 |

## RED

### Steepest local routes

| Start | Arithmetic | Geometric | Harmonic | Order −2 |
| --- | --- | --- | --- | --- |
| DgA | DgA → bDg (+2.000) | DgA → bDg (+2.016) | DgA → bDg (+2.032) | DgA → bDg (+2.046) |
| gAd | gAd → DgA → bDg (+2.000) | gAd → DgA → bDg (+2.029) | gAd → DgA → bDg (+2.057) | gAd → DgA → bDg (+2.081) |
| Ade | Ade → gAd → DgA → bDg (+2.000) | Ade → gAd → DgA → bDg (+2.071) | Ade → gAd → DgA → bDg (+2.133) | Ade → gAd → DgA → bDg (+2.177) |
| deG | deG → eGb → GbD → bDg (+1.500) | deG → eGb → GbD → bDg (+2.174) | deG → eGb → GbD → bDg (+2.722) | deG → eGb → GbD → bDg (+3.034) |
| eGb | eGb → GbD → bDg (+1.500) | eGb → GbD → bDg (+1.155) | eGb → GbD → bDg (+0.833) | eGb → GbD → bDg (+0.571) |
| GbD | GbD → bDg (+1.500) | GbD → bDg (+1.873) | GbD → bDg (+2.222) | GbD → bDg (+2.510) |
| bDg | bDg | bDg | bDg | bDg |

### All destinations

Pareto lists every move that increases at least one pair distance without reducing any. A dash means no such move. Model columns give the best improving destination or stay.

| Start | Pareto | Arithmetic | Geometric | Harmonic | Order −2 |
| --- | --- | --- | --- | --- | --- |
| DgA | bDg | bDg | bDg | bDg | bDg |
| gAd | DgA, eGb, bDg | bDg | bDg | bDg | bDg |
| Ade | DgA, gAd, eGb, GbD, bDg | bDg | bDg | bDg | bDg |
| deG | GbD, bDg | bDg | bDg | bDg | bDg |
| eGb | DgA, bDg | bDg | bDg | bDg | bDg |
| GbD | — | bDg | bDg | bDg | bDg |
| bDg | — | stay | stay | stay | stay |

### Changes for each move

Pair changes follow e–A, G–d. Scores are compared before rounding.

| Move | Shared | Pair changes | Arithmetic | Geometric | Harmonic | Order −2 |
| --- | --- | --- | --- | --- | --- | --- |
| DgA → gAd | 2 | -2, -2 | -2.000 | -2.029 | -2.057 | -2.081 |
| DgA → Ade | 1 | -4, -4 | -4.000 | -4.100 | -4.190 | -4.258 |
| DgA → deG | 0 | 1, -6 | -2.500 | -3.187 | -3.746 | -4.069 |
| DgA → eGb | 0 | -1, -1 | -1.000 | -1.012 | -1.024 | -1.034 |
| DgA → GbD | 1 | 4, -3 | 0.500 | 0.143 | -0.190 | -0.464 |
| DgA → bDg | 2 | 2, 2 | 2.000 | 2.016 | 2.032 | 2.046 |
| gAd → DgA | 2 | 2, 2 | 2.000 | 2.029 | 2.057 | 2.081 |
| gAd → Ade | 2 | -2, -2 | -2.000 | -2.071 | -2.133 | -2.177 |
| gAd → deG | 1 | 3, -4 | -0.500 | -1.157 | -1.689 | -1.987 |
| gAd → eGb | 0 | 1, 1 | 1.000 | 1.017 | 1.033 | 1.047 |
| gAd → GbD | 0 | 6, -1 | 2.500 | 2.172 | 1.867 | 1.618 |
| gAd → bDg | 1 | 4, 4 | 4.000 | 4.045 | 4.089 | 4.128 |
| Ade → DgA | 1 | 4, 4 | 4.000 | 4.100 | 4.190 | 4.258 |
| Ade → gAd | 2 | 2, 2 | 2.000 | 2.071 | 2.133 | 2.177 |
| Ade → deG | 2 | 5, -2 | 1.500 | 0.913 | 0.444 | 0.190 |
| Ade → eGb | 1 | 3, 3 | 3.000 | 3.088 | 3.167 | 3.224 |
| Ade → GbD | 0 | 8, 1 | 4.500 | 4.243 | 4.000 | 3.795 |
| Ade → bDg | 0 | 6, 6 | 6.000 | 6.116 | 6.222 | 6.305 |
| deG → DgA | 0 | -1, 6 | 2.500 | 3.187 | 3.746 | 4.069 |
| deG → gAd | 1 | -3, 4 | 0.500 | 1.157 | 1.689 | 1.987 |
| deG → Ade | 2 | -5, 2 | -1.500 | -0.913 | -0.444 | -0.190 |
| deG → eGb | 2 | -2, 5 | 1.500 | 2.174 | 2.722 | 3.034 |
| deG → GbD | 1 | 3, 3 | 3.000 | 3.329 | 3.556 | 3.605 |
| deG → bDg | 0 | 1, 8 | 4.500 | 5.203 | 5.778 | 6.115 |
| eGb → DgA | 0 | 1, 1 | 1.000 | 1.012 | 1.024 | 1.034 |
| eGb → gAd | 0 | -1, -1 | -1.000 | -1.017 | -1.033 | -1.047 |
| eGb → Ade | 1 | -3, -3 | -3.000 | -3.088 | -3.167 | -3.224 |
| eGb → deG | 2 | 2, -5 | -1.500 | -2.174 | -2.722 | -3.034 |
| eGb → GbD | 2 | 5, -2 | 1.500 | 1.155 | 0.833 | 0.571 |
| eGb → bDg | 1 | 3, 3 | 3.000 | 3.028 | 3.056 | 3.081 |
| GbD → DgA | 1 | -4, 3 | -0.500 | -0.143 | 0.190 | 0.464 |
| GbD → gAd | 0 | -6, 1 | -2.500 | -2.172 | -1.867 | -1.618 |
| GbD → Ade | 0 | -8, -1 | -4.500 | -4.243 | -4.000 | -3.795 |
| GbD → deG | 1 | -3, -3 | -3.000 | -3.329 | -3.556 | -3.605 |
| GbD → eGb | 2 | -5, 2 | -1.500 | -1.155 | -0.833 | -0.571 |
| GbD → bDg | 2 | -2, 5 | 1.500 | 1.873 | 2.222 | 2.510 |
| bDg → DgA | 2 | -2, -2 | -2.000 | -2.016 | -2.032 | -2.046 |
| bDg → gAd | 1 | -4, -4 | -4.000 | -4.045 | -4.089 | -4.128 |
| bDg → Ade | 0 | -6, -6 | -6.000 | -6.116 | -6.222 | -6.305 |
| bDg → deG | 0 | -1, -8 | -4.500 | -5.203 | -5.778 | -6.115 |
| bDg → eGb | 1 | -3, -3 | -3.000 | -3.028 | -3.056 | -3.081 |
| bDg → GbD | 2 | 2, -5 | -1.500 | -1.873 | -2.222 | -2.510 |
