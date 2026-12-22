import { AudioEngineService, InstrumentType } from '../../services/audio-engine.service';
import { NoteGenerationService } from '../note-generation.service';
import { NoteGenerationUnifiedService } from '../../shared/services/note-generation-unified.service';
import { Melody, Preset } from '../../model/content';
import { Command, CommandType } from '../../model/command';
import { NoteData } from '../../model/note';
import { Player } from '../../model/player';
import { PlayMode } from '../../model/play.mode';
import { VariableContext } from '../../model/variable.context';
import { parseBlockNotes } from '../../model/mr/notes.parser';

const audioEngineStub = {
  onTransportStop: jest.fn().mockReturnValue('listener-1'),
  setTransportBpm: jest.fn()
} as unknown as AudioEngineService;

const createPlayer = (): Player =>
  new Player(0, InstrumentType.PIANO, 'test-instrument', audioEngineStub);

const createService = (): NoteGenerationService =>
  new NoteGenerationService(new NoteGenerationUnifiedService());

const blockWith = (notes: string): Melody => {
  const melody = new Melody();
  melody.label = 'Tema';
  melody.content.notes = notes;
  return melody;
};

const presetWith = (settings: Command[]): Preset => {
  const preset = new Preset();
  preset.label = 'Ajustes';
  preset.settings = settings;
  return preset;
};

describe('NoteGenerationService.generateNotesForMelody', () => {
  beforeEach(() => {
    VariableContext.context.clear();
  });

  it('devuelve un silencio 16n cuando el bloque no tiene notas', () => {
    const result = createService().generateNotesForMelody(blockWith(''), createPlayer());

    expect(result).toHaveLength(1);
    expect(result[0]).toMatchObject({ type: 'rest', duration: '16n' });
  });

  it('convierte una nota de gramática en acorde con su MIDI y duración', () => {
    const result = createService().generateNotesForMelody(blockWith('4n:2'), createPlayer());

    expect(result).toHaveLength(1);
    expect(result[0].type).toBe('chord');
    expect(result[0].duration).toBe('4n');
    expect(result[0].noteDatas).toHaveLength(1);
    expect(result[0].noteDatas![0].note).toBe(63);
  });

  it('fija player.selectedNote con el grado base de la nota parseada', () => {
    const player = createPlayer();

    createService().generateNotesForMelody(blockWith('4n:3'), player);

    expect(player.selectedNote).toBe(3);
  });

  it('aplica arpegio ascendente según density y gap del player', () => {
    const player = createPlayer();
    player.playMode = PlayMode.ASCENDING;
    player.density = 1;
    player.gap = 2;

    const result = createService().generateNotesForMelody(blockWith('4n:0'), player);

    expect(result).toHaveLength(1);
    expect(result[0].type).toBe('arpeggio');
    expect(result[0].noteDatas!.map(n => n.note)).toEqual([60, 63]);
    expect(result[0].duration).toBe('4n');
  });

  it('invierte la secuencia en modo DESCENDING', () => {
    const player = createPlayer();
    player.playMode = PlayMode.DESCENDING;
    player.density = 1;
    player.gap = 2;

    const result = createService().generateNotesForMelody(blockWith('4n:0'), player);

    expect(result[0].noteDatas!.map(n => n.note)).toEqual([63, 60]);
  });

  it('respeta la duración explícita de los hijos de un grupo', () => {
    const result = createService().generateNotesForMelody(blockWith('4n:( 8n:0 8n:2 )'), createPlayer());

    expect(result).toHaveLength(2);
    expect(result.every(n => n.type === 'chord' && n.duration === '8n')).toBe(true);
    expect(result.map(n => n.noteDatas![0].note)).toEqual([60, 63]);
  });

  it('propaga la duración del grupo a los hijos sin duración', () => {
    // Causa raíz corregida: los hijos parseados sin duración propia ya no reciben
    // '4t' del factory, por lo que `propagateGroupDurations` puede heredar la del grupo.
    const result = createService().generateNotesForMelody(blockWith('4n:( 0 2 )'), createPlayer());

    expect(result).toHaveLength(2);
    expect(result.map(n => n.duration)).toEqual(['4n', '4n']);
    expect(result.every(n => n.type === 'chord')).toBe(true);
    expect(result.map(n => n.noteDatas![0].note)).toEqual([60, 63]);
  });

  it('conserva la duración explícita del hijo y propaga la del grupo al resto', () => {
    const result = createService().generateNotesForMelody(blockWith('4n:( 8n:0 2 )'), createPlayer());

    expect(result.map(n => n.duration)).toEqual(['8n', '4n']);
    expect(result.map(n => n.noteDatas![0].note)).toEqual([60, 63]);
  });

  it('propaga grupos con duración 4t y 8n', () => {
    const service = createService();

    expect(service.generateNotesForMelody(blockWith('4t:( 0 2 )'), createPlayer()).map(n => n.duration)).toEqual(['4t', '4t']);
    expect(service.generateNotesForMelody(blockWith('8n:( 0 2 )'), createPlayer()).map(n => n.duration)).toEqual(['8n', '8n']);
  });

  it('acepta duraciones de compás en SINGLE, CHORD, arpegios y grupos', () => {
    const singlePlayer = createPlayer();
    singlePlayer.playMode = PlayMode.SINGLE;
    const single = createService().generateNotesForMelody(blockWith('1m:0'), singlePlayer);

    const chord = createService().generateNotesForMelody(blockWith('1m:0'), createPlayer());

    const arpeggioPlayer = createPlayer();
    arpeggioPlayer.playMode = PlayMode.ASCENDING;
    arpeggioPlayer.density = 1;
    arpeggioPlayer.gap = 2;
    const arpeggio = createService().generateNotesForMelody(blockWith('1m:0'), arpeggioPlayer);

    const group = createService().generateNotesForMelody(blockWith('2m:( 0 2 )'), createPlayer());

    expect(single[0]).toMatchObject({ type: 'note', duration: '1m' });
    expect(chord[0]).toMatchObject({ type: 'chord', duration: '1m' });
    expect(chord[0].noteDatas).toHaveLength(1);
    expect(arpeggio[0]).toMatchObject({ type: 'arpeggio', duration: '1m' });
    expect(arpeggio[0].noteDatas!.length).toBeGreaterThan(0);
    expect(group.map(n => n.duration)).toEqual(['2m', '2m']);
  });

  it('propaga la duración del subgrupo más cercano en grupos anidados', () => {
    const result = createService().generateNotesForMelody(blockWith('4n:( 2 8n:( 0 2 ) )'), createPlayer());

    expect(result.map(n => n.duration)).toEqual(['4n', '8n', '8n']);
    expect(result.map(n => n.noteDatas![0].note)).toEqual([63, 60, 63]);
  });

  it('propaga la duración del grupo a los silencios hijos sin duración', () => {
    const result = createService().generateNotesForMelody(blockWith('4n:( s 2 )'), createPlayer());

    expect(result).toHaveLength(2);
    expect(result[0]).toMatchObject({ type: 'rest', duration: '4n' });
    expect(result[1]).toMatchObject({ type: 'chord', duration: '4n' });
  });

  it('documenta comportamiento: una nota raíz sin duración usa el fallback 16n', () => {
    // Consecuencia del arreglo: al no existir ya el placeholder '4t' durante el
    // parseo, una nota fuera de grupo llega sin duración y processSingleNoteData
    // aplica su fallback existente ('16n'). Antes sonaba como 4t por el placeholder.
    const result = createService().generateNotesForMelody(blockWith('0'), createPlayer());

    expect(result).toHaveLength(1);
    expect(result[0].duration).toBe('16n');
  });

  it('aplica la duración por defecto del bloque a las notas raíz (Q6a, `notes default`)', () => {
    const block = blockWith('0');
    block.content.defaultDuration = '4n';

    const result = createService().generateNotesForMelody(block, createPlayer());

    expect(result).toHaveLength(1);
    expect(result[0].duration).toBe('4n');
  });

  it('la duración del grupo sigue ganando a la del bloque', () => {
    const block = blockWith('4t:( 0 2 )');
    block.content.defaultDuration = '4n';

    const result = createService().generateNotesForMelody(block, createPlayer());

    expect(result.map(n => n.duration)).toEqual(['4t', '4t']);
  });

  it('usa la duración por defecto del bloque para el silencio de un bloque sin notas', () => {
    const block = blockWith('');
    block.content.defaultDuration = '2n';

    const result = createService().generateNotesForMelody(block, createPlayer());

    expect(result).toHaveLength(1);
    expect(result[0]).toMatchObject({ type: 'rest', duration: '2n' });
  });

  it('en PATTERN transpone los grados y escala las duraciones', () => {
    const player = createPlayer();
    player.playMode = PlayMode.SINGLE;
    player.currentPattern = [
      new NoteData({ type: 'note', note: 1, duration: '4n' }),
      new NoteData({ type: 'note', note: 2, duration: '4n' })
    ];

    const result = createService().generateNotesForMelody(blockWith('4n:0'), player);

    expect(result.map(n => n.note)).toEqual([62, 63]);
    expect(result.map(n => n.duration)).toEqual(['0.25s', '0.25s']);
  });

  it('en PATTERN escala las duraciones con el BPM del player', () => {
    const player = createPlayer();
    player.playMode = PlayMode.SINGLE;
    player.setBpm(60);
    player.currentPattern = [
      new NoteData({ type: 'note', note: 1, duration: '4n' }),
      new NoteData({ type: 'note', note: 2, duration: '4n' })
    ];

    const result = createService().generateNotesForMelody(blockWith('4n:0'), player);

    expect(result.map(n => n.duration)).toEqual(['0.5s', '0.5s']);
  });

  it('en PATTERN escala la duración heredada de cada hijo del grupo', () => {
    const player = createPlayer();
    player.playMode = PlayMode.SINGLE;
    player.currentPattern = [
      new NoteData({ type: 'note', note: 1, duration: '4n' }),
      new NoteData({ type: 'note', note: 2, duration: '4n' })
    ];

    const result = createService().generateNotesForMelody(blockWith('4n:( 0 2 )'), player);

    expect(result.map(n => n.note)).toEqual([62, 63, 65, 67]);
    expect(result.map(n => n.duration)).toEqual(['0.25s', '0.25s', '0.25s', '0.25s']);
  });

  it('con CHORD, el patrón se aplica antes y cada nota del patrón suena como acorde', () => {
    const player = createPlayer();
    player.playMode = PlayMode.CHORD;
    player.currentPattern = [
      new NoteData({ type: 'note', note: 0, duration: '4n' }),
      new NoteData({ type: 'note', note: 2, duration: '4n' })
    ];

    const result = createService().generateNotesForMelody(blockWith('4n:0'), player);

    expect(result).toHaveLength(2);
    expect(result.every(n => n.type === 'chord')).toBe(true);
    expect(result[0].noteDatas!.length).toBeGreaterThan(0);
  });

  it('propaga la velocity @ de la nota fuente a SINGLE, CHORD y arpegios', () => {
    const singlePlayer = createPlayer();
    singlePlayer.playMode = PlayMode.SINGLE;
    const single = createService().generateNotesForMelody(blockWith('4n:0@34'), singlePlayer);

    const chord = createService().generateNotesForMelody(blockWith('4n:0@34'), createPlayer());

    const arpeggioPlayer = createPlayer();
    arpeggioPlayer.playMode = PlayMode.ASCENDING;
    arpeggioPlayer.density = 1;
    arpeggioPlayer.gap = 2;
    const arpeggio = createService().generateNotesForMelody(blockWith('4n:0@34'), arpeggioPlayer);

    expect(single[0]).toMatchObject({ type: 'note', velocity: 34 });
    expect(chord[0].noteDatas!.every(note => note.velocity === 34)).toBe(true);
    expect(arpeggio[0].noteDatas!.every(note => note.velocity === 34)).toBe(true);
  });

  it('aplica INTENSITY como base, INTENSITY_PATTERN en ciclo y INTENSITY_RAMP por rango', () => {
    const basePlayer = createPlayer();
    basePlayer.playMode = PlayMode.SINGLE;
    new Command({ type: CommandType.INTENSITY, value: 20 }).execute(basePlayer);
    const base = createService().generateNotesForMelody(blockWith('4n:0 4n:1'), basePlayer);
    expect(base.map(note => note.velocity)).toEqual([20, 20]);

    const patternPlayer = createPlayer();
    patternPlayer.playMode = PlayMode.SINGLE;
    new Command({ type: CommandType.INTENSITY, value: 90 }).execute(patternPlayer);
    new Command({ type: CommandType.INTENSITY_PATTERN, value: '20 10 5' }).execute(patternPlayer);
    const pattern = createService().generateNotesForMelody(
      blockWith('4n:0 4n:1 4n:2 4n:3'),
      patternPlayer
    );
    expect(pattern.map(note => note.velocity)).toEqual([20, 10, 5, 20]);

    const rampPlayer = createPlayer();
    rampPlayer.playMode = PlayMode.SINGLE;
    new Command({ type: CommandType.INTENSITY, value: 90 }).execute(rampPlayer);
    new Command({ type: CommandType.INTENSITY_RAMP, value: '2 4 20 60' }).execute(rampPlayer);
    const ramp = createService().generateNotesForMelody(blockWith('4n:0 4n:1 4n:2 4n:3'), rampPlayer);
    expect(ramp.map(note => note.velocity)).toEqual([90, 20, 40, 60]);
  });

  it('la velocity explícita @ prevalece sobre rampa y patrón', () => {
    const player = createPlayer();
    player.playMode = PlayMode.SINGLE;
    new Command({ type: CommandType.INTENSITY, value: 90 }).execute(player);
    new Command({ type: CommandType.INTENSITY_PATTERN, value: '20 10 5' }).execute(player);
    new Command({ type: CommandType.INTENSITY_RAMP, value: '1 2 20 60' }).execute(player);

    const result = createService().generateNotesForMelody(blockWith('4n:0@34 4n:1'), player);

    expect(result.map(note => note.velocity)).toEqual([34, 60]);
  });

  it('la velocity de un grupo se hereda por sus hijos', () => {
    const result = createService().generateNotesForMelody(blockWith('4n:( 0 2 )@40'), createPlayer());

    expect(result[0].noteDatas!.every(note => note.velocity === 40)).toBe(true);
  });

  it('deja pasar los silencios explícitos de la gramática', () => {
    const result = createService().generateNotesForMelody(blockWith('4n:s'), createPlayer());

    expect(result).toHaveLength(1);
    expect(result[0]).toMatchObject({ type: 'rest', duration: '4n' });
  });

  it('devuelve lista vacía y registra el error si la gramática no parsea', () => {
    const error = jest.spyOn(console, 'error').mockImplementation(() => undefined);

    const result = createService().generateNotesForMelody(blockWith('no-valido'), createPlayer());

    expect(result).toEqual([]);
    expect(error).toHaveBeenCalled();
    error.mockRestore();
  });
});

describe('NoteGenerationService · variables string en playback (#19)', () => {
  beforeEach(() => {
    VariableContext.context.clear();
  });

  it('omite la referencia string sin ruido y deja sonar el resto del bloque', () => {
    const error = jest.spyOn(console, 'error').mockImplementation(() => undefined);
    VariableContext.setValue('motif', '4t:0'); // string: no es reproducible todavía

    const result = createService().generateNotesForMelody(blockWith('4t:0 8t:$motif 4t:2'), createPlayer());

    // La referencia se convierte en un silencio con su duración: ni suena ni
    // rompe la posición del resto de eventos.
    expect(result.map(n => n.type)).toEqual(['chord', 'rest', 'chord']);
    expect(result.map(n => n.duration)).toEqual(['4t', '8t', '4t']);
    expect(result[1]).toMatchObject({ type: 'rest', duration: '8t' });
    expect(result[0].noteDatas![0].note).toBe(60);
    expect(result[2].noteDatas![0].note).toBe(63);
    expect(error).not.toHaveBeenCalled();
    error.mockRestore();
  });

  it('omite también referencias string dentro de un grupo', () => {
    const error = jest.spyOn(console, 'error').mockImplementation(() => undefined);
    VariableContext.setValue('motif', '4t:0');

    const result = createService().generateNotesForMelody(blockWith('4n:( 0 8t:$motif 2 )'), createPlayer());

    expect(result.map(n => n.type)).toEqual(['chord', 'rest', 'chord']);
    expect(result.map(n => n.duration)).toEqual(['4n', '8t', '4n']);
    expect(error).not.toHaveBeenCalled();
    error.mockRestore();
  });

  it('sigue registrando el error de una variable no definida', () => {
    const error = jest.spyOn(console, 'error').mockImplementation(() => undefined);

    const result = createService().generateNotesForMelody(blockWith('8t:$noExiste'), createPlayer());

    expect(result).toEqual([]);
    expect(error).toHaveBeenCalledTimes(1);
    expect(String(error.mock.calls[0][0])).toContain('[NoteGenSvc] Error parsing block notes');
    error.mockRestore();
  });

  it('la semántica de `parseBlockNotes` sigue resolviendo solo números', () => {
    VariableContext.setValue('motif', '4t:0');

    expect(() => parseBlockNotes('8t:$motif')).toThrow('no contiene un número');
  });
});

describe('PATTERN con grupos (subdivisión)', () => {
  const patternPlayer = (pattern: string): Player => {
    const player = createPlayer();
    player.playMode = PlayMode.SINGLE;
    player.currentPattern = parseBlockNotes(pattern);
    return player;
  };

  it('subdivide el grupo entre las notas sin duración', () => {
    const result = createService().generateNotesForMelody(blockWith('2n:0'), patternPlayer('4n:( 0 2 )'));

    expect(result.map(n => n.note)).toEqual([60, 63]);
    expect(result.map(n => n.duration)).toEqual(['0.5s', '0.5s']);
  });

  it('los hijos explícitos conservan su duración y el resto se reparte', () => {
    const result = createService().generateNotesForMelody(blockWith('4n:0'), patternPlayer('4n:( 0 8n:2 )'));

    expect(result.map(n => n.note)).toEqual([60, 63]);
    expect(result.map(n => n.duration)).toEqual(['0.25s', '0.25s']);
  });

  it('rellena con silencio el tiempo restante sin hijos implícitos', () => {
    const result = createService().generateNotesForMelody(blockWith('4n:0'), patternPlayer('4n:( 8n:0 )'));

    expect(result.map(n => n.type)).toEqual(['note', 'rest']);
    expect(result.map(n => n.duration)).toEqual(['0.25s', '0.25s']);
  });

  it('un grupo que no cabe se rechaza y suena silencio', () => {
    const error = jest.spyOn(console, 'error').mockImplementation(() => undefined);

    const result = createService().generateNotesForMelody(blockWith('4n:0'), patternPlayer('4n:( 1n:2 )'));

    expect(error).toHaveBeenCalled();
    expect(result).toHaveLength(1);
    expect(result[0].type).toBe('rest');
    error.mockRestore();
  });
});

describe('SHIFTSTART/SHIFTSIZE/SHIFTVALUE (generateNotesForMelody)', () => {
  beforeEach(() => {
    VariableContext.context.clear();
  });

  /** Melodía `4n:0` (u otra) y preset con los tres ajustes de shift. */
  const shifted = (start: number, size: number, value: number, notes = '4n:0'): { melody: Melody; preset: Preset } => ({
    melody: blockWith(notes),
    preset: presetWith([
      new Command({ type: CommandType.SHIFTSTART, value: start }),
      new Command({ type: CommandType.SHIFTSIZE, value: size }),
      new Command({ type: CommandType.SHIFTVALUE, value: value })
    ])
  });

  const chordedPlayer = (): Player => {
    const player = createPlayer();
    player.density = 2;
    player.gap = 2;
    return player;
  };

  it('sin ajustes la salida es idéntica a la de SHIFTSTART 0/SHIFTSIZE 0/SHIFTVALUE 0', () => {
    const plain = createService().generateNotesForMelody(blockWith('4n:0'), chordedPlayer());

    const explicitPlayer = chordedPlayer();
    const { melody: explicitMelody, preset: explicitPreset } = shifted(0, 0, 0);
    explicitPlayer.executePreset(explicitPreset);
    const explicit = createService().generateNotesForMelody(explicitMelody, explicitPlayer);

    expect(plain[0].noteDatas!.map(n => n.note)).toEqual([60, 63, 67]);
    expect(explicit[0].noteDatas!.map(n => n.note)).toEqual(plain[0].noteDatas!.map(n => n.note));
  });

  it('desplaza la ventana [SHIFTSTART, SHIFTSTART+SHIFTSIZE) del acorde', () => {
    const player = chordedPlayer();
    const { melody, preset } = shifted(0, 2, 1);
    player.executePreset(preset);

    const result = createService().generateNotesForMelody(melody, player);

    expect(result).toHaveLength(1);
    expect(result[0].type).toBe('chord');
    expect(result[0].noteDatas!.map(n => n.note)).toEqual([72, 75, 67]);
  });

  it('SHIFTVALUE negativo baja la ventana', () => {
    const player = chordedPlayer();
    const { melody, preset } = shifted(1, 2, -1);
    player.executePreset(preset);

    const result = createService().generateNotesForMelody(melody, player);

    expect(result[0].noteDatas!.map(n => n.note)).toEqual([60, 51, 55]);
  });

  it('recorta la ventana fuera de rango y SHIFTSIZE 0 no cambia nada', () => {
    const outOfRangePlayer = chordedPlayer();
    const outOfRange = shifted(5, 2, 1);
    outOfRangePlayer.executePreset(outOfRange.preset);
    const outOfRangeResult = createService().generateNotesForMelody(outOfRange.melody, outOfRangePlayer);

    const oversizedPlayer = chordedPlayer();
    const oversized = shifted(1, 99, 1);
    oversizedPlayer.executePreset(oversized.preset);
    const oversizedResult = createService().generateNotesForMelody(oversized.melody, oversizedPlayer);

    const zeroSizePlayer = chordedPlayer();
    const zeroSize = shifted(0, 0, 1);
    zeroSizePlayer.executePreset(zeroSize.preset);
    const zeroSizeResult = createService().generateNotesForMelody(zeroSize.melody, zeroSizePlayer);

    expect(outOfRangeResult[0].noteDatas!.map(n => n.note)).toEqual([60, 63, 67]);
    expect(oversizedResult[0].noteDatas!.map(n => n.note)).toEqual([60, 75, 79]);
    expect(zeroSizeResult[0].noteDatas!.map(n => n.note)).toEqual([60, 63, 67]);
  });

  it('aplica la ventana sobre el acorde final tras la inversión (INV)', () => {
    const player = chordedPlayer();
    player.inversion = 1;
    const { melody, preset } = shifted(0, 2, 1);
    player.executePreset(preset);

    const result = createService().generateNotesForMelody(melody, player);

    // INV 1: grados [0,2,4] -> [2,4,7] -> MIDI [63,67,72] y la ventana sube los dos primeros.
    expect(result[0].noteDatas!.map(n => n.note)).toEqual([75, 79, 72]);
  });

  it('el shift también afecta a las notas del arpegio', () => {
    const player = chordedPlayer();
    player.playMode = PlayMode.ASCENDING;
    const { melody, preset } = shifted(0, 1, 1);
    player.executePreset(preset);

    const result = createService().generateNotesForMelody(melody, player);

    expect(result[0].type).toBe('arpeggio');
    expect(result[0].noteDatas!.map(n => n.note)).toEqual([72, 63, 67]);
  });

  it('con PATTERN la ventana se aplica al acorde generado para cada nota expandida', () => {
    const player = chordedPlayer();
    player.playMode = PlayMode.CHORD;
    player.currentPattern = parseBlockNotes('4t:1 4t:2');
    const { melody, preset } = shifted(0, 1, 1);
    player.executePreset(preset);

    const result = createService().generateNotesForMelody(melody, player);

    expect(result).toHaveLength(2);
    expect(result.map(chord => chord.noteDatas!.map(n => n.note))).toEqual([
      [74, 65, 69],
      [75, 67, 70]
    ]);
  });

  it('documenta comportamiento: PLAYMODE SINGLE no tiene acorde y no aplica el shift', () => {
    // Igual que WIDTH/GAP/INV: la ventana describe notas del acorde; SINGLE toca una nota suelta.
    const player = chordedPlayer();
    player.playMode = PlayMode.SINGLE;
    const { melody, preset } = shifted(0, 1, 1);
    player.executePreset(preset);

    const result = createService().generateNotesForMelody(melody, player);

    expect(result).toHaveLength(1);
    expect(result[0].type).toBe('note');
    expect(result[0].note).toBe(60);
  });

  it('resuelve $variables en los tres ajustes de shift', () => {
    VariableContext.setValue('startVar', 0);
    VariableContext.setValue('sizeVar', 1);
    VariableContext.setValue('valueVar', 1);
    const melody = blockWith('4n:0');
    const preset = presetWith([
      new Command({ type: CommandType.SHIFTSTART, value: '$startVar' }),
      new Command({ type: CommandType.SHIFTSIZE, value: '$sizeVar' }),
      new Command({ type: CommandType.SHIFTVALUE, value: '$valueVar' })
    ]);
    const player = chordedPlayer();

    player.executePreset(preset);
    const result = createService().generateNotesForMelody(melody, player);

    expect(result[0].noteDatas!.map(n => n.note)).toEqual([72, 63, 67]);
  });

  it('el resultado no depende del orden de INV y los ajustes de shift', () => {
    const shiftAfterPlayer = chordedPlayer();
    const shiftAfter = shifted(0, 2, 1);
    shiftAfter.preset.settings.push(new Command({ type: CommandType.INV, value: 1 }));
    shiftAfterPlayer.executePreset(shiftAfter.preset);
    const shiftAfterResult = createService().generateNotesForMelody(shiftAfter.melody, shiftAfterPlayer);

    const shiftBeforePlayer = chordedPlayer();
    const shiftBefore = {
      melody: blockWith('4n:0'),
      preset: presetWith([
        new Command({ type: CommandType.INV, value: 1 }),
        ...shifted(0, 2, 1).preset.settings
      ])
    };
    shiftBeforePlayer.executePreset(shiftBefore.preset);
    const shiftBeforeResult = createService().generateNotesForMelody(shiftBefore.melody, shiftBeforePlayer);

    // INV 1 reordena el acorde y la ventana se aplica sobre el orden final en ambos casos.
    expect(shiftAfterResult[0].noteDatas!.map(n => n.note)).toEqual([75, 79, 72]);
    expect(shiftBeforeResult[0].noteDatas!.map(n => n.note)).toEqual([75, 79, 72]);
  });

  it('convive con WIDTH/GAP/OCT/KEY en el mismo preset', () => {
    const player = createPlayer();
    const melody = blockWith('4n:0');
    const preset = presetWith([
      new Command({ type: CommandType.OCT, value: 1 }),
      new Command({ type: CommandType.GAP, value: 2 }),
      new Command({ type: CommandType.WIDTH, value: 1 }),
      new Command({ type: CommandType.KEY, value: 2 }),
      new Command({ type: CommandType.SHIFTSTART, value: 1 }),
      new Command({ type: CommandType.SHIFTSIZE, value: 1 }),
      new Command({ type: CommandType.SHIFTVALUE, value: 1 })
    ]);
    player.executePreset(preset);

    const result = createService().generateNotesForMelody(melody, player);

    // OCT 1: [48, 51]; KEY 2: [50, 53]; la ventana [1,2) sube la segunda una octava.
    expect(result[0].noteDatas!.map(n => n.note)).toEqual([50, 65]);
  });

  it('WIDTH 0 (acorde de una nota): la ventana [0,1) la desplaza', () => {
    const player = createPlayer();
    const melody = blockWith('4n:0');
    const preset = presetWith([
      new Command({ type: CommandType.WIDTH, value: 0 }),
      ...shifted(0, 1, 1).preset.settings
    ]);
    player.executePreset(preset);

    const result = createService().generateNotesForMelody(melody, player);

    expect(result[0].noteDatas!.map(n => n.note)).toEqual([72]);
  });

  it('SHIFTSTART al final del acorde es un no-op (regresión del off-by-one)', () => {
    const player = chordedPlayer();
    const { melody, preset } = shifted(3, 1, 1); // el acorde tiene 3 notas (0..2)
    player.executePreset(preset);

    const result = createService().generateNotesForMelody(melody, player);

    expect(result[0].noteDatas!.map(n => n.note)).toEqual([60, 63, 67]);
  });

  it('SHIFTSIZE negativo es un no-op', () => {
    const player = chordedPlayer();
    const { melody, preset } = shifted(0, -1, 1);
    player.executePreset(preset);

    const result = createService().generateNotesForMelody(melody, player);

    expect(result[0].noteDatas!.map(n => n.note)).toEqual([60, 63, 67]);
  });
});
