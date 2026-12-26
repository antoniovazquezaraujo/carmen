import { test } from 'node:test';
import assert from 'node:assert/strict';
import lab from './server.cjs';
import { names } from './instrument.mjs';
import { parts, pattern, play } from './autopilot.mjs';

const pitch = n => names[n % 12];

test('every scale and degree splits into the selected triad and the four remaining notes', () => {
  for (const node of lab.nodes) {
    for (let column = 0; column < 7; column++) {
      const expected = node.triads[(column + 4) % 7];
      for (const octave of [-2, 0, 2]) {
        const { bass, triad, others } = parts(node, column, octave);
        assert.equal(bass.map(pitch).join(''), expected);
        assert.equal(triad.map(pitch).join(''), expected);
        assert.equal(others.map(pitch).join(''), [...node.pitches].filter(p => !expected.includes(p)).join(''));
        assert.ok(Math.max(...bass) < Math.min(...triad, ...others));
      }
    }
  }
});

test('draws without replacement cover the scale in each pair of bars', () => {
  for (const random of [() => 0, () => 0.9999, Math.random]) {
    const order = pattern(8, random);
    assert.equal(order.length, 32);
    for (let i = 0; i < order.length; i += 8) {
      const [a,b,c,d,e,f,g,h] = order.slice(i, i + 8);
      assert.deepEqual(new Set([a,c,e,g]), new Set([0,1,2]));
      assert.deepEqual(new Set([b,d,f,h]), new Set([0,1,2,3]));
    }
  }
});

function clock(t) {
  t.mock.timers.enable({ apis: ['setInterval'] });
  const starts = [];
  const synth = {
    now: 0,
    start(midi, time, level, duration) {
      const voice = { midi, time, level, duration, stop() { this.stopped = true; } };
      starts.push(voice);
      return voice;
    }
  };
  function advance(ms) {
    for (let i = 0; i < ms; i += 20) {
      synth.now += 0.02;
      t.mock.timers.tick(20);
    }
  }
  return { synth, starts, advance };
}

const steps = [2, 5].map(column => ({
  ...parts(lab.nodes[0], column), order: pattern(1, () => 0)
}));

test('two visits to one scale play different programmed triads on a continuous clock', t => {
  const { synth, starts, advance } = clock(t);
  const beats = [];
  let ended = 0;
  play(synth, steps, { bpm: 120, backing: true, onBeat: b => beats.push(b), onEnd: () => ended++ });
  advance(5000);
  assert.equal(ended, 1);
  assert.equal(starts.length, 14);
  assert.equal(beats.length, 8);
  for (const [i, step] of steps.entries()) {
    const attacks = starts.slice(7 * i, 7 * i + 7);
    assert.deepEqual(attacks.slice(0, 3).map(v => v.midi), step.bass);
    assert.ok(attacks.slice(0, 3).every(v => v.time === attacks[3].time));
    for (let j = 0; j < 4; j++) {
      const b = beats[4 * i + j];
      assert.equal(b.step, i);
      assert.equal(b.beat, j);
      assert.equal(b.midi, attacks[j + 3].midi);
      assert.ok((j % 2 ? step.others : step.triad).includes(b.midi));
      assert.ok(Math.abs(b.time - beats[0].time - (4 * i + j) / 2) < 1e-8);
    }
  }
});

test('odd beats use triad notes and even beats use the complement at equal intensity', t => {
  const { synth, starts, advance } = clock(t);
  const step = { ...steps[0], order: pattern(2, () => 0.5) };
  play(synth, [step], { bpm: 120, backing: false, onBeat() {}, onEnd() {} });
  advance(4200);
  const chordPitches = step.bass.map(pitch);
  assert.deepEqual(starts.map(v => chordPitches.includes(pitch(v.midi))),
    [true, false, true, false, true, false, true, false]);
  assert.equal(new Set(starts.map(v => v.level)).size, 1);
});

test('melody-only loop replays the same variation and stops queued attacks', t => {
  const { synth, starts, advance } = clock(t);
  const beats = [];
  const stop = play(synth, [steps[0]], {
    bpm: 120, loop: true, backing: false, onBeat: b => beats.push(b.midi), onEnd: assert.fail
  });
  advance(4000);
  assert.equal(starts.length, 9);
  assert.equal(beats.length, 8);
  assert.deepEqual(beats.slice(0, 4), beats.slice(4));
  stop();
  assert.ok(starts.at(-1).stopped);
  advance(1000);
  assert.equal(starts.length, 9);
  assert.equal(beats.length, 8);
});
