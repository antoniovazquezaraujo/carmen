const fs = require('node:fs');
const path = require('node:path');
const { enumerate, analyze } = require('./research-views.cjs');

function has(pairs, a, b) {
    return pairs.some(([x, y]) => x === a && y === b);
}

function compare(source, target) {
    const before = source.parentTritones;
    const after = target.parentTritones;
    const absent = pairs => ([a, b]) => !has(pairs, a, b) && !has(pairs, b, a);
    const shift = (target.key - source.key + 12) % 12;
    return {
        family: target.family, key: target.key, codes: [target.code],
        pitches: [...target.notes, ...target.hidden].sort((a, b) => a - b),
        center: target.center, shift,
        sameCenter: shift === 0 && source.center.type === target.center.type,
        kept: before.filter(([a, b]) => has(after, a, b)),
        reversed: before.filter(([a, b]) => has(after, b, a)),
        removed: before.filter(absent(after)),
        added: after.filter(absent(before))
    };
}

function expansion(source, origins, families) {
    // Different collapse codes can restore exactly the same family and KEY.
    const options = new Map();
    for (const target of origins) {
        const id = target.family + target.key;
        if (options.has(id)) options.get(id).codes.push(target.code);
        else options.set(id, compare(source, target));
    }
    const targets = [...options.values()];
    const other = targets.filter(t => t.family !== source.family);
    const n = source.parentTritones.length;
    return {
        source: source.id, family: source.family, code: source.code, key: source.key,
        center: source.center, tritones: source.parentTritones, notes: source.notes,
        keys: Object.fromEntries(families.map(f => [f, targets.filter(t => t.family === f).map(t => t.key)])),
        counts: {
            alternatives: targets.length - 1,
            otherFamily: other.length,
            sameCenter: other.filter(t => t.sameCenter).length,
            keepAll: other.filter(t => t.kept.length === n).length,
            reverseAll: other.filter(t => t.reversed.length === n).length,
            keyPlusSix: targets.filter(t => t.family === source.family && t.shift === 6).length,
            newPitchSets: new Set(targets.map(t => t.pitches.join(','))).size - 1
        },
        targets
    };
}

function research() {
    const { sets, families } = analyze(enumerate());
    const rows = sets.flatMap(s => s.origins.map(v => expansion(v, s.origins, families)));
    const reference = rows.filter(r => r.key === 0);
    const summary = reference.map(r => {
        const group = rows.filter(v => v.family === r.family && v.code === r.code);
        const minimum = fn => Math.min(...group.map(fn));
        return {
            view: r.family + ' ' + r.code,
            families: families.map(f => minimum(v => v.keys[f].length)),
            counts: Object.keys(r.counts).map(k => minimum(v => v.counts[k]))
        };
    });
    return { families, metrics: Object.keys(reference[0].counts), summary, rows };
}

function markdown({ families, metrics, summary, rows }) {
    const row = cells => '| ' + cells.join(' | ') + ' |';
    const header = labels => [row(labels), row(labels.map(() => '---'))];
    const pairs = list => list.map(p => p.join('→')).join(', ') || '–';
    const lines = ['# Expansion guarantees', '',
        'Match exactly the visible pitches of a compact view. A destination is a family and KEY, even if several codes match.',
        'Each number is the minimum over all 12 starting keys. Positive means guaranteed. Zero means check before choosing.',
        'The first seven counts include restoration. The other columns exclude it.', '',
        '- alternatives counts all other family/KEY choices, including the same family at another KEY.',
        '- otherFamily counts only changes of family. sameCenter, keepAll and reverseAll restrict those changes.',
        '- sameCenter requires both KEY and center type (BLACK uses a gap). This is a nominal reference.',
        '- keepAll and reverseAll compare every original parent tritone, allowing extra pairs. Reverse is not a KEY + 6 command.',
        '- keyPlusSix checks whether the same family at KEY + 6 can reproduce the starting view with any code.',
        '- newPitchSets counts distinct full pitch sets different from the starting parent.', '',
        ...header(['View', ...families, ...metrics]),
        ...summary.map(s => row([s.view, ...s.families, ...s.counts])), '',
        '## Destinations from KEY 0', '',
        'Shift is upward modulo 12. For other keys transpose both ends of each arrow without reordering.',
        'Reversed pairs show the original direction. Only lost or newly introduced pairs appear under Removed or Added.',
        'The JSON lists every starting KEY. These are research results only.', ''];
    for (const r of rows.filter(v => v.key === 0)) {
        lines.push('### ' + r.family + ' ' + r.code, '',
            'Parent tritones ' + pairs(r.tritones) + '. Center type ' + r.center.type + '.', '',
            ...header(['Target', 'Codes', 'Shift', 'Center type', 'Kept', 'Reversed', 'Removed', 'Added']),
            ...r.targets.map(t => row([t.family, t.codes.join(', '), t.shift, t.center.type,
                pairs(t.kept), pairs(t.reversed), pairs(t.removed), pairs(t.added)])), '');
    }
    return lines.join('\n');
}

if (require.main === module) {
    const dir = process.argv[2] ?? 'dist/research';
    const report = research();
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'expansions.json'), JSON.stringify(report, null, 2) + '\n');
    fs.writeFileSync(path.join(dir, 'expansions.md'), markdown(report));
    console.log(report.summary.length + ' views across ' + report.rows.length + ' starting states in ' + dir);
}
module.exports = { research, markdown };
