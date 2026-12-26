const fs = require('node:fs');
const path = require('node:path');
const { graph, search, paths, query, label, showRoute } = require('./research-graph.cjs');
const { catalogue } = require('./research-substitutions.cjs');

const catalog = catalogue();
const span = (a, b) => Math.min(Math.abs(a - b), 12 - Math.abs(a - b));
const reverse = pair => [...pair].reverse().join('');

function profile(nodes, route) {
  const chain = route.map(i => nodes[i]);
  const start = chain[0];
  const end = chain.at(-1);
  const shared = field => [...start[field]].filter(x => chain.every(n => n[field].includes(x)));
  const references = start.triads.filter(t => end.triads.includes(t));
  let swaps = 0;
  let centers = 0;
  const stages = chain.map((node, i) => {
    const prev = chain[i - 1];
    const edge = prev?.edges.find(e => e.to === route[i]);
    if (edge) {
      swaps += edge.step;
      centers += span(node.center, prev.center);
    }
    const distances = {};
    const parent = catalog.find(s => s.family === node.family && s.key === node.key);
    for (const triad of references) {
      const index = node.triads.indexOf(triad);
      distances[triad] = index < 0 ? null :
        parent.triads[index].distances.map(([a, b]) => a + b);
    }
    return {
      scale: label(node), swap: edge ? edge.out + ' → ' + edge.incoming : '—',
      pairs: node.pairs, distances
    };
  });
  const inversions = chain.slice(1).map((node, i) =>
    chain[i].pairs.filter(pair => node.pairs.includes(reverse(pair))));
  return {
    pitches: shared('pitches').join(''), triads: shared('triads'), oriented: shared('pairs'),
    swaps, centers, inversions, stages
  };
}

const measures = {
  pitches: 'Persistent pitch set',
  triads: 'Persistent rooted triad set',
  oriented: 'Persistent oriented tritone set',
  swaps: 'Total pitch displacement',
  centers: 'Total center travel',
  inversions: 'Number of adjacent pair reversals'
};

function summarize(nodes) {
  const rows = new Map();
  const joint = { feasible: 0, pairBlocked: 0, conflict: 0, stillBlockedWithoutOrientation: 0 };
  const retention = { always: 0, sometimes: 0, detours: [] };
  for (const [i] of nodes.entries()) {
    const records = search(nodes, i);
    for (let j = i + 1; j < nodes.length; j++) {
      const d = records[j].distance;
      if (!rows.has(d)) rows.set(d, {
        steps: d, endpoints: 0, routes: 0, tied: 0,
        split: Object.fromEntries(Object.keys(measures).map(k => [k, 0]))
      });
      const row = rows.get(d);
      row.endpoints++;
      row.routes += records[j].count;
      const common = nodes[i].triads.filter(t => nodes[j].triads.includes(t));
      // Each selection of a shared triad and oriented pair is one experiment.
      for (const triad of common) {
        for (const keep of nodes[i].pairs.filter(p => nodes[j].pairs.includes(p))) {
          if (search(nodes, i, { triad, keep })[j].count) joint.feasible++;
          else if (!search(nodes, i, { keep })[j].count) joint.pairBlocked++;
          else {
            joint.conflict++;
            if (!search(nodes, i, { triad, pair: keep })[j].count) joint.stillBlockedWithoutOrientation++;
          }
        }
      }
      if (common.length) {
        const choices = paths(records, j);
        const intact = choices.filter(r => r.every(k => common.every(t => nodes[k].triads.includes(t))));
        if (intact.length === choices.length) retention.always++;
        else if (intact.length) retention.sometimes++;
        else {
          // Restrict the graph to nodes supporting every shared rooted triad.
          const allowed = nodes.map(n => common.every(t => n.triads.includes(t)));
          const restricted = nodes.map(n => ({ ...n, edges: n.edges.filter(e => allowed[e.to]) }));
          const held = search(restricted, i)[j];
          retention.detours.push({
            from: label(nodes[i]), to: label(nodes[j]), common,
            shortest: d, preserving: held.distance, alternatives: held.count
          });
        }
      }
      if (records[j].count === 1) continue;
      row.tied++;
      const options = paths(records, j).map(route => profile(nodes, route));
      for (const key of Object.keys(measures)) {
        const values = options.map(p => key === 'inversions' ? p.inversions.flat().length : JSON.stringify(p[key]));
        if (new Set(values).size > 1) row.split[key]++;
      }
    }
  }
  return { byLength: [...rows.values()].sort((a, b) => a.steps - b.steps), retention, joint };
}

function report() {
  const nodes = graph();
  const examples = [['WHITE', 0, 'GREEN', 3], ['RED', 2, 'RED', 3], ['WHITE', 0, 'BLUE', 0]];
  return { ...summarize(nodes), examples: examples.map(([a, k, b, j]) => {
    const from = nodes.findIndex(n => n.family === a && n.key === k);
    const to = nodes.findIndex(n => n.family === b && n.key === j);
    return { from: label(nodes[from]), to: label(nodes[to]),
      routes: paths(search(nodes, from), to).map(r => profile(nodes, r)) };
  }) };
}

function describe(p) {
  const list = xs => xs.join(', ') || '—';
  return [
    'Pitch displacement = ' + p.swaps + ' · center travel = ' + p.centers +
      ' · reversals = ' + p.inversions.flat().length + '.',
    'Held throughout · pitches ' + p.pitches + ' · triads ' + list(p.triads) +
      ' · oriented pairs ' + list(p.oriented) + '.'
  ];
}

const table = cells => '| ' + cells.join(' | ') + ' |';
function detail(p) {
  const headers = ['Scale', 'Swap', 'Pairs', ...Object.keys(p.stages[0].distances)];
  return [...describe(p), '', table(headers), table(headers.map(() => '---')),
    ...p.stages.map(s => table([s.scale, s.swap, s.pairs.join(', '),
      ...Object.values(s.distances).map(d => d ? d.join(', ') : '—')]))].join('\n');
}

function markdown({ byLength, retention, joint, examples }) {
  const total = f => byLength.reduce((sum, r) => sum + f(r), 0);
  const lines = ['# Comparing shortest modulation routes', '',
    'Each pair of distinct scales is counted once. Tied means at least two shortest paths.', '',
    table(['Steps', 'Endpoint pairs', 'Shortest paths', 'Tied pairs']), table(Array(4).fill('---'))];
  for (const r of byLength) lines.push(table([r.steps, r.endpoints, r.routes, r.tied]));
  lines.push(table(['Total', ...['endpoints','routes','tied'].map(k => total(r => r[k]))]),
    '', '## When the choice changes a property', '',
    'Counts are endpoint pairs with different values among shortest routes. Categories overlap.', '',
    table(['Property', ...byLength.map(r => r.steps + (r.steps === 1 ? ' step' : ' steps')), 'Total']), table(Array(byLength.length + 2).fill('---')));
  for (const [key, name] of Object.entries(measures)) {
    lines.push(table([name, ...byLength.map(r => r.split[key]), total(r => r.split[key])]));
  }
  lines.push('', '## Keeping all shared triads', '',
    'Among endpoints with at least one rooted triad in common, every shortest route keeps them all for ' +
      retention.always + ' pairs. Only some shortest routes do for ' + retention.sometimes +
      ' pairs. The remaining ' + retention.detours.length + ' require a detour.', '',
    table(['Origin', 'Destination', 'Shared triads', 'Minimum steps', 'Steps if held', 'Routes if held']),
    table(Array(6).fill('---')));
  for (const d of retention.detours) {
    lines.push(table([d.from, d.to, d.common.join(', '), d.shortest, d.preserving ?? 'unreachable', d.alternatives]));
  }
  lines.push('', '## Keeping a triad and an oriented tritone together', '',
    'Count each selection of two endpoints, one shared rooted triad and one shared oriented pair once. Allow paths of any length.', '',
    '- Both constraints together are feasible in ' + joint.feasible + ' cases.',
    '- The ordered pair alone blocks ' + joint.pairBlocked + ' cases.',
    '- In ' + joint.conflict + ' cases each constraint is feasible separately but the combination is impossible. Of those, ' +
      joint.stillBlockedWithoutOrientation + ' still fail if the pair can reverse.', '');
  lines.push('## Examples', '',
    'Lowercase letters are flats. Travel and displacement use semitones. Triad columns show distances to each tritone in the order of the Pairs column. A dash marks an unavailable rooted triad. Each distance sums the two ascending third counts. See the [method](README.md#comparing-shortest-routes).', '');
  for (const { from, to, routes } of examples) {
    lines.push('### ' + from + ' → ' + to, '');
    for (const p of routes) lines.push(detail(p), '');
  }
  return lines.join('\n');
}

function compare(args) {
  return query(args, (nodes, route) => '\n' + showRoute(nodes, route) + '\n' + detail(profile(nodes, route)));
}

if (require.main === module) {
  if (process.argv[2] === 'route') {
    console.log(compare(process.argv.slice(3)));
  } else {
    const dir = process.argv[2] ?? 'dist/research';
    fs.mkdirSync(dir, { recursive: true });
    const data = report();
    fs.writeFileSync(path.join(dir, 'comparison.md'), markdown(data));
    fs.writeFileSync(path.join(dir, 'comparison.json'), JSON.stringify(data, null, 2) + '\n');
  }
}

module.exports = { profile, report, markdown, compare };
