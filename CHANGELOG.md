# Changelog

All notable changes to **Carmen**. Format based on
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and
[Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- Add autoplay to the modulation lab with per-step triads, randomized notes on odd and even beats, and repeatable playback.
- Explore one-step modulations in the lab with live filters, playable previews and reversible history.
- Classify tritone changes and query single-step destinations by intent with `npm run research:transitions`.
- Add a local polyphonic modulation lab with route filters, keyboard navigation and real-time tritone distances via `npm run lab:modulation`.
- Catalogue one-note substitutions from WHITE with `npm run research:substitutions`.
- Find shortest paths through 60 seven-note scales with optional triad and tritone filters via `npm run research:graph`.
- Compare shortest modulation paths, persistent triads and tritone reversals with `npm run research:compare`.
- Publish reproducible compact view studies in the [research catalogue](research/README.md).

## [2.0.0] - 2026-12-10

### Added

- Add a compact view catalogue with Markdown, JSON and LaTeX exports via `npm run research:views`.
- **Scale views**: presets accept `COLLAPSE BOTH_HIGH|BOTH_LOW|LOW_HIGH|HIGH_LOW|NONE`. A view projects the active scale (defined on relative notes, before `KEY`), keeps the parent scale's tonic/key/center and reindexes the visible degrees. WHITE, BLUE, RED and BLACK expose four views each (two tritone groups); GREEN and PINK are new three-semitone scales with eight three-letter views each; TONES and FULL are no-ops by design. The preset editor lists the modes with a scale preview: parent degrees are hollow circles and the notes kept by the view are filled.
- **MODULATE**: procedures accept `MODULATE <target> FROM <from> TO <to>`. It anchors the current scale's tritone to the target scale's tritone, derives the exact `KEY` (the user writes the anchor, not the key) and changes both scale and key for the rest of the song. The change survives block overrides and is applied by playback and the MIDI compiler.
- **Tritone-count commands**: procedures accept `ADD TRITONE KEEP <n>`, `REMOVE TRITONE KEEP <n>` and `INVERT TRITONE`. Tritones are oriented by their first appearance in the scale (`F–B` ≠ `B–F`); the search preserves the requested position and then maximises preserved oriented tritones and shared notes. `INVERT TRITONE` is `KEY + 6`. The change survives block overrides and is applied by playback and the MIDI compiler. `REMOVE TRITONE` from WHITE is a no-op (use `COLLAPSE` to reach a five-note view without tritones). `KEEP` counts in the larger scale of the pair: destination when adding, source when removing.
- **SPAN navigation**: `ADD`/`REMOVE TRITONE KEEP <n>` accept an optional `SPAN` when entering level 2: `SPAN 2` → BLUE, `SPAN 3 LEFT` → GREEN, `SPAN 3 RIGHT` → PINK, `SPAN 4` → RED. `SPAN 3` requires `LEFT`/`RIGHT`; `SPAN 2`/`4` reject them. Without `SPAN`, the previous best-candidate search is preserved. This keeps the operation destination-agnostic: the user chooses the tritone geometry, not the scale name.
- **Examples**: added **Shop Pen**, a four-pass modulation study that combines a decorated pattern with three anchored `MODULATE` procedures.
- **Examples**: added **Allariz**, a five-cycle, two-part study with collapsed WHITE chords, decorated patterns and a BLUE key change.
- **Examples**: added **Argumental**, an eight-cycle, three-part study of `SPAN 3 LEFT`, inversion and decorated patterns.
- **Examples**: added **Spider-man**, a two-cycle, two-part study with `SPAN 2`, inversions, a `MODULATE` anchor and stateful presets.
- **npm packages**: `carmen-core@2.0.0` and `carmen-cli@2.0.0` are published with this release; the CLI understands `.mr` v3.
- **Brand lockup**: the header now pairs the keyboard mark with “Carmen”, the descriptor “The harmonic sequencer” and the release version, read from `package.json`.

### Fixed

- **Example tempos**: Argumental and Shop Pen now load at 80 BPM in both the library and the sequencer.
- **Pattern timing follows the song BPM**: pattern-generated notes now use the song tempo instead of a fixed 120 BPM, and live BPM changes rescale pattern-generated seconds and pending turns.
- **Typed variables in procedures**: `ASSIGN` accepts numeric, scale, playmode and free-string variables, and `VARY` offers numeric, scale and playmode variables, normalising values to the variable type.
- **Pattern inputs keep their spaces**: the text inputs for `OCTAVE_PATTERN`, `INTENSITY_PATTERN` and `INTENSITY_RAMP` now have enough width for multi-value patterns.
- **Numeric fields are tappable on mobile**: on coarse pointers up to 768px, every numeric field (song repeats and BPM, preset and procedure values, variables, block repeats) is now 44px tall with a 16px font instead of 20-36px at 11-14px, so it can be tapped without aiming and iOS does not auto-zoom on focus. Unsigned fields request the numeric keyboard (`inputmode="numeric"`); signed fields keep the keyboard `type="number"` asks for, since the iOS numeric pad has no minus key. No new steppers, and desktop is unchanged.
- **Notes are editable by touch on mobile**: selecting a note on a touch screen now shows an editing bar under the melody with 44px controls for value −/+, duration −/+ (including the inherited state), rest toggle, insert and delete — the same operations the wheel and keyboard already offered on desktop, where nothing changes. Notes and the add-note button also grow to 44px tall on touch screens. Insert and delete now also work for notes inside a `(...)` group, which previously only worked at the top level.
- **Labeled buttons no longer clipped**: the global 20×20px icon-button rule also squeezed buttons with a text label (Validate/Apply/Revert in the `.mr` dialog rendered as "Vali"/"Apl"/"Rev"). Labeled buttons now size to their text, with a 44px minimum height on touch screens.
- **Parts and blocks fit on mobile**: at 768px and below, parts stack vertically at full width instead of a horizontally scrolling row (three parts were 800px of content in a 332px viewport), the resize splitters are hidden, and block headers wrap within the available width instead of forcing a 500px minimum that pushed block actions off-screen. Block header actions are 44px touch targets on coarse pointers. Desktop layout is unchanged.

### Changed

- **Local fonts**: Carmen ships Manrope and Fraunces with the web app. Building and running the app no longer requires access to Google Fonts.
- **`.mr` format v3**: files now use `version 3`. The parser rejects `version 2` and earlier.
- **PENTA removed**: `SCALE PENTA` is no longer valid. Use `SCALE WHITE` + `COLLAPSE LOW_HIGH` (or `SCALE BLUE` + `COLLAPSE HIGH_LOW`) to get the same notes with an explicit parent.
- **Dependencies**: updated Angular to 21.2.27, the Angular CLI/build toolchain to 21.2.32, and `tslib`, `flatted` and `primeicons` to their latest compatible releases. `tone` stays pinned to 14.8.26 because 14.8.27+ changes its browser/ESM packaging and Angular resolves an empty module.

## [1.1.1] - 2026-11-12

### Added

- **npm packages**: published `carmen-core@1.1.0` and `carmen-cli@1.1.0`; install the CLI with `npm install -g carmen-cli`.

### Changed

- **App header logo**: the web app now uses the Carmen keyboard wordmark in the top bar instead of the placeholder `C` mark, keeping its fixed black-and-white palette in both themes.
- **Meridian example**: replaced with **Meridian Fugue**, a three-part fugue using octave patterns, intensity patterns and per-block overrides.
- **README**: expanded the introduction with the **Particle Music** rationale and linked the theory repository from the documentation list.

## [1.1.0] - 2026-11-10

### Added

- **Carmen logo**: added the final keyboard wordmark to `src/assets/brand/` and the README (English and Spanish).
- **Examples**: added **Glass Orbit** and refreshed **Clockwork**; the Examples panel keeps twelve complete songs.
- **Block preset overrides**: a block can keep a shared preset and add an `overrides` section with local settings. Overrides apply after the base preset and only to the block's own notes; children and siblings keep the base preset. The block editor exposes them as an inline settings row with a sliders icon and a plus button.
- **Octave pattern**: presets accept `OCTAVE_PATTERN` (e.g. `1 0 -1 2`) to repeat the block's own generated melody at octave offsets relative to `OCT`. Child blocks are unaffected; the pattern repeats on each block pass and works in both playback and the MIDI compiler.
- **Top-level block drag & drop**: blocks at the first level of a part now have a drag handle. They can be reordered within the part, moved to another part, or dropped on another block's header to nest as its last child. Child blocks keep the existing tree drag & drop for reordering and nesting.
- **Unparent nested blocks**: a nested block can be dropped on a wide dashed top-level zone at the bottom of a part to move it out of its parent. Tree insertion lines are thicker (4px, 6px when active) for easier targeting.
- **Live web app**: the production build is published on GitHub Pages at <https://antoniovazquezaraujo.github.io/carmen/app/>; the user documentation stays at the site root. Pushing a `v*` tag (or running the workflow manually) deploys the app under `/app/`.
- **Intensity**: melody notes accept `@1–127` (also on groups), and presets accept `INTENSITY`, `INTENSITY_PATTERN` and `INTENSITY_RAMP`. Playback and the MIDI compiler carry the intensity as MIDI velocity; the profile counts generated notes in playback order, and an explicit `@` wins over ramp/pattern. The melody editor shows and preserves intensities. The intensity profile is local to the block that declares it: it applies to that block's own notes and the previous profile is restored before children/siblings; other preset settings keep persisting.

### Changed

- Playing block and content-library headers use a lighter background and fill the full row; the curved left accent that looked like an open bracket is removed.
- **Rebranding to Carmen**: the product name, app title, README, user docs and GitHub URLs now use Carmen. The `.mr` format and `--mr-*` identifiers remain unchanged.
- **npm packages and CLI**: the workspace packages are now `carmen-core` and `carmen-cli`; the CLI installs a single `carmen` binary (`compile`, `check`, `version`, `help`). The legacy `moderanger-mid` alias is removed. The Angular build output moved to `dist/carmen/browser`, and the web release asset is now `carmen-web.zip`.
- Block headers no longer duplicate the content edit action with chips; the pencil buttons next to the melody/preset/procedure selects remain the shortcut to their library entry.
- The duration wheel and default-duration selectors now include `2m` and `4m`; `1m` is omitted because it equals `1n` in 4/4. Other measure counts can still be written in the `.mr` text.
- Scale variables in the variables panel now use the same selector as presets, including the degree-ring preview of each scale on hover.
- A melody's own default duration now prevails over the global default while editing that melody; the visible "Default duration" label in the content library became a tooltip on the selector.

### Fixed

- Measure durations (`1m`, `2m`, ...) now work in every play mode, groups and the MIDI compiler. The parser already accepted them, but the note-generation validation rejected them for chords/arpeggios and silently replaced the event with a rest; a measure is four beats (4/4).

### Removed

- `PATTERN_GAP` removed from the language, parser/serializer, player, GUI, corpus and user documentation. It was a deprecated no-op; a `.mr` file that still contains it now fails with a migration error pointing to `DECORATION`.

### Internal

- Removed the unwired v2 melody-editor/player prototype, its services and tests, plus the unused `config`, `keyboard` and `unsaved-changes` code (~5.2k LOC). The live `global-state` and `note-generation-unified` services, `error-handler.service.ts` and the `@moderanger/core/music-element-utils` API with its test are kept.

## [1.0.0] - 2026-11-08

### Added

- **Content libraries (`.mr` v2)**: songs now define reusable `melodies`, `presets` (playback settings, formerly commands) and `procedures` (operations). Blocks are structural: they nest and may reference at most one melody, one preset and one procedure. Editing a library entry updates every block that uses it.
- **Playback highlighting**: the block being played and its melody/preset/procedure rows are highlighted, including when the content rows are collapsed. The highlight uses a dark neutral background rather than white.
- **Secondary controls**: toolbar actions, tabs, content chips and small action buttons now use a dark neutral background with white text/icons instead of white surfaces.
- **Preset editor help**: playback settings expose a short tooltip description; Shift is offered as a single option that inserts `SHIFTSTART`, `SHIFTSIZE` and `SHIFTVALUE` together.
- **Scale previews**: the scale setting shows a 3-column, 12-cell degree-ring preview for WHITE, BLUE, RED, BLACK, PENTA, TONES and the 12-note FULL scale while the scale list is open.
- Unified **`moderanger` CLI** with `compile`, `check`, `version` and `help` subcommands, prepared for publication as `@moderanger/cli`; `moderanger-mid` remains a compatibility alias for `compile`.
- Experimental **`.mr` → MIDI compiler**: `moderanger compile song.mr` (or `npm run midi -- song.mr` during development) writes a Standard MIDI File type 1 (960 PPQ, one track per part) without a browser. The compiler has a pure core (no Angular/Tone) and a precompiled CLI (`npm run build:cli`) that follows the player's musical semantics (parts, structural blocks, content libraries, repeats, settings, operations, `PATTERN`, chords and arpeggios). `--json` exposes the compiled event model. WAV rendering is out of scope.
- Complete `.mr` language v1: parser, serializer, stable round-trip, `line:column` errors and `.mr` file support (Phase 1).
- In-app `.mr` text view (Phase 2): live validation, apply/revert and per-part/block source map.
- Save/load `.mr` from the UI (Phase 3).
- `PATTERN` accepts string variables; the pattern is applied **before** the playmode (new `PLAYMODE SINGLE`).
- `SHIFTSTART`/`SHIFTSIZE`/`SHIFTVALUE` now shift the generated chord window by whole octaves (window clamped to the chord, `SHIFTSIZE 0` is a no-op); `PATTERN_GAP` decoration remains format-only.
- While playing, the Notes editor highlights the **source note** that is sounding with a subtle blue glow (`playing` class), including when it sounds as chord/arpeggio or expands through `PATTERN`. `SongPlayer` exposes `playingSources$` (`blockId` + `sourcePath`) on the 16n tick with a ~100 ms minimum visibility and full cleanup on stop/end; the origin is internal metadata and the `.mr` does not change.
- New `DECORATION` command: decorates **every note of the generated chord/arpeggio** with per-item offsets (`offset` or `duration:offset`, duration `4t` by default), applied after `WIDTH`/`GAP`/`INV`/`SHIFT`, combined with `PATTERN` and ignored by `PLAYMODE SINGLE`. Item durations are note metadata in v1 (the playmode decides the timing: chord notes sound together for the event duration, arpeggios split it evenly). `PATTERN` is untouched and `PATTERN_GAP` is now documented as deprecated (no effect).
- Groups inside `PATTERN` with subdivision and strict measure validation.
- String variables (melodies) are listed and editable in the sidebar.
- English translation of the `.mr` manual (Spanish version kept as `docs/user/manual_es.md`).
- Inherited note duration is visible/editable with the mouse wheel (hover); cycle includes returning to "empty".
- Block tree hierarchy guides: a subtle vertical line per nesting level and a short horizontal connector toward each block (file-explorer style, neutral and with no active-branch highlight).
- Project infrastructure: CI (tests + coverage + build), `develop`/`main` PR workflow, releases with a web artifact and automatic user-docs publishing.

### Changed

- **`.mr` format 2 is a clean break**: the `blocks`/`use` block library and inline block content are removed, with no compatibility reader or migration. The parser, serializer, player, MIDI compiler, GUI, examples, corpus and user manuals now use the content-library model.
- **Deprecation cleanup**: removed the unused `@angular/animations` runtime/provider and migrated the PrimeNG preset from the deprecated `@primeng/themes` to `@primeuix/themes`.
- **Standalone components**: every component is standalone and `EditorModule` has been removed. `AppComponent` imports `SongEditorComponent` directly; each component declares its own Angular and PrimeNG dependencies.
- **Application builder**: migrated the Angular build from the webpack browser builder to `@angular/build:application` (esbuild/Vite). The production output now lives under `dist/moderanger/browser`; the release workflow and release docs were updated accordingly.
- **Control flow templates**: migrated `*ngIf`, `*ngFor` and `*ngSwitch` to Angular's `@if`, `@for` and `@switch`. The rendered behavior is unchanged; template-contract tests were updated to the new syntax.
- **Dependency audit cleanup**: removed unused `ts-prune` and `rimraf`, updated `ts-jest` and added scoped overrides for `fast-uri` and `picomatch`. The production audit is clean and the development tree has no critical or high advisories; see `docs/developer/analysis/npm-audit-2026-11.md`.
- **Toolchain modernization**: Angular 13 → 21, Node 16 → 22, TypeScript 4.5 → 5.9, PrimeNG 13 → 21 (Aura theme), Jest 29 → 30, PrimeIcons 8 and PrimeFlex 4. The `.mr` language, parser, player and user-visible behavior are unchanged. NgModules, the webpack builder and the existing `*ngIf`/`*ngFor` templates are intentionally retained for a separate follow-up.
- **Warm Studio UI refresh**: the app now has a branded shell, a warm paper palette, editorial display type, card-based panels, consistent toolbar controls and a calmer visual hierarchy. The editor adds a contextual **Help** guide and a **Load example** song so new users can start with real content.
- Removed the first-run Parts empty-state card and the reusable-blocks empty message; the `+` actions in each panel remain.
- Light/dark theme selector in the top bar. The chosen theme persists in `localStorage`, follows the system preference on first visit and is applied before the first paint to avoid a flash.
- The `.mr` toolbar button now opens a fixed live panel on the right with the canonical song text, refreshed after every model change. The advanced editor (validate/apply/revert) remains available through **Edit** in that panel.
- PLAYMODE selectors now use compact symbols (`↑`, `↓`, `○`, `●`, `≋`, `↯`, `•`) with the full canonical name and description in the tooltip/`aria-label`.
- In-app **Examples side panel** with twelve complete `.mr` songs, including Karmel, Dodecaedro, itemaneR, OCR Blues and Chinese shoes, a two-part miniature, pattern studies and chord/decoration pieces. Clicking a title loads it and starts playback immediately. The song-text and Examples panels can be open together and resized with draggable splitters.
- Song toolbar actions now read **Source**, **Examples**, **Load** and **Save**, with the label before the icon; **Examples** sits next to **Source** and only **Help** stays at the right edge.
- The Parts panel starts collapsed; it still opens automatically when a part is added or an example is loaded.
- Loading an example now applies its declared variables (`vars`) before the song reaches the editor/player, so commands such as `OCT $oct` or `PLAYMODE $mode` no longer fall back silently to defaults.
- Part actions now sit next to the part name instead of being pushed to the right edge of the card.
- Block repeats stay on the same row as the block name, before duplicate/delete. Reusable block definitions no longer show a second collapsible header just to expose their repeats.
- Block-reference controls (move, edit, duplicate, remove) now sit immediately after the reference `×N` instead of being pushed to the far right of the row.
- Song toolbar controls (name, Repeat, BPM, Play/Stop, default duration, metronome, text view and save/load) now share a **30px height**; the `.mr` text button uses a document icon and keeps its tooltip.
- Pressing **Play** while the song is already playing now restarts it from the beginning (internally Stop + Play) instead of requiring the Stop button first. The icon stays Play; the dedicated Stop button remains.
- Removed the decorative commas between commands, operations and melody notes; the free-text rows keep their spacing and typography without separator glyphs.
- Parts move into a collapsible **Parts** panel below Variables and Blocks. The panel header carries the count and the `+` that adds a part (the old `+` in the song toolbar is gone); it is open by default and opens automatically after adding a part.
- Notes read as plain continuous text: note values, durations and group symbols now share the commands' typography (12px, normal weight) — the note value is no longer 1.2em bold, the group brackets are no longer 1em bold and the group duration drops monospace. The duration keeps #666 to tell it apart while staying the same size/weight as the value; the 20px note box and the compact metrics are unchanged (only text widths shrink with the smaller glyphs).
- The variables sidebar is now a collapsible **Variables** panel above the parts row: same visual language as a part (border, radius, padding, bottom margin), a chevron toggler in its header and collapsed by default. The `$` toolbar button and the right-side sidebar are gone; expanding the panel shows the declaration form and the list (numbers, scale, playmode and string values).
- Parts can grow past the container: the splitter keeps the constant-sum pair only until the shrinking neighbour reaches its 260px minimum; from then on the dragged part keeps growing without a cap and the row scrolls horizontally. Dragging near a container edge auto-scrolls the row in the same gesture, and double click still resets to the equal share.
- Parts render side by side in a horizontal row (same order as the song, left to right) with a 10px draggable splitter between adjacent parts: dragging moves only its two neighbours (min 260px per part, clamped and without jumps), freezes explicit pixel widths after the first drag, keeps the row scrollable horizontally when the widths no longer fit, resets to an equal share on double click, and is keyboard-accessible (`role="separator"`, ←/→ move the boundary 20px with a visible focus/hover handle).
- Contents wrap instead of scrolling sideways when a part is narrow: the block header no longer forces `nowrap`/`overflow-x`, commands/operations/notes rows wrap, and the part header wraps its hover controls; measured zero `scrollWidth > clientWidth` in all inner containers down to the 260px minimum.
- Part headers follow the block pattern: the add-child/remove/duplicate/play/stop buttons stay hidden at rest (`opacity: 0`, `pointer-events: none`) and reveal on header hover or keyboard focus (`:focus-within`), keeping their space so nothing shifts; the toggler and name remain visible.
- Block icon column: when expanded, the body shows a fixed left column with the Unicode glyphs ♫ (Notes), ⚙ (Commands) and ≚ (Operations), each aligned with its section and just right of the tree guide; all three contents start at the same x. Tooltips and aria-labels kept; glyph fallback `Segoe UI Symbol, Noto Sans Symbols, DejaVu Sans`.
- Compact block rows: the header is a single line showing only the drag handle, toggler and name (height 66 → 24px); `+`/`✕`/duplicate and the `×N` repeats reveal on hover or keyboard focus without moving anything (they keep their flow space). When expanded, the body shows three sections — Notes (the melody editor moved from the header), Commands and Operations; collapsed hides all three.
- No combo shows an arrow anymore: Command/Operations keeps its chevron-less style (SVG removed, 14px padding reclaimed), and the toolbar duration select plus all variable selects now also use `appearance: none` (dropdowns still open on click). The `:` separator was re-anchored (`left: -5px`) to keep ~1px from the label.
- Command/Operations polish: the `$`/`✕` superscript chips are anchored to the **left** of the command box (`left: 0`, `top: calc(-12px - 2mm)` ≈ −19.6px) so they float over the type label (`Scale:`) instead of over the value; wrapped rows get the same 2mm extra row-gap (`calc(12px + 2mm)`) so chips never touch the line above; the `:` is rendered by a separate reading span (options are clean) and is hidden while a variable select shows its placeholder. Model and `.mr` unchanged.
- Commands/Operations actions (`$` variable and `✕` delete) are hidden at rest and appear as small superscripts (16px chips, 10px glyphs) at the top-right corner of the command on hover or keyboard focus (`:focus-within`), with no layout shift (absolutely positioned, pointer-events only when visible; tooltips kept). Operations get the same treatment. Toolbar and variable inputs untouched.
- Uniform metrics in Commands/Operations: a single 12px font and 20px height for selects, number inputs, buttons and the add `+` wrapper (icon glyphs 12px), with no size change on hover/focus. The legacy 14px/30px `html body input[...]`/`select.command-type` rules are neutralized only inside these rows; toolbar (`#repetitions` 32px, `#bpm` 45px) and variable inputs are untouched.
- Free-text follow-up (compactness): melody notes in every editor (block header, PATTERN) share the rest/hover/selected treatment — transparent reserved border, no background, uniform 20px height, no scale/shadow on selection — with tighter spacing. Commands/Operations rows are more compact: 3px gaps, tighter padding/actions, `$`/`✕` without extra margins, and number inputs auto-fit their content (24–64px) instead of the global 45/80px.
- Commands/Operations now read as free text: capitalized type labels with colon (`Inv: 0`), no borders/backgrounds or native select arrow at rest. The editable chrome (box border, control borders, own chevron, `$`/`✕` buttons) appears on hover or focus. Model and `.mr` are untouched (display-only labels).
- Selects now auto-fit their selected option (`field-sizing: content`, progressive) with per-component clamps: command selects 44–140px, toolbar duration 40–80px, variable selects 60–160px. Browsers without support keep the previous intrinsic width.
- GUI width trim (low-risk items from the width audit): metronome reduced from 32 to 16 dots; tighter block header (repetitions 48px, controls 70px, 6px between items); narrower song toolbar (name 120px, Repeat 32px, BPM 45px, 10px gap); part name box 88px.
- Block tree hierarchy guides are thicker (2px) and use a darker neutral grey (`#a3a3a3`) so the parent/child lines are easier to see (user feedback after the initial 1px `#d9d9d9` release). The last child of each branch now closes with an L and no longer paints a vertical line below it.
- `Repeat` and `BPM` live in `Song` (canonical) and are applied by the player; live-tempo while playing.
- Editor silences are rendered as `s` (previously `x`).
- Documentation reorganized into `docs/user/` (public) and `docs/developer/` (internal).

### Fixed

- The variable-name input no longer offers browser autocomplete suggestions (the recurring `descargarSonidos` tooltip): the form and its controls disable autocomplete and the name field uses a dedicated field name.
- The text editor for string variables keeps focus while typing: the variables list is now tracked by variable name, so Angular no longer destroys and recreates the `<input>` on every `VariableContext` change.
- `DECORATION $variable` now validates the string value at parse/load time: an invalid item such as `-0` is rejected with `file:line:column` instead of silently disabling the decoration during playback. The web app and the MIDI compiler now fail in the same place.
- Restarting with **Play** while the song was playing no longer overlaps both playbacks or stops the new one: `_handleTransportStop` cleared `currentLoopId` without disposing the scheduler loop, and the Transport emits its `stop` event ~30 ms later, so a restart launched immediately was cancelled by the previous stop. `stop()` and the natural end now dispose the loop, `playSongFromStart()` waits for the Transport `stop` event before relaunching, each playback carries a token so stale stop events are ignored, and an in-flight `startTransport()` aborts if a newer playback superseded it.
- `SongPlayer` stop-listener leak: `_handleTransportStop` cleared `currentStopListenerId` without unregistering it (and `Player`'s constructor registered a listener with no consumers per play), so listeners stayed in the engine after every natural end. The listener is now unregistered on `stop()`, on the natural end and on the empty-playback path (idempotent), and the dead `Player` registration is gone: `Play → end → Play` does not accumulate listeners.
- Commands no longer log the transient `Variable … no longer exists or is inaccessible` warning when loading a `.mr` that replaces the previous document's variables: the check is deferred one tick and re-evaluated against the settled model, so it only warns when the reference is really dangling (variable removed from the panel, unknown `$name`).
- Variables return to their **pre-Play state** when playback stops or ends naturally. Previously `Stop` forced every `CHORD`/`ASCENDING`/`DESCENDING`/`RANDOM` variable to `CHORD` (the legacy `VariableContext.resetAll` playmode hack) while numeric operations were never reset, so `VARY`/`ASSIGN` accumulated across plays. `SongPlayer` now snapshots `VariableContext` on Play and restores it once on stop/end (variables added while playing are removed); edits made in the variables panel while playing are reverted too.
- `DECORATION` offsets are **scale degrees** (same unit as the notes, `PATTERN`, `WIDTH` and `GAP`) instead of semitones: the decorated notes stay inside the active scale (e.g. `DECORATION -2 6` on a chord note sounds the scale degree two below and six above, not two semitones down). The arpeggio keeps decorating each emitted position, so the adornment groups stay attached to the note that produced them.
- PATTERN commands sit vertically centered like the rest of the commands: the embedded melody editor stacked vertical paddings (2+2+4+2px) and measured 40px inside the 24px command box, which with the wrapping command shoved its content ~11px down. The embedded chain now has no vertical padding (only the 20px note), the command box grows with `height: auto` + `min-height: 24px` when a long pattern wraps to several lines, and the note value is flex-centered (removes the last 1px baseline offset).
- Shift+wheel over a note now changes its **duration** from either zone (value or duration), matching the editor's Shift = duration pattern; without Shift the wheel keeps its previous behavior (value zone changes the note value, duration zone changes the duration). The duration ring is respected and the cursor hide/preventDefault contracts are unchanged.
- Duration wheel now follows a single 8-state ring (the 7 durations plus the inherited/empty state): both directions traverse the same values, one exactly the reverse of the other (`8t → 4t → 16n → 8n → 4n → 2n → 1n → empty` and back), with no re-engagement of the group/editor fallback, so the wheel no longer loops over half the list depending on the direction; the empty duration zone keeps the note height (14×18px, revealed on hover) so the wheel still reaches it, empty/unknown duration values are normalized, and the empty state remains reachable and always exitable.
- Block drag handle tooltip: it is now disabled while dragging, so it cannot stay stuck when the node is reordered/re-rendered and the mouseleave never reaches the original handle; normal hover and the rest of the app tooltips are unchanged.
- Block tree guides now rise from the parent block's drag handle and run in front of its Commands/Operations sections down to the child list (the guide no longer appeared to start mid-height); blocks without children and handle-less roots keep no extra line.
- Block drag & drop: the tree keeps a stable value reference while dragging, drag starts only from the new visible handle, insertion drop points are larger and highlighted, and dropping a block onto another one expands the target so the moved block stays visible.
- Group duration inheritance (`4n:( 0 2 )` → children inherit the group duration).
- The `.mr` editor reloaded stale model text after Apply.
- The operation variable select lost its selection during playback (VARY).
- String variables were missing from the sidebar.
- The melody editor failed to render `$var` string tokens.
- Triplet durations (`4t`, `8t`, ...) now schedule on a 96n grid: triplet groups play even and gap-free (previously quantized to the 16n grid, causing silences or uneven notes).

### Internal

- Removed the legacy parser stack (ohm-js/tspeg), orphan mocks and ~34 debug logs.
- Repaired the production build that was broken on `main`.
- Canonical `.mr` corpus and 393 Jest tests with coverage thresholds.
