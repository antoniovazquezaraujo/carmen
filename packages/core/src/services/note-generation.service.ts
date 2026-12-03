import { Melody } from '../content';
import { Player } from '../player';
import { NoteData } from '../note';
// Import necessary classes for scale degree calculation
import { ScaleTypes } from '../scale';
import { OctavedGrade } from '../octaved-grade';
import { PlayMode, arpeggiate } from '../play.mode'; 
// VariableContext might be needed if substituting variables here, keep for now
import { VariableContext } from '../variable.context';
// Import the NoteData parser directly
import { parseBlockNotes, parseBlockNotesForEditor } from '../mr/notes.parser';
import { MrParseError } from '../mr/mr.errors';
import { DEFAULT_DECORATION_DURATION, DecorationItem } from '../mr/decoration.parser';
import { durationToSeconds } from '../duration';
import { clampVelocity, DEFAULT_VELOCITY, velocityAtRampPosition } from '../velocity';
// Import unified note generation service
import { 
  NoteGenerationUnifiedService, 
  NoteDataCreationOptions 
} from './note-generation-unified.service';

// SemanticNoteInfo removed

/**
 * Detecta el caso conocido #19: una `$variable` que existe pero no contiene un
 * número (p. ej. `$motif = "4t:0"`), que `parseBlockNotes` no puede resolver.
 * El mensaje es el único discriminante que expone el parser hoy; los errores
 * de sintaxis reales y las variables sin definir siguen registrándose.
 */
function isStringVariableNoteError(error: unknown): boolean {
  return error instanceof MrParseError && error.message.includes('no contiene un número');
}

export class NoteGenerationService {

  constructor(private noteGenUnified: NoteGenerationUnifiedService) { }

  // <<< Reintroduce propagateGroupDurations >>>
  private propagateGroupDurations(noteData: NoteData, parentDuration?: string): void {
      let effectiveDurationForChildren: string | undefined = parentDuration;
      // Group types propagate their duration if they have one
      if ((noteData.type === 'chord' || noteData.type === 'arpeggio' || noteData.type === 'group') && noteData.duration) {
          effectiveDurationForChildren = noteData.duration;
      }

      // Notes/Rests inherit duration ONLY if they don't have one AND a parent duration exists
      if ((noteData.type === 'note' || noteData.type === 'rest' || noteData.type === 'silence') && !noteData.duration && effectiveDurationForChildren) {
          noteData.duration = effectiveDurationForChildren;
      }

      // Recurse for children of groups/chords/arpeggios
      if (noteData.type === 'group' && noteData.children) {
           noteData.children.forEach(child => {
              this.propagateGroupDurations(child, effectiveDurationForChildren);
           });
      } else if ((noteData.type === 'chord' || noteData.type === 'arpeggio') && noteData.noteDatas) {
           noteData.noteDatas.forEach(child => {
               this.propagateGroupDurations(child, effectiveDurationForChildren);
           });
      }
  }

  /**
   * Genera los `NoteData` reproducibles de una melodía con el estado musical
   * actual del `Player`. La melodía guarda notas; el preset/contexto decide
   * cómo se interpretan (escala, octava, playmode, patrones…).
   */
  generateNotesForMelody(
    melody: Melody,
    player: Player,
    sourceBlockId?: number,
    sourcePresetId?: number,
    sourceProcedureId?: number
  ): NoteData[] {
    console.log(`[NoteGenSvc] === generateNotesForMelody START === Melody ID: ${melody.id}`);
    console.log(`[NoteGenSvc] Player state: ${JSON.stringify(player)}`);
    
    let rootNoteDatas: NoteData[] = [];
    const notesToParse = melody.notes || '';
    // Q6(a): la duración por defecto de la melodía (`notes default <dur>` en
    // `.mr`) sustituye al fallback 16n para las notas raíz sin duración.
    const fallbackDuration = melody.defaultDuration ?? '16n';
    console.log(`[NoteGenSvc] Notes string to parse: "${notesToParse}"`);

    // 1. Parse the string into NoteData[]
    if (notesToParse.trim().length > 0) {
      try {
        rootNoteDatas = parseBlockNotes(notesToParse);
        console.log(`[NoteGenSvc] Parsed NoteData (before propagation):`, JSON.stringify(rootNoteDatas));
      } catch (e) {
        if (isStringVariableNoteError(e)) {
          // #19: una `$variable` string (p. ej. `$motif = "4t:0"`) todavía no
          // es reproducible (feature futura: expansión de melodías variables).
          // Se omite sin ruido: el parser tolerante del editor conserva la
          // referencia y `processSingleNoteData` la convierte en un silencio
          // con su duración, así el resto del bloque suena igual.
          rootNoteDatas = parseBlockNotesForEditor(notesToParse).noteData;
        } else {
          console.error(`[NoteGenSvc] Error parsing block notes:`, notesToParse, e);
          rootNoteDatas = []; // Keep empty on error
        }
      }
    } else {
      // --- If notes string is empty, create a default silence/rest --- 
      const restResult = this.noteGenUnified.createRestNoteData(fallbackDuration);
      if (restResult.success && restResult.data) {
        rootNoteDatas = [restResult.data];
      } else {
        console.error(`[NoteGenSvc] Failed to create default rest: ${restResult.error}`);
        rootNoteDatas = [];
      }
      // ---------------------------------------------------------------
    }

    // 1b. Metadato interno de origen: ruta de índices en el árbol de notas del
    // bloque. Solo los eventos reales del texto tienen origen (el silencio
    // sintético de un bloque vacío no tiene elemento que resaltar). Lo heredan
    // los derivados (acordes/arpegios, PATTERN, hijos de grupo) y no se
    // serializa en `.mr`.
    if (notesToParse.trim().length > 0) {
        this.tagSourcePaths(rootNoteDatas, {
            blockId: sourceBlockId ?? melody.id,
            melodyId: melody.id,
            presetId: sourcePresetId,
            procedureId: sourceProcedureId
        });
    }

    // --- Skip duration propagation if we just created the default rest --- 
    if (rootNoteDatas.length === 1 && rootNoteDatas[0].type === 'rest' && notesToParse.trim().length === 0) {
        console.log(`[NoteGenSvc] Skipping duration propagation for default rest.`);
    } else {
        // 2. Propagate group durations (only needed if parsing occurred)
        console.log(`[NoteGenSvc] Propagating durations...`);
        rootNoteDatas.forEach(rootNote => this.propagateGroupDurations(rootNote));
        console.log(`[NoteGenSvc] NoteData after propagation:`, JSON.stringify(rootNoteDatas));
    }

    // 3. Process individual notes/groups based on PlayMode
    console.log(`[NoteGenSvc] Processing individual notes/groups...`);
    const finalPlayableNotes: NoteData[] = [];
    for (const noteData of rootNoteDatas) {
        finalPlayableNotes.push(...this.processSingleNoteData(noteData, player, fallbackDuration));
    }
    
    // El patrón de octavas repite la secuencia ya generada. La intensidad se
    // aplica después para que patrón/rampa sigan el orden de reproducción
    // expandido; sin OCTAVE_PATTERN el resultado es el mismo de siempre.
    const expandedNotes = this.applyOctavePattern(finalPlayableNotes, player.octavePattern);
    this.applyVelocityProfile(expandedNotes, player);
    // <<< Add log before final return >>>
    console.log(`[NoteGenSvc] === generateNotesForMelody RETURNING === Count: ${expandedNotes.length}, Content: ${JSON.stringify(expandedNotes)}`);
    console.log(`[NoteGenSvc] === generateNotesForMelody END ===`);
    return expandedNotes;
  }

  /** Repite la secuencia completa por cada desplazamiento de octava. */
  private applyOctavePattern(noteDatas: readonly NoteData[], pattern: readonly number[] | null): NoteData[] {
    if (!pattern || pattern.length === 0) {
      return [...noteDatas];
    }
    const result: NoteData[] = [];
    pattern.forEach(offset => {
      noteDatas.forEach(note => result.push(this.transposeNoteData(note, offset)));
    });
    return result;
  }

  /** Copia profunda de un evento MIDI desplazando sus notas `offset` octavas. */
  private transposeNoteData(note: NoteData, offset: number): NoteData {
    const copy = new NoteData({ ...note });
    if (copy.note !== undefined) {
      copy.note += offset * 12;
    }
    if (note.noteDatas) {
      copy.noteDatas = note.noteDatas.map(child => this.transposeNoteData(child, offset));
    }
    if (note.children) {
      copy.children = note.children.map(child => this.transposeNoteData(child, offset));
    }
    return copy;
  }


  /**
   * Etapa 1: si hay patrón activo, lo aplana a eventos sueltos aplicando la
   * subdivisión de grupos (los hijos sin duración se reparten el tiempo
   * restante) y escala sus duraciones al tiempo de la nota original.
   * Sin patrón devuelve el propio grado.
   */
  private expandNoteWithPattern(baseGrade: number, duration: string, player: Player, sourceVelocity?: number): NoteData[] {
      const pattern = player.currentPattern;
      if (!pattern || pattern.length === 0) {
          return [new NoteData({ type: 'note', note: baseGrade, duration, velocity: sourceVelocity })];
      }
      const currentScale = player.getCurrentScale();
      if (!currentScale) {
          console.error(`[NoteGenSvc] PATTERN Error: Invalid scale ${ScaleTypes[player.scale]}. Skipping pattern application.`);
          return [new NoteData({ type: 'rest', duration })];
      }

      const bpm = player.bpm;
      const originalSeconds = duration
          ? durationToSeconds(duration, bpm)
          : durationToSeconds('16n', bpm);
      let patternSeconds = 0;
      pattern.forEach(patternNote => {
          patternSeconds += this.patternItemSeconds(patternNote, bpm);
      });
      const scaleFactor = patternSeconds > 0 ? originalSeconds / patternSeconds : 1;

      return this.flattenPatternItems(pattern, baseGrade, bpm).map(item => {
          const scaled = JSON.parse(JSON.stringify(item)) as NoteData;
          const itemSeconds = durationToSeconds(item.duration ?? '16n', bpm);
          scaled.duration = `${itemSeconds * scaleFactor}s`;
          if (scaled.velocity === undefined && sourceVelocity !== undefined) {
              scaled.velocity = sourceVelocity;
          }
          return scaled;
      });
  }

  /** Segundos de un item de nivel superior del patrón (un grupo dura lo declarado). */
  private patternItemSeconds(item: NoteData, bpm: number): number {
      const itemDuration = item.type === 'group' ? item.duration : (item.duration ?? '16n');
      return durationToSeconds(itemDuration ?? '16n', bpm);
  }

  /**
   * Aplana el patrón a eventos sueltos (sin grupos) con la regla de
   * subdivisión: los hijos con duración explícita la conservan; los que no la
   * tienen se reparten a partes iguales el tiempo restante del grupo. Si el
   * contenido no cabe se lanza error (grupos inválidos no permitidos).
   */
  private flattenPatternItems(items: NoteData[], baseGrade: number, bpm: number): NoteData[] {
      const result: NoteData[] = [];
      for (const item of items) {
          if (item.type === 'group') {
              result.push(...this.flattenPatternGroup(item, baseGrade, bpm, item.velocity));
          } else {
              const clone = JSON.parse(JSON.stringify(item)) as NoteData;
              if (clone.type === 'note' && clone.note !== undefined) {
                  clone.note = baseGrade + clone.note; // grado destino
              }
              result.push(clone);
          }
      }
      return result;
  }

  private flattenPatternGroup(group: NoteData, baseGrade: number, bpm: number, inheritedVelocity?: number): NoteData[] {
      const groupVelocity = group.velocity ?? inheritedVelocity;
      const groupSeconds = durationToSeconds(group.duration ?? '16n', bpm);
      const children = group.children ?? [];
      const explicitChildren = children.filter(child => this.hasExplicitDuration(child));
      const implicitChildren = children.filter(child => !this.hasExplicitDuration(child));
      const explicitSeconds = explicitChildren.reduce(
          (total, child) => total + this.itemDurationSeconds(child, bpm),
          0
      );

      if (explicitSeconds > groupSeconds + 1e-9) {
          throw new Error(
              `el contenido del grupo '${group.duration}:( … )' no cabe (${explicitSeconds.toFixed(3)}s > ${groupSeconds.toFixed(3)}s)`
          );
      }
      if (implicitChildren.length > 0 && groupSeconds - explicitSeconds <= 1e-9) {
          throw new Error(`no queda tiempo para las notas sin duración del grupo '${group.duration}:( … )'`);
      }

      const shareSeconds = implicitChildren.length > 0
          ? (groupSeconds - explicitSeconds) / implicitChildren.length
          : 0;

      const result: NoteData[] = [];
      for (const child of children) {
          if (child.type === 'group') {
              result.push(...this.flattenPatternGroup(child, baseGrade, bpm, groupVelocity));
          } else if (this.hasExplicitDuration(child)) {
              result.push(this.clonePatternLeaf(child, baseGrade, this.itemDurationSeconds(child, bpm), groupVelocity));
          } else {
              result.push(this.clonePatternLeaf(child, baseGrade, shareSeconds, groupVelocity));
          }
      }
      if (implicitChildren.length === 0 && groupSeconds - explicitSeconds > 1e-9) {
          // El tiempo restante del grupo es silencio explícito.
          result.push(new NoteData({ type: 'rest', duration: `${groupSeconds - explicitSeconds}s` }));
      }
      return result;
  }

  private clonePatternLeaf(child: NoteData, baseGrade: number, seconds: number, velocity?: number): NoteData {
      const clone = JSON.parse(JSON.stringify(child)) as NoteData;
      if (clone.type === 'note' && clone.note !== undefined) {
          clone.note = baseGrade + clone.note;
      }
      clone.duration = `${seconds}s`;
      if (clone.velocity === undefined && velocity !== undefined) {
          clone.velocity = velocity;
      }
      return clone;
  }

  private hasExplicitDuration(item: NoteData): boolean {
      return item.duration !== undefined && item.duration !== null;
  }

  private itemDurationSeconds(item: NoteData, bpm: number): number {
      return durationToSeconds(item.duration ?? '16n', bpm);
  }

  /**
   * Etapa 2: convierte un evento expandido en NoteData reproducible según el
   * playmode (SINGLE = nota suelta, CHORD = acorde, resto = arpegios).
   */
  private generatePlayableData(item: NoteData, player: Player, fallbackDuration: string): NoteData[] {
      if (item.type !== 'note' || item.note === undefined) {
          return [item];
      }
      const grade = item.note;
      const duration = item.duration ?? fallbackDuration;
      player.selectedNote = grade;

      if (player.playMode === PlayMode.SINGLE) {
          return [this.gradeToSingleNote(grade, duration, player)];
      }

      const decoration = player.currentDecoration;
      if (decoration && decoration.length > 0) {
          // DECORATION trabaja en grados de escala (no en semitonos).
          return this.generateDecoratedData(player, decoration, duration);
      }

      const derivedNoteDatas = player.getSelectedNotes();
      const midiNotes = this.noteDatasToNotes(derivedNoteDatas);
      if (midiNotes.length === 0) {
          return [this.createRestData(duration)];
      }

      if (player.playMode === PlayMode.CHORD) {
          derivedNoteDatas.forEach(nd => nd.duration = duration);
          const chordResult = this.noteGenUnified.createNoteData({
              type: 'chord',
              duration,
              noteDatas: derivedNoteDatas
          });
          if (chordResult.success && chordResult.data) {
              return [chordResult.data];
          }
          return [this.createRestData(duration)];
      }

      const arpeggioNotes = arpeggiate(midiNotes, player.playMode);
      const arpeggioNoteDatas = this.notesToNoteDatas(arpeggioNotes, duration);
      if (arpeggioNoteDatas.length === 0) {
          return [this.createRestData(duration)];
      }
      const arpeggioResult = this.noteGenUnified.createNoteData({
          type: 'arpeggio',
          duration,
          noteDatas: arpeggioNoteDatas
      });
      if (arpeggioResult.success && arpeggioResult.data) {
          return [arpeggioResult.data];
      }
      return [this.createRestData(duration)];
  }

  /**
   * DECORATION: cada grado final del acorde (tras WIDTH/GAP/INV/SHIFT) produce
   * `{ grado + offset_i }` por item, convertido a MIDI con `OctavedGrade`
   * (misma escala, octava y tonalidad), con la duración literal del item. En
   * arpegio se ordenan primero las **posiciones** (mismas transformaciones que
   * `arpeggiate`) y se decora cada posición: los adornos quedan agrupados por
   * nota emitida, como en el comportamiento estructural original.
   */
  private generateDecoratedData(player: Player, decoration: DecorationItem[], duration: string): NoteData[] {
      const octavedGrades = player.getSelectedOctavedGrades();
      if (octavedGrades.length === 0) {
          return [this.createRestData(duration)];
      }

      if (player.playMode === PlayMode.CHORD) {
          const chordNotes = this.decorateGrades(octavedGrades, decoration, player);
          const chordResult = this.noteGenUnified.createNoteData({
              type: 'chord',
              duration,
              noteDatas: chordNotes
          });
          if (chordResult.success && chordResult.data) {
              return [chordResult.data];
          }
          return [this.createRestData(duration)];
      }

      const order = arpeggiate(octavedGrades.map((_, index) => index), player.playMode);
      const orderedGrades = order.map(index => octavedGrades[index]);
      const arpeggioNoteDatas = this.decorateGrades(orderedGrades, decoration, player);
      if (arpeggioNoteDatas.length === 0) {
          return [this.createRestData(duration)];
      }
      const arpeggioResult = this.noteGenUnified.createNoteData({
          type: 'arpeggio',
          duration,
          noteDatas: arpeggioNoteDatas
      });
      if (arpeggioResult.success && arpeggioResult.data) {
          return [arpeggioResult.data];
      }
      return [this.createRestData(duration)];
  }

  /** Un item por grado: `{ grado + offset }` en grados de escala. */
  private decorateGrades(octavedGrades: OctavedGrade[], decoration: DecorationItem[], player: Player): NoteData[] {
      const decorated: NoteData[] = [];
      for (const octavedGrade of octavedGrades) {
          for (const item of decoration) {
              decorated.push(new NoteData({
                  type: 'note',
                  note: player.decoratedMidiNote(octavedGrade, item.offset),
                  duration: item.duration ?? DEFAULT_DECORATION_DURATION
              }));
          }
      }
      return decorated;
  }

  /** Nota suelta (playmode SINGLE): grado → MIDI con escala/octava/tonalidad. */
  private gradeToSingleNote(grade: number, duration: string, player: Player): NoteData {
      try {
          const currentScale = player.getCurrentScale();
          const octavedGrade = new OctavedGrade(currentScale, grade, player.octave);
          const midiNote = octavedGrade.toNote() + player.tonality;
          return new NoteData({ type: 'note', duration, note: midiNote });
      } catch (e) {
          console.error(`[NoteGenSvc] Error calculating OctavedGrade for grade ${grade}:`, e);
          return this.createRestData(duration);
      }
  }

  private createRestData(duration: string): NoteData {
      const restResult = this.noteGenUnified.createRestNoteData(duration);
      if (restResult.success && restResult.data) {
          return restResult.data;
      }
      return new NoteData({ type: 'rest', duration });
  }

  /**
   * Aplica una velocity explícita a un evento generado y a sus descendientes.
   * Los valores ya presentes (p. ej. `@` en un item de PATTERN) se respetan.
   */
  private applyVelocityToTree(note: NoteData, velocity?: number): NoteData {
      if (velocity === undefined) {
          return note;
      }
      if (note.velocity === undefined) {
          note.velocity = velocity;
      }
      if (note.noteDatas) {
          note.noteDatas.forEach(child => this.applyVelocityToTree(child, velocity));
      } else if (note.children) {
          note.children.forEach(child => this.applyVelocityToTree(child, velocity));
      }
      return note;
  }

  /**
   * Aplica el perfil del preset a las notas generadas que no tengan una
   * velocity explícita. Precedencia: `@` > rampa > patrón > INTENSITY > 90.
   * La numeración es 1-based sobre las notas realmente emitidas (las notas de
   * un acorde/arpegio cuentan una a una; los silencios no).
   */
  private applyVelocityProfile(noteDatas: NoteData[], player: Player): void {
      const notes = this.collectPlayableNotes(noteDatas);
      const pattern = player.velocityPattern;
      const ramp = player.velocityRamp;
      const base = clampVelocity(player.velocity ?? DEFAULT_VELOCITY);

      notes.forEach((note, index) => {
          if (note.velocity !== undefined) {
              return;
          }
          const position = index + 1;
          const rampVelocity = ramp ? velocityAtRampPosition(ramp, position) : undefined;
          if (rampVelocity !== undefined) {
              note.velocity = rampVelocity;
          } else if (pattern && pattern.length > 0) {
              note.velocity = pattern[(position - 1) % pattern.length];
          } else {
              note.velocity = base;
          }
      });
  }

  /** Notas realmente emitidas, en orden de reproducción (sin silencios). */
  private collectPlayableNotes(noteDatas: readonly NoteData[]): NoteData[] {
      const notes: NoteData[] = [];
      const visit = (note: NoteData): void => {
          if (note.type === 'note' && note.note !== undefined) {
              notes.push(note);
          } else if ((note.type === 'chord' || note.type === 'arpeggio') && note.noteDatas) {
              note.noteDatas.forEach(visit);
          } else if (note.type === 'group' && note.children) {
              note.children.forEach(visit);
          }
      };
      noteDatas.forEach(visit);
      return notes;
  }

  /**
   * Asigna a cada nodo del árbol parseado su ruta de índices dentro del bloque
   * (`[0, 2]` = tercer hijo del primer evento). Es metadato de origen para la
   * UI de resaltado: no viaja al `.mr` ni a la serialización.
   */
  private tagSourcePaths(
      noteDatas: NoteData[],
      source: { blockId: number; melodyId: number; presetId?: number; procedureId?: number },
      parentPath: number[] = []
  ): void {
      noteDatas.forEach((noteData, index) => {
          const path = [...parentPath, index];
          noteData.sourcePath = path;
          noteData.sourceBlockId = source.blockId;
          noteData.sourceMelodyId = source.melodyId;
          noteData.sourcePresetId = source.presetId;
          noteData.sourceProcedureId = source.procedureId;
          if (noteData.type === 'group' && noteData.children) {
              this.tagSourcePaths(noteData.children, source, path);
          } else if ((noteData.type === 'chord' || noteData.type === 'arpeggio') && noteData.noteDatas) {
              this.tagSourcePaths(noteData.noteDatas, source, path);
          }
      });
  }

  /** Hereda el origen del evento raíz en un NoteData generado. */
  private stampOrigin(generated: NoteData, origin: NoteData): NoteData {
      generated.sourcePath = origin.sourcePath;
      generated.sourceBlockId = origin.sourceBlockId;
      generated.sourceMelodyId = origin.sourceMelodyId;
      generated.sourcePresetId = origin.sourcePresetId;
      generated.sourceProcedureId = origin.sourceProcedureId;
      return generated;
  }

  // <<< New method similar to old SongPlayer.processIndividualNoteData >>>
  private processSingleNoteData(
      noteData: NoteData,
      player: Player,
      fallbackDuration: string = '16n',
      fallbackVelocity?: number
  ): NoteData[] {
      const results: NoteData[] = [];
      const duration: string = noteData.duration ?? fallbackDuration;
      const velocity = noteData.velocity ?? fallbackVelocity;

      switch (noteData.type) {
          case 'note':
              const baseGrade = noteData.note; // This is the scale degree from the parser
              if (baseGrade !== undefined) {
                  // Pipeline de generación:
                  //   1) Si hay patrón activo, expande el grado en la melodía del
                  //      patrón (independiente del playmode).
                  //   2) Genera lo que toque (nota suelta, acorde, arpegio) para
                  //      cada nota resultante.
                  // Cada evento generado hereda el origen (sourcePath) de esta nota.
                  let expanded: NoteData[];
                  try {
                      expanded = this.expandNoteWithPattern(baseGrade, duration, player, velocity);
                  } catch (e) {
                      console.error(`[NoteGenSvc] Patrón inválido: ${e instanceof Error ? e.message : String(e)}`);
                      expanded = [this.createRestData(duration)];
                  }
                  for (const expandedNote of expanded) {
                      results.push(
                          ...this.generatePlayableData(expandedNote, player, duration)
                              .map(generated => this.stampOrigin(
                                  this.applyVelocityToTree(generated, expandedNote.velocity ?? velocity),
                                  noteData
                              ))
                      );
                  }
              } else {
                  // If baseGrade is undefined (e.g., explicit rest in input)
                  const undefinedRestResult = this.noteGenUnified.createRestNoteData(duration);
                  if (undefinedRestResult.success && undefinedRestResult.data) {
                    results.push(this.stampOrigin(undefinedRestResult.data, noteData));
                  }
              }
              break;
          case 'rest':
          case 'silence':
               // Rests/Silences generally shouldn't trigger patterns. Pass them through.
               const passRestResult = this.noteGenUnified.createRestNoteData(duration);
               if (passRestResult.success && passRestResult.data) {
                 results.push(this.stampOrigin(passRestResult.data, noteData));
               }
              break;
          case 'chord': 
          case 'arpeggio': 
              // How should predefined chords/arpeggios interact with PATTERN mode?
              // Option 1: Pass them through unchanged.
              // Option 2: Apply the pattern to each note within them (complex).
              // Option 3: Ignore them in PATTERN mode.
              // For now, let's pass them through (Option 1).
              if (noteData.noteDatas) {
                  results.push(this.applyVelocityToTree(noteData, velocity)); 
              }
              break;
          case 'group': 
               // Process children recursively. The PATTERN mode will be applied to individual notes within the group.
               if (noteData.children) {
                   const processedChildren: NoteData[] = [];
                   noteData.children.forEach(child => {
                      processedChildren.push(...this.processSingleNoteData(child, player, fallbackDuration, velocity));
                   });
                   results.push(...processedChildren);
               }
              break;
          default:
               console.warn(`[NoteGenSvc] Unhandled NoteData type in processSingleNoteData: ${noteData.type}`);
              break;
      }
      return results;
  }

  // flattenSemanticResult removed as parser now returns NoteData[]

  // --- Helper methods --- 
  private noteDatasToNotes(noteDatas: NoteData[]): number[] {
    // ... (noteDatasToNotes remains the same) ...
       const notes: number[] = [];
       noteDatas.forEach(nd => {
           if (nd.type === 'note' && nd.note !== undefined) {
               notes.push(nd.note);
           } else if (nd.type === 'chord' && Array.isArray(nd.noteDatas)) {
               // Flatten chords for arpeggiation input
               nd.noteDatas.forEach(chordNote => {
                   if (chordNote.note !== undefined) {
                       notes.push(chordNote.note);
                   }
               });
           }
           // Ignore rests, groups, arpeggios when extracting notes for arpeggiation source
       });
       return notes;
   }

   private notesToNoteDatas(notes: number[], duration: string): NoteData[] {
    // ... (notesToNoteDatas remains the same) ...
       return notes.map(note => ({
           type: 'note',
           note: note,
           duration: duration
       }));
   }
} 