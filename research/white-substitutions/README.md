# What survives one substitution from WHITE?

[Tables](substitutions.md) · [Raw distances and mappings](substitutions.json) · [Practical notes in Spanish](../../docs/developer/white-substitutions.md)

To keep A C E while adding D–Ab to WHITE in D, replace G with Ab.
To keep C E G instead, replace A with the same Ab. The two options tie
under Carmen's tritone and pitch retention criteria. Their surviving triads
give the composer a reason to choose one.

## Scope and method

Enumerate the 60 seven-note parents in Carmen (five families at twelve keys).
A substitution removes one pitch class and adds one other, with no restriction
on interval or orientation. Tests independently intersect all 7 × 5 possible
swaps with this catalogue at each WHITE center. TONES and BLACK have different
cardinalities. No compact views or intermediate scales enter the search.

Six of 35 swaps qualify. Each moves by one semitone, and every source degree
except the center can be replaced in exactly one way. This result is specific
to WHITE and this catalogue. RED has no such neighbor of WHITE.

Each swap preserves cyclic degree order. In a stack of alternating degrees a
pitch at index j occurs in triads starting at j, j−2 and j−4 modulo seven.
Those three change and the other four retain their pitches. Align triads by
this substitution even when the target center rotates the scale.

## Distinguishing the six choices

| Destination from WHITE D | Original F–B | A C E | C E G |
| --- | --- | --- | --- |
| WHITE G or WHITE A | Lost | Kept | Kept |
| BLUE G or BLUE A | Reversed | Changed | Changed |
| GREEN D | Kept | Kept | Changed |
| PINK D | Kept | Changed | Kept |

For each triad root count ascending diatonic thirds to each endpoint, starting
at zero. The JSON stores ordered counts. The tables sum them per pair. When
both endpoints survive at their old cyclic positions, their sum is invariant
even if orientation reverses. For BLUE the endpoint counts exchange places.
A shared chord can still acquire a new distance to a different tritone.

The identification tables count positive pitch evidence under two hypotheses.
Either the destination is one of these six neighbors or it is any of the 60
parents. Enumerate subsets containing the incoming pitch and retain all
shortest unique identifiers. The source itself belongs to the wider pool,
so every unique identifier there must contain the incoming pitch. We assume
the pitches belong to one destination and infer nothing from silent notes.
Identification in a catalogue does not establish a listener's tonal focus.

JSON pitches and centers use C=0, whereas KEY is relative to D. Each mapping
entry is the zero-based target triad index for the corresponding source triad.

## Reproduce from the repository root with Node 22

```sh
npm run research:substitutions
npm run test:substitutions
diff research/white-substitutions/substitutions.md dist/research/substitutions.md
diff research/white-substitutions/substitutions.json dist/research/substitutions.json
```

An open question remains. With the same prior context, does retaining the reference triad
make a transition sound more continuous than retaining other shared triads?
