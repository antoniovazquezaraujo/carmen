const test = require('node:test');
const assert = require('node:assert/strict');
const { enumerate, analyze } = require('./research-views.cjs');

const views = enumerate();
const report = analyze(views);

test('all origins occur once and preserve parent pitches', () => {
    assert.equal(new Set(views.map(v => v.id)).size, 396);
    assert.equal(report.sets.flatMap(s => s.origins).length, 396);
    for (const v of views) {
        const pitches = [...v.notes, ...v.hidden];
        assert.equal(new Set(pitches).size, v.family === 'BLACK' ? 8 : v.family === 'TONES' ? 6 : 7);
        assert.deepEqual(v.tritones, v.parentTritones.filter(pair => pair.every(n => v.notes.includes(n))));
    }
});

test('counts distinct sets, including symmetric scales and shared families', () => {
    assert.equal(report.sets.length, 155);
    assert.equal(Object.keys(report.classes).length, 15);
    assert.deepEqual(report.matrix[0], [24, 24, 0, 0, 0, 0, 0]);
    assert.equal(report.matrix[5][5], 2);
    for (const s of report.sets) {
        const reflected = report.sets.find(t => t.transposition === s.reflection);
        assert.equal(reflected.reflection, s.transposition);
    }
});

test('same diminished pitches split into four oriented groups', () => {
    const set = report.sets.find(s => s.notes === '0,3,6,9');
    assert.equal(set.origins.length, 16);
    assert.equal(Object.keys(set.byOrientation).length, 4);
    assert.ok(set.byOrientation['0>6 3>9'].includes('GREEN 0 UDD'));
    assert.ok(set.byOrientation['3>9 6>0'].includes('PINK 3 UUD'));
    assert.ok(set.byDegrees['3,6,9,0'].includes('PINK 3 UUD'));
});

test('structures cover all sets and close each octave', () => {
    assert.equal(report.structures.length, 15);
    assert.equal(report.structures.reduce((n, s) => n + s.sets, 0), 155);
    for (const s of report.structures) {
        assert.equal(s.steps.reduce((a, b) => a + b), 12);
    }
    assert.deepEqual(report.structures.find(s => s.notes.join() === '0,3,6,9'), {
        notes: [0, 3, 6, 9], steps: [3, 3, 3, 3], tritones: [[0, 6], [3, 9]],
        families: ['GREEN', 'PINK', 'BLACK'], sets: 3
    });
});

test('WHITE DU preserves the parent frame and the atlas covers all views', () => {
    const { frame, atlas } = require('./research-views.cjs');
    const notes = views.find(v => v.id === 'WHITE 0 DU').notes;
    assert.deepEqual(frame(notes, 'DeEFgGaAbBCd'), [
        '|G|.|A|', '|.| |.|', '|.| |.|', '|E| |C|', '|.|D|.|'
    ]);
    const rendered = atlas(report).join('\n');
    const frames = rendered.match(/\|.\|.\|.\|/g);
    assert.equal(frames.length, (15 + 33) * 5);
    assert.ok(rendered.includes('|.|a|.|'));
});

const { ambiguity, markdown } = require('./view-ambiguity.cjs');
const cases = ambiguity(report.sets);

test('all views and every compatible subset agree with direct parent membership', () => {
    assert.equal(new Set(cases.flatMap(c => c.views)).size, 33);
    for (const c of cases) {
        const available = Array.from({ length: 12 }, (_, i) => i).filter(n => !c.visible.includes(n));
        const origins = report.sets.find(s => s.notes === c.visible.join(',')).origins;
        const byNotes = new Map(c.states.map(s => [s.added.join(','), s]));
        assert.equal(byNotes.size, c.states.length);
        for (let mask = 0; mask < 2 ** available.length; mask++) {
            const added = available.filter((_, i) => mask & (1 << i));
            const matches = origins.filter(v => added.every(n => v.hidden.includes(n)));
            const state = byNotes.get(added.join(','));
            assert.equal(state?.origins ?? 0, matches.length);
            if (added.length === 1) assert.ok(state);
            if (state) {
                const unique = new Set(matches.map(v => [...v.hidden].sort().join(',')));
                assert.equal(state.parents.length, unique.size);
            }
        }
    }
});

test('diminished pitches allow two ambiguous additions and earlier BLACK identification', () => {
    const c = cases.find(c => c.views.includes('GREEN UDD'));
    assert.equal(c.states[0].origins, 16);
    assert.equal(c.parents.length, 10);
    assert.equal(c.longest.length, 2);
    for (const s of c.states.filter(s => s.added.length === 1)) {
        assert.equal(s.origins, 7);
        assert.equal(s.parents.length, 4);
    }
    for (const p of c.parents) {
        assert.equal(p.shortest.length, p.origins[0].startsWith('BLACK') ? 2 : 3);
    }
    assert.ok(markdown([c]).includes('| E G | 5 | 2 |'));
});

test('TONES is already unique and cannot accept a new pitch', () => {
    const c = cases.find(c => c.views.includes('TONES NONE'));
    assert.deepEqual(c.parents[0].shortest, []);
    assert.equal(c.longest, null);
    assert.ok(c.states.slice(1).every(s => s.origins === 0));
});
