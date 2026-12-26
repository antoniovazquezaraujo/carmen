// One substitution at a time. Classification comes from the same catalogue as the CLI.
export const effects = {
  add: 'Añadir', remove: 'Eliminar', replace: 'Reemplazar', retain: 'Mantener'
};

export function allowed(edge, f) {
  const change = edge.transition;
  if (f.effect && change.effect !== f.effect) return false;
  if (f.orientation === 'keep' && change.reversed.length) return false;
  if (f.orientation === 'reverse' && !change.reversed.length) return false;
  if (f.out && f.out !== edge.out) return false;
  if (f.semitone && edge.step !== 1) return false;
  if (f.fixed && change.fromKey !== change.toKey) return false;
  if (f.triad && !change.triads.includes(f.triad)) return false;
  if (f.pair && !change.kept.includes(f.pair) &&
      (f.ordered || !change.reversed.includes(f.pair))) return false;
  return !f.pitches?.includes(edge.out);
}

// Return a smallest set of filters whose relaxation would enable one move.
export function relax(edges, filters) {
  const active = Object.keys(filters).filter(k => filters[k] && (k !== 'ordered' || filters.pair));
  let best = null;
  for (let mask = 1; mask < 2 ** active.length; mask++) {
    const keys = active.filter((_, i) => mask & (1 << i));
    if (best && keys.length >= best.length) continue;
    const trial = { ...filters };
    for (const k of keys) delete trial[k];
    if (edges.some(e => allowed(e, trial))) best = keys;
  }
  return best ?? [];
}

export class Explorer {
  constructor(nodes, start) {
    this.nodes = nodes;
    this.history = [];
    this.reset(start);
  }

  reset(start) {
    this.history.length = 0;
    this.origin = start;
    this.selected = null;
    this.filter({});
  }

  filter(filters) {
    this.filters = { ...filters };
    this.testing = false;
    this.choices = this.nodes[this.origin].edges.filter(e => allowed(e, filters));
    this.selected = this.choices.find(e => e.to === this.selected?.to) ?? this.choices[0] ?? null;
  }

  get active() {
    return this.testing && this.selected ? this.selected.to : this.origin;
  }

  get trail() {
    return [...this.history.map(entry => entry.origin), this.origin];
  }

  choose(offset) {
    if (!this.selected) return;
    const i = this.choices.indexOf(this.selected);
    this.selected = this.choices[(i + offset + this.choices.length) % this.choices.length];
    this.testing = true;
  }

  accept() {
    if (!this.selected) return;
    this.history.push({ origin: this.origin, selected: this.selected, filters: this.filters });
    this.origin = this.selected.to;
    // The operation applies once. Retained material remains pinned in the new context.
    const next = { ...this.filters, effect: '', out: '' };
    if (next.orientation === 'reverse') next.orientation = '';
    if (next.pair && this.selected.transition.reversed.includes(next.pair)) {
      next.pair = [...next.pair].reverse().join('');
    }
    this.selected = null;
    this.filter(next);
  }

  back() {
    const entry = this.history.pop();
    if (!entry) {
      this.testing = false;
      return;
    }
    this.origin = entry.origin;
    this.selected = entry.selected;
    this.filter(entry.filters);
  }
}
