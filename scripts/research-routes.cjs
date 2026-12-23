const fs = require('node:fs');
const path = require('node:path');
const { report } = require('./research-distance.cjs');
const { methods, compare } = require('./research-means.cjs');

const epsilon = 1e-10;
const difference = (after, before) => after.map((v, i) => v - before[i]);

function bestMoves(edges, j) {
  const best = Math.max(0, ...edges.map(e => e.gain[j]));
  return edges.filter(e => e.gain[j] > epsilon && best - e.gain[j] <= epsilon);
}

function landscape(study) {
  const { family, pairs, scores } = compare(study);
  const nodes = scores.map(a => {
    const edges = scores.filter(b => b !== a).map(b => {
      const shared = [...a.chord].filter(pitch => b.chord.includes(pitch)).length;
      const change = difference(b.sums, a.sums);
      return {
        to: b.chord, shared, change, gain: difference(b.means, a.means),
        pareto: change.every(x => x >= 0) && change.some(x => x > 0)
      };
    });
    return { ...a, edges };
  });
  const byChord = new Map(nodes.map(node => [node.chord, node]));
  function routes(start, j, minShared) {
    const edges = start.edges.filter(e => e.shared >= minShared);
    const best = bestMoves(edges, j);
    if (!best.length) return [[start.chord]];
    return best.flatMap(e => routes(byChord.get(e.to), j, minShared)
      .map(rest => [start.chord, ...rest]));
  }
  for (const node of nodes) {
    node.local = methods.map((_, j) => routes(node, j, 2));
    node.free = methods.map((_, j) => routes(node, j, 0));
  }
  return { family, pairs, nodes };
}

function tables(data) {
  const lines = ['# Exit routes at KEY 0', '',
    'Higher scores mean greater modeled distance. Lowercase letters are flats. Each local step retains two pitches. A lone chord has no strictly improving local move. Parentheses give the first gain. Tied routes share a cell.', ''];
  const row = cells => '| ' + cells.join(' | ') + ' |';
  function header(labels) {
    lines.push(row(labels), row(labels.map(() => '---')));
  }
  for (const { family, pairs, nodes } of data) {
    lines.push('## ' + family, '', '### Steepest local routes', '');
    header(['Start', ...methods]);
    for (const n of nodes) {
      lines.push(row([n.chord, ...n.local.map((paths, j) => paths.map(route => {
        if (route.length === 1) return n.chord;
        const gain = n.edges.find(e => e.to === route[1]).gain[j];
        return route.join(' → ') + ' (+' + gain.toFixed(3) + ')';
      }).join(' / '))]));
    }
    lines.push('', '### All destinations', '',
      'Pareto lists every move that increases at least one pair distance without reducing any. A dash means no such move. Model columns give the best improving destination or stay.', '');
    header(['Start', 'Pareto', ...methods]);
    for (const n of nodes) {
      lines.push(row([n.chord, n.edges.filter(e => e.pareto).map(e => e.to).join(', ') || '—',
        ...n.free.map(paths => paths.map(r => r[1] ?? 'stay').join(', '))]));
    }
    lines.push('', '### Changes for each move', '',
      'Pair changes follow ' + pairs.map(pair =>
        pair.map(p => 'DeEFgGaAbBCd'[p]).join('–')).join(', ') + '. Scores are compared before rounding.', '');
    header(['Move', 'Shared', 'Pair changes', ...methods]);
    for (const n of nodes) {
      for (const e of n.edges) {
        lines.push(row([n.chord + ' → ' + e.to, e.shared, e.change.join(', '),
          ...e.gain.map(x => x.toFixed(3))]));
      }
    }
    lines.push('');
  }
  return lines.join('\n');
}

if (require.main === module) {
  const dir = process.argv[2] ?? 'dist/research';
  fs.mkdirSync(dir, { recursive: true });
  const data = report().map(landscape);
  fs.writeFileSync(path.join(dir, 'routes.md'), tables(data));
  fs.writeFileSync(path.join(dir, 'routes.json'), JSON.stringify({ methods, data }, null, 2) + '\n');
}

module.exports = { landscape, tables };
