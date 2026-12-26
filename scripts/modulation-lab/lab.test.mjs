import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import lab from './server.cjs';
import { Keyboard, chord, inspect, names } from './instrument.mjs';
import research from '../research-substitutions.cjs';

const { nodes, plan, serve } = lab;
const index = (family, key) => nodes.findIndex(n => n.family === family && n.key === key);
const from = index('WHITE', 0);
const to = index('GREEN', 3);
const white = nodes[from];
const pink = nodes[index('PINK', 0)];

test('default route and orientation constraint match the atlas', () => {
  const { routes } = plan({ from, to });
  assert.equal(routes.length, 2);
  assert.deepEqual(routes.map(r => nodes[r[1]].family), ['BLUE','PINK']);
  assert.deepEqual(plan({ from, to, pair:'FB' }).routes, routes);
  assert.deepEqual(plan({ from, to, keep:'FB' }).routes, [routes[1]]);
  assert.ok(plan({ from, to, fixed:true }).error);
  assert.ok(plan({ from, to, pitches:'A' }).error);
  assert.deepEqual(plan({ from, to, mode:'direct' }).routes, [[from,to]]);
  assert.deepEqual(plan({ from, to:from }).routes, [[from]]);
  assert.throws(() => plan({ from, to, mode:'30' }));
});

test('exact lengths enforce every filter and reject repeated scales', () => {
  const settings = { from, to:index('RED',2), triad:'ACE', keep:'FB', pitches:'E' };
  const exact = plan({ ...settings, mode:'3' });
  assert.ok(exact.error);
  const two = plan({ ...settings, mode:'2', semitone:true });
  assert.deepEqual(two.routes, [[from,index('GREEN',0),settings.to]]);
  const six = plan({ from:index('RED',3), to:index('PINK',4), triad:'ACE', mode:'6', semitone:true });
  assert.equal(six.routes.length, 6);
  for (const route of six.routes) {
    assert.equal(new Set(route).size, 7);
    for (const [i, id] of route.entries()) {
      assert.ok(nodes[id].triads.includes('ACE'));
      if (i) assert.ok(nodes[route[i-1]].edges.some(e => e.to === id && e.step === 1));
    }
  }
  assert.ok(plan({ from, to:index('BLUE',11), keep:'FB' }).error);
  assert.ok(plan({ from, to, mode:'6', fixed:true }).error);
  assert.ok(plan({ from, to:from, mode:'2' }).error);
});

test('all centers, ascending chord stacks and distances agree with Carmen', () => {
  const catalog = research.catalogue();
  for (const [i, node] of nodes.entries()) {
    assert.equal(chord(node, 3, 1)[0] % 12, node.center);
    for (let column = 0; column < 7; column++) {
      const row = catalog[i].triads[(column + 4) % 7];
      const stack = chord(node, column, 4);
      assert.ok(stack.every((v, j) => !j || v > stack[j-1]));
      assert.deepEqual(stack.slice(0,3).map(n => n % 12), row.notes);
      assert.deepEqual(inspect(node, stack).distances, row.distances);
      assert.deepEqual(chord(node, column, 4, 1), stack.map(v => v + 12));
      assert.equal(names[stack[3] % 12], node.pitches[(column + 3) % 7]);
    }
  }
  assert.deepEqual(chord(white, 3, 3), [62,65,69]);
  assert.equal(inspect(pink, [62,65,69]).root, -1);
  assert.deepEqual(inspect(white, [62,65,69]).distances, [[1,6]]);
});

test('pedal, polyphony and held degrees reuse common voices and release every note', () => {
  const live = new Set();
  const keyboard = new Keyboard(midi => {
    const voice = { midi, stop: () => assert.ok(live.delete(voice)) };
    live.add(voice);
    return voice;
  });
  const spec = { column:3, size:3, octave:0 };
  keyboard.press('F', spec, white);
  const [d,f,a] = live;
  keyboard.sustain(true);
  keyboard.release('F');
  keyboard.press('R', { ...spec, size:1 }, white);
  assert.equal(live.size, 4);
  keyboard.move(pink, false);
  assert.ok(live.has(a));
  keyboard.move(pink, true);
  assert.ok(live.has(d) && live.has(f) && !live.has(a));
  assert.deepEqual(keyboard.groups.get('F').midi, [62,65,68]);
  keyboard.sustain(false);
  assert.equal(live.size, 1);
  keyboard.press('R', spec, pink);
  assert.equal(live.size, 3);
  keyboard.clear();
  assert.equal(live.size, 0);
  assert.equal(keyboard.groups.size, 0);
});

test('local HTTP server exposes only the lab and validates route settings', async t => {
  const server = createServer(serve);
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  const get = path => fetch('http://127.0.0.1:' + server.address().port + path);
  assert.equal((await (await get('/nodes')).json()).length, 60);
  assert.equal((await get('/server.cjs')).status, 404);
  assert.equal((await get('/routes?settings=bad')).status, 400);
  const params = encodeURIComponent(JSON.stringify({ from, to }));
  assert.deepEqual(await (await get('/routes?settings=' + params)).json(), plan({ from, to }));
  for (const file of ['','main.mjs','explore.mjs','autopilot.mjs','pilot-panel.mjs','lab.css','instrument.mjs','manrope.woff2','fraunces.woff2']) {
    assert.equal((await get('/' + file)).status, 200);
  }
});
