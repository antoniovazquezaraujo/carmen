const fs = require('node:fs');
const path = require('node:path');
const { report } = require('./research-distance.cjs');

const methods = ['Arithmetic', 'Geometric', 'Harmonic', 'Order −2'];

function means(values) {
  const average = f => values.reduce((sum, d) => sum + f(d), 0) / values.length;
  return [
    average(d => d),
    values.reduce((product, d) => product * d, 1) ** (1 / values.length),
    1 / average(d => 1 / d),
    1 / Math.sqrt(average(d => 1 / (d * d)))
  ];
}

function compare({ family, pairs, rows }) {
  const scores = rows.map(({ triad, sums }) => ({
    chord: triad.map(p => 'DeEFgGaAbBCd'[p]).join(''),
    sums, means: means(sums)
  }));
  const comparisons = [];
  for (const [i, a] of scores.entries()) {
    for (const b of scores.slice(i + 1)) {
      const winners = a.means.map((x, j) => {
        const delta = x - b.means[j];
        return Math.abs(delta) < 1e-10 ? '=' : delta > 0 ? a.chord : b.chord;
      });
      comparisons.push({ from: a.chord, to: b.chord, winners });
    }
  }
  return { family, pairs, scores, comparisons };
}

function tables(data) {
  const lines = ['# Comparing distances within each scale', '',
    'Higher scores indicate greater distance. Each input is the sum for one tritone, in the order shown. Lowercase letters are flats. KEY 0 starts at D.', ''];
  const table = cells => '| ' + cells.join(' | ') + ' |';
  function header(first) {
    lines.push(table([...first, ...methods]), table([...first, ...methods].map(() => '---')));
  }
  for (const { family, pairs, scores, comparisons } of data) {
    const labels = pairs.map(pair => pair.map(p => 'DeEFgGaAbBCd'[p]).join('–'));
    lines.push('## ' + family, '');
    header(['Triad', ...labels]);
    for (const row of scores) {
      lines.push(table([row.chord, ...row.sums, ...row.means.map(x => x.toFixed(3))]));
    }
    const split = comparisons.filter(c => new Set(c.winners).size > 1);
    lines.push('', split.length + ' of ' + comparisons.length + ' pairs split the predictions.', '');
    if (split.length) {
      lines.push('Each column names the more distant triad. An equals sign indicates a tie.', '');
      header(['Pair']);
      for (const c of split) lines.push(table([c.from + ' / ' + c.to, ...c.winners]));
      lines.push('');
    }
  }
  return lines.join('\n');
}

if (require.main === module) {
  const dir = process.argv[2] ?? 'dist/research';
  fs.mkdirSync(dir, { recursive: true });
  const data = report().map(compare);
  fs.writeFileSync(path.join(dir, 'means.md'), tables(data));
  fs.writeFileSync(path.join(dir, 'means.json'), JSON.stringify({ methods, data }, null, 2) + '\n');
}

module.exports = { methods, means, compare, tables };
