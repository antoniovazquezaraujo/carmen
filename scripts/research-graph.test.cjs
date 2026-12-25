const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { search, paths, report, markdown, query, summary } = require('./research-graph.cjs');
const data = report();
const { nodes, distanceRows } = data;

test('all substitutions are reversible, with one whole-step edge per GREEN center', () => {
  const degrees = { WHITE: 6, BLUE: 4, GREEN: 5, PINK: 5, RED: 2 };
  assert.equal(nodes.length, 60);
  for (const [i, a] of nodes.entries()) {
    assert.equal(a.edges.length, degrees[a.family]);
    assert.equal(new Set(a.edges.map(e => e.to)).size, a.edges.length);
    assert.equal(a.edges.filter(e => e.step === 2).length, ['GREEN', 'PINK'].includes(a.family) ? 1 : 0);
    for (const { to, out, incoming, step } of a.edges) {
      const b = nodes[to];
      assert.deepEqual([...a.pitches.replace(out, incoming)].sort(), [...b.pitches].sort());
      assert.deepEqual(b.edges.find(e => e.to === i), { to: i, out: incoming, incoming: out, step });
      if (step === 2) {
        assert.equal(a.center, b.center);
        assert.notEqual(a.family, b.family);
      }
    }
  }
});

test('independent all-pairs distances from pitch intersections and diameter cases', () => {
  const d = nodes.map(a => nodes.map(b => a === b ? 0 :
    [...a.pitches].filter(p => b.pitches.includes(p)).length === 6 ? 1 : Infinity));
  for (let k = 0; k < d.length; k++) for (const row of d) {
    for (let j = 0; j < d.length; j++) row[j] = Math.min(row[j], row[k] + d[k][j]);
  }
  assert.deepEqual(distanceRows, d);
  for (const [i, a] of nodes.entries()) {
    const records = search(nodes, i);
    for (const [j, b] of nodes.entries()) {
      assert.equal(d[i][j] === 6, a.family === 'RED' && b.family === 'RED' && Math.abs(a.key - b.key) === 6);
      const routes = paths(records, j);
      assert.equal(routes.length, records[j].count);
      assert.ok(routes.every(r => r.length === d[i][j] + 1 && r[0] === i && r.at(-1) === j));
    }
  }
  assert.equal(data.summaries[0].edges, 132);
  assert.equal(data.summaries[1].edges, 120);
  assert.deepEqual(data.summaries[1].components.map(c => c.length), [60]);
});

test('rooted triads and tritone constraints across all transpositions', () => {
  const sizes = options => summary(nodes, options).components.map(c => c.length).sort((a,b) => b-a);
  const triads = new Set(nodes.flatMap(n => n.triads));
  assert.equal(triads.size, 72);
  for (const triad of triads) assert.equal(sizes({ triad }).length, 1);
  for (const n of nodes.filter(n => n.family === 'WHITE')) {
    const [keep] = n.pairs;
    assert.deepEqual(sizes({ keep }), [8, 1]);
    assert.deepEqual(sizes({ keep, semitone: true }), [6, 2, 1]);
    assert.deepEqual(sizes({ pair: keep }), [18]);
    assert.deepEqual(sizes({ pair: keep, semitone: true }), [9, 9]);
    for (const [i, triad] of n.triads.entries()) {
      assert.deepEqual(sizes({ triad, semitone: true }), [i === 5 ? 7 : 11]);
    }
  }
});

test('query distinguishes blocked routes, absent material, orientation and ties', () => {
  const ask = line => query(line.split(' '));
  assert.match(ask('WHITE 0 RED 2 --triad ACE --keep FB --semitone'), /GREEN D .*RED E/);
  assert.match(ask('WHITE 0 RED 10 --triad CEG --keep FB'), /PINK D .*RED C/);
  assert.match(ask('WHITE 0 BLUE 11 --keep FB'), /no route/);
  assert.match(ask('WHITE 0 BLUE 11 --pair FB'), /Steps = 4 .*Shortest routes = 2/);
  assert.match(ask('WHITE 0 BLUE 11 --pair FB --semitone'), /no route/);
  assert.match(ask('WHITE 0 BLUE 1 --keep FB'), /Steps = 4/);
  assert.match(ask('WHITE 0 BLUE 1 --keep FB --semitone'), /no route/);
  assert.match(ask('WHITE 0 WHITE 0'), /Steps = 0/);
  assert.match(ask('WHITE 0 GREEN 0 --triad CEG'), /Destination/);
  assert.throws(() => ask('WHITE 0 RED 12'));
});

test('atlas is reproducible', () => {
  const dir = __dirname + '/../research/white-substitutions/';
  assert.equal(fs.readFileSync(dir + 'graph.md', 'utf8'), markdown(data));
  assert.deepEqual(JSON.parse(fs.readFileSync(dir + 'graph.json', 'utf8')), data);
});

const comparison = require('./research-comparison.cjs');
const survey = comparison.report();

test('count unordered pairs once and distinguish loss of a shared triad from choice', () => {
  const { byLength, retention } = survey;
  assert.equal(byLength.reduce((s, x) => s + x.endpoints, 0), 1770);
  assert.equal(byLength.reduce((s, x) => s + x.routes, 0), 6672);
  assert.equal(byLength.reduce((s, x) => s + x.tied, 0), 1134);
  assert.deepEqual(byLength.map(x => x.split.triads), [0, 0, 0, 0, 84, 0]);
  assert.equal(retention.always, 780);
  assert.equal(retention.sometimes, 84);
  assert.equal(retention.detours.length, 24);
  for (const d of retention.detours) {
    assert.equal(d.common.length, 1);
    assert.deepEqual([d.shortest, d.preserving, d.alternatives], [4, 6, 6]);
  }
});

test('same endpoints can keep both tritone pitches while reversing their order twice', () => {
  const routes = survey.examples[0].routes;
  assert.deepEqual(routes.map(p => p.triads), [['GBD','BDF'], ['GBD','BDF']]);
  assert.deepEqual(routes.map(p => p.oriented), [[], ['FB']]);
  assert.deepEqual(routes.map(p => p.inversions.flat()), [['FB','BF'], ['Da']]);
  assert.deepEqual(routes.map(p => p.centers), [7, 3]);
});

test('RED E to RED F has two five-step options with different triads and travel', () => {
  const routes = survey.examples[1].routes;
  assert.deepEqual(routes.map(p => [p.swaps, p.centers, p.triads]), [[5,9,['FAC','ACE']], [7,7,[]]]);
  assert.equal(routes[1].stages[2].distances.ACE, null);
  assert.deepEqual(routes[0].stages[2].distances.ACE, [10]);
});

test('filtering by ACE exposes the longer routes and their pitch displacement', () => {
  const ask = flags => comparison.compare(['RED','3','PINK','4',...flags]);
  assert.match(ask([]), /Steps = 4 .*Shortest routes = 1/);
  const held = ask(['--triad', 'ACE']);
  assert.match(held, /Steps = 6 .*Shortest routes = 6/);
  for (const result of [ask([]), held]) assert.doesNotMatch(result, /Pitch displacement = (?!6)/);
  assert.equal((held.match(/triads ACE ·/g) || []).length, 6);
  assert.match(comparison.compare(['WHITE','0','BLUE','11','--keep','FB']), /no route/);
});

test('comparison snapshots match all metrics', () => {
  const dir = __dirname + '/../research/white-substitutions/';
  assert.equal(fs.readFileSync(dir + 'comparison.md', 'utf8'), comparison.markdown(survey));
  assert.deepEqual(JSON.parse(fs.readFileSync(dir + 'comparison.json', 'utf8')), survey);
});

test('individually feasible constraints may be incompatible even with pair reversal', () => {
  const ask = flags => comparison.compare(['RED','3','PINK','4',...flags]);
  assert.match(ask(['--keep','gC']), /Steps = 4/);
  assert.match(ask(['--triad','ACE','--keep','gC']), /no route/);
  assert.match(ask(['--triad','ACE','--pair','gC']), /no route/);
  assert.equal(survey.joint.feasible, 420);
  assert.equal(survey.joint.pairBlocked, 84);
  assert.equal(survey.joint.conflict, 36);
});
