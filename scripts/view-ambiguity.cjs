const names = 'DeEFgGaAbBCd';
const pitches = Array.from({ length: 12 }, (_, i) => i);
const spell = notes => notes.map(n => names[n]).join(' ');

function explore(set) {
    const visible = set.notes.split(',').map(Number);
    const available = pitches.filter(n => !visible.includes(n));
    const groups = Object.groupBy(set.origins, v => [...v.hidden].sort((a, b) => a - b).join(','));
    const parents = Object.values(groups).map((group, i) => ({
        id: 'P' + (i + 1), hidden: group[0].hidden,
        origins: group.map(v => v.id)
    }));

    // Adding pitches commutes. Visit each subset once, then sort by size.
    const states = [];
    function visit(added, candidates) {
        const state = {
            added, parents: candidates.map(p => p.id),
            origins: candidates.reduce((sum, p) => sum + p.origins.length, 0)
        };
        states.push(state);
        if (!candidates.length) return;
        for (const note of available) {
            if (note <= (added.at(-1) ?? -1)) continue;
            const next = candidates.filter(p => p.hidden.includes(note));
            if (next.length || !added.length) visit([...added, note], next);
        }
    }
    visit([], parents);
    states.sort((a, b) => a.added.length - b.added.length);
    for (const parent of parents) {
        const unique = states.find(s => s.parents.length === 1 && s.parents[0] === parent.id);
        parent.shortest = unique?.added ?? null;
    }
    const longest = states.findLast(s => s.parents.length > 1);
    return {
        visible, views: set.origins.filter(v => v.key === 0).map(v => v.family + ' ' + v.code),
        parents, longest: longest?.added ?? null, states
    };
}

function ambiguity(sets) {
    return sets.filter(s => s.origins.some(v => v.key === 0)).map(explore);
}

function markdown(cases) {
    const lines = ['# Which parent scales are still possible?', '',
        'Start with an exact compact view. Add distinct pitches in any order and keep only parents containing them all.',
        'Views with identical pitches share a section. D represents offset 0. Lowercase means flat.',
        'Each P groups origins with the same full pitch set, regardless of KEY, degree order or orientation.',
        'Counts measure structural possibilities, not listener expectations.', '',
        'To compare two parents, look for a pitch in only one of their Missing columns.',
        'Examples show one shortest identification per parent and one longest addition keeping at least two parents.',
        'Already unique means no additions needed. Impossible means pitches alone cannot isolate that parent.', ''];
    for (const { views, visible, parents, longest, states } of cases) {
        lines.push('## ' + views.join(' / '), '', 'Starting pitches **' + spell(visible) + '**', '',
            '| Add | Origins left | Distinct parents | Candidates |', '|---|---:|---:|---|');
        for (const s of states.filter(s => s.added.length <= 1)) {
            lines.push('| ' + [spell(s.added) || 'Start', s.origins, s.parents.length,
                s.parents.join(', ') || 'None'].join(' | ') + ' |');
        }
        lines.push('', 'Longest ambiguous addition — ' +
            (longest === null ? 'Already unique' : spell(longest) || 'Only the starting pitches'), '',
            '| Parent | Missing | Shortest identification | Origins (family KEY code) |', '|---|---|---|---|');
        for (const p of parents) {
            const example = p.shortest === null ? 'Impossible' : spell(p.shortest) || 'Already unique';
            lines.push('| ' + [p.id, spell(p.hidden) || 'None', example, p.origins.join(', ')].join(' | ') + ' |');
        }
        lines.push('');
        const combinations = states.filter(s => s.added.length > 1);
        if (combinations.length) {
            lines.push('### Further additions', '',
                'Only compatible combinations appear below. An absent combination rules out every starting parent.', '',
                '| Added together | Origins left | Distinct parents | Candidates |', '|---|---:|---:|---|');
            for (const s of combinations) {
                lines.push('| ' + [spell(s.added), s.origins, s.parents.length, s.parents.join(', ')].join(' | ') + ' |');
            }
            lines.push('');
        }
    }
    return lines.join('\n');
}

module.exports = { ambiguity, markdown };
