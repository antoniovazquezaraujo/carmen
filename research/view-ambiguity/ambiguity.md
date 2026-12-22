# Which parent scales are still possible?

Start with an exact compact view. Add distinct pitches in any order and keep only parents containing them all.
Views with identical pitches share a section. D represents offset 0. Lowercase means flat.
Each P groups origins with the same full pitch set, regardless of KEY, degree order or orientation.
Counts measure structural possibilities, not listener expectations.

To compare two parents, look for a pitch in only one of their Missing columns.
Examples show one shortest identification per parent and one longest addition keeping at least two parents.
Already unique means no additions needed. Impossible means pitches alone cannot isolate that parent.

## WHITE UU

Starting pitches **D F G A C**

| Add | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| Start | 4 | 4 | P1, P2, P3, P4 |
| e | 2 | 2 | P2, P4 |
| E | 2 | 2 | P1, P3 |
| g | 0 | 0 | None |
| a | 0 | 0 | None |
| b | 2 | 2 | P2, P3 |
| B | 2 | 2 | P1, P4 |
| d | 0 | 0 | None |

Longest ambiguous addition — B

| Parent | Missing | Shortest identification | Origins (family KEY code) |
|---|---|---|---|
| P1 | E B | E B | WHITE 0 UU |
| P2 | e b | e b | WHITE 10 DD |
| P3 | b E | E b | WHITE 5 DU |
| P4 | B e | e B | BLUE 5 UD |

### Further additions

Only compatible combinations appear below. An absent combination rules out every starting parent.

| Added together | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| e b | 1 | 1 | P2 |
| e B | 1 | 1 | P4 |
| E b | 1 | 1 | P3 |
| E B | 1 | 1 | P1 |

## WHITE DD

Starting pitches **D E G A B**

| Add | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| Start | 4 | 4 | P1, P2, P3, P4 |
| e | 0 | 0 | None |
| F | 2 | 2 | P2, P4 |
| g | 2 | 2 | P1, P3 |
| a | 0 | 0 | None |
| b | 0 | 0 | None |
| C | 2 | 2 | P2, P3 |
| d | 2 | 2 | P1, P4 |

Longest ambiguous addition — d

| Parent | Missing | Shortest identification | Origins (family KEY code) |
|---|---|---|---|
| P1 | g d | g d | WHITE 2 UU |
| P2 | F C | F C | WHITE 0 DD |
| P3 | C g | g C | WHITE 7 DU |
| P4 | d F | F d | BLUE 7 UD |

### Further additions

Only compatible combinations appear below. An absent combination rules out every starting parent.

| Added together | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| F C | 1 | 1 | P2 |
| F d | 1 | 1 | P4 |
| g C | 1 | 1 | P3 |
| g d | 1 | 1 | P1 |

## WHITE DU / BLUE UD

Starting pitches **D E G A C**

| Add | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| Start | 4 | 4 | P1, P2, P3, P4 |
| e | 0 | 0 | None |
| F | 2 | 2 | P2, P3 |
| g | 2 | 2 | P1, P4 |
| a | 0 | 0 | None |
| b | 2 | 2 | P2, P4 |
| B | 2 | 2 | P1, P3 |
| d | 0 | 0 | None |

Longest ambiguous addition — B

| Parent | Missing | Shortest identification | Origins (family KEY code) |
|---|---|---|---|
| P1 | B g | g B | WHITE 7 UU |
| P2 | b F | F b | WHITE 5 DD |
| P3 | F B | F B | WHITE 0 DU |
| P4 | g b | g b | BLUE 0 UD |

### Further additions

Only compatible combinations appear below. An absent combination rules out every starting parent.

| Added together | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| F b | 1 | 1 | P2 |
| F B | 1 | 1 | P3 |
| g b | 1 | 1 | P4 |
| g B | 1 | 1 | P1 |

## WHITE UD

Starting pitches **D F G A B**

| Add | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| Start | 3 | 3 | P1, P2, P3 |
| e | 1 | 1 | P3 |
| E | 2 | 2 | P1, P2 |
| g | 0 | 0 | None |
| a | 0 | 0 | None |
| b | 0 | 0 | None |
| C | 2 | 2 | P1, P3 |
| d | 1 | 1 | P2 |

Longest ambiguous addition — C

| Parent | Missing | Shortest identification | Origins (family KEY code) |
|---|---|---|---|
| P1 | E C | E C | WHITE 0 UD |
| P2 | d E | d | BLUE 7 UU |
| P3 | C e | e | BLUE 5 DD |

### Further additions

Only compatible combinations appear below. An absent combination rules out every starting parent.

| Added together | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| e C | 1 | 1 | P3 |
| E C | 1 | 1 | P1 |
| E d | 1 | 1 | P2 |

## BLUE UU

Starting pitches **D E G b C**

| Add | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| Start | 3 | 3 | P1, P2, P3 |
| e | 0 | 0 | None |
| F | 2 | 2 | P1, P3 |
| g | 1 | 1 | P2 |
| a | 1 | 1 | P3 |
| A | 2 | 2 | P1, P2 |
| B | 0 | 0 | None |
| d | 0 | 0 | None |

Longest ambiguous addition — A

| Parent | Missing | Shortest identification | Origins (family KEY code) |
|---|---|---|---|
| P1 | A F | F A | WHITE 5 UD |
| P2 | g A | g | BLUE 0 UU |
| P3 | F a | a | BLUE 10 DD |

### Further additions

Only compatible combinations appear below. An absent combination rules out every starting parent.

| Added together | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| F a | 1 | 1 | P3 |
| F A | 1 | 1 | P1 |
| g A | 1 | 1 | P2 |

## BLUE DD

Starting pitches **D E g A C**

| Add | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| Start | 3 | 3 | P1, P2, P3 |
| e | 0 | 0 | None |
| F | 0 | 0 | None |
| G | 2 | 2 | P1, P3 |
| a | 1 | 1 | P2 |
| b | 1 | 1 | P3 |
| B | 2 | 2 | P1, P2 |
| d | 0 | 0 | None |

Longest ambiguous addition — B

| Parent | Missing | Shortest identification | Origins (family KEY code) |
|---|---|---|---|
| P1 | B G | G B | WHITE 7 UD |
| P2 | a B | a | BLUE 2 UU |
| P3 | G b | b | BLUE 0 DD |

### Further additions

Only compatible combinations appear below. An absent combination rules out every starting parent.

| Added together | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| G b | 1 | 1 | P3 |
| G B | 1 | 1 | P1 |
| a B | 1 | 1 | P2 |

## BLUE DU

Starting pitches **D E g b C**

| Add | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| Start | 1 | 1 | P1 |
| e | 0 | 0 | None |
| F | 0 | 0 | None |
| G | 1 | 1 | P1 |
| a | 0 | 0 | None |
| A | 1 | 1 | P1 |
| B | 0 | 0 | None |
| d | 0 | 0 | None |

Longest ambiguous addition — Already unique

| Parent | Missing | Shortest identification | Origins (family KEY code) |
|---|---|---|---|
| P1 | G A | Already unique | BLUE 0 DU |

### Further additions

Only compatible combinations appear below. An absent combination rules out every starting parent.

| Added together | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| G A | 1 | 1 | P1 |

## RED UU

Starting pitches **D e G b**

| Add | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| Start | 2 | 2 | P1, P2 |
| E | 1 | 1 | P2 |
| F | 0 | 0 | None |
| g | 1 | 1 | P1 |
| a | 1 | 1 | P2 |
| A | 1 | 1 | P1 |
| B | 1 | 1 | P2 |
| C | 0 | 0 | None |
| d | 1 | 1 | P1 |

Longest ambiguous addition — Only the starting pitches

| Parent | Missing | Shortest identification | Origins (family KEY code) |
|---|---|---|---|
| P1 | g A d | g | RED 0 UU |
| P2 | E a B | E | RED 1 DD |

### Further additions

Only compatible combinations appear below. An absent combination rules out every starting parent.

| Added together | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| E a | 1 | 1 | P2 |
| E B | 1 | 1 | P2 |
| g A | 1 | 1 | P1 |
| g d | 1 | 1 | P1 |
| a B | 1 | 1 | P2 |
| A d | 1 | 1 | P1 |
| E a B | 1 | 1 | P2 |
| g A d | 1 | 1 | P1 |

## RED DD

Starting pitches **D g A d**

| Add | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| Start | 2 | 2 | P1, P2 |
| e | 1 | 1 | P2 |
| E | 0 | 0 | None |
| F | 1 | 1 | P1 |
| G | 1 | 1 | P2 |
| a | 1 | 1 | P1 |
| b | 1 | 1 | P2 |
| B | 0 | 0 | None |
| C | 1 | 1 | P1 |

Longest ambiguous addition — Only the starting pitches

| Parent | Missing | Shortest identification | Origins (family KEY code) |
|---|---|---|---|
| P1 | F a C | F | RED 11 UU |
| P2 | e G b | e | RED 0 DD |

### Further additions

Only compatible combinations appear below. An absent combination rules out every starting parent.

| Added together | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| e G | 1 | 1 | P2 |
| e b | 1 | 1 | P2 |
| F a | 1 | 1 | P1 |
| F C | 1 | 1 | P1 |
| G b | 1 | 1 | P2 |
| a C | 1 | 1 | P1 |
| e G b | 1 | 1 | P2 |
| F a C | 1 | 1 | P1 |

## RED DU

Starting pitches **D G A**

| Add | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| Start | 1 | 1 | P1 |
| e | 1 | 1 | P1 |
| E | 0 | 0 | None |
| F | 0 | 0 | None |
| g | 1 | 1 | P1 |
| a | 0 | 0 | None |
| b | 1 | 1 | P1 |
| B | 0 | 0 | None |
| C | 0 | 0 | None |
| d | 1 | 1 | P1 |

Longest ambiguous addition — Already unique

| Parent | Missing | Shortest identification | Origins (family KEY code) |
|---|---|---|---|
| P1 | e g b d | Already unique | RED 0 DU |

### Further additions

Only compatible combinations appear below. An absent combination rules out every starting parent.

| Added together | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| e g | 1 | 1 | P1 |
| e b | 1 | 1 | P1 |
| e d | 1 | 1 | P1 |
| g b | 1 | 1 | P1 |
| g d | 1 | 1 | P1 |
| b d | 1 | 1 | P1 |
| e g b | 1 | 1 | P1 |
| e g d | 1 | 1 | P1 |
| e b d | 1 | 1 | P1 |
| g b d | 1 | 1 | P1 |
| e g b d | 1 | 1 | P1 |

## RED UD

Starting pitches **e g b d**

| Add | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| Start | 3 | 3 | P1, P2, P3 |
| D | 1 | 1 | P1 |
| E | 1 | 1 | P3 |
| F | 1 | 1 | P2 |
| G | 2 | 2 | P1, P3 |
| a | 0 | 0 | None |
| A | 2 | 2 | P1, P2 |
| B | 1 | 1 | P3 |
| C | 1 | 1 | P2 |

Longest ambiguous addition — A

| Parent | Missing | Shortest identification | Origins (family KEY code) |
|---|---|---|---|
| P1 | D G A | D | RED 0 UD |
| P2 | F A C | F | GREEN 1 UUU |
| P3 | E G B | E | PINK 11 DDD |

### Further additions

Only compatible combinations appear below. An absent combination rules out every starting parent.

| Added together | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| D G | 1 | 1 | P1 |
| D A | 1 | 1 | P1 |
| E G | 1 | 1 | P3 |
| E B | 1 | 1 | P3 |
| F A | 1 | 1 | P2 |
| F C | 1 | 1 | P2 |
| G A | 1 | 1 | P1 |
| G B | 1 | 1 | P3 |
| A C | 1 | 1 | P2 |
| D G A | 1 | 1 | P1 |
| E G B | 1 | 1 | P3 |
| F A C | 1 | 1 | P2 |

## PINK DDD

Starting pitches **D E G B**

| Add | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| Start | 3 | 3 | P1, P2, P3 |
| e | 1 | 1 | P1 |
| F | 1 | 1 | P3 |
| g | 1 | 1 | P2 |
| a | 2 | 2 | P1, P3 |
| A | 0 | 0 | None |
| b | 2 | 2 | P1, P2 |
| C | 1 | 1 | P3 |
| d | 1 | 1 | P2 |

Longest ambiguous addition — b

| Parent | Missing | Shortest identification | Origins (family KEY code) |
|---|---|---|---|
| P1 | e a b | e | RED 1 UD |
| P2 | g b d | g | GREEN 2 UUU |
| P3 | F a C | F | PINK 0 DDD |

### Further additions

Only compatible combinations appear below. An absent combination rules out every starting parent.

| Added together | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| e a | 1 | 1 | P1 |
| e b | 1 | 1 | P1 |
| F a | 1 | 1 | P3 |
| F C | 1 | 1 | P3 |
| g b | 1 | 1 | P2 |
| g d | 1 | 1 | P2 |
| a b | 1 | 1 | P1 |
| a C | 1 | 1 | P3 |
| b d | 1 | 1 | P2 |
| e a b | 1 | 1 | P1 |
| F a C | 1 | 1 | P3 |
| g b d | 1 | 1 | P2 |

## GREEN UUU

Starting pitches **D F A C**

| Add | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| Start | 3 | 3 | P1, P2, P3 |
| e | 1 | 1 | P3 |
| E | 1 | 1 | P2 |
| g | 2 | 2 | P1, P3 |
| G | 0 | 0 | None |
| a | 2 | 2 | P1, P2 |
| b | 1 | 1 | P3 |
| B | 1 | 1 | P2 |
| d | 1 | 1 | P1 |

Longest ambiguous addition — a

| Parent | Missing | Shortest identification | Origins (family KEY code) |
|---|---|---|---|
| P1 | d g a | d | RED 11 UD |
| P2 | E a B | E | GREEN 0 UUU |
| P3 | e g b | e | PINK 10 DDD |

### Further additions

Only compatible combinations appear below. An absent combination rules out every starting parent.

| Added together | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| e g | 1 | 1 | P3 |
| e b | 1 | 1 | P3 |
| E a | 1 | 1 | P2 |
| E B | 1 | 1 | P2 |
| g a | 1 | 1 | P1 |
| g b | 1 | 1 | P3 |
| g d | 1 | 1 | P1 |
| a B | 1 | 1 | P2 |
| a d | 1 | 1 | P1 |
| e g b | 1 | 1 | P3 |
| E a B | 1 | 1 | P2 |
| g a d | 1 | 1 | P1 |

## GREEN DDD / PINK DUD

Starting pitches **D E a B**

| Add | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| Start | 3 | 3 | P1, P2, P3 |
| e | 0 | 0 | None |
| F | 3 | 3 | P1, P2, P3 |
| g | 0 | 0 | None |
| G | 1 | 1 | P2 |
| A | 2 | 2 | P1, P3 |
| b | 0 | 0 | None |
| C | 2 | 2 | P1, P2 |
| d | 1 | 1 | P3 |

Longest ambiguous addition — F C

| Parent | Missing | Shortest identification | Origins (family KEY code) |
|---|---|---|---|
| P1 | F A C | A C | GREEN 0 DDD |
| P2 | F G C | G | PINK 0 DUD |
| P3 | d F A | d | PINK 9 UDD |

### Further additions

Only compatible combinations appear below. An absent combination rules out every starting parent.

| Added together | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| F G | 1 | 1 | P2 |
| F A | 2 | 2 | P1, P3 |
| F C | 2 | 2 | P1, P2 |
| F d | 1 | 1 | P3 |
| G C | 1 | 1 | P2 |
| A C | 1 | 1 | P1 |
| A d | 1 | 1 | P3 |
| F G C | 1 | 1 | P2 |
| F A C | 1 | 1 | P1 |
| F A d | 1 | 1 | P3 |

## PINK UDD

Starting pitches **D F G B**

| Add | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| Start | 3 | 3 | P1, P2, P3 |
| e | 2 | 2 | P1, P2 |
| E | 1 | 1 | P3 |
| g | 0 | 0 | None |
| a | 3 | 3 | P1, P2, P3 |
| A | 0 | 0 | None |
| b | 1 | 1 | P2 |
| C | 2 | 2 | P1, P3 |
| d | 0 | 0 | None |

Longest ambiguous addition — a C

| Parent | Missing | Shortest identification | Origins (family KEY code) |
|---|---|---|---|
| P1 | a C e | e C | GREEN 3 DDD |
| P2 | a b e | b | PINK 3 DUD |
| P3 | E a C | E | PINK 0 UDD |

### Further additions

Only compatible combinations appear below. An absent combination rules out every starting parent.

| Added together | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| e a | 2 | 2 | P1, P2 |
| e b | 1 | 1 | P2 |
| e C | 1 | 1 | P1 |
| E a | 1 | 1 | P3 |
| E C | 1 | 1 | P3 |
| a b | 1 | 1 | P2 |
| a C | 2 | 2 | P1, P3 |
| e a b | 1 | 1 | P2 |
| e a C | 1 | 1 | P1 |
| E a C | 1 | 1 | P3 |

## GREEN DDU / PINK DUU

Starting pitches **D E a C**

| Add | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| Start | 2 | 2 | P1, P2 |
| e | 0 | 0 | None |
| F | 2 | 2 | P1, P2 |
| g | 0 | 0 | None |
| G | 1 | 1 | P2 |
| A | 1 | 1 | P1 |
| b | 0 | 0 | None |
| B | 2 | 2 | P1, P2 |
| d | 0 | 0 | None |

Longest ambiguous addition — F B

| Parent | Missing | Shortest identification | Origins (family KEY code) |
|---|---|---|---|
| P1 | F A B | A | GREEN 0 DDU |
| P2 | F G B | G | PINK 0 DUU |

### Further additions

Only compatible combinations appear below. An absent combination rules out every starting parent.

| Added together | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| F G | 1 | 1 | P2 |
| F A | 1 | 1 | P1 |
| F B | 2 | 2 | P1, P2 |
| G B | 1 | 1 | P2 |
| A B | 1 | 1 | P1 |
| F G B | 1 | 1 | P2 |
| F A B | 1 | 1 | P1 |

## GREEN DUD

Starting pitches **D E A B**

| Add | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| Start | 2 | 2 | P1, P2 |
| e | 0 | 0 | None |
| F | 2 | 2 | P1, P2 |
| g | 0 | 0 | None |
| G | 0 | 0 | None |
| a | 2 | 2 | P1, P2 |
| b | 0 | 0 | None |
| C | 1 | 1 | P1 |
| d | 1 | 1 | P2 |

Longest ambiguous addition — F a

| Parent | Missing | Shortest identification | Origins (family KEY code) |
|---|---|---|---|
| P1 | F a C | C | GREEN 0 DUD |
| P2 | d F a | d | PINK 9 UDU |

### Further additions

Only compatible combinations appear below. An absent combination rules out every starting parent.

| Added together | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| F a | 2 | 2 | P1, P2 |
| F C | 1 | 1 | P1 |
| F d | 1 | 1 | P2 |
| a C | 1 | 1 | P1 |
| a d | 1 | 1 | P2 |
| F a C | 1 | 1 | P1 |
| F a d | 1 | 1 | P2 |

## PINK UDU

Starting pitches **D F G C**

| Add | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| Start | 2 | 2 | P1, P2 |
| e | 1 | 1 | P1 |
| E | 1 | 1 | P2 |
| g | 0 | 0 | None |
| a | 2 | 2 | P1, P2 |
| A | 0 | 0 | None |
| b | 0 | 0 | None |
| B | 2 | 2 | P1, P2 |
| d | 0 | 0 | None |

Longest ambiguous addition — a B

| Parent | Missing | Shortest identification | Origins (family KEY code) |
|---|---|---|---|
| P1 | a B e | e | GREEN 3 DUD |
| P2 | E a B | E | PINK 0 UDU |

### Further additions

Only compatible combinations appear below. An absent combination rules out every starting parent.

| Added together | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| e a | 1 | 1 | P1 |
| e B | 1 | 1 | P1 |
| E a | 1 | 1 | P2 |
| E B | 1 | 1 | P2 |
| a B | 2 | 2 | P1, P2 |
| e a B | 1 | 1 | P1 |
| E a B | 1 | 1 | P2 |

## GREEN DUU

Starting pitches **D E A C**

| Add | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| Start | 1 | 1 | P1 |
| e | 0 | 0 | None |
| F | 1 | 1 | P1 |
| g | 0 | 0 | None |
| G | 0 | 0 | None |
| a | 1 | 1 | P1 |
| b | 0 | 0 | None |
| B | 1 | 1 | P1 |
| d | 0 | 0 | None |

Longest ambiguous addition — Already unique

| Parent | Missing | Shortest identification | Origins (family KEY code) |
|---|---|---|---|
| P1 | F a B | Already unique | GREEN 0 DUU |

### Further additions

Only compatible combinations appear below. An absent combination rules out every starting parent.

| Added together | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| F a | 1 | 1 | P1 |
| F B | 1 | 1 | P1 |
| a B | 1 | 1 | P1 |
| F a B | 1 | 1 | P1 |

## GREEN UDD / PINK UUD

Starting pitches **D F a B**

| Add | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| Start | 16 | 10 | P1, P2, P3, P4, P5, P6, P7, P8, P9, P10 |
| e | 7 | 4 | P2, P3, P6, P10 |
| E | 7 | 4 | P1, P5, P8, P9 |
| g | 7 | 4 | P3, P4, P7, P10 |
| G | 7 | 4 | P2, P5, P6, P9 |
| A | 7 | 4 | P1, P4, P8, P10 |
| b | 7 | 4 | P3, P6, P7, P9 |
| C | 7 | 4 | P1, P2, P5, P10 |
| d | 7 | 4 | P4, P7, P8, P9 |

Longest ambiguous addition — b d

| Parent | Missing | Shortest identification | Origins (family KEY code) |
|---|---|---|---|
| P1 | E A C | E A C | GREEN 0 UDD |
| P2 | G C e | e G C | GREEN 3 UDD |
| P3 | b e g | e g b | GREEN 6 UDD |
| P4 | d g A | g A d | GREEN 9 UDD |
| P5 | E G C | E G C | PINK 0 UUD |
| P6 | G b e | e G b | PINK 3 UUD |
| P7 | b d g | g b d | PINK 6 UUD |
| P8 | d E A | E A d | PINK 9 UUD |
| P9 | E G b d | E b | BLACK 1 UU, BLACK 4 UU, BLACK 7 UU, BLACK 10 UU |
| P10 | g A C e | e A | BLACK 2 DD, BLACK 5 DD, BLACK 8 DD, BLACK 11 DD |

### Further additions

Only compatible combinations appear below. An absent combination rules out every starting parent.

| Added together | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| e g | 5 | 2 | P3, P10 |
| e G | 2 | 2 | P2, P6 |
| e A | 4 | 1 | P10 |
| e b | 2 | 2 | P3, P6 |
| e C | 5 | 2 | P2, P10 |
| E G | 5 | 2 | P5, P9 |
| E A | 2 | 2 | P1, P8 |
| E b | 4 | 1 | P9 |
| E C | 2 | 2 | P1, P5 |
| E d | 5 | 2 | P8, P9 |
| g A | 5 | 2 | P4, P10 |
| g b | 2 | 2 | P3, P7 |
| g C | 4 | 1 | P10 |
| g d | 2 | 2 | P4, P7 |
| G b | 5 | 2 | P6, P9 |
| G C | 2 | 2 | P2, P5 |
| G d | 4 | 1 | P9 |
| A C | 5 | 2 | P1, P10 |
| A d | 2 | 2 | P4, P8 |
| b d | 5 | 2 | P7, P9 |
| e g A | 4 | 1 | P10 |
| e g b | 1 | 1 | P3 |
| e g C | 4 | 1 | P10 |
| e G b | 1 | 1 | P6 |
| e G C | 1 | 1 | P2 |
| e A C | 4 | 1 | P10 |
| E G b | 4 | 1 | P9 |
| E G C | 1 | 1 | P5 |
| E G d | 4 | 1 | P9 |
| E A C | 1 | 1 | P1 |
| E A d | 1 | 1 | P8 |
| E b d | 4 | 1 | P9 |
| g A C | 4 | 1 | P10 |
| g A d | 1 | 1 | P4 |
| g b d | 1 | 1 | P7 |
| G b d | 4 | 1 | P9 |
| e g A C | 4 | 1 | P10 |
| E G b d | 4 | 1 | P9 |

## BLACK DD

Starting pitches **e g A C**

| Add | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| Start | 16 | 10 | P1, P2, P3, P4, P5, P6, P7, P8, P9, P10 |
| D | 7 | 4 | P4, P7, P8, P9 |
| E | 7 | 4 | P2, P3, P6, P10 |
| F | 7 | 4 | P1, P5, P8, P9 |
| G | 7 | 4 | P3, P4, P7, P10 |
| a | 7 | 4 | P2, P5, P6, P9 |
| b | 7 | 4 | P1, P4, P8, P10 |
| B | 7 | 4 | P3, P6, P7, P9 |
| d | 7 | 4 | P1, P2, P5, P10 |

Longest ambiguous addition — b d

| Parent | Missing | Shortest identification | Origins (family KEY code) |
|---|---|---|---|
| P1 | F b d | F b d | GREEN 1 UDD |
| P2 | a d E | E a d | GREEN 4 UDD |
| P3 | B E G | E G B | GREEN 7 UDD |
| P4 | D G b | D G b | GREEN 10 UDD |
| P5 | F a d | F a d | PINK 1 UUD |
| P6 | a B E | E a B | PINK 4 UUD |
| P7 | B D G | D G B | PINK 7 UUD |
| P8 | D F b | D F b | PINK 10 UUD |
| P9 | F a B D | D a | BLACK 2 UU, BLACK 5 UU, BLACK 8 UU, BLACK 11 UU |
| P10 | E G b d | E b | BLACK 0 DD, BLACK 3 DD, BLACK 6 DD, BLACK 9 DD |

### Further additions

Only compatible combinations appear below. An absent combination rules out every starting parent.

| Added together | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| D F | 5 | 2 | P8, P9 |
| D G | 2 | 2 | P4, P7 |
| D a | 4 | 1 | P9 |
| D b | 2 | 2 | P4, P8 |
| D B | 5 | 2 | P7, P9 |
| E G | 5 | 2 | P3, P10 |
| E a | 2 | 2 | P2, P6 |
| E b | 4 | 1 | P10 |
| E B | 2 | 2 | P3, P6 |
| E d | 5 | 2 | P2, P10 |
| F a | 5 | 2 | P5, P9 |
| F b | 2 | 2 | P1, P8 |
| F B | 4 | 1 | P9 |
| F d | 2 | 2 | P1, P5 |
| G b | 5 | 2 | P4, P10 |
| G B | 2 | 2 | P3, P7 |
| G d | 4 | 1 | P10 |
| a B | 5 | 2 | P6, P9 |
| a d | 2 | 2 | P2, P5 |
| b d | 5 | 2 | P1, P10 |
| D F a | 4 | 1 | P9 |
| D F b | 1 | 1 | P8 |
| D F B | 4 | 1 | P9 |
| D G b | 1 | 1 | P4 |
| D G B | 1 | 1 | P7 |
| D a B | 4 | 1 | P9 |
| E G b | 4 | 1 | P10 |
| E G B | 1 | 1 | P3 |
| E G d | 4 | 1 | P10 |
| E a B | 1 | 1 | P6 |
| E a d | 1 | 1 | P2 |
| E b d | 4 | 1 | P10 |
| F a B | 4 | 1 | P9 |
| F a d | 1 | 1 | P5 |
| F b d | 1 | 1 | P1 |
| G b d | 4 | 1 | P10 |
| D F a B | 4 | 1 | P9 |
| E G b d | 4 | 1 | P10 |

## BLACK UU

Starting pitches **E G b d**

| Add | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| Start | 16 | 10 | P1, P2, P3, P4, P5, P6, P7, P8, P9, P10 |
| D | 7 | 4 | P1, P2, P5, P10 |
| e | 7 | 4 | P4, P7, P8, P9 |
| F | 7 | 4 | P2, P3, P6, P10 |
| g | 7 | 4 | P1, P5, P8, P9 |
| a | 7 | 4 | P3, P4, P7, P10 |
| A | 7 | 4 | P2, P5, P6, P9 |
| B | 7 | 4 | P1, P4, P8, P10 |
| C | 7 | 4 | P3, P6, P7, P9 |

Longest ambiguous addition — A C

| Parent | Missing | Shortest identification | Origins (family KEY code) |
|---|---|---|---|
| P1 | g B D | D g B | GREEN 2 UDD |
| P2 | A D F | D F A | GREEN 5 UDD |
| P3 | C F a | F a C | GREEN 8 UDD |
| P4 | e a B | e a B | GREEN 11 UDD |
| P5 | g A D | D g A | PINK 2 UUD |
| P6 | A C F | F A C | PINK 5 UUD |
| P7 | C e a | e a C | PINK 8 UUD |
| P8 | e g B | e g B | PINK 11 UUD |
| P9 | e g A C | e A | BLACK 0 UU, BLACK 3 UU, BLACK 6 UU, BLACK 9 UU |
| P10 | F a B D | D a | BLACK 1 DD, BLACK 4 DD, BLACK 7 DD, BLACK 10 DD |

### Further additions

Only compatible combinations appear below. An absent combination rules out every starting parent.

| Added together | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| D F | 5 | 2 | P2, P10 |
| D g | 2 | 2 | P1, P5 |
| D a | 4 | 1 | P10 |
| D A | 2 | 2 | P2, P5 |
| D B | 5 | 2 | P1, P10 |
| e g | 5 | 2 | P8, P9 |
| e a | 2 | 2 | P4, P7 |
| e A | 4 | 1 | P9 |
| e B | 2 | 2 | P4, P8 |
| e C | 5 | 2 | P7, P9 |
| F a | 5 | 2 | P3, P10 |
| F A | 2 | 2 | P2, P6 |
| F B | 4 | 1 | P10 |
| F C | 2 | 2 | P3, P6 |
| g A | 5 | 2 | P5, P9 |
| g B | 2 | 2 | P1, P8 |
| g C | 4 | 1 | P9 |
| a B | 5 | 2 | P4, P10 |
| a C | 2 | 2 | P3, P7 |
| A C | 5 | 2 | P6, P9 |
| D F a | 4 | 1 | P10 |
| D F A | 1 | 1 | P2 |
| D F B | 4 | 1 | P10 |
| D g A | 1 | 1 | P5 |
| D g B | 1 | 1 | P1 |
| D a B | 4 | 1 | P10 |
| e g A | 4 | 1 | P9 |
| e g B | 1 | 1 | P8 |
| e g C | 4 | 1 | P9 |
| e a B | 1 | 1 | P4 |
| e a C | 1 | 1 | P7 |
| e A C | 4 | 1 | P9 |
| F a B | 4 | 1 | P10 |
| F a C | 1 | 1 | P3 |
| F A C | 1 | 1 | P6 |
| g A C | 4 | 1 | P9 |
| D F a B | 4 | 1 | P10 |
| e g A C | 4 | 1 | P9 |

## GREEN UDU / PINK UUU

Starting pitches **D F a C**

| Add | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| Start | 3 | 3 | P1, P2, P3 |
| e | 1 | 1 | P2 |
| E | 2 | 2 | P1, P3 |
| g | 0 | 0 | None |
| G | 2 | 2 | P2, P3 |
| A | 1 | 1 | P1 |
| b | 0 | 0 | None |
| B | 3 | 3 | P1, P2, P3 |
| d | 0 | 0 | None |

Longest ambiguous addition — G B

| Parent | Missing | Shortest identification | Origins (family KEY code) |
|---|---|---|---|
| P1 | E A B | A | GREEN 0 UDU |
| P2 | G B e | e | GREEN 3 UUD |
| P3 | E G B | E G | PINK 0 UUU |

### Further additions

Only compatible combinations appear below. An absent combination rules out every starting parent.

| Added together | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| e G | 1 | 1 | P2 |
| e B | 1 | 1 | P2 |
| E G | 1 | 1 | P3 |
| E A | 1 | 1 | P1 |
| E B | 2 | 2 | P1, P3 |
| G B | 2 | 2 | P2, P3 |
| A B | 1 | 1 | P1 |
| e G B | 1 | 1 | P2 |
| E G B | 1 | 1 | P3 |
| E A B | 1 | 1 | P1 |

## GREEN UUD

Starting pitches **D F A B**

| Add | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| Start | 3 | 3 | P1, P2, P3 |
| e | 0 | 0 | None |
| E | 2 | 2 | P2, P3 |
| g | 1 | 1 | P1 |
| G | 0 | 0 | None |
| a | 3 | 3 | P1, P2, P3 |
| b | 0 | 0 | None |
| C | 1 | 1 | P2 |
| d | 2 | 2 | P1, P3 |

Longest ambiguous addition — a d

| Parent | Missing | Shortest identification | Origins (family KEY code) |
|---|---|---|---|
| P1 | d g a | g | GREEN 9 UDU |
| P2 | E a C | C | GREEN 0 UUD |
| P3 | d E a | E d | PINK 9 UUU |

### Further additions

Only compatible combinations appear below. An absent combination rules out every starting parent.

| Added together | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| E a | 2 | 2 | P2, P3 |
| E C | 1 | 1 | P2 |
| E d | 1 | 1 | P3 |
| g a | 1 | 1 | P1 |
| g d | 1 | 1 | P1 |
| a C | 1 | 1 | P2 |
| a d | 2 | 2 | P1, P3 |
| E a C | 1 | 1 | P2 |
| E a d | 1 | 1 | P3 |
| g a d | 1 | 1 | P1 |

## PINK DDU

Starting pitches **D E G C**

| Add | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| Start | 1 | 1 | P1 |
| e | 0 | 0 | None |
| F | 1 | 1 | P1 |
| g | 0 | 0 | None |
| a | 1 | 1 | P1 |
| A | 0 | 0 | None |
| b | 0 | 0 | None |
| B | 1 | 1 | P1 |
| d | 0 | 0 | None |

Longest ambiguous addition — Already unique

| Parent | Missing | Shortest identification | Origins (family KEY code) |
|---|---|---|---|
| P1 | F a B | Already unique | PINK 0 DDU |

### Further additions

Only compatible combinations appear below. An absent combination rules out every starting parent.

| Added together | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| F a | 1 | 1 | P1 |
| F B | 1 | 1 | P1 |
| a B | 1 | 1 | P1 |
| F a B | 1 | 1 | P1 |

## TONES NONE

Starting pitches **D E g a b C**

| Add | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| Start | 6 | 1 | P1 |
| e | 0 | 0 | None |
| F | 0 | 0 | None |
| G | 0 | 0 | None |
| A | 0 | 0 | None |
| B | 0 | 0 | None |
| d | 0 | 0 | None |

Longest ambiguous addition — Already unique

| Parent | Missing | Shortest identification | Origins (family KEY code) |
|---|---|---|---|
| P1 | None | Already unique | TONES 0 NONE, TONES 2 NONE, TONES 4 NONE, TONES 6 NONE, TONES 8 NONE, TONES 10 NONE |

## BLACK DU

Starting pitches **e G A d**

| Add | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| Start | 4 | 1 | P1 |
| D | 0 | 0 | None |
| E | 4 | 1 | P1 |
| F | 0 | 0 | None |
| g | 4 | 1 | P1 |
| a | 0 | 0 | None |
| b | 4 | 1 | P1 |
| B | 0 | 0 | None |
| C | 4 | 1 | P1 |

Longest ambiguous addition — Already unique

| Parent | Missing | Shortest identification | Origins (family KEY code) |
|---|---|---|---|
| P1 | E g b C | Already unique | BLACK 0 DU, BLACK 6 DU, BLACK 3 UD, BLACK 9 UD |

### Further additions

Only compatible combinations appear below. An absent combination rules out every starting parent.

| Added together | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| E g | 4 | 1 | P1 |
| E b | 4 | 1 | P1 |
| E C | 4 | 1 | P1 |
| g b | 4 | 1 | P1 |
| g C | 4 | 1 | P1 |
| b C | 4 | 1 | P1 |
| E g b | 4 | 1 | P1 |
| E g C | 4 | 1 | P1 |
| E b C | 4 | 1 | P1 |
| g b C | 4 | 1 | P1 |
| E g b C | 4 | 1 | P1 |

## BLACK UD

Starting pitches **E g b C**

| Add | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| Start | 4 | 1 | P1 |
| D | 0 | 0 | None |
| e | 4 | 1 | P1 |
| F | 0 | 0 | None |
| G | 4 | 1 | P1 |
| a | 0 | 0 | None |
| A | 4 | 1 | P1 |
| B | 0 | 0 | None |
| d | 4 | 1 | P1 |

Longest ambiguous addition — Already unique

| Parent | Missing | Shortest identification | Origins (family KEY code) |
|---|---|---|---|
| P1 | G A d e | Already unique | BLACK 3 DU, BLACK 9 DU, BLACK 0 UD, BLACK 6 UD |

### Further additions

Only compatible combinations appear below. An absent combination rules out every starting parent.

| Added together | Origins left | Distinct parents | Candidates |
|---|---:|---:|---|
| e G | 4 | 1 | P1 |
| e A | 4 | 1 | P1 |
| e d | 4 | 1 | P1 |
| G A | 4 | 1 | P1 |
| G d | 4 | 1 | P1 |
| A d | 4 | 1 | P1 |
| e G A | 4 | 1 | P1 |
| e G d | 4 | 1 | P1 |
| e A d | 4 | 1 | P1 |
| G A d | 4 | 1 | P1 |
| e G A d | 4 | 1 | P1 |

