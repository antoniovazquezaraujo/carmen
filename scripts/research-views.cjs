const { ambiguity, markdown } = require('./view-ambiguity.cjs');
const fs = require('node:fs');
const path = require('node:path');
const { Scale } = require('../packages/core/dist/scale');
const { collapseView, tritonesOf, PER_SEMITONE_COLLAPSE_MODES } = require('../packages/core/dist/scale-view');

const families = ['WHITE', 'BLUE', 'RED', 'GREEN', 'PINK', 'TONES', 'BLACK'];
const keys = Array.from({ length: 12 }, (_, i) => i);
const modes = { UU: 'BOTH_HIGH', DD: 'BOTH_LOW', DU: 'LOW_HIGH', UD: 'HIGH_LOW' };

function enumerate() {
    const views = [];
    for (const family of families) {
        const parent = Scale.getScaleByName(family).notes;
        const codes = family === 'TONES' ? ['NONE'] :
            ['GREEN', 'PINK'].includes(family) ? PER_SEMITONE_COLLAPSE_MODES : Object.keys(modes);
        for (const code of codes) {
            const view = collapseView(parent, modes[code] ?? code);
            for (const key of keys) {
                const shift = note => (note + key) % 12;
                // Keep degree order and pair orientation across the octave boundary.
                const pairs = intervals => intervals.map(pair => pair.map(shift));
                views.push({
                    family, key, code, id: [family, key, code].join(' '),
                    center: { position: key, type: family === 'BLACK' ? 'gap' : 'note' },
                    notes: view.notes.map(shift), hidden: view.hiddenNotes.map(shift),
                    semitones: pairs(view.semitones), tritones: pairs(view.tritones),
                    parentTritones: pairs(tritonesOf(parent))
                });
            }
        }
    }
    return views;
}

function signature(notes) {
    return [...notes].sort((a, b) => a - b).join(',');
}

function orbit(notes, direction) {
    return keys.map(k => signature(notes.map(n => (12 + k + direction * n) % 12))).sort()[0];
}

function partition(items, criterion, value) {
    return Object.fromEntries(Object.entries(Object.groupBy(items, criterion))
        .map(([key, group]) => [key, group.map(value)]));
}

function analyze(views = enumerate()) {
    const sets = Object.entries(Object.groupBy(views, v => signature(v.notes))).map(([notes, origins]) => {
        const collect = criterion => partition(origins, criterion, v => v.id);
        const pitches = origins[0].notes;
        return {
            notes, origins, families: [...new Set(origins.map(v => v.family))],
            byDegrees: collect(v => v.notes.join(',')),
            byCenter: collect(v => [v.center.type, v.center.position].join(' ')),
            byOrientation: collect(v => v.tritones.map(pair => pair.join('>')).sort().join(' ') || 'none'),
            transposition: orbit(pitches, 1), reflection: orbit(pitches, -1)
        };
    });
    const matrix = families.map(a => families.map(b =>
        sets.filter(s => s.families.includes(a) && s.families.includes(b)).length));
    const classes = partition(sets, s => s.transposition, s => s.notes);
    const structures = Object.keys(classes).map(id => {
        const notes = id.split(',').map(Number);
        const members = sets.filter(s => s.transposition === id);
        return {
            notes,
            steps: notes.map((n, i) => (notes[i + 1] ?? 12) - n),
            tritones: tritonesOf(notes),
            families: families.filter(f => members.some(s => s.families.includes(f))),
            sets: members.length
        };
    }).sort((a, b) => a.notes.length - b.notes.length);
    const max = Math.max(...sets.map(s => s.origins.length));
    return {
        count: views.length, families, matrix, classes, structures,
        mostOrigins: sets.filter(s => s.origins.length === max).map(s => s.notes),
        sets
    };
}

function frame(notes, labels = 'xxxxxxxxxxxx') {
    const grid = [[5, 6, 7], [4, null, 8], [3, null, 9], [2, null, 10], [1, 0, 11]];
    return grid.map(row => '|' + row.map(n =>
        n === null ? ' ' : notes.includes(n) ? labels[n] : '.'
    ).join('|') + '|');
}

function panels(cards) {
    const lines = ['```text'];
    for (let i = 0; i < cards.length; i += 4) {
        const group = cards.slice(i, i + 4);
        if (i) lines.push('');
        group[0].forEach((_, row) =>
            lines.push(group.map(card => card[row].padEnd(10)).join('').trimEnd()));
    }
    return [...lines, '```', ''];
}

function atlas({ structures, sets }) {
    const lines = ['## Reading the frames', '',
        'Start at the bottom middle and move clockwise, one semitone per cell.',
        'A dot marks an empty pitch. The three interior spaces are outside the octave.', '',
        '### Shapes by pitch count', '',
        'Each x marks a pitch. The digits above each frame give the cyclic steps, including the return to 12.', ''];
    for (const [size, shapes] of Object.entries(Object.groupBy(structures, s => s.notes.length))) {
        lines.push('#### ' + size + ' pitches', '',
            ...panels(shapes.map(s => [s.steps.join(''), ...frame(s.notes)])));
    }
    lines.push('### Views in the parent frame', '',
        'D is the reference at the bottom, even when absent. Lowercase means flat.',
        'Match the digits below each view to the shapes above. The starting pitch may differ.', '');
    const views = sets.flatMap(s => s.origins).filter(v => v.key === 0);
    for (const family of families) {
        const codes = [...Object.keys(modes), ...PER_SEMITONE_COLLAPSE_MODES];
        const ordered = views.filter(v => v.family === family)
            .sort((a, b) => codes.indexOf(a.code) - codes.indexOf(b.code));
        const cards = ordered.map(v => {
            const shape = structures.find(s => s.notes.join(',') === orbit(v.notes, 1));
            return [v.code, ...frame(v.notes, 'DeEFgGaAbBCd'), shape.steps.join('')];
        });
        lines.push('#### ' + family, '', ...panels(cards));
    }
    return lines;
}

function writeReport(dir, report) {
    fs.mkdirSync(dir, { recursive: true });
    const write = (name, data) => fs.writeFileSync(path.join(dir, name), data + '\n');
    const { sets, matrix, count, classes } = report;
    const rows = [['Family', ...families], ...matrix.map((row, i) => [families[i], ...row])];
    const table = rows.map(row => '| ' + row.join(' | ') + ' |');
    table.splice(1, 0, '|' + '---|'.repeat(rows[0].length));
    const summary = [count + ' origins', sets.length + ' pitch sets',
        Object.keys(classes).length + ' transposition classes'].join(', ');
    const headings = ['Pitches', 'Steps', 'Tritones', 'Families', 'Sets'];
    const patterns = report.structures.map(s => [
        s.notes.join(' '), s.steps.join(' '),
        s.tritones.map(pair => pair.join('-')).join(', ') || '0',
        s.families.join(', '), s.sets
    ]);
    const cases = ambiguity(sets);
    write('ambiguity.json', JSON.stringify(cases, null, 2));
    write('ambiguity.md', markdown(cases));
    write('views.json', JSON.stringify(report, null, 2));
    write('views.md', ['# Compact views', '', summary, '',
        '[Explore pitch additions and remaining parents](ambiguity.md)', '',
        ...atlas(report),
        '## Structures up to transposition', '',
        'Each row shows one example starting at 0. Read the steps in semitones, including the return to 12.',
        'Tritones are unordered pitch pairs (0 means none). Families can produce this shape at any matching KEY.',
        'Sets counts distinct transpositions. For example, 0 3 6 9 repeats after three shifts, so it has three sets.', '',
        ...[headings, headings.map(() => '---'), ...patterns].map(row => '| ' + row.join(' | ') + ' |'), '',
        '## Shared pitch sets', '',
        'Shared pitch sets. The diagonal counts distinct sets per family.', '', ...table, '',
        '## Origins by pitch set', '', 'Each entry gives family, KEY and collapse code.', '',
        '| Pitches | Count | Origins |', '|---|---:|---|',
        ...sets.map(s => '| ' + s.notes + ' | ' + s.origins.length + ' | ' +
            s.origins.map(v => v.id).join(' · ') + ' |')].join('\n'));
    write('views.tex', ['\\begingroup', '\\small', '\\setlength{\\tabcolsep}{3pt}', '\\begin{tabular}{l*{7}{r}}',
        ...rows.map(row => row.join(' & ') + ' \\\\'), '\\end{tabular}', '\\endgroup'].join('\n'));
    write('structures.tex', ['\\begingroup', '\\footnotesize', '\\setlength{\\tabcolsep}{2pt}',
        '\\begin{tabular}{llllr}', headings.join(' & ') + ' \\\\', '\\hline',
        ...patterns.map(row => row.join(' & ') + ' \\\\'), '\\end{tabular}', '\\endgroup'].join('\n'));
    console.log(summary, path.resolve(dir));
}

if (require.main === module) writeReport(process.argv[2] ?? 'dist/research', analyze());
module.exports = { analyze, enumerate, frame, atlas };
