# Expansion guarantees

[Minimum counts](expansions.md) · [Transitions as JSON](expansions.json)

Which destinations can always reproduce a compact view? For each of 33 views
and 12 starting keys, match the exact visible pitch set. Count each destination
family and KEY once, then take the minimum across keys for each criterion.
The family columns include restoration. Alternatives exclude it.

WHITE DU always offers three alternatives, including BLUE at the same center.
WHITE UD offers two BLUE destinations that reverse the original tritone.
BLUE DU has no alternative. A zero minimum alone only rules out a guarantee.
Check individual transitions in the JSON before drawing conclusions for one key.

How does the choice of destination affect voice leading when the hidden notes return?

## Reproduce

```sh
npm run test:expansions
npm run research:expansions
diff research/expansion-guarantees/expansions.md dist/research/expansions.md
diff research/expansion-guarantees/expansions.json dist/research/expansions.json
```
