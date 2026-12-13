import type { Viewport } from 'next';
import type { DepartmentId } from '@/content/departments';

export type Theme = 'main' | DepartmentId;

/** Page colours for places CSS cannot reach: the browser bar, share images and icons. Same values as tokens.css. */
export const palette = { sand: '#e4eef0', mirage: '#16232a', green: '#075056', orange: '#d46739', mist: '#cbd9dd' };

export const pageColour: Record<Theme, string> = {
  main: palette.sand,
  heor: palette.green,
  tech: palette.mirage,
  marketing: palette.orange,
};

/** Gives the phone's browser bar the colour of the page. */
export const themeViewport = (theme: Theme): Viewport => ({ themeColor: pageColour[theme] });
