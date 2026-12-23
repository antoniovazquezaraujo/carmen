# Distance to both ends of a tritone

[Tables](distance.md) · [Raw distances](distance.json) · [Listening study notes in Spanish](../../docs/developer/tritone-distance.md)

D F A and A C E both need four more ascending thirds to complete F–B.
Starting from D reaches F after one step and B after six. Starting from A
reaches B after four and F after six. Does the difference between 7 and 10
predict which ending sounds more restful?

## Definition

Index pitches in a cycle of ascending diatonic thirds. Count the starting
pitch as step zero. For tritone (u,v) and starting degree g, compute

    d(g,x) = (index(x) - index(g)) mod 7
    S(g,u,v) = d(g,u) + d(g,v)

Use residues 0 through 6. Keep pairs in order of first appearance in the
original scale. Swapping the two endpoints leaves S unchanged. Direction
comes from ascending thirds. The triad labels identify the starting degree.
This score does not account for voicing, bass, preceding music or tonal focus.

In WHITE the cycle A C E G B D F gives 10, 8, 6, 4, 2, 7, 5.
For two tritones retain both scores and explore their unweighted sum.
Compare within each family. Each added pair increases the mean by six.

## Why the jumps occur

With m endpoints each step subtracts m. At a departing endpoint one
distance wraps from 0 to 6, adding 7 to that change. WHITE therefore
has changes of −2 or +5. BLUE, GREEN, PINK and RED have −4 or +3.
Modulo 7 the step is always −m. Both 2 and 4 are coprime to 7, so all
seven totals must differ even if listeners hear ties.

## A test case for aggregation

BLUE E G Bb scores (2, 10), total 12, and contains E–Bb. C E G scores
(4, 5), total 9, with neither tritone complete. Taking the smallest pair
score reverses that ranking. Test these opposing predictions before choosing
an aggregation rule. No listener data have been collected.

## Reproduce with Node 22

```sh
npm run research:distance
npm run test:distance
diff research/tritone-distance/distance.md dist/research/distance.md
diff research/tritone-distance/distance.json dist/research/distance.json
```

## Which mean changes a decision?

[Scores and disagreements](means.md) · [All 105 comparisons](means.json)

Apply the power mean to the positive per-tritone sums, with equal weights.
For orders 1, −1 and −2 raise each sum to that power, average, then take
the reciprocal power. Order zero is the geometric mean. The four scores
agree for WHITE. Negative orders give the nearer threat more influence.

Each family contributes 21 unordered pairs. Compare unrounded scores with
absolute tolerance 1e-10. Eight pairs split the predictions, five in BLUE
and one each in GREEN, PINK and RED. The latter three repeat the same
numerical comparison, (10,5) versus (6,8), up to order. The 105 pairs
are neither independent trials nor evidence of listener preference.

For a move from A to B subtract A's score from B's. Positive changes
predict relief under that model. These comparisons assume fixed tritones
and include all destinations without imposing a voice-leading cost.
They cannot determine how listeners update their context during modulation.

```sh
npm run research:means
npm run test:distance
diff research/tritone-distance/means.md dist/research/means.md
diff research/tritone-distance/means.json dist/research/means.json
```

## Which moves increase distance?

[Routes and gains](routes.md) · [All directed edges and paths](routes.json)

For each of 35 starting triads, compare all six destinations within the same
scale. The 210 directed edges include 70 local moves that retain two pitches.
This experimental neighborhood moves one step in either direction along the
third cycle. Distances themselves are always measured in ascending thirds.

For each mean M, gain is M(destination) − M(start). With unit move cost this
is a discrete ascent in distance, equivalently a descent in potential −M.
Choose the largest strictly positive gain, retain ties within 1e-10, repeat
and stop when no improvement remains. Strict improvement prevents cycles.
Free moves reach a global maximum in one step or stay there. Local peaks
depend on the neighborhood. Shared pitch counts ignore register and voicing.

A Pareto improvement increases at least one pair distance and reduces none.
Of 42 directed moves per scale, 21 qualify in WHITE, 7 in BLUE and 13 each
in GREEN, PINK and RED. Every other move either loses distance on all pairs
or trades one distance for another. Use the signed pair changes to tell which.

Only two starting triads split the four models on the best first local
decision, both in BLUE. From gAC the arithmetic mean chooses DgA and the
others ACE. From DgA only order −2 moves, via bDg to GbD. Fixed scores
cannot represent a changing tonal reference or the effect of repetition.
These are model predictions awaiting listening tests.

```sh
npm run research:routes
npm run test:distance
diff research/tritone-distance/routes.md dist/research/routes.md
diff research/tritone-distance/routes.json dist/research/routes.json
```
