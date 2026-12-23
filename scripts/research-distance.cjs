const fs = require('node:fs');
const path = require('node:path');
const { Scale } = require('../packages/core/dist/scale');
const { tritonesOf } = require('../packages/core/dist/scale-view');

const families = ['WHITE', 'BLUE', 'GREEN', 'PINK', 'RED'];
const name = pitch => 'DeEFgGaAbBCd'[pitch];

function measure(notes) {
  if (notes.length !== 7 || new Set(notes).size !== 7) throw Error('Expected seven distinct pitches');
  const cycle = notes.map((_, i) => notes[2 * i % 7]);
  // Keep first appearance in scale order even when transposition wraps past 11.
  const byDegree = (a, b) => notes.indexOf(a) - notes.indexOf(b);
  const pairs = tritonesOf(notes).map(pair => [...pair].sort(byDegree))
    .sort((a, b) => byDegree(a[0], b[0]));
  const rows = cycle.map((pitch, i) => {
    const distances = pairs.map(pair => pair.map(p => (cycle.indexOf(p) - i + 7) % 7));
    const sums = distances.map(([a, b]) => a + b);
    const total = sums.reduce((a, b) => a + b, 0);
    const triad = cycle.concat(cycle).slice(i, i + 3);
    return { pitch, triad, distances, sums, total };
  });
  return { pairs, rows };
}

function report() {
  return families.map(family => ({ family, ...measure(Scale.getScaleByName(family).notes) }));
}

function markdown(data) {
  const lines = ['# Ascending thirds at KEY 0', '', 'Offsets in JSON start at D = 0. Lowercase letters indicate flats. Each pair column shows both distances in scale order. Delta goes to the next row, wrapping at the end.', ''];
  for (const { family, pairs, rows } of data) {
    const headers = ['Triad', ...pairs.map(pair => pair.map(name).join('–')), 'Total', 'Delta'];
    const table = cells => '| ' + cells.join(' | ') + ' |';
    lines.push('## ' + family, '', table(headers), table(headers.map(() => '---')));
    rows.forEach(({ triad, distances, total }, i) => {
      lines.push(table([triad.map(name).join(' '), ...distances.map(d => d.join(' + ')),
        total, rows[(i + 1) % rows.length].total - total]));
    });
    lines.push('');
  }
  return lines.join('\n');
}

if (require.main === module) {
  const dir = process.argv[2] ?? 'dist/research';
  fs.mkdirSync(dir, { recursive: true });
  const data = report();
  fs.writeFileSync(path.join(dir, 'distance.json'), JSON.stringify(data, null, 2) + '\n');
  fs.writeFileSync(path.join(dir, 'distance.md'), markdown(data));
}

module.exports = { measure, report, markdown };
