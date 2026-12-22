import { Procedure } from '../content';
import { InstrumentType } from '../instrument-type';
import {
  AddTritoneOperation,
  cloneOperation,
  InvertTritoneOperation,
  isModulationOperation,
  RemoveTritoneOperation
} from '../operation';
import { parseSong } from '../mr/mr.parser';
import { serializeSong } from '../mr/mr.serializer';
import { Player } from '../player';
import { ScaleTypes } from '../scale';

const SONG = `song "Tritone count"
version 3

melodies
  melody Tema
    notes
      4n:0

procedures
  procedure Cambios
    ADD TRITONE KEEP 1
    REMOVE TRITONE KEEP 2
    INVERT TRITONE

part Piano
  block A
    procedure Cambios
    melody Tema
`;

const SPAN_SONG = `song "Tritone span"
version 3

melodies
  melody Tema
    notes
      4n:0

procedures
  procedure Cambios
    ADD TRITONE KEEP 1 SPAN 2
    ADD TRITONE KEEP 1 SPAN 3 LEFT
    ADD TRITONE KEEP 2 SPAN 3 RIGHT
    ADD TRITONE KEEP 2 SPAN 4
    REMOVE TRITONE KEEP 3 SPAN 2

part Piano
  block A
    procedure Cambios
    melody Tema
`;

const audioEngine = {
  setTransportBpm: jest.fn()
};

const createPlayer = (): Player =>
  new Player(0, InstrumentType.PIANO, 'test', audioEngine);

describe('ADD/REMOVE/INVERT TRITONE commands', () => {
  it('parses and serializes the three operations', () => {
    const document = parseSong(SONG);
    const operations = document.song.procedures[0].operations;

    expect(operations).toHaveLength(3);
    expect(operations[0]).toBeInstanceOf(AddTritoneOperation);
    expect((operations[0] as AddTritoneOperation).keepPosition).toBe(1);
    expect(operations[1]).toBeInstanceOf(RemoveTritoneOperation);
    expect((operations[1] as RemoveTritoneOperation).keepPosition).toBe(2);
    expect(operations[2]).toBeInstanceOf(InvertTritoneOperation);

    const serialized = serializeSong(document);
    expect(serialized).toContain('ADD TRITONE KEEP 1');
    expect(serialized).toContain('REMOVE TRITONE KEEP 2');
    expect(serialized).toContain('INVERT TRITONE');
  });

  it('parses and serializes SPAN targets', () => {
    const document = parseSong(SPAN_SONG);
    const operations = document.song.procedures[0].operations;

    expect(operations).toHaveLength(5);
    expect((operations[0] as AddTritoneOperation).targetScale).toBe('BLUE');
    expect((operations[1] as AddTritoneOperation).targetScale).toBe('GREEN');
    expect((operations[2] as AddTritoneOperation).targetScale).toBe('PINK');
    expect((operations[3] as AddTritoneOperation).targetScale).toBe('RED');
    expect((operations[4] as RemoveTritoneOperation).targetScale).toBe('BLUE');

    const serialized = serializeSong(document);
    expect(serialized).toContain('ADD TRITONE KEEP 1 SPAN 2');
    expect(serialized).toContain('ADD TRITONE KEEP 1 SPAN 3 LEFT');
    expect(serialized).toContain('ADD TRITONE KEEP 2 SPAN 3 RIGHT');
    expect(serialized).toContain('ADD TRITONE KEEP 2 SPAN 4');
    expect(serialized).toContain('REMOVE TRITONE KEEP 3 SPAN 2');
  });

  it('rejects malformed SPAN suffixes', () => {
    const invalid = (line: string): string =>
      SPAN_SONG.replace('ADD TRITONE KEEP 1 SPAN 2', line);

    expect(() => parseSong(invalid('ADD TRITONE KEEP 1 SPAN'))).toThrow(
      /SPAN requiere/
    );
    expect(() => parseSong(invalid('ADD TRITONE KEEP 1 SPAN 3'))).toThrow(
      /SPAN 3 requiere LEFT o RIGHT/
    );
    expect(() => parseSong(invalid('ADD TRITONE KEEP 1 SPAN 2 LEFT'))).toThrow(
      /SPAN 2 no admite LEFT/
    );
    expect(() => parseSong(invalid('ADD TRITONE KEEP 1 SPAN 5'))).toThrow(
      /SPAN debe ser 2, 3 o 4/
    );
    expect(() => parseSong(invalid('ADD TRITONE KEEP 1 SPAN 3 UP'))).toThrow(
      /SPAN 3 requiere LEFT o RIGHT/
    );
  });

  it('adds a tritone from WHITE C to BLUE with SPAN 2', () => {
    const player = createPlayer();
    player.scale = ScaleTypes.WHITE;
    player.tonality = 0;

    const result = player.addTritone(1, 'BLUE');

    expect(result.best?.scale).toBe('BLUE');
    expect(result.best?.key).toBe(1);
    expect(player.scale).toBe(ScaleTypes.BLUE);
    expect(player.tonality).toBe(1);
  });

  it('adds a tritone from WHITE C to GREEN with SPAN 3 LEFT', () => {
    const player = createPlayer();
    player.scale = ScaleTypes.WHITE;
    player.tonality = 0;

    const result = player.addTritone(1, 'GREEN');

    expect(result.best?.scale).toBe('GREEN');
    expect(result.best?.key).toBe(3);
    expect(player.scale).toBe(ScaleTypes.GREEN);
    expect(player.tonality).toBe(3);
  });

  it('removes a tritone from TONES C to GREEN as a swap', () => {
    const player = createPlayer();
    player.scale = ScaleTypes.TONES;
    player.tonality = 0;

    const result = player.removeTritone(3, 'GREEN');

    expect(result.best?.scale).toBe('GREEN');
    expect(result.best?.key).toBe(4);
    expect(result.best?.isClean).toBe(false);
    expect(player.scale).toBe(ScaleTypes.GREEN);
    expect(player.tonality).toBe(4);
  });

  it('executes an operation with a SPAN target', () => {
    const player = createPlayer();
    player.scale = ScaleTypes.WHITE;
    player.tonality = 0;

    new AddTritoneOperation(1, 'BLUE').execute(player);

    expect(player.scale).toBe(ScaleTypes.BLUE);
    expect(player.tonality).toBe(1);
  });

  it('silently ignores SPAN when it does not apply', () => {
    const player = createPlayer();
    player.scale = ScaleTypes.BLUE;
    player.tonality = 0;
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => undefined);

    new AddTritoneOperation(1, 'BLUE').execute(player);

    expect(warn).not.toHaveBeenCalled();
    expect(player.scale).toBe(ScaleTypes.BLUE);
    expect(player.tonality).toBe(0);
    warn.mockRestore();
  });

  it('serializes targetScale in procedure JSON when present', () => {
    const procedure = new Procedure();
    procedure.operations = [
      new AddTritoneOperation(1, 'BLUE'),
      new RemoveTritoneOperation(3, 'GREEN')
    ];

    expect(procedure.toJSON().operations).toEqual([
      { type: 'ADD_TRITONE', keepPosition: 1, targetScale: 'BLUE' },
      { type: 'REMOVE_TRITONE', keepPosition: 3, targetScale: 'GREEN' }
    ]);
  });

  it('adds a tritone from WHITE D and keeps the first target position', () => {
    const player = createPlayer();
    player.scale = ScaleTypes.WHITE;
    player.tonality = 2;

    const result = player.addTritone(1);

    expect(result.best?.scale).toBe('RED');
    expect(result.best?.key).toBe(4);
    expect(player.scale).toBe(ScaleTypes.RED);
    expect(player.tonality).toBe(4);
  });

  it('adds a tritone from WHITE D and keeps the second target position', () => {
    const player = createPlayer();
    player.scale = ScaleTypes.WHITE;
    player.tonality = 2;

    player.addTritone(2);

    expect(player.scale).toBe(ScaleTypes.GREEN);
    expect(player.tonality).toBe(2);
  });

  it('does not change WHITE when removing its only tritone', () => {
    const player = createPlayer();
    player.scale = ScaleTypes.WHITE;
    player.tonality = 2;

    const result = player.removeTritone(1);

    expect(result.best).toBeNull();
    expect(player.scale).toBe(ScaleTypes.WHITE);
    expect(player.tonality).toBe(2);
  });

  it('removes a tritone from BLUE G keeping the first source position', () => {
    const player = createPlayer();
    player.scale = ScaleTypes.BLUE;
    player.tonality = 7;

    player.removeTritone(1);

    expect(player.scale).toBe(ScaleTypes.WHITE);
    expect(player.tonality).toBe(6);
  });

  it('removes a tritone from BLUE G keeping the second source position', () => {
    const player = createPlayer();
    player.scale = ScaleTypes.BLUE;
    player.tonality = 7;

    player.removeTritone(2);

    expect(player.scale).toBe(ScaleTypes.WHITE);
    expect(player.tonality).toBe(8);
  });

  it('inverts the tritone with KEY + 6', () => {
    const player = createPlayer();
    player.scale = ScaleTypes.WHITE;
    player.tonality = 2;

    const result = player.invertTritone();

    expect(result.key).toBe(8);
    expect(result.tritones).toEqual([[11, 5]]);
    expect(player.scale).toBe(ScaleTypes.WHITE);
    expect(player.tonality).toBe(8);
  });

  it('runs the operations through execute', () => {
    const player = createPlayer();
    player.scale = ScaleTypes.WHITE;
    player.tonality = 2;

    new AddTritoneOperation(1).execute(player);
    expect(player.scale).toBe(ScaleTypes.RED);
    expect(player.tonality).toBe(4);

    new InvertTritoneOperation().execute(player);
    expect(player.tonality).toBe(10);
  });

  it('warns when REMOVE TRITONE has no effect on WHITE', () => {
    const player = createPlayer();
    player.scale = ScaleTypes.WHITE;
    player.tonality = 2;
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => undefined);

    new RemoveTritoneOperation(1).execute(player);

    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining('use COLLAPSE to reach a view without tritones')
    );
    expect(player.scale).toBe(ScaleTypes.WHITE);
    expect(player.tonality).toBe(2);
    warn.mockRestore();
  });

  it('marks the new operations as modulation operations', () => {
    expect(isModulationOperation(new AddTritoneOperation(1))).toBe(true);
    expect(isModulationOperation(new RemoveTritoneOperation(1))).toBe(true);
    expect(isModulationOperation(new InvertTritoneOperation())).toBe(true);
  });

  it('clones the new operations', () => {
    const add = cloneOperation(new AddTritoneOperation(2, 'PINK'));
    const remove = cloneOperation(new RemoveTritoneOperation(1, 'RED'));
    const invert = cloneOperation(new InvertTritoneOperation());

    expect(add).toBeInstanceOf(AddTritoneOperation);
    expect((add as AddTritoneOperation).keepPosition).toBe(2);
    expect((add as AddTritoneOperation).targetScale).toBe('PINK');
    expect(remove).toBeInstanceOf(RemoveTritoneOperation);
    expect((remove as RemoveTritoneOperation).keepPosition).toBe(1);
    expect((remove as RemoveTritoneOperation).targetScale).toBe('RED');
    expect(invert).toBeInstanceOf(InvertTritoneOperation);
  });

  it('serializes the new operations in a procedure JSON', () => {
    const procedure = new Procedure();
    procedure.operations = [
      new AddTritoneOperation(1),
      new RemoveTritoneOperation(2),
      new InvertTritoneOperation()
    ];

    expect(procedure.toJSON().operations).toEqual([
      { type: 'ADD_TRITONE', keepPosition: 1 },
      { type: 'REMOVE_TRITONE', keepPosition: 2 },
      { type: 'INVERT_TRITONE' }
    ]);
  });

  it('rejects malformed ADD/REMOVE/INVERT lines', () => {
    const invalid = (line: string): string =>
      SONG.replace('ADD TRITONE KEEP 1', line);

    expect(() => parseSong(invalid('ADD TRITONE 1'))).toThrow(/ADD requiere/);
    expect(() => parseSong(invalid('ADD TRITONE KEEP 0'))).toThrow(
      /posición entera >= 1/
    );
    expect(() => parseSong(invalid('REMOVE TRITONE KEEP x'))).toThrow(
      /REMOVE TRITONE KEEP requiere/
    );
    expect(() => parseSong(invalid('INVERT'))).toThrow(/INVERT requiere/);
    expect(() => parseSong(invalid('INVERT TRITONE EXTRA'))).toThrow(
      /INVERT requiere/
    );
  });
});
