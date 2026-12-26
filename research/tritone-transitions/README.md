# What changes when one pitch moves?

[All transitions](transitions.md) · [Raw data](transitions.json) · [Worked examples in Spanish](../../docs/developer/transiciones-tritonos.md)

Start from a scale, choose what to keep or change and list possible next
scales. This study covers the 132 reversible edges of the [heptatonic
graph](../white-substitutions/graph.md), with each direction counted separately.
A direct jump changing several pitches is outside the sample.

## A local rule for all 264 directed moves

Let S be the six shared pitches, x the outgoing pitch and y the incoming one.
Each pitch has exactly one partner six semitones away (modulo twelve).
All pairs lying entirely in S survive as pitch sets. Thus the only possible
loss involves x and the only possible gain involves y.

| x + 6 in S | y + 6 in S | Effect | Moves |
| --- | --- | --- | --- |
| No | No | Retain the same pairs | 48 |
| No | Yes | Add one | 48 |
| Yes | No | Remove one | 48 |
| Yes | Yes | Replace one | 120 |

Compare the first appearance of each surviving pair in both scale orders.
The four digits in each row ID count pairs kept in order, reversed, removed
and added. For example, 0101 reverses one survivor and adds a new pair.
The inverse swaps the last two counts and preserves the first two. Going
back also exchanges the outgoing and incoming pitch and negates the step.
A reversal here describes an individual pair. It need not result from
Carmen's INVERT TRITONE command.

There are nine count patterns. They group into seven types when each pattern
and its inverse are considered together. Counts alone omit which pair moved,
its ordinal position and the direction of movement. The raw before and after
arrays retain that information.

In all 120 replacements, translating both endpoints of the lost pair by
the signed semitone step gives the new unordered pair. The new scale lists
the translated endpoints in that order 72 times and in reverse order 48 times.
This comparison concerns two different pairs. Only one pitch class was
substituted in the scale.

In 240 semitone moves four rooted triads survive. In 24 whole-tone moves
between GREEN and PINK at the same center, both oriented tritones survive
but only one rooted triad does. The other three stacks whose pitches remain
available are listed in the JSON field `regrouped`. The comparison requires
the same starting degree pitch and the same ordered alternating pitches.

## Query without a target

Use Node 22 from the repository root after npm ci. Supply the origin family
and KEY relative to D. Pitch letters are absolute and lowercase denotes flats.

```sh
npm run research:transitions -- from WHITE 0 --effect add --keep FB
npm run research:transitions -- from WHITE 0 --effect add --keep FB --triad ACE
npm run research:transitions -- from GREEN 0 --effect retain
npm run research:transitions -- from BLUE 0 --change E
```

| Filter | Meaning |
| --- | --- |
| `--effect add` | Select add, remove, replace or retain at the unordered pair level |
| `--keep FB` | Preserve F–B in this order |
| `--pair FB` | Keep both pitches in either order |
| `--reverse` | Reverse at least one surviving pair |
| `--triad ACE` | Preserve the rooted alternating stack A C E |
| `--change E` | Remove E |
| `--fixed` | Keep the geometric center |
| `--semitone` | Move by exactly one semitone |

Filters intersect. These are one-step research queries. They do not modify
the song language. An open question is which differences listeners notice
when the same pair inventory conceals different triad changes.

## Reproduce

```sh
npm run test:transitions
npm run research:transitions
diff research/tritone-transitions/transitions.md dist/research/transitions.md
diff research/tritone-transitions/transitions.json dist/research/transitions.json
```
