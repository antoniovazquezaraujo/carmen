import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Explorer, allowed, relax } from './explore.mjs';
import lab from './server.cjs';
import research from '../research-transitions.cjs';

const { browserNodes: nodes } = lab;
const index = (family, key = 0) => nodes.findIndex(n => n.family === family && n.key === key);
const white = index('WHITE');
const green = index('GREEN');
const pink = index('PINK');

test('each of the 264 classified moves can be tried, accepted and undone', () => {
  let total = 0;
  for (const [i, node] of nodes.entries()) {
    const x = new Explorer(nodes, i);
    for (const [j, edge] of node.edges.entries()) {
      total++;
      x.choose(j - x.choices.indexOf(x.selected));
      assert.equal(x.active, edge.to);
      assert.deepEqual(x.trail, [i]);
      x.accept();
      assert.equal(x.testing, false);
      assert.deepEqual(x.trail, [i, edge.to]);
      x.back();
      assert.deepEqual(x.trail, [i]);
      assert.equal(x.active, i);
      assert.equal(x.selected, edge);
    }
  }
  assert.equal(total, 264);
});

test('every effect at every origin agrees with destination-free CLI queries', () => {
  for (const [i, node] of nodes.entries()) {
    const x = new Explorer(nodes, i);
    for (const effect of ['add', 'remove', 'replace', 'retain']) {
      x.filter({ effect });
      const expected = research.exits([node.family, String(node.key), '--effect', effect]);
      assert.deepEqual(x.choices.map(e => e.transition), expected);
    }
  }
});

test('preserved material follows the path and previous settings return on backtracking', () => {
  const x = new Explorer(nodes, white);
  const filters = { pair: 'FB', ordered: true, effect: 'add', orientation: 'keep',
    fixed: true, semitone: true, triad: 'ACE', pitches: 'DA', out: 'G' };
  x.filter(filters);
  assert.deepEqual(x.choices.map(e => e.to), [green]);
  x.accept();
  assert.equal(x.filters.triad, 'ACE');
  assert.equal(x.filters.pair, 'FB');
  assert.equal(x.filters.out, '');
  assert.equal(x.filters.effect, '');
  x.filter({ effect: 'retain', fixed: true });
  assert.equal(x.selected.to, pink);
  x.accept();
  x.back();
  assert.deepEqual(x.filters, { effect: 'retain', fixed: true });
  x.back();
  assert.deepEqual(x.filters, filters);
  x.filter({ effect: 'add', triad: 'CEG' });
  x.accept();
  assert.deepEqual(x.trail, [white, pink]);
});

test('a pinned unordered tritone tracks its new direction after a reversal', () => {
  const x = new Explorer(nodes, white);
  x.filter({ orientation: 'reverse', pair: 'FB', ordered: false });
  assert.equal(x.choices.length, 2);
  x.choose(-1);
  assert.equal(x.active, index('BLUE', 7));
  x.accept();
  assert.equal(x.filters.pair, 'BF');
  assert.equal(x.filters.orientation, '');
  assert.ok(x.choices.length > 0);
  assert.ok(x.choices.every(e => nodes[e.to].pairs.some(p => ['BF','FB'].includes(p))));
  x.reset(green);
  assert.deepEqual(x.trail, [green]);
  assert.equal(x.choices.length, 5);
});

test('empty choices cannot advance and the suggested relaxation enables a move', () => {
  const x = new Explorer(nodes, white);
  const filters = { effect: 'remove', pitches: 'DEFGABC' };
  x.filter(filters);
  x.choose(-1);
  x.accept();
  assert.deepEqual(x.trail, [white]);
  assert.equal(x.selected, null);
  const change = relax(nodes[white].edges, filters);
  assert.deepEqual(change, ['effect', 'pitches']);
  for (const key of change) delete filters[key];
  assert.ok(nodes[white].edges.some(e => allowed(e, filters)));
  x.filter({ effect: 'replace', orientation: 'keep' });
  assert.equal(x.choices.length, 2);
  x.filter({ effect: 'replace', pair: 'FB' });
  assert.equal(x.choices.length, 0);
});
