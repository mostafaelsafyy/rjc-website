import type { CSSProperties } from 'react';

/** White space built into the left of each Inter Tight Bold letter, in em. */
const SIDE_BEARINGS: [letters: string, em: number][] = [
  ['BDEFHIKLMNPRU', 0.047],
  ['bhiklmnpru', 0.044],
  ['CGOQ', 0.034],
  ['Scdegoqs', 0.022],
  ['Ta', 0.019],
  ['AJV', 0.007],
];

/** Pulls big type left by its own side bearing, so the ink sits exactly on the grid line. */
export function opticalMargin(text: string): CSSProperties | undefined {
  const bearing = SIDE_BEARINGS.find(([letters]) => letters.includes(text.charAt(0)))?.[1];
  return bearing ? { marginLeft: `-${bearing}em` } : undefined;
}
