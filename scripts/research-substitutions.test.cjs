const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { catalogue, report, markdown } = require('./research-substitutions.cjs');
const { findTritoneCountModulation } = require('../packages/core/dist/tritone-count');

const study = report();
const setId = ns => [...ns].sort((a, b) => a - b).join(',');
const keys = Array.from({ length: 12 }, (_, i) => i);

test('check the six WHITE D neighbors and their oriented tritones', () => {
  assert.deepEqual(study.moves.map(m => [m.target.family, m.target.key, m.out, m.incoming, m.orientation]), [
    ['WHITE', 5, 11, 10, 'lost'], ['WHITE', 7, 5, 6, 'lost'],
    ['BLUE', 5, 4, 3, 'reversed'], ['BLUE', 7, 0, 1, 'reversed'],
    ['GREEN', 0, 7, 8, 'kept'], ['PINK', 0, 9, 8, 'kept']
  ]);
  assert.deepEqual(study.source.triads.map(t => t.distances[0][0] + t.distances[0][1]),
    [7, 6, 5, 4, 10, 2, 8]);
});

test('exhaust all 35 replacements at each center, without restricting the step size', () => {
  const members = new Set(catalogue().map(s => setId(s.notes)));
  assert.equal(members.size, 60);
  for (const center of keys) {
    const { source, moves } = report(center);
    const valid = [];
    for (const out of source.notes) {
      for (const incoming of keys.filter(p => !source.notes.includes(p))) {
        if (members.has(setId(source.notes.map(n => n === out ? incoming : n)))) valid.push([out, incoming]);
      }
    }
    assert.equal(valid.length, 6);
    assert.deepEqual(moves.map(m => [m.out, m.incoming]).sort(), valid.sort());
    assert.deepEqual(setId(moves.map(m => m.out)), setId(source.notes.filter(n => n !== center)));
    for (const m of moves) {
      assert.ok([1, 11].includes((m.incoming - m.out + 12) % 12));
      const sourceTriads = source.triads.map(t => setId(t.notes));
      assert.equal(m.target.triads.filter(t => sourceTriads.includes(setId(t.notes))).length, 4);
      assert.equal(new Set(m.mapping).size, 7);
      if (m.orientation === 'lost') continue;
      const i = m.target.pairs.findIndex(pair => setId(pair) === setId(source.pairs[0]));
      source.triads.forEach((triad, j) => {
        const before = triad.distances[0];
        const after = m.target.triads[m.mapping[j]].distances[i];
        assert.deepEqual(after, m.orientation === 'kept' ? before : [...before].reverse());
      });
    }
  }
});

test('the two KEEP 2 ties preserve different WHITE reference triads', () => {
  const ties = findTritoneCountModulation('WHITE', 2, 1, 2).ties;
  const preserved = study.moves.filter(m => m.orientation === 'kept');
  assert.deepEqual(ties.map(t => t.scale).sort(), preserved.map(m => m.target.family));
  const roots = preserved.map(m => m.target.triads.map(t => t.notes.join(',')));
  assert.ok(roots[0].includes('9,0,4') && !roots[0].includes('0,4,7'));
  assert.ok(roots[1].includes('0,4,7') && !roots[1].includes('9,0,4'));
  for (const triads of roots) assert.ok(triads.some(t => setId(t.split(',').map(Number)) === '0,4,8'));
});

test('minimum identification sizes and nested evidence depend on the candidate pool', () => {
  assert.deepEqual(study.moves.map(m => m.localEvidence[0].length), [1, 1, 1, 1, 2, 2]);
  assert.deepEqual(study.moves.map(m => m.fullEvidence[0].length), [6, 6, 5, 5, 6, 6]);
  assert.deepEqual(study.paths.map(p => p.stages[2].pitches), [[2,8,5,11,9,0], [2,8,5,11,7,4]]);
  for (const { stages, destination } of study.paths) {
    assert.deepEqual(stages.map(s => s.local.length), [2, 1, 1]);
    assert.deepEqual(stages.map(s => s.full.length), [8, 3, 1]);
    assert.deepEqual(stages[2].full, [destination]);
  }
});

test('published study matches the generator', () => {
  const dir = __dirname + '/../research/white-substitutions/';
  assert.equal(fs.readFileSync(dir + 'substitutions.md', 'utf8'), markdown(study));
  assert.deepEqual(JSON.parse(fs.readFileSync(dir + 'substitutions.json', 'utf8')), study);
});
