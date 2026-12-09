# `.mr` syntax cheatsheet

## Structure

```mr
song "Song name"
version 3
repeats 2        # song repetitions (1 = omitted)
bpm 90           # tempo (120 = omitted)

vars
  $oct = 2
  $motif = "4t:0 4t:2"

melodies
  melody Riff
    notes
      4n:0
      4n:3

  melody Theme
    notes default 8n
      4n:0
      4n:( 0 2 )
      s

presets
  preset RiffAjustes
    OCT $oct
    SCALE WHITE

  preset ThemeAjustes
    OCT $oct
    SCALE WHITE
    PLAYMODE ASCENDING

procedures
  procedure Rise
    VARY $oct 1
    ASSIGN $scale BLACK

part Piano instrument PIANO
  block Riff repeats 2
    preset RiffAjustes
    melody Riff

  block Theme repeats 2
    preset ThemeAjustes
    procedure Rise
    melody Theme

    block Answer
      melody Theme
```

## Content libraries

- Order: `vars` → `melodies` → `presets` → `procedures` → `part*`. Each library is optional, appears at most once and holds unique names.
- `melodies`: `melody <name>` plus one `notes` section (`notes`, `notes default <duration>` or `notes $variable`).
- `presets`: `preset <name>` plus playback settings (`OCT`, `SCALE`, `PLAYMODE`, `PATTERN`, `DECORATION`...).
- `procedures`: `procedure <name>` plus operations (`VARY`, `ASSIGN`).
- Libraries are leaves: they contain no blocks and no references to other library entries.
- A block is structure only: optional `preset`, `procedure` and `melody` references plus child blocks. No inline `notes`/`commands`/`operations`.
- A block can add local preset tweaks without copying the preset:

```mr
block Verse
  preset ThemeAjustes
  overrides
    OCT 3
    INTENSITY 40
  melody Theme
```

`overrides` applies only to the block's own notes; children keep the base preset.
- In the GUI, drag a block by its handle to reorder it within a part or move it to another part. Drop it on another block's header to nest it as the last child. Child blocks can also be dragged to reorder or nest them.
- Drop a nested block on the dashed **Drop here to move it to the top level** zone at the bottom of a part to unparent it.
- Per pass: preset settings → block overrides → procedure operations → melody notes → child blocks. `repeats` repeats the full pass, children included.
- Format 3 has no `blocks` section and no `use`: blocks are never referenced and there is no reader for `version 1`/`version 2`.

## Notes

- One event per line inside `notes`; groups fit on their own line.
- `duration:grade` (`4n:0`), rests `s`, negative grades (`-7`), groups `4n:( 0 2 )`, note variables `8t:$grade`.
- Intensity with `@`: `4n:0@34` (MIDI velocity 1–127), or on a group `4n:( 0 2 )@40`; children without their own `@` inherit it.
- Without an explicit duration an event inherits from its group. In `notes` sections groups **inherit**; inside a `PATTERN` groups **subdivide** (children without a duration split the remaining time).

## Durations

| Token | Figure | Beats | At 120 BPM |
|---|---|---|---|
| `1n` | Whole note | 4 | 2 s |
| `2n` | Half note | 2 | 1 s |
| `4n` | Quarter note | 1 | 0.5 s |
| `8n` | Eighth note | ½ | 0.25 s |
| `16n` | Sixteenth note | ¼ | 0.125 s |
| `4t` | Quarter-note triplet | ⅔ | 0.333 s |
| `8t` | Eighth-note triplet | ⅓ | 0.167 s |

## Preset settings

| Setting | Purpose | Example |
|---|---|---|
| `OCT` | Base octave | `OCT 2` |
| `OCTAVE_PATTERN` | Repeat the block's own melody at octave offsets | `OCTAVE_PATTERN 1 0 -1 2` |
| `SCALE` | Active scale | `SCALE GREEN` |
| `COLLAPSE` | Scale view applied before `KEY` | `COLLAPSE UDD` |
| `GAP` | Gap between chord notes | `GAP 2` |
| `PLAYMODE` | How grades sound | `PLAYMODE ASCENDING` |
| `WIDTH` | Extra chord notes | `WIDTH 3` |
| `INV` | Inversion | `INV 1` |
| `KEY` | Transposition in semitones | `KEY 0` |
| `SHIFTSTART`/`SHIFTSIZE`/`SHIFTVALUE` | Shift chord window by whole octaves | `SHIFTSIZE 3` |
| `INTENSITY` | Default intensity (MIDI velocity) | `INTENSITY 20` |
| `INTENSITY_PATTERN` | Cyclic intensity pattern | `INTENSITY_PATTERN 20 10 5` |
| `INTENSITY_RAMP` | Linear intensity ramp over generated notes | `INTENSITY_RAMP 4 11 20 60` |
| `PATTERN` | Pattern melody (or `$variable`) | `PATTERN 4t:0 4t:2` |
| `DECORATION` | Decoration added to each chord note (offsets in scale degrees) | `DECORATION 4t:0 8t:-2` |

The intensity profile (`INTENSITY`/`INTENSITY_PATTERN`/`INTENSITY_RAMP`) applies only to the block that declares it; children and siblings recover the previous profile. Other preset settings keep persisting.

Numeric settings accept `$variable`.

`COLLAPSE` accepts the two-letter modes `BOTH_HIGH`, `BOTH_LOW`, `LOW_HIGH`, `HIGH_LOW` and the three-letter modes `DDD`, `DDU`, `DUD`, `DUU`, `UDD`, `UDU`, `UUD`, `UUU`, plus `NONE`. It projects the active scale: semitones around each tritone keep one note. WHITE, BLUE, RED and BLACK expose four two-letter views each. GREEN and PINK have three semitones and expose eight three-letter views each. TONES and FULL are no-ops by design. `SCALE WHITE` + `COLLAPSE LOW_HIGH` replaces the removed `PENTA`.

`OCTAVE_PATTERN` is relative to `OCT` and applies only to the block's own melody: `OCT 2` + `OCTAVE_PATTERN 1 0 -1 2` plays the sequence in octaves 3, 2, 1, 4. Child blocks keep their own octave/pattern.

## Procedures

- `VARY $variable step` — increment/decrement (numbers) or cycle (scales/playmodes).
- `ASSIGN $variable value` — assign.
- `MODULATE <target> FROM <from> TO <to>` — anchor the current tritone to a target tritone; sets scale and `KEY` (the key is derived, not written).
- `ADD TRITONE KEEP <n>` — add one tritone; `n` is its position in the target. `ADD TRITONE KEEP 1` from WHITE D goes to RED E; `KEEP 2` goes to GREEN.
- `REMOVE TRITONE KEEP <n>` — remove one tritone; `n` is the preserved source position. `REMOVE TRITONE` from WHITE is a no-op; use `COLLAPSE` for a view without tritones.
- `INVERT TRITONE` — keep scale/view, `KEY + 6`; the tritone pair stays and its orientation flips.
- Input sugar: `+=`, `-=`, `++`, `--`, `=` (never emitted).

## Melody editor shortcuts

| Action | How |
|---|---|
| Select a note | Click |
| Change value | Wheel over the number |
| Change duration | Wheel over the duration (empty = inherited) |
| Note ↔ rest | `Space` |
| Parent group duration | `Shift+Space` |
| Delete | `Del` |
| Move focus | ← → |
| Value up/down | ↑ ↓ |
| Edit on touch screens | Tap a note: the bar below the melody offers duration −/+ (blank = inherited), value −/+, rest, insert and delete; numeric fields are 44px tall and open the numeric keyboard |

## `.mr` view

- **`.mr`** button: shows the canonical song text.
- **Validate** live; **Apply** rebuilds the GUI; **Revert** reloads from the model.
- **Save** downloads `<name>.mr`; **Load** validates and adopts the file (errors report `file:line:column`).
