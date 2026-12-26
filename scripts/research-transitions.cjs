const fs = require('node:fs');
const path = require('node:path');
const { graph, label, matches } = require('./research-graph.cjs');

const names = 'CdDeEFgGaAbB';
const flip = pair => pair[1] + pair[0];
const countFields = ['kept', 'reversed', 'removed', 'added'];
const hasPair = (node, p) => node.pairs.includes(p) || node.pairs.includes(flip(p));

function classify(a, b, edge) {
  const kept = a.pairs.filter(p => b.pairs.includes(p));
  const reversed = a.pairs.filter(p => b.pairs.includes(flip(p)));
  const removed = a.pairs.filter(p => !hasPair(b, p));
  const added = b.pairs.filter(p => !hasPair(a, p));
  const counts = { kept, reversed, removed, added };
  const id = countFields.map(k => counts[k].length).join('');
  const effect = removed.length ? (added.length ? 'replace' : 'remove') :
    (added.length ? 'add' : 'retain');
  const step = (names.indexOf(edge.incoming) - names.indexOf(edge.out) + 18) % 12 - 6;
  // When the physical pair changes, this describes how its translated endpoints
  // are ordered. It is not a reversal of a surviving pair.
  const translation = effect !== 'replace' ? null :
    removed[0].indexOf(edge.out) === added[0].indexOf(edge.incoming) ? 'aligned' : 'swapped';
  const triads = a.triads.filter(t => b.triads.includes(t));
  const regrouped = a.triads.filter(t => !triads.includes(t) && [...t].every(p => b.pitches.includes(p)));
  return {
    from: label(a), to: label(b), fromKey: a.key, toKey: b.key,
    out: edge.out, incoming: edge.incoming, step,
    before: a.pairs, after: b.pairs, ...counts, id, effect, translation, triads, regrouped
  };
}

function transitions(nodes) {
  return nodes.flatMap(a => a.edges.map(edge => classify(a, nodes[edge.to], edge)));
}

function report() {
  const nodes = graph();
  const moves = transitions(nodes);
  const classes = [];
  for (const id of new Set(moves.map(m => m.id))) {
    const group = moves.filter(m => m.id === id);
    const first = group[0];
    const inverse = moves.find(m => m.from === first.to && m.to === first.from);
    classes.push({
      id, effect: first.effect, inverse: inverse.id, count: group.length,
      counts: Object.fromEntries(countFields.map(key => [key, first[key].length])),
      families: [...new Set(group.map(m => m.from.split(' ')[0] + ' → ' + m.to.split(' ')[0]))]
    });
  }
  return { classes, moves };
}

const list = array => array.join(', ') || '—';
const row = cells => '| ' + cells.join(' | ') + ' |';
const swap = m => m.out + ' → ' + m.incoming;

function markdown({ classes, moves }) {
  const lines = ['# Tritone changes across single substitutions', '',
    'There are ' + moves.length / 2 + ' undirected connections. Each is counted in both directions. IDs give the four counts in column order. A reversed pair is counted once, separately from kept pairs.', '',
    row(['ID', 'Effect', 'Kept', 'Reversed', 'Removed', 'Added', 'Moves', 'Inverse ID', 'Families']),
    row(Array(9).fill('---'))];
  for (const c of classes) {
    lines.push(row([c.id, c.effect, ...countFields.map(k => c.counts[k]), c.count, c.inverse, list(c.families)]));
  }
  lines.push('', '## All exits at KEY 0', '',
    'Each row represents twelve transpositions. The center follows the family name. Lowercase letters are flats. Pair order is scale order. For a replacement, alignment compares the translated endpoints with the new pair order.', '',
    row(['Origin', 'Target', 'Swap', 'Before', 'After', 'ID', 'Alignment', 'Rooted triads retained']),
    row(Array(8).fill('---')));
  for (const m of moves.filter(m => m.fromKey === 0)) {
    lines.push(row([m.from, m.to, swap(m), list(m.before), list(m.after), m.id, m.translation ?? '—', list(m.triads)]));
  }
  lines.push('', '## Every directed move', '',
    'Reversals name the source pair. Regrouped lists source triads whose pitches remain but cease to form a stack from that root.', '');
  for (const family of new Set(moves.map(m => m.from.split(' ')[0]))) {
    lines.push('### From ' + family, '',
      row(['From', 'To', 'Swap', 'ID', 'Kept', 'Reversed', 'Removed', 'Added', 'Alignment', 'Regrouped']),
      row(Array(10).fill('---')));
    for (const m of moves.filter(m => m.from.startsWith(family + ' '))) {
      lines.push(row([m.from, m.to, swap(m), m.id, ...countFields.map(k => list(m[k])), m.translation ?? '—', list(m.regrouped)]));
    }
    lines.push('');
  }
  return lines.join('\n');
}

// Filter the outgoing edges without requiring a destination.
function exits(args) {
  const [family, key, ...flags] = args;
  const nodes = graph();
  const source = nodes.find(n => n.family === family && String(n.key) === key);
  if (!source) throw Error('Expected WHITE, BLUE, GREEN, PINK or RED followed by KEY 0–11');
  const options = {};
  while (flags.length) {
    const flag = flags.shift();
    if (['--reverse', '--fixed', '--semitone'].includes(flag)) options[flag.slice(2)] = true;
    else if (['--effect', '--keep', '--pair', '--triad', '--change'].includes(flag) && flags.length) {
      options[flag.slice(2)] = flags.shift();
    } else throw Error('Unknown or incomplete filter ' + flag);
  }
  if (options.effect && !['retain', 'add', 'remove', 'replace'].includes(options.effect)) {
    throw Error('Use --effect retain|add|remove|replace');
  }
  if (!matches(source, options)) throw Error('Requested material is absent from the source');
  return source.edges.filter(e => matches(nodes[e.to], options))
    .map(e => classify(source, nodes[e.to], e))
    .filter(m => (!options.effect || m.effect === options.effect) &&
      (!options.reverse || m.reversed.length) && (!options.fixed || m.fromKey === m.toKey) &&
      (!options.change || m.out === options.change) && (!options.semitone || Math.abs(m.step) === 1));
}

if (require.main === module) {
  if (process.argv[2] === 'from') {
    const matches = exits(process.argv.slice(3));
    if (!matches.length) console.log('No single substitution satisfies all filters.');
    for (const m of matches) {
      console.log(m.from + ' → ' + m.to + ' (KEY ' + m.toKey + ') · ' + swap(m) + ' · ' + m.effect,
        '· kept', list(m.kept), '· reversed', list(m.reversed), '· removed', list(m.removed),
        '· added', list(m.added), '· triads', list(m.triads));
    }
  } else {
    const dir = process.argv[2] ?? 'dist/research';
    fs.mkdirSync(dir, { recursive: true });
    const data = report();
    fs.writeFileSync(path.join(dir, 'transitions.md'), markdown(data));
    fs.writeFileSync(path.join(dir, 'transitions.json'), JSON.stringify(data, null, 2) + '\n');
  }
}

module.exports = { classify, transitions, report, markdown, exits };
