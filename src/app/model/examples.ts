import { applyDocumentVariables, parseSong } from 'src/app/model/mr';
import { Song } from 'src/app/model/song';
import { DEMO_SONG_MR } from './demo-song';

export interface ExampleSong {
    id: string;
    title: string;
    description: string;
    tags: string[];
    bpm: number;
    mr: string;
}

/**
 * Curated examples shown in the in-app library. Every fixture is parsed by a
 * test, so the gallery can never load a broken song.
 */
export const EXAMPLE_SONGS: readonly ExampleSong[] = [
    {
        id: 'vodka',
        title: 'Vodka',
        description: 'A nine-cycle, three-part study built from A/B/C/D melodies and eleven shifting presets.',
        tags: ['Nine cycles', 'Three parts', 'Odd/even'],
        bpm: 120,
        mr: DEMO_SONG_MR
    },
    {
        id: 'karmel',
        title: 'Karmel',
        description: 'An eleven-cycle modal canon with shifting scales, keys and octaves.',
        tags: ['Canon', '11 cycles', 'Odd/even'],
        bpm: 120,
        mr: `song Karmel
version 3
repeats 11

melodies
  melody A
    notes
      4n:1
      4n:-2
      4n:4

  melody B
    notes
      4n:1
      4n:-2
      4n:4

  melody C
    notes
      4n:1
      4n:-2
      4n:4

presets
  preset AjustesA
    PLAYMODE ODD_ASC_EVEN_DESC
    WIDTH 3
    SCALE WHITE
    COLLAPSE LOW_HIGH
    GAP 9
    OCT 0

  preset AjustesB
    PLAYMODE ODD_ASC_EVEN_DESC
    WIDTH 3
    SCALE WHITE
    COLLAPSE NONE
    GAP 6
    OCT 3

  preset AjustesC
    PLAYMODE EVEN_ASC_ODD_DESC
    WIDTH 4
    SCALE BLUE
    COLLAPSE NONE
    GAP 3
    OCT 2

  preset AjustesAKey
    KEY 6
    SCALE BLUE
    COLLAPSE NONE

  preset AjustesBOctDown
    OCT -1

  preset AjustesAOctDown
    OCT -1

  preset AjustesCOctDown
    OCT -1

part Piano
  block A repeats 2
    preset AjustesA
    melody A

  block B repeats 2
    preset AjustesB
    melody B

  block AKey repeats 4
    preset AjustesAKey
    melody A

  block C repeats 2
    preset AjustesC
    melody C

part Bajo
  block A repeats 2
    preset AjustesAOctDown
    melody A

  block B repeats 2
    preset AjustesBOctDown
    melody B

  block AKey repeats 4
    preset AjustesAKey
    melody A

  block C repeats 2
    preset AjustesCOctDown
    melody C
`
    },
    {
        id: 'dodecaedro',
        title: 'Dodecaedro',
        description: 'A two-part, three-voice study built from A/B/C cells, stacked chords and decorated arpeggios.',
        tags: ['Chords', 'Decoration', 'Two parts'],
        bpm: 120,
        mr: `song Dodecaedro
version 3

melodies
  melody A
    notes
      1n:1
      1n:2
      1n:-3

  melody B
    notes
      1n:2
      1n:3
      1n:4

  melody C
    notes
      1n:7
      1n:0
      1n:6

presets
  preset ChordA
    PLAYMODE CHORD
    WIDTH 3
    DECORATION 4n:3 8t:2
    INV 1

  preset ChordAHigh
    PLAYMODE CHORD
    WIDTH 3
    DECORATION 4n:3 4n:2
    INV 1
    OCT 2
    GAP 6

  preset ArpeggioA
    PLAYMODE ASCENDING
    WIDTH 3
    DECORATION 4n:4 4n:2
    INV 1
    OCT 2
    GAP 7

  preset ArpeggioB
    PLAYMODE ASCENDING
    WIDTH 3
    DECORATION 4n:3 4n:1
    INV 1
    OCT 2
    GAP 7

  preset ArpeggioBWide
    PLAYMODE ASCENDING
    WIDTH 5
    DECORATION 4n:2 4n:0
    INV 2
    OCT 0
    GAP 7

  preset ArpeggioC
    PLAYMODE ASCENDING
    WIDTH 2
    DECORATION 2n:2 1n:0
    INV 3
    OCT 1
    GAP 2

  preset ArpeggioALow
    PLAYMODE ASCENDING
    WIDTH 1
    INV 3
    OCT -1

  preset ArpeggioBLow
    PLAYMODE ASCENDING
    WIDTH 1
    INV 1
    OCT -1
    GAP 1

  preset ArpeggioCLow
    PLAYMODE ASC_DESC
    WIDTH 2
    INV 0
    OCT 0
    GAP 4

part Piano
  block A
    preset ChordA
    melody A

  block AHigh
    preset ChordAHigh
    melody A

  block ArpeggioA
    preset ArpeggioA
    melody A

  block ArpeggioB
    preset ArpeggioB
    melody B

  block ArpeggioBWide
    preset ArpeggioBWide
    melody B

  block ArpeggioC
    preset ArpeggioC
    melody C

part Bajo
  block ArpeggioALow
    preset ArpeggioALow
    melody A

  block ArpeggioBLow
    preset ArpeggioBLow
    melody B

  block ArpeggioCLow
    preset ArpeggioCLow
    melody C
`
    },
    {
        id: 'itemaner',
        title: 'itemaneR',
        description: 'A twelve-cycle palindrome of decorated chords with shifting scales, keys and octaves.',
        tags: ['Canon', '12 cycles', 'Decoration'],
        bpm: 120,
        mr: `song itemaneR
version 3
repeats 12

vars
  $v = "4 5 1"
  $b = EVEN_ASC_ODD_DESC
  $x = "3 6 2"

melodies
  melody "Block 1"
    notes
      1n:1

presets
  preset AjustesV
    DECORATION $v
    PLAYMODE ASCENDING
    WIDTH 4
    OCT -1
    GAP 3
    SCALE WHITE
    COLLAPSE LOW_HIGH

  preset AjustesVKey
    DECORATION $v
    PLAYMODE ASCENDING
    WIDTH 4
    OCT -1
    GAP 3
    SCALE WHITE
    COLLAPSE LOW_HIGH
    KEY 2

  preset AjustesX
    DECORATION $x
    PLAYMODE ODD_ASC_EVEN_ASC
    WIDTH 4
    OCT 3
    GAP 4
    SCALE BLACK
    COLLAPSE NONE
    KEY 6

  preset AjustesXModo
    DECORATION $x
    PLAYMODE $b
    WIDTH 4
    OCT 2
    GAP 4
    SCALE BLACK
    COLLAPSE NONE
    KEY 6

  preset AjustesXChord
    DECORATION $x
    PLAYMODE CHORD
    WIDTH 5
    OCT 1
    GAP 4
    SCALE WHITE
    COLLAPSE LOW_HIGH
    KEY 4

part Piano
  block "Block 1" repeats 2
    preset AjustesV
    melody "Block 1"

  block "Block 1 alto" repeats 2
    preset AjustesVKey
    melody "Block 1"

  block "Block 1 medio" repeats 2
    preset AjustesX
    melody "Block 1"

  block "Block 1 bajo" repeats 2
    preset AjustesXModo
    melody "Block 1"

  block "Block 1 cierre" repeats 4
    preset AjustesXChord
    melody "Block 1"
`
    },
    {
        id: 'glass-orbit',
        title: 'Glass Orbit',
        description: 'An eight-pass orbit of decorated chords, with two presets and a procedure that shifts mode, scale and key.',
        tags: ['Chords', 'Decoration', 'Variables'],
        bpm: 108,
        mr: `song "Glass Orbit"
version 3
repeats 2
bpm 108

vars
  $oct = 1
  $mode = CHORD
  $scale = WHITE
  $tone = 0

melodies
  melody a
    notes
      2n:0

  melody b
    notes
      2n:1

presets
  preset a
    OCT $oct
    SCALE $scale
    PLAYMODE $mode
    WIDTH 4
    GAP 3
    DECORATION 2n:-1 1n:1
    KEY $tone

  preset b
    OCT $oct
    SCALE $scale
    PLAYMODE $mode
    WIDTH 4
    GAP -1
    DECORATION 2n:0 1n:3
    KEY $tone

procedures
  procedure a
    VARY $mode 1
    VARY $scale 2
    VARY $tone 3

part Glass
  block Orbit repeats 8
    preset a
    procedure a
    melody a

    block Orbit
      preset a
      melody b

  block Orbit repeats 8
    preset b
    procedure a
    melody b
`
    },
    {
        id: 'ocr-blues',
        title: 'OCR Blues',
        description: 'A nine-cycle blues in three octave layers, built on even/odd arpeggios and shifting keys.',
        tags: ['Blues', '9 cycles', 'Odd/even'],
        bpm: 120,
        mr: `song "OCR Blues"
version 3
repeats 9

melodies
  melody A
    notes
      4n:1
      4n:-2
      4n:2
      4n:0

  melody B
    notes
      4n:2
      4n:0
      4n:5
      4n:-2

  melody C
    notes
      4n:2
      4n:0
      4n:5
      4n:-2

  melody D
    notes
      4n:2
      4n:0
      4n:5
      4n:-2

presets
  preset AjustesAHigh
    PLAYMODE EVEN_ASC_ODD_ASC
    WIDTH 3
    GAP 3
    OCT 4

  preset AjustesBHigh
    PLAYMODE EVEN_ASC_ODD_ASC
    WIDTH 3
    GAP 4
    OCT 4

  preset AjustesCHigh
    PLAYMODE EVEN_ASC_ODD_ASC
    WIDTH 3
    GAP 4
    KEY 2
    SCALE BLUE
    OCT 4

  preset AjustesDHigh
    PLAYMODE EVEN_ASC_ODD_ASC
    WIDTH 3
    GAP 4
    KEY 4
    SCALE BLUE
    OCT 2

  preset AjustesAMid
    PLAYMODE EVEN_ASC_ODD_ASC
    WIDTH 3
    GAP 3
    OCT 0

  preset AjustesBMid
    PLAYMODE EVEN_ASC_ODD_ASC
    WIDTH 3
    GAP 4
    OCT 0

  preset AjustesCMid
    PLAYMODE EVEN_ASC_ODD_ASC
    WIDTH 3
    GAP 4
    KEY 2
    SCALE BLUE
    OCT 0

  preset AjustesALow
    PLAYMODE EVEN_ASC_ODD_ASC
    WIDTH 3
    GAP 3
    OCT -1

  preset AjustesBLow
    PLAYMODE EVEN_ASC_ODD_ASC
    WIDTH 3
    GAP 4
    OCT -1

  preset AjustesCLow
    PLAYMODE EVEN_ASC_ODD_ASC
    WIDTH 3
    GAP 4
    KEY 2
    SCALE BLUE
    OCT -1

  preset AjustesDLow
    PLAYMODE EVEN_ASC_ODD_ASC
    WIDTH 3
    GAP 4
    KEY 4
    SCALE BLUE
    OCT 4

part Piano
  block A
    preset AjustesAHigh
    melody A

  block B
    preset AjustesBHigh
    melody B

  block C
    preset AjustesCHigh
    melody C

  block D
    preset AjustesDHigh
    melody D

part Bajo
  block A
    preset AjustesAMid
    melody A

  block B
    preset AjustesBMid
    melody B

  block C
    preset AjustesCMid
    melody C

part Contrabajo
  block A
    preset AjustesALow
    melody A

  block B
    preset AjustesBLow
    melody B

  block C
    preset AjustesCLow
    melody C

  block D
    preset AjustesDLow
    melody D
`
    },
    {
        id: 'clockwork',
        title: 'Clockwork',
        description: 'A mechanical clockwork of single-note patterns, echo arpeggios and a closing chord.',
        tags: ['Pattern', 'Single notes', 'Odd/even'],
        bpm: 120,
        mr: `song Clockwork
version 3
repeats 2

melodies
  melody A
    notes default 4n
      0
      2
      4
      6
      4
      2

  melody B
    notes
      1n:0
      1n:2
      1n:0
      1n:5
      1n:3
      1n:6

  melody C
    notes
      1n:0
      1n:-1
      1n:-2

presets
  preset A
    SCALE WHITE
    COLLAPSE LOW_HIGH
    OCT 3
    PLAYMODE SINGLE
    PATTERN 8n:0 8n:2 8n:5 8n:3
    KEY 0

  preset B
    SCALE BLUE
    COLLAPSE NONE
    OCT 0
    PLAYMODE ODD_ASC_EVEN_DESC
    WIDTH 3
    GAP 7
    KEY 2

  preset C
    SCALE BLUE
    COLLAPSE NONE
    OCT 3
    PLAYMODE ODD_ASC_EVEN_DESC
    WIDTH 3
    GAP 1
    KEY 4

part Piano
  block Main repeats 2
    preset A
    melody A

    block Echo
      preset B
      melody B

  block END
    preset C
    melody C

  block Main repeats 2
    preset B
    melody A
`
    },
    {
        id: 'nocturne',
        title: 'Nocturne',
        description: 'A dark chord nocturne with inversion, octave shifts and a delicate decoration.',
        tags: ['Chord', 'Decoration', 'Inversion'],
        bpm: 72,
        mr: `song Nocturne
version 3
repeats 2
bpm 72

melodies
  melody Night
    notes
      2n:0
      2n:-3
      2n:2
      2n:-5

  melody Glass
    notes
      4n:2
      4n:4

presets
  preset NightAjustes
    SCALE BLACK
    OCT 2
    PLAYMODE CHORD
    WIDTH 3
    GAP 2
    INV 1
    SHIFTSTART 1
    SHIFTSIZE 2
    SHIFTVALUE 1
    DECORATION 4t:0 8t:-2

  preset GlassAjustes
    SCALE BLUE
    OCT 3
    PLAYMODE EVEN_ASC_ODD_DESC
    WIDTH 4
    GAP 3
    DECORATION 4t:0 4t:4

part Piano
  block Night
    preset NightAjustes
    melody Night

  block Glass
    preset GlassAjustes
    melody Glass
`
    },
    {
        id: 'aurora',
        title: 'Aurora',
        description: 'A rising figure that changes scale, mode and key between each pass.',
        tags: ['Variables', 'Scale shift', 'Key'],
        bpm: 92,
        mr: `song Aurora
version 3
repeats 1
bpm 92

vars
  $mode = ASCENDING
  $scale = BLUE
  $view = NONE
  $oct = 2

melodies
  melody Rise
    notes
      8n:0
      8n:2
      8n:4
      8n:6

presets
  preset RiseAjustes
    OCT $oct
    SCALE $scale
    COLLAPSE $view
    PLAYMODE $mode
    WIDTH 3
    GAP 2

  preset RiseGlassAjustes
    OCT 3
    SCALE $scale
    COLLAPSE $view
    PLAYMODE $mode
    WIDTH 3
    GAP 2
    KEY 7

procedures
  procedure RiseProcedimiento
    VARY $oct 1
    ASSIGN $mode RANDOM
    ASSIGN $scale WHITE
    ASSIGN $view LOW_HIGH

part Aurora
  block Rise repeats 2
    preset RiseAjustes
    procedure RiseProcedimiento
    melody Rise

part Glass
  block Rise repeats 2
    preset RiseGlassAjustes
    procedure RiseProcedimiento
    melody Rise
`
    },
    {
        id: 'rainfall',
        title: 'Rainfall',
        description: 'Fast pattern droplets with three-note decorations falling around each arpeggio.',
        tags: ['Pattern', 'Decoration', 'Arpeggio'],
        bpm: 100,
        mr: `song Rainfall
version 3
repeats 2
bpm 100

melodies
  melody Rain
    notes
      8n:0
      8n:2
      8n:-2
      8n:4

presets
  preset RainAjustes
    SCALE WHITE
    OCT 3
    PLAYMODE EVEN_ASC_ODD_DESC
    WIDTH 2
    GAP 3
    PATTERN 4t:0 4t:-1
    DECORATION 16n:0 16n:2 16n:-2

part Piano
  block Rain
    preset RainAjustes
    melody Rain
`
    },
    {
        id: 'meridian',
        title: 'Meridian Fugue',
        description: 'A three-part fugue built from three melodies, octave patterns and per-block overrides.',
        tags: ['Fugue', 'Three parts', 'Overrides'],
        bpm: 110,
        mr: `song "Meridian Fugue"
version 3
bpm 110

melodies
  melody A
    notes
      2n:4
      1n:2
      2n:0
      2n:-2

  melody B
    notes default 2n
      1
      4
      5

  melody C
    notes default 1n
      2
      5
      3

presets
  preset A
    PLAYMODE EVEN_ASC_ODD_DESC
    OCT 4
    INTENSITY_PATTERN 10 20 30 40 50 80 100 110
    GAP 3

  preset B
    PLAYMODE ODD_ASC_EVEN_ASC
    OCT 3
    INTENSITY_PATTERN 10 20 30 40 50 80 100 110
    GAP 4

  preset C
    OCT 0
    OCTAVE_PATTERN 3 2 1
    WIDTH 2
    PATTERN 2n:1 4n:-1
    INTENSITY_PATTERN 40 50 90 120

  preset D
    OCT 0
    OCTAVE_PATTERN 3 2 1
    WIDTH 3
    PATTERN 2n:-1 4n:1
    INTENSITY_PATTERN 40 50 90 120

part
  block repeats 2
    preset B
    melody A

  block
    preset D
    melody C

  block
    preset D
    overrides
      DECORATION 4n:2 4n:1
    melody C

part
  block repeats 2
    preset B
    overrides
      OCT 0
    melody A

  block
    preset D
    overrides
      OCT -1
      PLAYMODE EVEN_ASC_ODD_ASC
      INV 3
      PATTERN 4n:1 4n:0
    melody C

  block
    preset D
    overrides
      OCT -1
      PLAYMODE EVEN_ASC_ODD_ASC
      INV 2
      PATTERN 4n:-1 4n:1 4n:0
    melody C

part
  block repeats 2
    preset B
    overrides
      OCT 0
    melody A

  block
    preset D
    overrides
      OCT 0
      PLAYMODE EVEN_ASC_ODD_ASC
      INV 2
      PATTERN 4n:3 4n:2
    melody C

  block
    preset D
    overrides
      OCT 0
      PLAYMODE ODD_DESC_EVEN_ASC
      INV 1
      PATTERN 4n:4 4n:3
    melody C
`
    },
    {
        id: 'chinese-shoes',
        title: 'Chinese shoes',
        description: 'A seven-cycle nested-block study with three melodies, shifting octaves and odd/even arpeggios.',
        tags: ['Nested blocks', 'Odd/even', 'Seven cycles'],
        bpm: 120,
        mr: `song "Chinese shoes"
version 3
repeats 7

melodies
  melody A
    notes default 1n
      1
      6
      -3
      4
      4n:1
      0
      4n:2
      4n:5

  melody B
    notes
      4n:1
      4n:6
      4n:-3
      4n:4

  melody C
    notes
      4n:2
      4n:7
      4n:-2
      4n:5

presets
  preset A
    OCT 0
    PLAYMODE ASCENDING
    WIDTH 3
    INV 1
    KEY 0
    SCALE WHITE
    COLLAPSE NONE
    GAP 1

  preset B
    OCT 3
    PLAYMODE EVEN_DESC_ODD_DESC
    WIDTH 3
    GAP 1
    KEY 0
    INV 0

  preset C
    OCT 2
    PLAYMODE EVEN_DESC_ODD_DESC
    WIDTH 5
    KEY 0
    SCALE WHITE
    COLLAPSE LOW_HIGH
    GAP 3

  preset D
    OCT 1
    PLAYMODE EVEN_DESC_ODD_DESC
    WIDTH 5
    KEY 3
    SCALE WHITE
    COLLAPSE LOW_HIGH
    GAP 2

part
  block repeats 2
    preset A
    melody A

    block
      preset B
      melody A

      block repeats 2
        preset C
        melody B

        block repeats 2
          preset A
          melody B

          block
            preset D
            melody C

      block
        preset A
        melody C

part
  block repeats 2
    preset B
    melody A

    block
      preset A
      melody A

      block repeats 2
        preset A
        melody B

        block repeats 2
          preset B
          melody B

          block
            preset D
            melody C

      block
        preset B
        melody C
`
    },
    {
        id: 'shop-pen',
        title: 'Shop Pen',
        description: 'A four-pass modulation study with a decorated pattern and three anchored changes.',
        tags: ['Modulate', 'Pattern', 'Decoration'],
        bpm: 80,
        mr: `song "Shop Pen"
version 3
bpm 80
repeats 4

melodies
  melody "Melody 1"
    notes default 2m
      0

presets
  preset "Preset 1"
    OCT 1
    PLAYMODE ODD_DESC_EVEN_DESC
    WIDTH 3
    PATTERN 4n:0 4n:1 4n:2 4n:3 4n:4 4n:5 4n:6
    SCALE WHITE
    COLLAPSE BOTH_LOW
    GAP 4
    DECORATION 4n:1 4n:0

procedures
  procedure A
    MODULATE RED FROM 1 TO 1

  procedure B
    MODULATE BLUE FROM 2 TO 1

  procedure C
    MODULATE WHITE FROM 1 TO 1

part
  block
    preset "Preset 1"
    procedure A
    melody "Melody 1"

  block
    procedure B
    melody "Melody 1"

  block
    preset "Preset 1"
    procedure C
    melody "Melody 1"
`
    },
    {
        id: 'allariz',
        title: 'Allariz',
        description: 'A five-cycle, two-part study with collapsed WHITE chords, decorated patterns and four tritone procedures.',
        tags: ['Five cycles', 'Collapse', 'Modulate', 'Tritone', 'Two parts'],
        bpm: 120,
        mr: `song Allariz
version 3
repeats 5

melodies
  melody "Melody 1"
    notes default 1n
      -1
      0

  melody "Melody 2"
    notes default 1n
      0
      1
      2
      3

presets
  preset "Preset 1"
    SCALE WHITE
    WIDTH 5
    PLAYMODE CHORD
    PATTERN 4n:0 4n:-1
    DECORATION 4n:0 4n:4
    COLLAPSE BOTH_HIGH
    GAP 3
    OCT 1
    INV 1
    INTENSITY_PATTERN 30 60 100 10 120 50 90 30

procedures
  procedure "Procedure 1"
    MODULATE BLUE FROM 1 TO 1

  procedure "Procedure 2"
    MODULATE BLACK FROM 1 TO 1

  procedure "Procedure 3"
    REMOVE TRITONE KEEP 2

  procedure "Procedure 4"
    INVERT TRITONE

part
  block repeats 2
    preset "Preset 1"
    melody "Melody 1"

  block repeats 2
    preset "Preset 1"
    procedure "Procedure 1"
    melody "Melody 2"

  block repeats 2
    preset "Preset 1"
    procedure "Procedure 2"
    melody "Melody 2"

  block repeats 2
    preset "Preset 1"
    procedure "Procedure 3"
    melody "Melody 2"

  block repeats 2
    preset "Preset 1"
    procedure "Procedure 4"
    melody "Melody 2"

part
  block repeats 2
    preset "Preset 1"
    overrides
      PLAYMODE EVEN_ASC_ODD_DESC
      WIDTH 2
      OCT 0
      INV 0
    melody "Melody 1"

  block repeats 2
    preset "Preset 1"
    overrides
      PLAYMODE ODD_DESC_EVEN_ASC
      WIDTH 2
      OCT 0
      INV 2
    procedure "Procedure 1"
    melody "Melody 2"

  block repeats 2
    preset "Preset 1"
    overrides
      PLAYMODE ODD_DESC_EVEN_ASC
      WIDTH 2
      OCT 0
      INV 2
    procedure "Procedure 2"
    melody "Melody 2"

  block repeats 2
    preset "Preset 1"
    overrides
      PLAYMODE ODD_DESC_EVEN_ASC
      WIDTH 2
      OCT 0
      INV 2
    procedure "Procedure 3"
    melody "Melody 2"

  block repeats 2
    preset "Preset 1"
    overrides
      PLAYMODE ODD_DESC_EVEN_ASC
      WIDTH 2
      OCT 0
      INV 2
    procedure "Procedure 4"
    melody "Melody 2"
`
    },
    {
        id: 'argumental',
        title: 'Argumental',
        description: 'An eight-cycle, three-part study of SPAN 3 LEFT navigation, inversion and decorated patterns.',
        tags: ['Eight cycles', 'Three parts', 'SPAN 3 LEFT'],
        bpm: 80,
        mr: `song Argumental
version 3
bpm 80
repeats 8

melodies
  melody M1
    notes default 2m
      1

  melody M2
    notes default 2m
      3

  melody M3
    notes default 2m
      5

presets
  preset X
    DECORATION 4n:0 4n:2 4n:-1
    PLAYMODE EVEN_ASC_ODD_ASC
    PATTERN 4n:0 4n:2
    WIDTH 3
    INV 2
    OCT 1
    SCALE WHITE
    COLLAPSE LOW_HIGH

  preset Y
    OCT 1
    PLAYMODE ASC_DESC
    COLLAPSE NONE
    DECORATION 4n:0 4n:2 4n:1
    PATTERN 4n:2 4n:2
    SCALE WHITE
    WIDTH 3
    INTENSITY 30

  preset Z
    OCT 3
    PLAYMODE CHORD
    COLLAPSE NONE
    DECORATION 4n:0 4n:2 4n:1
    PATTERN 4n:2 4n:2
    SCALE WHITE
    WIDTH 3

procedures
  procedure P1
    ADD TRITONE KEEP 1 SPAN 3 LEFT

  procedure P2
    INVERT TRITONE

  procedure P3
    INVERT TRITONE

part
  block A
    preset X
    melody M1

  block B
    preset X
    melody M2

  block C
    preset X
    procedure P1
    melody M3

  block D
    preset X
    procedure P3
    melody M3

  block E
    preset X
    procedure P2
    melody M3

part
  block A
    preset Y
    melody M1

  block B
    preset Y
    melody M2

  block C
    preset Y
    procedure P1
    melody M3

  block D
    preset Y
    procedure P3
    melody M3

  block E
    preset Y
    procedure P2
    melody M3

part
  block A
    preset Y
    melody M1

  block B
    preset Y
    melody M2

  block C
    preset Y
    procedure P1
    melody M3

  block D
    preset Y
    procedure P3
    melody M3

  block E
    preset Y
    procedure P2
    melody M3
`
    },
    {
        id: 'spider-man',
        title: 'Spider-man',
        description: 'A two-cycle, two-part study with SPAN 2, inversions, a MODULATE anchor and stateful presets.',
        tags: ['Two cycles', 'Two parts', 'SPAN 2', 'Modulate'],
        bpm: 120,
        mr: `song Spider-man
version 3
repeats 2

melodies
  melody "Melody 1"
    notes default 1n
      1
      0

presets
  preset "Preset 1"
    OCT 0
    SCALE WHITE
    PLAYMODE ODD_ASC_EVEN_ASC
    WIDTH 3
    DECORATION 4n:2 4n:1
    PATTERN 4n:0 4n:3 4n:1
    INV 1
    COLLAPSE HIGH_LOW

  preset "Preset 2"
    OCT 0
    COLLAPSE NONE
    PLAYMODE ODD_DESC_EVEN_DESC
    INV 3

procedures
  procedure "Procedure 1"
    INVERT TRITONE

  procedure "Procedure 2"
    ADD TRITONE KEEP 1 SPAN 2

  procedure "Procedure 3"
    ADD TRITONE KEEP 2

  procedure "Procedure 4"
    ADD TRITONE KEEP 1

  procedure "Procedure 5"
    MODULATE WHITE FROM 2 TO 1

part
  block
    preset "Preset 1"
    melody "Melody 1"

  block
    preset "Preset 1"
    procedure "Procedure 1"
    melody "Melody 1"

  block
    preset "Preset 1"
    procedure "Procedure 2"
    melody "Melody 1"

  block
    preset "Preset 2"
    procedure "Procedure 3"
    melody "Melody 1"

  block
    preset "Preset 2"
    procedure "Procedure 4"
    melody "Melody 1"

  block
    preset "Preset 2"
    procedure "Procedure 5"
    melody "Melody 1"

part
  block
    preset "Preset 1"
    overrides
      OCT 3
    melody "Melody 1"

  block
    preset "Preset 1"
    overrides
      OCT 3
    procedure "Procedure 1"
    melody "Melody 1"

  block
    preset "Preset 1"
    overrides
      PLAYMODE CHORD
      OCT 2
    procedure "Procedure 2"
    melody "Melody 1"

  block
    preset "Preset 2"
    overrides
      KEY 1
    procedure "Procedure 3"
    melody "Melody 1"

  block
    preset "Preset 2"
    overrides
      WIDTH 3
    procedure "Procedure 4"
    melody "Melody 1"

  block
    preset "Preset 2"
    procedure "Procedure 5"
    melody "Melody 1"
`
    }
];

export function createExampleSong(example: ExampleSong): Song {
    const document = parseSong(example.mr);
    // Examples may declare vars (`$oct`, `$mode`...). Apply them before the
    // song reaches the editor or the player so commands do not silently fall
    // back to defaults and the live panel can serialize the declaration.
    applyDocumentVariables(document);
    return document.song;
}
