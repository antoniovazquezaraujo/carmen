export const names = 'CdDeEFgGaAbB';
export const note = p => ['C','D♭','D','E♭','E','F','G♭','G','A♭','A','B♭','B'][names.indexOf(p)];
export const spell = (pitches, separator = ' ') => [...pitches].map(note).join(separator);
export const rows = ['QWERTYU', 'ASDFGHJ', 'ZXCVBNM'];
export const degrees = ['−3', '−2', '−1', '0', '+1', '+2', '+3'];

export function chord(node, column, size, octave = 0) {
  // Center D4 at KEY 0. Keep each stack ascending across the octave boundary.
  const base = 62 + ((node.key + 6) % 12 - 6) + octave * 12;
  return Array.from({ length: size }, (_, i) => {
    const degree = column - 3 + 2 * i;
    const pitch = node.pitches[(degree + 7) % 7];
    const interval = (names.indexOf(pitch) - node.center + 12) % 12;
    return base + interval + 12 * Math.floor(degree / 7);
  });
}

export function inspect(node, midi) {
  const tones = midi.map(n => names[n % 12]).join('');
  const root = node.pitches.indexOf(tones[0]);
  const intervals = midi.slice(1).map((n, i) => n - midi[i]);
  const matches = root >= 0 && [...tones].every((p, i) => node.pitches[(root + 2 * i) % 7] === p);
  if (!matches) return { tones, intervals, root: -1 };
  const cycle = Array.from({ length: 7 }, (_, i) => node.pitches[(root + 2 * i) % 7]);
  const distances = node.pairs.map(pair => [...pair].map(p => cycle.indexOf(p)));
  const sums = distances.map(([a, b]) => a + b);
  const mean = f => sums.reduce((s, d) => s + f(d), 0) / sums.length;
  const means = [mean(d => d), Math.exp(mean(Math.log)), 1 / mean(d => 1 / d)];
  return { tones, intervals, root, distances, means };
}

export class Keyboard {
  constructor(startVoice) {
    this.startVoice = startVoice;
    this.groups = new Map();
    this.pedal = false;
  }

  press(id, spec, node) {
    this.release(id, true);
    const group = { ...spec, held: true, voices: [] };
    this.sound(group, node);
    this.groups.set(id, group);
  }

  sound(group, node) {
    const next = chord(node, group.column, group.size, group.octave);
    const voices = next.map(n => group.voices.find(v => v.midi === n) || this.startVoice(n));
    for (const voice of group.voices) if (!voices.includes(voice)) voice.stop();
    group.voices = voices;
    group.midi = next;
  }

  move(node, follow) {
    if (follow) for (const group of this.groups.values()) this.sound(group, node);
  }

  release(id, force = false) {
    const group = this.groups.get(id);
    if (!group) return;
    group.held = false;
    if (this.pedal && !force) return;
    for (const voice of group.voices) voice.stop();
    this.groups.delete(id);
  }

  sustain(enabled) {
    this.pedal = enabled;
    if (!enabled) for (const [id, g] of this.groups) if (!g.held) this.release(id);
  }

  clear() {
    this.pedal = false;
    for (const id of this.groups.keys()) this.release(id);
  }
}

export function synthesizer() {
  let context, master;
  const synth = {
    volume: 0.48,
    tone: 'triangle',
    unlock() {
      if (!context) {
        context = new AudioContext();
        master = context.createGain();
        master.gain.value = synth.volume;
        const limiter = context.createDynamicsCompressor();
        limiter.threshold.value = -15;
        limiter.ratio.value = 12;
        master.connect(limiter).connect(context.destination);
      }
      if (context.state === 'suspended') context.resume();
    },
    setVolume(value) {
      synth.volume = value;
      if (master) master.gain.setTargetAtTime(value, context.currentTime, 0.015);
    },
    get now() { return context.currentTime; },
    start(midi, now = context.currentTime, level = 1, duration) {
      const osc = context.createOscillator();
      const amp = context.createGain();
      osc.type = synth.tone;
      osc.frequency.value = 440 * 2 ** ((midi - 69) / 12);
      amp.gain.setValueAtTime(0, now);
      amp.gain.linearRampToValueAtTime(0.18 * level, now + 0.015);
      amp.gain.setTargetAtTime(0.10 * level, now + 0.02, 0.2);
      osc.connect(amp).connect(master);
      osc.onended = () => { osc.disconnect(); amp.disconnect(); };
      osc.start(now);
      if (duration !== undefined) {
        amp.gain.setTargetAtTime(0, now + duration, 0.022);
        osc.stop(now + duration + 0.13);
      }
      return { midi, stop() {
        const t = context.currentTime;
        amp.gain.cancelScheduledValues(t);
        amp.gain.setTargetAtTime(0, t, 0.022);
        osc.stop(t + 0.13);
      } };
    }
  };
  return synth;
}
