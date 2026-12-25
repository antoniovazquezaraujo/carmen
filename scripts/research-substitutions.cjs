const fs = require('node:fs');
const path = require('node:path');
const {
  TRITONE_COUNT_SCALE_NAMES, orderedNotes, orderedTritones
} = require('../packages/core/dist/tritone-count');

const keys = Array.from({ length: 12 }, (_, key) => key);
const note = n => 'CdDeEFgGaAbB'[n];
const spell = notes => notes.map(note).join('');
const contains = (notes, subset) => subset.every(n => notes.includes(n));
const difference = (a, b) => a.filter(x => !b.includes(x));

function parent(family, key) {
  // The tritone-count API takes absolute pitches (C=0), unlike Carmen's KEY.
  const notes = orderedNotes(family, key);
  const pairs = orderedTritones(family, key);
  const triads = notes.map((_, i) => {
    const cycle = notes.map((_, j) => notes[(i + 2 * j) % 7]);
    return {
      notes: cycle.slice(0, 3),
      steps: [1, 2].map(j => (cycle[j] - cycle[j - 1] + 12) % 12),
      distances: pairs.map(pair => pair.map(p => cycle.indexOf(p)))
    };
  });
  return { family, center: key, key: (key + 10) % 12, notes, pairs, triads };
}

function catalogue() {
  return TRITONE_COUNT_SCALE_NAMES.filter(f => orderedNotes(f, 0).length === 7)
    .flatMap(f => keys.map(k => parent(f, k)));
}

// All shortest positive pitch sets containing the incoming pitch.
function evidence(target, incoming, candidates) {
  const others = candidates.filter(s => s !== target && s.notes.includes(incoming));
  const rest = target.notes.filter(p => p !== incoming);
  let shortest = Infinity;
  const solutions = [];
  for (let mask = 0; mask < 2 ** rest.length; mask++) {
    const pitches = [incoming, ...rest.filter((_, i) => mask & (1 << i))];
    if (pitches.length > shortest || others.some(s => contains(s.notes, pitches))) continue;
    if (pitches.length < shortest) solutions.length = 0;
    shortest = pitches.length;
    solutions.push(pitches);
  }
  return solutions;
}

function report(center = 2) {
  const all = catalogue();
  const source = all.find(s => s.family === 'WHITE' && s.center === center);
  const targets = all.filter(t => difference(source.notes, t.notes).length === 1);
  const moves = targets.map(target => {
    const [out] = difference(source.notes, target.notes);
    const [incoming] = difference(target.notes, source.notes);
    const [a, b] = source.pairs[0];
    const orientation = target.pairs.some(([x, y]) => x === a && y === b) ? 'kept'
      : target.pairs.some(([x, y]) => x === b && y === a) ? 'reversed' : 'lost';
    const added = target.pairs.filter(pair => pair.includes(incoming));
    const mapping = source.triads.map(triad => {
      const replacement = triad.notes.map(p => p === out ? incoming : p);
      const index = target.triads.findIndex(t => t.notes.every((n, i) => n === replacement[i]));
      if (index < 0) throw Error('A substitution changed the cyclic order of degrees');
      return index;
    });
    return {
      target, out, incoming, orientation, added, mapping,
      localEvidence: evidence(target, incoming, targets),
      fullEvidence: evidence(target, incoming, all)
    };
  });
  // Start with both tritones, then retain two pitches of the surviving triad.
  const paths = moves.filter(m => m.orientation === 'kept').map(({ target, incoming }) => {
    const anchor = target.pairs.flat();
    const signature = evidence(target, incoming, all).find(set => contains(set, anchor));
    const sibling = targets.find(t => t !== target && t.notes.includes(incoming));
    const [fork] = difference(target.notes, sibling.notes);
    const [last] = difference(signature, [...anchor, fork]);
    const stages = [anchor, [...anchor, fork], [...anchor, fork, last]].map(pitches => {
      const match = list => list.filter(s => contains(s.notes, pitches)).map(label);
      return { pitches, local: match(targets), full: match(all) };
    });
    return { destination: label(target), stages };
  });
  return { source, parentCount: all.length, moves, paths };
}

const label = s => s.family + ' ' + note(s.center);
const pairNames = pairs => pairs.map(pair => pair.map(note).join('–')).join(', ');
const table = cells => '| ' + cells.join(' | ') + ' |';
const chord = triad => spell(triad.notes);
const distances = triad => triad.distances.map(([x, y]) => x + y).join(', ');

function markdown({ source, moves, paths }) {
  const lines = ['# One substitution from ' + label(source), '',
    'Lowercase letters denote flats. Centers are pitch names. KEY is relative to D. Tritones follow first appearance in scale order.', '',
    table(['Destination', 'KEY', 'Swap', 'F–B', 'New pair', 'Unchanged triads']),
    table(Array(6).fill('---'))];
  for (const { target, out, incoming, orientation, added } of moves) {
    lines.push(table([label(target), target.key, note(out) + ' → ' + note(incoming),
      orientation, pairNames(added), source.triads.filter(t => !t.notes.includes(out)).map(chord).join(', ')]));
  }
  lines.push('', '## Identifying the destination', '',
    'Each cell shows one shortest pitch set including the incoming note. The JSON lists every shortest set. All evidence must belong to the destination.', '',
    table(['Destination', 'Among six neighbors', 'Among all seven-note parents']),
    table(Array(3).fill('---')));
  for (const { target, localEvidence, fullEvidence } of moves) {
    lines.push(table([label(target), spell(localEvidence[0]), spell(fullEvidence[0])]));
  }
  lines.push('', '## Keeping both tritones in view', '',
    'Pitch sets accumulate within each branch. Only pitch membership is tested. No orientation or named center is assumed in the evidence.', '',
    table(['Branch', 'Pitches', 'Among six neighbors', 'Among all seven-note parents']),
    table(Array(4).fill('---')));
  for (const { destination, stages } of paths) {
    for (const stage of stages) {
      lines.push(table([destination, spell(stage.pitches), stage.local.join(', '), stage.full.join(', ')]));
    }
  }
  lines.push('', '## Triad changes and distances', '',
    'Steps give the two ascending intervals in semitones. Each distance sums the numbers of ascending thirds from the triad root to the two endpoints of one tritone. Values follow the pair order above each table. Compare matching pairs individually.', '');
  for (const { target, mapping } of moves) {
    lines.push('### ' + label(target), '',
      pairNames(source.pairs) + ' → ' + pairNames(target.pairs), '',
      table(['Before', 'After', 'Steps before', 'Steps after', 'Distance before', 'Distances after']),
      table(Array(6).fill('---')));
    source.triads.forEach((t, i) => {
      const next = target.triads[mapping[i]];
      lines.push(table([chord(t), chord(next), t.steps.join('+'), next.steps.join('+'),
        distances(t), distances(next)]));
    });
    lines.push('');
  }
  return lines.join('\n');
}

if (require.main === module) {
  const dir = process.argv[2] ?? 'dist/research';
  fs.mkdirSync(dir, { recursive: true });
  const result = report();
  fs.writeFileSync(path.join(dir, 'substitutions.md'), markdown(result));
  fs.writeFileSync(path.join(dir, 'substitutions.json'), JSON.stringify(result, null, 2) + '\n');
}

module.exports = { catalogue, report, markdown };
