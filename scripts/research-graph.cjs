const fs = require('node:fs');
const path = require('node:path');
const { catalogue } = require('./research-substitutions.cjs');

const names = 'CdDeEFgGaAbB';
const spell = pitches => pitches.map(p => names[p]).join('');
const label = node => node.family + ' ' + names[node.center];

function graph() {
  const nodes = catalogue().map(s => ({
    family: s.family, key: s.key, center: s.center, pitches: spell(s.notes),
    pairs: s.pairs.map(spell), triads: s.triads.map(t => spell(t.notes))
  }));
  for (const a of nodes) {
    a.edges = [];
    for (const [to, b] of nodes.entries()) {
      const out = [...a.pitches].filter(p => !b.pitches.includes(p));
      if (out.length !== 1) continue;
      const incoming = [...b.pitches].find(p => !a.pitches.includes(p));
      const d = Math.abs(names.indexOf(out[0]) - names.indexOf(incoming));
      a.edges.push({ to, out: out[0], incoming, step: Math.min(d, 12 - d) });
    }
  }
  return nodes;
}

// Keep pitch pairs, oriented pairs and rooted triads as separate constraints.
function matches(node, { pair, keep, triad }) {
  return (!pair || node.pairs.some(p => p === pair || p === [...pair].reverse().join(''))) &&
    (!keep || node.pairs.includes(keep)) && (!triad || node.triads.includes(triad));
}

function search(nodes, start, options = {}) {
  const records = nodes.map(() => ({ distance: null, count: 0, prev: [] }));
  if (!matches(nodes[start], options)) return records;
  const queue = [start];
  records[start] = { distance: 0, count: 1, prev: [] };
  for (const from of queue) {
    const next = records[from].distance + 1;
    for (const { to, step } of nodes[from].edges) {
      if ((options.semitone && step !== 1) || !matches(nodes[to], options)) continue;
      const r = records[to];
      if (r.distance === null) {
        queue.push(to);
        r.distance = next;
      }
      if (r.distance === next) {
        r.prev.push(from);
        r.count += records[from].count;
      }
    }
  }
  return records;
}

function paths(records, end) {
  const r = records[end];
  if (r.distance === 0) return [[end]];
  return r.prev.flatMap(i => paths(records, i).map(route => [...route, end]));
}

function summary(nodes, options = {}) {
  const allowed = nodes.map((_, i) => i).filter(i => matches(nodes[i], options));
  const pending = new Set(allowed);
  const components = [];
  const histogram = {};
  let edges = 0;
  for (const i of allowed) {
    const records = search(nodes, i, options);
    if (pending.has(i)) {
      const group = allowed.filter(j => records[j].count > 0);
      components.push(group);
      for (const j of group) pending.delete(j);
    }
    for (const j of allowed) {
      if (j <= i) continue;
      const d = records[j].distance;
      if (d === 1) edges++;
      const bucket = d ?? 'unreachable';
      histogram[bucket] = (histogram[bucket] ?? 0) + 1;
    }
  }
  return { options, edges, components, histogram };
}

function report() {
  const nodes = graph();
  const triads = [...new Set(nodes.flatMap(n => n.triads))];
  const scenarios = [{}, { pair: 'FB' }, { keep: 'FB' },
    ...triads.filter(t => t[0] === 'C' || ['ACE', 'BDF'].includes(t)).map(triad => ({ triad }))];
  const summaries = scenarios.flatMap(s => [summary(nodes, s), summary(nodes, { ...s, semitone: true })]);
  const distanceRows = nodes.map((n, i) => search(nodes, i).map(r => r.distance));
  return { nodes, summaries, distanceRows };
}

function showRoute(nodes, route) {
  return route.map((i, j) => {
    if (!j) return label(nodes[i]);
    const e = nodes[route[j - 1]].edges.find(edge => edge.to === i);
    return ' — (' + e.out + ' → ' + e.incoming + ') → ' + label(nodes[i]);
  }).join('');
}

function markdown({ nodes, summaries, distanceRows }) {
  const table = cells => '| ' + cells.join(' | ') + ' |';
  const lines = ['# Single-note modulation atlas', '',
    'Centers are pitch names. Lowercase letters are flats. KEY 0 is D. Every edge exchanges one pitch class. Parentheses show the departing and incoming pitches.', '',
    '## Neighbors by family', '', 'All centers transpose the following examples.', '',
    table(['Origin', 'Exits', 'Destinations and swaps']), table(['---', '---', '---'])];
  for (const n of nodes.filter(n => n.key === 0)) {
    lines.push(table([label(n), n.edges.length, n.edges.map(e =>
      label(nodes[e.to]) + ' (' + e.out + ' → ' + e.incoming + ')').join(' · ')]));
  }
  lines.push('', '## Connectivity', '',
    'Each component size counts compatible scales reachable from each other. Distances count unordered pairs. A dash in the constraint column allows every scale.', '',
    table(['Constraint', 'Swap', 'Components', 'Edges', '1', '2', '3', '4', '5', '6', 'Disconnected']),
    table(Array(11).fill('---')));
  for (const { options: o, edges, components, histogram: h } of summaries) {
    lines.push(table([o.keep ? 'F → B' : o.pair ? 'F and B' : o.triad ?? '—',
      o.semitone ? 'Semitone' : 'Any', components.map(c => c.length).sort((a,b) => b-a).join(' + '),
      edges, ...[1,2,3,4,5,6].map(d => h[d] || 0), h.unreachable || 0]));
  }
  lines.push('', '## Keeping F → B', '', 'Dashed edges exchange pitches two semitones apart. All edges work in either direction.', '', '```mermaid', 'graph LR');
  const indices = summaries.find(s => s.options.keep === 'FB').components.flat();
  for (const i of indices) lines.push('  n' + i + '["' + label(nodes[i]) + '"]');
  for (const i of indices) for (const e of nodes[i].edges) {
    if (indices.includes(e.to) && e.to > i) lines.push('  n' + i + (e.step === 1 ? ' --- ' : ' -.- ') + 'n' + e.to);
  }
  lines.push('```', '', '## Distances from WHITE D', '', 'Columns give the target center. Zero denotes the starting node.', '');
  const start = nodes.findIndex(n => n.family === 'WHITE' && n.key === 0);
  lines.push(table(['Family', ...names]), table(Array(13).fill('---')));
  for (const family of new Set(nodes.map(n => n.family))) {
    lines.push(table([family, ...[...names].map((_, center) =>
      distanceRows[start][nodes.findIndex(n => n.family === family && n.center === center)])]));
  }
  lines.push('', '## Shortest routes from WHITE D', '');
  for (const [family, key, options] of [['RED',2,{keep:'FB',triad:'ACE'}],
    ['RED',10,{keep:'FB',triad:'CEG'}], ['BLUE',1,{keep:'FB'}], ['BLUE',11,{pair:'FB'}]]) {
    const end = nodes.findIndex(n => n.family === family && n.key === key);
    const routes = paths(search(nodes, start, options), end);
    lines.push('### ' + label(nodes[end]) + ' with ' + (options.keep ? 'F → B' : 'F and B in either order') +
      (options.triad ? ' and ' + options.triad : ''), '');
    for (const route of routes) lines.push('- ' + showRoute(nodes, route));
    lines.push('');
  }
  return lines.join('\n');
}

function query(args, render = showRoute) {
  const nodes = graph();
  const lookup = (family, key) => {
    const i = nodes.findIndex(n => n.family === family && String(n.key) === key);
    if (i < 0) throw Error('Use FAMILY KEY with uppercase family and KEY 0–11');
    return i;
  };
  const [a, k, b, j, ...flags] = args;
  const start = lookup(a, k);
  const end = lookup(b, j);
  const options = {};
  while (flags.length) {
    const flag = flags.shift();
    if (flag === '--semitone') options.semitone = true;
    else if (['--triad', '--pair', '--keep'].includes(flag) && flags.length) {
      options[flag.slice(2)] = flags.shift();
    } else throw Error('Expected --semitone, --triad ACE, --pair FB or --keep FB');
  }
  if (!matches(nodes[start], options)) return 'Origin does not contain the requested material.';
  if (!matches(nodes[end], options)) return 'Destination does not contain the requested material.';
  const records = search(nodes, start, options);
  const routes = paths(records, end);
  if (!routes.length) return 'Both endpoints qualify but no route satisfies the constraints.';
  return ['Steps = ' + records[end].distance + ' | Shortest routes = ' + routes.length,
    ...routes.map(route => render(nodes, route))].join('\n');
}

if (require.main === module) {
  if (process.argv[2] === 'route') {
    console.log(query(process.argv.slice(3)));
  } else {
    const dir = process.argv[2] ?? 'dist/research';
    fs.mkdirSync(dir, { recursive: true });
    const data = report();
    fs.writeFileSync(path.join(dir, 'graph.md'), markdown(data));
    fs.writeFileSync(path.join(dir, 'graph.json'), JSON.stringify(data, null, 2) + '\n');
  }
}

module.exports = { graph, search, paths, report, markdown, query, summary, label, showRoute, matches };
