const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { report, markdown, exits } = require('./research-transitions.cjs');
const { graph, label } = require('./research-graph.cjs');

const names = 'CdDeEFgGaAbB';
const shift = (p, delta) => names[(names.indexOf(p) + delta + 12) % 12];
const data = report();
const nodes = graph();
const byName = new Map(nodes.map(n => [label(n), n]));
const records = new Map(data.moves.map(m => [m.from + '/' + m.to, m]));

test('partition 132 connections, with the correct inverse for every direction', () => {
  assert.equal(records.size, 264);
  assert.equal(data.moves.length, 264);
  assert.deepEqual(Object.fromEntries(data.classes.map(c => [c.id, c.count])), {
    '0011': 24, '0101': 24, '1001': 24, '0110': 24, '0111': 24,
    '1011': 72, '1010': 24, '2000': 24, '1100': 24
  });
  for (const m of data.moves) {
    const back = records.get(m.to + '/' + m.from);
    assert.equal(back.id, data.classes.find(c => c.id === m.id).inverse);
    assert.equal(back.step, -m.step);
    assert.deepEqual([back.incoming, back.out], [m.out, m.incoming]);
    assert.deepEqual(back.added, m.removed);
    assert.deepEqual(back.removed, m.added);
    assert.deepEqual(back.reversed, m.reversed.map(p => p[1] + p[0]));
    assert.deepEqual(back.kept, m.kept);
    assert.equal(back.translation, m.translation);
    assert.deepEqual(new Set(back.triads), new Set(m.triads));
  }
});

test('the two antipodes predict which pairs disappear and appear', () => {
  for (const m of data.moves) {
    const source = byName.get(m.from);
    const target = byName.get(m.to);
    const common = [...source.pitches].filter(p => target.pitches.includes(p));
    assert.equal(common.length, 6);
    assert.equal(m.removed.length, Number(common.includes(shift(m.out, 6))));
    assert.equal(m.added.length, Number(common.includes(shift(m.incoming, 6))));
    assert.deepEqual(new Set([...m.kept, ...m.reversed, ...m.removed]), new Set(source.pairs));
    assert.deepEqual(new Set([...m.kept, ...m.reversed.map(p => p[1] + p[0]), ...m.added]), new Set(target.pairs));
    if (m.effect === 'replace') {
      assert.equal(Math.abs(m.step), 1);
      const translated = [...m.removed[0]].map(p => shift(p, m.step)).join('');
      assert.equal(m.translation === 'aligned' ? translated : translated[1]+translated[0], m.added[0]);
    }
  }
  assert.equal(data.moves.filter(m => m.translation === 'aligned').length, 72);
  assert.equal(data.moves.filter(m => m.translation === 'swapped').length, 48);
});

test('all 22 exits at D reproduce the transitions at every transposition', () => {
  const bases = data.moves.filter(m => m.fromKey === 0);
  assert.equal(bases.length, 22);
  for (const m of bases) {
    for (let k = 0; k < 12; k++) {
      const transpose = s => s.slice(0, -1) + shift(s.at(-1), k);
      const actual = records.get(transpose(m.from) + '/' + transpose(m.to));
      assert.equal(actual.id, m.id);
      assert.equal(actual.step, m.step);
      assert.equal(actual.translation, m.translation);
      for (const field of ['before','after','kept','reversed','removed','added','triads','regrouped']) {
        assert.deepEqual(actual[field], m[field].map(p => [...p].map(x => shift(x, k)).join('')));
      }
    }
  }
});

test('only same-center GREEN and PINK reorder three otherwise available triads', () => {
  for (const m of data.moves) {
    const whole = Math.abs(m.step) === 2;
    assert.equal(m.id === '2000', whole);
    assert.equal(m.triads.length, whole ? 1 : 4);
    assert.equal(m.regrouped.length, whole ? 3 : 0);
    if (whole) assert.equal(m.fromKey, m.toKey);
  }
  const m = records.get('GREEN D/PINK D');
  assert.deepEqual(m.triads, ['BDF']);
  assert.deepEqual(m.regrouped, ['EaB','aBD','CEa']);
});

test('use intent filters without naming the destination', () => {
  const targets = args => exits(args.split(' ')).map(m => m.to);
  assert.deepEqual(targets('WHITE 0 --effect add --keep FB'), ['GREEN D','PINK D']);
  assert.deepEqual(targets('WHITE 0 --effect add --keep FB --triad ACE'), ['GREEN D']);
  assert.deepEqual(targets('WHITE 0 --effect add --pair FB --reverse'), ['BLUE G','BLUE A']);
  assert.deepEqual(targets('GREEN 0 --effect retain --fixed'), ['PINK D']);
  assert.deepEqual(targets('GREEN 0 --effect retain --semitone'), ['PINK B']);
  assert.deepEqual(targets('RED 0 --effect add'), []);
  assert.deepEqual(targets('WHITE 0 --change G'), ['GREEN D']);
  assert.throws(() => targets('WHITE 0 --keep BF'));
  assert.throws(() => targets('BLUE 0 --effect unknown'));
});

test('published catalogue matches the generator', () => {
  const dir = __dirname + '/../research/tritone-transitions/';
  assert.deepEqual(JSON.parse(fs.readFileSync(dir + 'transitions.json', 'utf8')), data);
  assert.equal(fs.readFileSync(dir + 'transitions.md', 'utf8'), markdown(data));
});
