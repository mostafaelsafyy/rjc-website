import type { DepartmentId } from '@/content/departments';
import { play } from './animate';

/*
 * Walking through a door: its picture and its name move to where the department page has them, so you walk into
 * what you were looking at. The sheet keeps both afterwards, and going back plays the same walk in reverse.
 */

const PICTURE = { width: 1920, height: 1080 };

/* object-position of the picture in Doors.module.css and on the department page */
const ACROSS = { door: 0.7619, page: 0.78 };

type Box = { left: number; top: number; width: number; height: number };

export const isHolding = (sheet: HTMLElement, department: DepartmentId) => sheet.dataset.holds === department;

/** Copies the door's picture as it looks right now. Call it while the sheet is visible. */
export function pickUp(sheet: HTMLElement, department: DepartmentId, door: Element): void {
  const picture = door.querySelector<HTMLVideoElement>("video[data-started='true']") ?? door.querySelector('img');
  const canvas = canvasIn(sheet);
  if (!picture || !canvas) return;

  canvas.width = PICTURE.width;
  canvas.height = PICTURE.height;
  canvas.getContext('2d')?.drawImage(picture, 0, 0, PICTURE.width, PICTURE.height);
  sheet.dataset.holds = department;
  settle(sheet);
}

export function putDown(sheet: HTMLElement): void {
  delete sheet.dataset.holds;
}

/** Puts the picture where the department page has it. The name is already there, see FloodProvider.module.css. */
export function settle(sheet: HTMLElement): void {
  const canvas = canvasIn(sheet);
  if (canvas) canvas.style.transform = placeIn(page(), ACROSS.page);
}

export async function walk(sheet: HTMLElement, door: Element, way: 'in' | 'out', duration: number): Promise<void> {
  const canvas = canvasIn(sheet);
  const name = nameIn(sheet);
  if (!canvas || !name) return;

  const order = (frames: Keyframe[]) => (way === 'in' ? frames : frames.reverse());
  await Promise.all([
    play(
      canvas,
      order([
        { transform: placeIn(door.getBoundingClientRect(), ACROSS.door) },
        { transform: placeIn(page(), ACROSS.page) },
      ]),
      duration,
    ),
    play(name, order([{ transform: moveOnto(name, door.querySelector('h2')) }, { transform: 'none' }]), duration),
  ]);
}

const canvasIn = (sheet: HTMLElement) => sheet.querySelector('canvas');

const nameIn = (sheet: HTMLElement) =>
  sheet.querySelector<HTMLElement>(`[data-name='${sheet.dataset.holds}'] > *`);

/** The window under the header. */
function page(): Box {
  const top = document.querySelector('header')?.getBoundingClientRect().height ?? 0;
  const { clientWidth, clientHeight } = document.documentElement;
  return { left: 0, top, width: clientWidth, height: clientHeight - top };
}

/** The same sum as object-fit: cover with object-position, written as a transform. */
function placeIn({ left, top, width, height }: Box, across: number): string {
  const scale = Math.max(width / PICTURE.width, height / PICTURE.height);
  const x = left + (width - PICTURE.width * scale) * across;
  const y = top + (height - PICTURE.height * scale) / 2;
  return `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) scale(${scale.toFixed(5)})`;
}

/** The transform that lays the letters of one heading exactly over the letters of another. */
function moveOnto(name: HTMLElement, target: Element | null): string {
  const from = lettersOf(name);
  const to = target && lettersOf(target);
  if (!from || !to) return 'none';

  const box = name.getBoundingClientRect();
  const scale = to.height / from.height;
  const x = to.left - box.left - (from.left - box.left) * scale;
  const y = to.top - box.top - (from.top - box.top) * scale;
  return `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) scale(${scale.toFixed(5)})`;
}

function lettersOf(element: Element): DOMRect | undefined {
  const letters = document.createRange();
  letters.selectNodeContents(element.querySelector('.word > span') ?? element);
  return letters.getClientRects()[0];
}
