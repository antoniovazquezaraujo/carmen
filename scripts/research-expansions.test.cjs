const test = require('node:test');
const assert = require('node:assert/strict');
const { enumerate } = require('./research-views.cjs');
const { research } = require('./research-expansions.cjs');
const { rows, summary } = research();

test('every exact origin appears once and restoration is always available', () => {
    const views = enumerate();
    assert.equal(rows.length, 396);
    assert.equal(summary.length, 33);
    for (const r of rows) {
        const matches = views.filter(v => v.notes.length === r.notes.length && v.notes.every(n => r.notes.includes(n)));
        const ids = r.targets.flatMap(t => t.codes.map(c => [t.family, t.key, c].join(' ')));
        assert.deepEqual(ids.sort(), matches.map(v => v.id).sort());
        const restore = r.targets.find(t => t.family === r.family && t.key === r.key);
        assert.deepEqual(restore.kept, r.tritones);
        assert.ok(restore.sameCenter);
        for (const t of r.targets) {
            const dest = matches.find(v => v.family === t.family && v.key === t.key);
            assert.deepEqual([...t.kept, ...t.reversed, ...t.removed].sort(), [...r.tritones].sort());
            assert.deepEqual([...t.kept, ...t.reversed.map(([a,b]) => [b,a]), ...t.added].sort(),
                [...dest.parentTritones].sort());
        }
    }
});

test('all guarantees are invariant across the twelve starting keys', () => {
    for (const r of rows) {
        const base = rows.find(v => v.family === r.family && v.code === r.code && v.key === 0);
        assert.deepEqual(r.counts, base.counts);
        const relative = v => v.targets.map(t => [t.family, t.shift]).sort();
        assert.deepEqual(relative(r), relative(base));
    }
});

test('WHITE DU loses its parent tritone while WHITE UU reverses it across the octave', () => {
    const blue = id => rows.find(r => r.source === id).targets.find(t => t.family === 'BLUE');
    assert.equal(blue('WHITE 0 DU').shift, 0);
    assert.deepEqual(blue('WHITE 0 DU').removed, [[3, 9]]);
    assert.deepEqual(blue('WHITE 5 UU').reversed, [[8, 2]]);
    assert.equal(rows.find(r => r.source === 'BLUE 0 DU').counts.alternatives, 0);
    assert.equal(rows.find(r => r.source === 'TONES 0 NONE').counts.newPitchSets, 0);
});
