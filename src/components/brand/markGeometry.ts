import type { DepartmentId } from '@/content/departments';

export type Point = [x: number, y: number];

type Piece = {
  /** Outline in logo units, with the 0.5 unit soft corners. */
  path: string;
  /** The same outline as plain corners, in grid squares (the mark is 32 wide and 26 high). */
  corners: Point[];
};

export const MARK_WIDTH = 62.35;
export const MARK_HEIGHT = 50.66;

/** One piece of the mark for each department. */
export const markPieces: Record<DepartmentId, Piece> = {
  heor: {
    path: 'M28.99 23.53A0.50 0.50 0 0 0 29.23 23.10L29.23 0.88A0.50 0.50 0 0 0 28.47 0.45L19.73 5.70A0.50 0.50 0 0 0 19.49 6.13L19.49 17.25A0.50 0.50 0 0 1 19.24 17.68L0.24 29.08A0.50 0.50 0 0 0 0.00 29.51L0.00 40.04A0.50 0.50 0 0 0 0.76 40.47Z',
    corners: [[15, 12], [15, 0], [10, 3], [10, 9], [0, 15], [0, 21]],
  },
  marketing: {
    path: 'M33.37 23.53A0.50 0.50 0 0 1 33.13 23.10L33.13 0.88A0.50 0.50 0 0 1 33.88 0.45L42.63 5.70A0.50 0.50 0 0 1 42.87 6.13L42.87 17.25A0.50 0.50 0 0 0 43.11 17.68L62.11 29.08A0.50 0.50 0 0 1 62.35 29.51L62.35 40.04A0.50 0.50 0 0 1 61.60 40.47Z',
    corners: [[17, 12], [17, 0], [22, 3], [22, 9], [32, 15], [32, 21]],
  },
  tech: {
    path: 'M31.43 27.43A0.50 0.50 0 0 0 30.92 27.43L2.66 44.39A0.50 0.50 0 0 0 2.66 45.25L11.43 50.51A0.50 0.50 0 0 0 11.95 50.51L30.92 39.13A0.50 0.50 0 0 1 31.43 39.13L50.41 50.51A0.50 0.50 0 0 0 50.92 50.51L59.69 45.25A0.50 0.50 0 0 0 59.69 44.39Z',
    corners: [[16, 14], [1, 23], [6, 26], [16, 20], [26, 26], [31, 23]],
  },
};
