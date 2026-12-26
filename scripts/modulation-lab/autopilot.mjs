import { chord, names } from './instrument.mjs';

// Keep the melody in a common register across changes of center.
export function parts(node, column, octave = 0) {
  const bass = chord(node, column, 3, octave - 1);
  const triad = bass.map(m => 72 + m % 12 + octave * 12);
  const scale = [...node.pitches].map(p => 72 + names.indexOf(p) + octave * 12);
  return { bass, triad, others: scale.filter(m => !triad.includes(m)) };
}

// Draw indices so replaying the rhythm with another triad preserves the draw order.
export function pattern(bars, random = Math.random) {
  const bags = [[], []];
  return Array.from({ length: bars * 4 }, (_, i) => {
    // Beat 7 of each eight-beat block repeats a random triad note. Both bags then start empty again.
    if (i % 8 === 6) return Math.floor(random() * 3);
    const bag = bags[i % 2];
    if (!bag.length) bag.push(...(i % 2 ? [0, 1, 2, 3] : [0, 1, 2]));
    return bag.splice(Math.floor(random() * bag.length), 1)[0];
  });
}

// Web Audio owns the tempo. Only queue the next attack within a short horizon,
// so cancelling a long exploration never leaves a backlog of scheduled notes.
export function play(synth, steps, { bpm, loop, backing, onBeat, onEnd }) {
  const period = 60 / bpm;
  const voices = new Map();
  let step = 0;
  let index = 0;
  let next = synth.now + 0.04;
  let pending;
  let timer;

  function stop() {
    clearInterval(timer);
    for (const voice of voices.keys()) voice.stop();
    voices.clear();
  }

  function sound(midi, level, length) {
    const duration = period * length;
    const voice = synth.start(midi, next, level, duration);
    voices.set(voice, next + duration + 0.13);
  }

  function tick() {
    const now = synth.now;
    for (const [voice, end] of voices) if (end <= now) voices.delete(voice);
    if (pending && now >= pending.time) {
      onBeat(pending);
      pending = null;
    }
    if (step === steps.length) {
      if (now >= next) {
        stop();
        onEnd();
      }
      return;
    }
    if (next > now + 0.09) return;
    // Resume in time after a stalled main thread without playing a burst of notes.
    next = Math.max(next, now);
    const { bass, triad, others, order } = steps[step];
    const beat = index % 4;
    const beatNumber = index + 1;
    const pool = beatNumber % 2 === 1 ? triad : others;
    const midi = pool[order[index]];
    if (backing && !beat) for (const n of bass) sound(n, 0.48, 3.8);
    sound(midi, 0.8, 0.8);
    pending = { time: next, step, beat, bar: Math.floor(index / 4), midi };
    next += period;
    if (++index === order.length) {
      index = 0;
      if (++step === steps.length && loop) step = 0;
    }
  }

  timer = setInterval(tick, 20);
  tick();
  return stop;
}
