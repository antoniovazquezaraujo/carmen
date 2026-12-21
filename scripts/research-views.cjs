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
    const max = Math.max(...sets.map(s => s.origins.length));
    return {
        count: views.length, families, matrix, classes,
        mostOrigins: sets.filter(s => s.origins.length === max).map(s => s.notes),
        sets
    };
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
    write('views.json', JSON.stringify(report, null, 2));
    write('views.md', ['# Compact views', '', summary, '',
        'Shared pitch sets. The diagonal counts distinct sets per family.', '', ...table, '',
        '## Origins by pitch set', '', 'Each entry gives family, KEY and collapse code.', '',
        '| Pitches | Count | Origins |', '|---|---:|---|',
        ...sets.map(s => '| ' + s.notes + ' | ' + s.origins.length + ' | ' +
            s.origins.map(v => v.id).join(' · ') + ' |')].join('\n'));
    write('views.tex', ['\\begingroup', '\\small', '\\setlength{\\tabcolsep}{3pt}', '\\begin{tabular}{l*{7}{r}}',
        ...rows.map(row => row.join(' & ') + ' \\\\'), '\\end{tabular}', '\\endgroup'].join('\n'));
    console.log(summary, path.resolve(dir));
}

if (require.main === module) writeReport(process.argv[2] ?? 'dist/research', analyze());
module.exports = { analyze, enumerate };
