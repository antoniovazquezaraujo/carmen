# Expansion guarantees

Match exactly the visible pitches of a compact view. A destination is a family and KEY, even if several codes match.
Each number is the minimum over all 12 starting keys. Positive means guaranteed. Zero means check before choosing.
The first seven counts include restoration. The other columns exclude it.

- alternatives counts all other family/KEY choices, including the same family at another KEY.
- otherFamily counts only changes of family. sameCenter, keepAll and reverseAll restrict those changes.
- sameCenter requires both KEY and center type (BLACK uses a gap). This is a nominal reference.
- keepAll and reverseAll compare every original parent tritone, allowing extra pairs. Reverse is not a KEY + 6 command.
- keyPlusSix checks whether the same family at KEY + 6 can reproduce the starting view with any code.
- newPitchSets counts distinct full pitch sets different from the starting parent.

| View | WHITE | BLUE | RED | GREEN | PINK | TONES | BLACK | alternatives | otherFamily | sameCenter | keepAll | reverseAll | keyPlusSix | newPitchSets |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| WHITE UU | 3 | 1 | 0 | 0 | 0 | 0 | 0 | 3 | 1 | 0 | 0 | 1 | 0 | 3 |
| WHITE DD | 3 | 1 | 0 | 0 | 0 | 0 | 0 | 3 | 1 | 0 | 0 | 1 | 0 | 3 |
| WHITE DU | 3 | 1 | 0 | 0 | 0 | 0 | 0 | 3 | 1 | 1 | 0 | 0 | 0 | 3 |
| BLUE UD | 3 | 1 | 0 | 0 | 0 | 0 | 0 | 3 | 3 | 1 | 0 | 0 | 0 | 3 |
| WHITE UD | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 2 | 2 | 0 | 0 | 2 | 0 | 2 |
| BLUE UU | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 2 | 1 | 0 | 0 | 0 | 0 | 2 |
| BLUE DD | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 2 | 1 | 0 | 0 | 0 | 0 | 2 |
| BLUE DU | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| RED UU | 0 | 0 | 2 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 1 |
| RED DD | 0 | 0 | 2 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 1 |
| RED DU | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| RED UD | 0 | 0 | 1 | 1 | 1 | 0 | 0 | 2 | 2 | 0 | 0 | 0 | 0 | 2 |
| PINK DDD | 0 | 0 | 1 | 1 | 1 | 0 | 0 | 2 | 2 | 0 | 0 | 0 | 0 | 2 |
| GREEN UUU | 0 | 0 | 1 | 1 | 1 | 0 | 0 | 2 | 2 | 0 | 0 | 0 | 0 | 2 |
| GREEN DDD | 0 | 0 | 0 | 1 | 2 | 0 | 0 | 2 | 2 | 1 | 1 | 0 | 0 | 2 |
| PINK DUD | 0 | 0 | 0 | 1 | 2 | 0 | 0 | 2 | 1 | 1 | 1 | 0 | 0 | 2 |
| PINK UDD | 0 | 0 | 0 | 1 | 2 | 0 | 0 | 2 | 1 | 0 | 0 | 0 | 0 | 2 |
| GREEN DDU | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 1 | 1 | 1 | 1 | 0 | 0 | 1 |
| PINK DUU | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 1 | 1 | 1 | 1 | 0 | 0 | 1 |
| GREEN DUD | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | 1 |
| PINK UDU | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | 1 |
| GREEN DUU | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| GREEN UDD | 0 | 0 | 0 | 4 | 4 | 0 | 8 | 15 | 12 | 1 | 3 | 3 | 1 | 9 |
| PINK UUD | 0 | 0 | 0 | 4 | 4 | 0 | 8 | 15 | 12 | 1 | 3 | 3 | 1 | 9 |
| BLACK DD | 0 | 0 | 0 | 4 | 4 | 0 | 8 | 15 | 8 | 0 | 0 | 0 | 1 | 9 |
| BLACK UU | 0 | 0 | 0 | 4 | 4 | 0 | 8 | 15 | 8 | 0 | 0 | 0 | 1 | 9 |
| GREEN UDU | 0 | 0 | 0 | 2 | 1 | 0 | 0 | 2 | 1 | 1 | 1 | 0 | 0 | 2 |
| PINK UUU | 0 | 0 | 0 | 2 | 1 | 0 | 0 | 2 | 2 | 1 | 1 | 0 | 0 | 2 |
| GREEN UUD | 0 | 0 | 0 | 2 | 1 | 0 | 0 | 2 | 1 | 0 | 0 | 0 | 0 | 2 |
| PINK DDU | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| TONES NONE | 0 | 0 | 0 | 0 | 0 | 6 | 0 | 5 | 0 | 0 | 0 | 0 | 1 | 0 |
| BLACK DU | 0 | 0 | 0 | 0 | 0 | 0 | 4 | 3 | 0 | 0 | 0 | 0 | 1 | 0 |
| BLACK UD | 0 | 0 | 0 | 0 | 0 | 0 | 4 | 3 | 0 | 0 | 0 | 0 | 1 | 0 |

## Destinations from KEY 0

Shift is upward modulo 12. For other keys transpose both ends of each arrow without reordering.
Reversed pairs show the original direction. Only lost or newly introduced pairs appear under Removed or Added.
The JSON lists every starting KEY. These are research results only.

### WHITE UU

Parent tritones 3→9. Center type note.

| Target | Codes | Shift | Center type | Kept | Reversed | Removed | Added |
| --- | --- | --- | --- | --- | --- | --- | --- |
| WHITE | UU | 0 | note | 3→9 | – | – | – |
| WHITE | DD | 10 | note | – | – | 3→9 | 1→7 |
| WHITE | DU | 5 | note | – | – | 3→9 | 8→2 |
| BLUE | UD | 5 | note | – | 3→9 | – | 7→1 |

### WHITE DD

Parent tritones 3→9. Center type note.

| Target | Codes | Shift | Center type | Kept | Reversed | Removed | Added |
| --- | --- | --- | --- | --- | --- | --- | --- |
| WHITE | UU | 2 | note | – | – | 3→9 | 5→11 |
| WHITE | DD | 0 | note | 3→9 | – | – | – |
| WHITE | DU | 7 | note | – | – | 3→9 | 10→4 |
| BLUE | UD | 7 | note | – | 3→9 | – | 11→5 |

### WHITE DU

Parent tritones 3→9. Center type note.

| Target | Codes | Shift | Center type | Kept | Reversed | Removed | Added |
| --- | --- | --- | --- | --- | --- | --- | --- |
| WHITE | UU | 7 | note | – | – | 3→9 | 10→4 |
| WHITE | DD | 5 | note | – | – | 3→9 | 8→2 |
| WHITE | DU | 0 | note | 3→9 | – | – | – |
| BLUE | UD | 0 | note | – | – | 3→9 | 2→8, 4→10 |

### BLUE UD

Parent tritones 2→8, 4→10. Center type note.

| Target | Codes | Shift | Center type | Kept | Reversed | Removed | Added |
| --- | --- | --- | --- | --- | --- | --- | --- |
| WHITE | UU | 7 | note | – | 4→10 | 2→8 | – |
| WHITE | DD | 5 | note | – | 2→8 | 4→10 | – |
| WHITE | DU | 0 | note | – | – | 2→8, 4→10 | 3→9 |
| BLUE | UD | 0 | note | 2→8, 4→10 | – | – | – |

### WHITE UD

Parent tritones 3→9. Center type note.

| Target | Codes | Shift | Center type | Kept | Reversed | Removed | Added |
| --- | --- | --- | --- | --- | --- | --- | --- |
| WHITE | UD | 0 | note | 3→9 | – | – | – |
| BLUE | UU | 7 | note | – | 3→9 | – | 11→5 |
| BLUE | DD | 5 | note | – | 3→9 | – | 7→1 |

### BLUE UU

Parent tritones 2→8, 4→10. Center type note.

| Target | Codes | Shift | Center type | Kept | Reversed | Removed | Added |
| --- | --- | --- | --- | --- | --- | --- | --- |
| WHITE | UD | 5 | note | – | 2→8 | 4→10 | – |
| BLUE | UU | 0 | note | 2→8, 4→10 | – | – | – |
| BLUE | DD | 10 | note | 2→8 | – | 4→10 | 0→6 |

### BLUE DD

Parent tritones 2→8, 4→10. Center type note.

| Target | Codes | Shift | Center type | Kept | Reversed | Removed | Added |
| --- | --- | --- | --- | --- | --- | --- | --- |
| WHITE | UD | 7 | note | – | 4→10 | 2→8 | – |
| BLUE | UU | 2 | note | 4→10 | – | 2→8 | 6→0 |
| BLUE | DD | 0 | note | 2→8, 4→10 | – | – | – |

### BLUE DU

Parent tritones 2→8, 4→10. Center type note.

| Target | Codes | Shift | Center type | Kept | Reversed | Removed | Added |
| --- | --- | --- | --- | --- | --- | --- | --- |
| BLUE | DU | 0 | note | 2→8, 4→10 | – | – | – |

### RED UU

Parent tritones 1→7, 5→11. Center type note.

| Target | Codes | Shift | Center type | Kept | Reversed | Removed | Added |
| --- | --- | --- | --- | --- | --- | --- | --- |
| RED | UU | 0 | note | 1→7, 5→11 | – | – | – |
| RED | DD | 1 | note | – | – | 1→7, 5→11 | 2→8, 6→0 |

### RED DD

Parent tritones 1→7, 5→11. Center type note.

| Target | Codes | Shift | Center type | Kept | Reversed | Removed | Added |
| --- | --- | --- | --- | --- | --- | --- | --- |
| RED | UU | 11 | note | – | – | 1→7, 5→11 | 0→6, 4→10 |
| RED | DD | 0 | note | 1→7, 5→11 | – | – | – |

### RED DU

Parent tritones 1→7, 5→11. Center type note.

| Target | Codes | Shift | Center type | Kept | Reversed | Removed | Added |
| --- | --- | --- | --- | --- | --- | --- | --- |
| RED | DU | 0 | note | 1→7, 5→11 | – | – | – |

### RED UD

Parent tritones 1→7, 5→11. Center type note.

| Target | Codes | Shift | Center type | Kept | Reversed | Removed | Added |
| --- | --- | --- | --- | --- | --- | --- | --- |
| RED | UD | 0 | note | 1→7, 5→11 | – | – | – |
| GREEN | UUU | 1 | note | 1→7 | – | 5→11 | 4→10 |
| PINK | DDD | 11 | note | – | 5→11 | 1→7 | 2→8 |

### PINK DDD

Parent tritones 0→6, 3→9. Center type note.

| Target | Codes | Shift | Center type | Kept | Reversed | Removed | Added |
| --- | --- | --- | --- | --- | --- | --- | --- |
| RED | UD | 1 | note | – | 0→6 | 3→9 | 2→8 |
| GREEN | UUU | 2 | note | – | – | 0→6, 3→9 | 2→8, 5→11 |
| PINK | DDD | 0 | note | 0→6, 3→9 | – | – | – |

### GREEN UUU

Parent tritones 0→6, 3→9. Center type note.

| Target | Codes | Shift | Center type | Kept | Reversed | Removed | Added |
| --- | --- | --- | --- | --- | --- | --- | --- |
| RED | UD | 11 | note | 0→6 | – | 3→9 | 4→10 |
| GREEN | UUU | 0 | note | 0→6, 3→9 | – | – | – |
| PINK | DDD | 10 | note | – | – | 0→6, 3→9 | 10→4, 1→7 |

### GREEN DDD

Parent tritones 0→6, 3→9. Center type note.

| Target | Codes | Shift | Center type | Kept | Reversed | Removed | Added |
| --- | --- | --- | --- | --- | --- | --- | --- |
| GREEN | DDD | 0 | note | 0→6, 3→9 | – | – | – |
| PINK | DUD | 0 | note | 0→6, 3→9 | – | – | – |
| PINK | UDD | 9 | note | 0→6 | 3→9 | – | – |

### PINK DUD

Parent tritones 0→6, 3→9. Center type note.

| Target | Codes | Shift | Center type | Kept | Reversed | Removed | Added |
| --- | --- | --- | --- | --- | --- | --- | --- |
| GREEN | DDD | 0 | note | 0→6, 3→9 | – | – | – |
| PINK | DUD | 0 | note | 0→6, 3→9 | – | – | – |
| PINK | UDD | 9 | note | 0→6 | 3→9 | – | – |

### PINK UDD

Parent tritones 0→6, 3→9. Center type note.

| Target | Codes | Shift | Center type | Kept | Reversed | Removed | Added |
| --- | --- | --- | --- | --- | --- | --- | --- |
| GREEN | DDD | 3 | note | 3→9 | 0→6 | – | – |
| PINK | DUD | 3 | note | 3→9 | 0→6 | – | – |
| PINK | UDD | 0 | note | 0→6, 3→9 | – | – | – |

### GREEN DDU

Parent tritones 0→6, 3→9. Center type note.

| Target | Codes | Shift | Center type | Kept | Reversed | Removed | Added |
| --- | --- | --- | --- | --- | --- | --- | --- |
| GREEN | DDU | 0 | note | 0→6, 3→9 | – | – | – |
| PINK | DUU | 0 | note | 0→6, 3→9 | – | – | – |

### PINK DUU

Parent tritones 0→6, 3→9. Center type note.

| Target | Codes | Shift | Center type | Kept | Reversed | Removed | Added |
| --- | --- | --- | --- | --- | --- | --- | --- |
| GREEN | DDU | 0 | note | 0→6, 3→9 | – | – | – |
| PINK | DUU | 0 | note | 0→6, 3→9 | – | – | – |

### GREEN DUD

Parent tritones 0→6, 3→9. Center type note.

| Target | Codes | Shift | Center type | Kept | Reversed | Removed | Added |
| --- | --- | --- | --- | --- | --- | --- | --- |
| GREEN | DUD | 0 | note | 0→6, 3→9 | – | – | – |
| PINK | UDU | 9 | note | 0→6 | 3→9 | – | – |

### PINK UDU

Parent tritones 0→6, 3→9. Center type note.

| Target | Codes | Shift | Center type | Kept | Reversed | Removed | Added |
| --- | --- | --- | --- | --- | --- | --- | --- |
| GREEN | DUD | 3 | note | 3→9 | 0→6 | – | – |
| PINK | UDU | 0 | note | 0→6, 3→9 | – | – | – |

### GREEN DUU

Parent tritones 0→6, 3→9. Center type note.

| Target | Codes | Shift | Center type | Kept | Reversed | Removed | Added |
| --- | --- | --- | --- | --- | --- | --- | --- |
| GREEN | DUU | 0 | note | 0→6, 3→9 | – | – | – |

### GREEN UDD

Parent tritones 0→6, 3→9. Center type note.

| Target | Codes | Shift | Center type | Kept | Reversed | Removed | Added |
| --- | --- | --- | --- | --- | --- | --- | --- |
| GREEN | UDD | 0 | note | 0→6, 3→9 | – | – | – |
| GREEN | UDD | 3 | note | 3→9 | 0→6 | – | – |
| GREEN | UDD | 6 | note | – | 0→6, 3→9 | – | – |
| GREEN | UDD | 9 | note | 0→6 | 3→9 | – | – |
| PINK | UUD | 0 | note | 0→6, 3→9 | – | – | – |
| PINK | UUD | 3 | note | 3→9 | 0→6 | – | – |
| PINK | UUD | 6 | note | – | 0→6, 3→9 | – | – |
| PINK | UUD | 9 | note | 0→6 | 3→9 | – | – |
| BLACK | UU | 1 | gap | 3→9 | 0→6 | – | 2→8, 5→11 |
| BLACK | UU | 4 | gap | – | 0→6, 3→9 | – | 5→11, 8→2 |
| BLACK | UU | 7 | gap | 0→6 | 3→9 | – | 8→2, 11→5 |
| BLACK | UU | 10 | gap | 0→6, 3→9 | – | – | 11→5, 2→8 |
| BLACK | DD | 2 | gap | 3→9 | 0→6 | – | 4→10, 7→1 |
| BLACK | DD | 5 | gap | – | 0→6, 3→9 | – | 7→1, 10→4 |
| BLACK | DD | 8 | gap | 0→6 | 3→9 | – | 10→4, 1→7 |
| BLACK | DD | 11 | gap | 0→6, 3→9 | – | – | 1→7, 4→10 |

### PINK UUD

Parent tritones 0→6, 3→9. Center type note.

| Target | Codes | Shift | Center type | Kept | Reversed | Removed | Added |
| --- | --- | --- | --- | --- | --- | --- | --- |
| GREEN | UDD | 0 | note | 0→6, 3→9 | – | – | – |
| GREEN | UDD | 3 | note | 3→9 | 0→6 | – | – |
| GREEN | UDD | 6 | note | – | 0→6, 3→9 | – | – |
| GREEN | UDD | 9 | note | 0→6 | 3→9 | – | – |
| PINK | UUD | 0 | note | 0→6, 3→9 | – | – | – |
| PINK | UUD | 3 | note | 3→9 | 0→6 | – | – |
| PINK | UUD | 6 | note | – | 0→6, 3→9 | – | – |
| PINK | UUD | 9 | note | 0→6 | 3→9 | – | – |
| BLACK | UU | 1 | gap | 3→9 | 0→6 | – | 2→8, 5→11 |
| BLACK | UU | 4 | gap | – | 0→6, 3→9 | – | 5→11, 8→2 |
| BLACK | UU | 7 | gap | 0→6 | 3→9 | – | 8→2, 11→5 |
| BLACK | UU | 10 | gap | 0→6, 3→9 | – | – | 11→5, 2→8 |
| BLACK | DD | 2 | gap | 3→9 | 0→6 | – | 4→10, 7→1 |
| BLACK | DD | 5 | gap | – | 0→6, 3→9 | – | 7→1, 10→4 |
| BLACK | DD | 8 | gap | 0→6 | 3→9 | – | 10→4, 1→7 |
| BLACK | DD | 11 | gap | 0→6, 3→9 | – | – | 1→7, 4→10 |

### BLACK DD

Parent tritones 1→7, 2→8, 4→10, 5→11. Center type gap.

| Target | Codes | Shift | Center type | Kept | Reversed | Removed | Added |
| --- | --- | --- | --- | --- | --- | --- | --- |
| GREEN | UDD | 1 | note | 1→7, 4→10 | – | 2→8, 5→11 | – |
| GREEN | UDD | 4 | note | 4→10 | 1→7 | 2→8, 5→11 | – |
| GREEN | UDD | 7 | note | – | 1→7, 4→10 | 2→8, 5→11 | – |
| GREEN | UDD | 10 | note | 1→7 | 4→10 | 2→8, 5→11 | – |
| PINK | UUD | 1 | note | 1→7, 4→10 | – | 2→8, 5→11 | – |
| PINK | UUD | 4 | note | 4→10 | 1→7 | 2→8, 5→11 | – |
| PINK | UUD | 7 | note | – | 1→7, 4→10 | 2→8, 5→11 | – |
| PINK | UUD | 10 | note | 1→7 | 4→10 | 2→8, 5→11 | – |
| BLACK | UU | 2 | gap | 4→10 | 1→7 | 2→8, 5→11 | 3→9, 6→0 |
| BLACK | UU | 5 | gap | – | 1→7, 4→10 | 2→8, 5→11 | 6→0, 9→3 |
| BLACK | UU | 8 | gap | 1→7 | 4→10 | 2→8, 5→11 | 9→3, 0→6 |
| BLACK | UU | 11 | gap | 1→7, 4→10 | – | 2→8, 5→11 | 0→6, 3→9 |
| BLACK | DD | 0 | gap | 1→7, 2→8, 4→10, 5→11 | – | – | – |
| BLACK | DD | 3 | gap | 4→10, 5→11 | 1→7, 2→8 | – | – |
| BLACK | DD | 6 | gap | – | 1→7, 2→8, 4→10, 5→11 | – | – |
| BLACK | DD | 9 | gap | 1→7, 2→8 | 4→10, 5→11 | – | – |

### BLACK UU

Parent tritones 1→7, 2→8, 4→10, 5→11. Center type gap.

| Target | Codes | Shift | Center type | Kept | Reversed | Removed | Added |
| --- | --- | --- | --- | --- | --- | --- | --- |
| GREEN | UDD | 2 | note | 2→8, 5→11 | – | 1→7, 4→10 | – |
| GREEN | UDD | 5 | note | 5→11 | 2→8 | 1→7, 4→10 | – |
| GREEN | UDD | 8 | note | – | 2→8, 5→11 | 1→7, 4→10 | – |
| GREEN | UDD | 11 | note | 2→8 | 5→11 | 1→7, 4→10 | – |
| PINK | UUD | 2 | note | 2→8, 5→11 | – | 1→7, 4→10 | – |
| PINK | UUD | 5 | note | 5→11 | 2→8 | 1→7, 4→10 | – |
| PINK | UUD | 8 | note | – | 2→8, 5→11 | 1→7, 4→10 | – |
| PINK | UUD | 11 | note | 2→8 | 5→11 | 1→7, 4→10 | – |
| BLACK | UU | 0 | gap | 1→7, 2→8, 4→10, 5→11 | – | – | – |
| BLACK | UU | 3 | gap | 4→10, 5→11 | 1→7, 2→8 | – | – |
| BLACK | UU | 6 | gap | – | 1→7, 2→8, 4→10, 5→11 | – | – |
| BLACK | UU | 9 | gap | 1→7, 2→8 | 4→10, 5→11 | – | – |
| BLACK | DD | 1 | gap | 2→8, 5→11 | – | 1→7, 4→10 | 3→9, 6→0 |
| BLACK | DD | 4 | gap | 5→11 | 2→8 | 1→7, 4→10 | 6→0, 9→3 |
| BLACK | DD | 7 | gap | – | 2→8, 5→11 | 1→7, 4→10 | 9→3, 0→6 |
| BLACK | DD | 10 | gap | 2→8 | 5→11 | 1→7, 4→10 | 0→6, 3→9 |

### GREEN UDU

Parent tritones 0→6, 3→9. Center type note.

| Target | Codes | Shift | Center type | Kept | Reversed | Removed | Added |
| --- | --- | --- | --- | --- | --- | --- | --- |
| GREEN | UDU | 0 | note | 0→6, 3→9 | – | – | – |
| GREEN | UUD | 3 | note | 3→9 | 0→6 | – | – |
| PINK | UUU | 0 | note | 0→6, 3→9 | – | – | – |

### PINK UUU

Parent tritones 0→6, 3→9. Center type note.

| Target | Codes | Shift | Center type | Kept | Reversed | Removed | Added |
| --- | --- | --- | --- | --- | --- | --- | --- |
| GREEN | UDU | 0 | note | 0→6, 3→9 | – | – | – |
| GREEN | UUD | 3 | note | 3→9 | 0→6 | – | – |
| PINK | UUU | 0 | note | 0→6, 3→9 | – | – | – |

### GREEN UUD

Parent tritones 0→6, 3→9. Center type note.

| Target | Codes | Shift | Center type | Kept | Reversed | Removed | Added |
| --- | --- | --- | --- | --- | --- | --- | --- |
| GREEN | UDU | 9 | note | 0→6 | 3→9 | – | – |
| GREEN | UUD | 0 | note | 0→6, 3→9 | – | – | – |
| PINK | UUU | 9 | note | 0→6 | 3→9 | – | – |

### PINK DDU

Parent tritones 0→6, 3→9. Center type note.

| Target | Codes | Shift | Center type | Kept | Reversed | Removed | Added |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PINK | DDU | 0 | note | 0→6, 3→9 | – | – | – |

### TONES NONE

Parent tritones 0→6, 2→8, 4→10. Center type note.

| Target | Codes | Shift | Center type | Kept | Reversed | Removed | Added |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TONES | NONE | 0 | note | 0→6, 2→8, 4→10 | – | – | – |
| TONES | NONE | 2 | note | 2→8, 4→10 | 0→6 | – | – |
| TONES | NONE | 4 | note | 4→10 | 0→6, 2→8 | – | – |
| TONES | NONE | 6 | note | – | 0→6, 2→8, 4→10 | – | – |
| TONES | NONE | 8 | note | 0→6 | 2→8, 4→10 | – | – |
| TONES | NONE | 10 | note | 0→6, 2→8 | 4→10 | – | – |

### BLACK DU

Parent tritones 1→7, 2→8, 4→10, 5→11. Center type gap.

| Target | Codes | Shift | Center type | Kept | Reversed | Removed | Added |
| --- | --- | --- | --- | --- | --- | --- | --- |
| BLACK | DU | 0 | gap | 1→7, 2→8, 4→10, 5→11 | – | – | – |
| BLACK | DU | 6 | gap | – | 1→7, 2→8, 4→10, 5→11 | – | – |
| BLACK | UD | 3 | gap | 4→10, 5→11 | 1→7, 2→8 | – | – |
| BLACK | UD | 9 | gap | 1→7, 2→8 | 4→10, 5→11 | – | – |

### BLACK UD

Parent tritones 1→7, 2→8, 4→10, 5→11. Center type gap.

| Target | Codes | Shift | Center type | Kept | Reversed | Removed | Added |
| --- | --- | --- | --- | --- | --- | --- | --- |
| BLACK | DU | 3 | gap | 4→10, 5→11 | 1→7, 2→8 | – | – |
| BLACK | DU | 9 | gap | 1→7, 2→8 | 4→10, 5→11 | – | – |
| BLACK | UD | 0 | gap | 1→7, 2→8, 4→10, 5→11 | – | – | – |
| BLACK | UD | 6 | gap | – | 1→7, 2→8, 4→10, 5→11 | – | – |
