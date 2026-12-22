# Parent ambiguity

[Pitch tables](ambiguity.md) · [All states as JSON](ambiguity.json)

Can added pitches identify the original parent? Group the 33 KEY 0 views by
visible pitches. Search all keys for exact collapse origins and group parents
by full pitch set. For each subset of additions, retain parents containing it.

Of 28 starting sets, 7 have one parent, 5 have two, 10 have three, 3 have four
and 3 have ten. These counts give each set equal weight. They describe structural
possibilities without predicting how often a listener hears each interpretation.

WHITE DU and BLUE UD share D E G A C. Each of F, Gb, Bb and B leaves two
parents. Choosing one from F/Gb and one from Bb/B identifies one parent.
Eb eliminates every exact origin. Could a broader model explain its use as
a blue note over A minor pentatonic?

## Reproduce

```sh
npm run test:views
npm run research:views
diff research/view-ambiguity/ambiguity.md dist/research/ambiguity.md
diff research/view-ambiguity/ambiguity.json dist/research/ambiguity.json
```
