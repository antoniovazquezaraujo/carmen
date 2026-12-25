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

## Shortest routes across all five families

[Modulation atlas](graph.md) · [Graph and distance matrix](graph.json) · [Worked examples in Spanish](../../docs/developer/white-substitutions.md#caminos-de-modulación)

Each of the 60 nodes represents a family and KEY. An undirected edge
replaces exactly one pitch class and costs one step. The 132 edges include
120 semitone swaps and 12 whole-tone swaps between GREEN and PINK at the
same center. Removing those 12 edges still leaves a connected graph.
In the full graph the six most distant pairs are RED centers six semitones
apart. Each requires six substitutions. RED can only be entered from GREEN
or PINK. The WHITE degree-order argument above applies to neighbors of WHITE.

### Find all shortest paths

Use uppercase families, numeric KEY relative to D and absolute pitch letters
(C d D e E F g G a A b B, lowercase for flats). After npm ci, run from
the repository root with Node 22.

```sh
npm run research:graph -- route WHITE 0 RED 2 --triad ACE --keep FB --semitone
npm run research:graph -- route WHITE 0 BLUE 11 --pair FB
npm run research:graph -- route WHITE 0 BLUE 11 --keep FB
```

| Filter | Required at both endpoints and every intermediate scale |
| --- | --- |
| `--triad ACE` | A–C–E in this order as alternating degrees from A |
| `--pair FB` | Either F–B or B–F |
| `--keep FB` | F precedes B in scale order, regardless of pair ordinal |
| `--semitone` | Every exchange moves one semitone |

Filters combine by intersection. Breadth-first search retains every predecessor
at the minimum distance and reconstructs tied shortest paths. Holding an
ordered triad requires the same root. An inversion of the pitch set alone
does not qualify. Filters constrain the available scale material, without
forcing notes to sound. Path length measures substitutions, without weighting
voice leading, rhythm, register, context or perceived tension.

All scales supporting a given rooted major or minor triad form one connected
group of eleven, even with semitone swaps only. A rooted diminished triad
gives seven, an augmented triad four. The two remaining step patterns (2+4
and 4+2) occur in one parent per root. Connectivity can change if a second
constraint is added.

### Reproduce

```sh
npm run research:graph
npm run test:graph
diff research/white-substitutions/graph.md dist/research/graph.md
diff research/white-substitutions/graph.json dist/research/graph.json
```

Indices into nodes are zero-based throughout graph.json. Each edge stores both
pitch names and its shortest chromatic step size. The matrix uses unrestricted
distances. Summaries give component memberships and unordered pair counts
for each filter. Tests cross-check distances using Floyd–Warshall and test
the oriented-pair split at all twelve transpositions.

## Comparing shortest routes

[Survey and examples](comparison.md) · [Machine-readable results](comparison.json) · [Musical interpretation in Spanish](../../docs/developer/white-substitutions.md#comparar-recorridos)

```sh
npm run research:compare -- route WHITE 0 GREEN 3
npm run research:compare -- route RED 2 RED 3
npm run research:compare -- route RED 3 PINK 4 --triad ACE
npm run research:compare -- route RED 3 PINK 4 --keep gC
npm run research:compare -- route RED 3 PINK 4 --triad ACE --pair gC
```

The same filters as the atlas apply before finding all minimum-step paths.
The global survey compares unrestricted shortest paths between distinct
scales, counting each direction pair once. A persistent set is the intersection
across every stage, including the endpoints. Reversals count adjacent stages
that keep both pitches of a tritone but exchange their order. A pair that
disappears and later returns does not count as an adjacent reversal.

Add the shortest circular semitone distance for each exchanged pitch, and
separately for each change of geometric center. These totals do not specify
register, voicing, audible motion or perceived effort. For each rooted triad
shared by the endpoints, track availability and the distance from its root
to each tritone at every stage, using the ascending thirds definition above.
A missing triad has null distance even if its three pitches are available.
The model leaves the trade-off between these properties to the composer.

The detour check restricts the graph to nodes supporting all shared rooted
triads at once. The joint check instead selects one rooted triad and one
oriented tritone at a time and allows any path length. A pair of endpoints
can therefore contribute several joint checks. Results apply only to these
five families and single-note substitutions.

```sh
npm run research:compare
npm run test:graph
diff research/white-substitutions/comparison.md dist/research/comparison.md
diff research/white-substitutions/comparison.json dist/research/comparison.json
```
