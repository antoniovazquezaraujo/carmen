# Harmony research

Start with the study README in each directory. While a study is under review,
follow its PR to access the files on its branch.

| Question | Directory | Review |
| --- | --- | --- |
| Which parents survive successive pitch additions? | `view-ambiguity/` | [#214](https://github.com/antoniovazquezaraujo/carmen/pull/214) |
| Which expansions work in every key? | `expansion-guarantees/` | [#217](https://github.com/antoniovazquezaraujo/carmen/pull/217) |
| What survives a single substitution from WHITE? | [white-substitutions](white-substitutions/README.md) | [Tables](white-substitutions/substitutions.md) · [Routes](white-substitutions/graph.md) · [Comparison](white-substitutions/comparison.md) |
| What can I change without naming the destination? | [tritone-transitions](tritone-transitions/README.md) | [Catalogue](tritone-transitions/transitions.md) |

Ambiguity counts distinct full pitch sets. Expansion counts family and KEY choices.
Several choices can produce the same pitches.

Use Node 22 and run `npm ci` at the repository root before reproducing a study.
Generators write to `dist/research/`. Compare both files with the reviewed copies
and explain any changes when refreshing them.
