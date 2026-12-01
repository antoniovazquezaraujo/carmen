import type { TritoneCountScaleName } from './tritone-count';

/**
 * `SPAN` navigation for `ADD`/`REMOVE TRITONE`.
 *
 * The span is the distance between the two tritones of the level-2 target.
 * GREEN and PINK share span 3; `LEFT`/`RIGHT` select where the `TT` pair of
 * the mask falls (degrees 3–4 vs 5–6).
 */

export type TritoneSpan = 2 | 3 | 4;
export type TritoneSide = 'LEFT' | 'RIGHT';

export interface TritoneSpanTarget {
  readonly span: TritoneSpan;
  readonly side: TritoneSide | null;
  readonly scale: TritoneCountScaleName;
  /** User-facing label: `2`, `3 LEFT`, `3 RIGHT`, `4`. */
  readonly label: string;
}

export const TRITONE_SPAN_TARGETS: readonly TritoneSpanTarget[] = [
  { span: 2, side: null, scale: 'BLUE', label: '2' },
  { span: 3, side: 'LEFT', scale: 'GREEN', label: '3 LEFT' },
  { span: 3, side: 'RIGHT', scale: 'PINK', label: '3 RIGHT' },
  { span: 4, side: null, scale: 'RED', label: '4' }
];

export function scaleForTritoneSpan(
  span: TritoneSpan,
  side: TritoneSide | null = null
): TritoneCountScaleName | null {
  const target = TRITONE_SPAN_TARGETS.find(
    candidate => candidate.span === span && candidate.side === side
  );
  return target?.scale ?? null;
}

export function tritoneSpanForScale(
  scale: TritoneCountScaleName
): TritoneSpanTarget | null {
  return TRITONE_SPAN_TARGETS.find(candidate => candidate.scale === scale) ?? null;
}
