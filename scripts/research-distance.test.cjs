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

const { methods, means, compare, tables } = require('./research-means.cjs');
const studies = data.map(compare);

test('one tritone preserves WHITE and averaging is independent of pair order', () => {
  for (const study of studies) {
    for (const row of study.scores) {
      assert.deepEqual(row.means, means([...row.sums].reverse()));
      row.means.forEach((value, i) => {
        assert.ok(value >= Math.min(...row.sums) - 1e-10);
        assert.ok(value <= (row.means[i - 1] ?? Math.max(...row.sums)) + 1e-10);
      });
    }
  }
});

test('compare every unordered pair including exact geometric ties', () => {
  for (const s of studies) {
    assert.equal(s.comparisons.length, 21);
    const split = s.comparisons.filter(c => new Set(c.winners).size > 1);
    assert.equal(split.length, { WHITE: 0, BLUE: 5, GREEN: 1, PINK: 1, RED: 1 }[s.family]);
  }
  const blue = studies.find(s => s.family === 'BLUE');
  const match = blue.comparisons.find(c => c.from === 'CEG' && c.to === 'EGb');
  assert.deepEqual(match.winners, ['EGb', '=', 'CEG', 'CEG']);
  const close = blue.comparisons.find(c => c.from === 'DgA' && c.to === 'bDg');
  assert.deepEqual(close.winners, ['DgA', 'DgA', 'DgA', 'bDg']);
});

test('published mean comparisons match the generated results', () => {
  const dir = __dirname + '/../research/tritone-distance/';
  assert.equal(fs.readFileSync(dir + 'means.md', 'utf8'), tables(studies));
  assert.deepEqual(JSON.parse(fs.readFileSync(dir + 'means.json', 'utf8')), { methods, data: studies });
});

const routes = require('./research-routes.cjs');
const landscapes = data.map(routes.landscape);

test('all directed changes reverse and Pareto improvements increase all means', () => {
  for (const { nodes } of landscapes) {
    for (const n of nodes) {
      assert.equal(new Set(n.edges.map(e => e.to)).size, 6);
      assert.equal(n.edges.filter(e => e.shared === 2).length, 2);
      for (const e of n.edges) {
        const back = nodes.find(b => b.chord === e.to).edges.find(b => b.to === n.chord);
        assert.ok(e.gain.every((x, i) => x + back.gain[i] === 0));
        assert.ok(e.change.every((x, i) => x + back.change[i] === 0));
        if (e.pareto) assert.ok(e.gain.every(x => x > 0));
      }
    }
  }
});

test('each route maximizes gain among permitted moves and stops at a peak', () => {
  for (const { nodes } of landscapes) {
    for (const n of nodes) {
      for (const mode of ['local', 'free']) {
        n[mode].forEach((paths, j) => {
          assert.ok(paths.length);
          for (const path of paths) {
            assert.equal(path[0], n.chord);
            assert.equal(path.length, new Set(path).size);
            path.forEach((chord, i) => {
              const current = nodes.find(b => b.chord === chord);
              const allowed = nodes.filter(b => mode === 'free' ||
                [...b.chord].filter(p => chord.includes(p)).length >= 2);
              const peak = Math.max(...allowed.map(b => b.means[j]));
              const next = nodes.find(b => b.chord === (path[i + 1] ?? chord));
              assert.ok(Math.abs(next.means[j] - peak) < 1e-10);
              if (next !== current) assert.ok(next.means[j] > current.means[j]);
            });
          }
        });
      }
    }
  }
});

test('local and unrestricted maxima differ and BLUE may require a trade-off', () => {
  const d = landscapes.find(s => s.family === 'WHITE').nodes.find(n => n.chord === 'DFA');
  assert.deepEqual(d.local[0], [['DFA']]);
  assert.deepEqual(d.free[0], [['DFA', 'ACE']]);
  const blue = landscapes.find(s => s.family === 'BLUE').nodes;
  const e = blue.find(n => n.chord === 'EGb');
  assert.ok(e.edges.every(edge => !edge.pareto));
  assert.ok(e.local.every(paths => paths[0][1] === 'GbD'));
  assert.deepEqual(blue.find(n => n.chord === 'DgA').local[3], [['DgA', 'bDg', 'GbD']]);
});

test('route snapshots match the generator', () => {
  const dir = __dirname + '/../research/tritone-distance/';
  assert.equal(fs.readFileSync(dir + 'routes.md', 'utf8'), routes.tables(landscapes));
  assert.deepEqual(JSON.parse(fs.readFileSync(dir + 'routes.json', 'utf8')), { methods, data: landscapes });
});
