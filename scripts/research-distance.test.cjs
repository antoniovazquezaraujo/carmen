const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { measure, report, markdown } = require('./research-distance.cjs');
const { Scale } = require('../packages/core/dist/scale');

const data = report();

test('WHITE from A in ascending thirds', () => {
  const { rows } = data.find(s => s.family === 'WHITE');
  const start = rows.findIndex(r => r.pitch === 7);
  const cycle = rows.slice(start).concat(rows.slice(0, start));
  assert.deepEqual(cycle.map(r => r.total), [10, 8, 6, 4, 2, 7, 5]);
  assert.deepEqual(cycle[0].distances, [[6, 4]]);
});

test('each step subtracts the endpoint count and wraps at the departing pitch', () => {
  for (const { family, pairs, rows } of data) {
    assert.equal(pairs.length, family === 'WHITE' ? 1 : 2);
    assert.equal(new Set(rows.map(r => r.total)).size, 7);
    rows.forEach((r, i) => {
      const delta = rows[(i + 1) % 7].total - r.total;
      assert.equal(delta, (pairs.flat().includes(r.pitch) ? 7 : 0) - 2 * pairs.length);
    });
  }
});

test('all twelve transpositions preserve the ordered distances', () => {
  for (const { family, rows } of data) {
    const notes = Scale.getScaleByName(family).notes;
    for (let k = 0; k < 12; k++) {
      const shifted = measure(notes.map(n => (n + k) % 12));
      assert.deepEqual(shifted.rows.map(r => r.distances), rows.map(r => r.distances));
    }
  }
});

test('BLUE keeps a complete tritone visible even when the total masks it', () => {
  const { rows } = data.find(s => s.family === 'BLUE');
  assert.deepEqual(rows.find(r => r.pitch === 2).sums, [2, 10]);
  assert.deepEqual(rows.find(r => r.pitch === 10).sums, [4, 5]);
});

test('published tables and raw data match the generator', () => {
  const dir = __dirname + '/../research/tritone-distance/';
  assert.equal(fs.readFileSync(dir + 'distance.md', 'utf8'), markdown(data));
  assert.deepEqual(JSON.parse(fs.readFileSync(dir + 'distance.json', 'utf8')), data);
});
