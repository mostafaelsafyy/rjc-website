import { markPieces, type Point } from '@/components/brand/markGeometry';
import { isDepartmentId, type DepartmentId } from '@/content/departments';
import { play, wait } from './animate';
import { isHolding, pickUp, putDown, settle, walk } from './walk';

/*
 * The flood: the colour you picked grows until it is the page. It starts from the door on the main page, or
 * from that department's piece of the logo. Leaving a department plays the same thing backwards.
 */

const STEPS = 16;
const DURATION = { grow: 760, shrink: 620, dissolve: 260 };

/** The department a link leads into, or undefined when it stays on the sand pages. */
export function departmentOf(href: string): DepartmentId | undefined {
  const segment = href.split(/[/?#]/)[1];
  return isDepartmentId(segment) ? segment : undefined;
}

/** What to grow from: the door you can see, then a piece of the logo you can see, then the piece in the header. */
export function findOrigin(department: DepartmentId): Element | null {
  const door = document.querySelector(`main [data-door='${department}']`);
  if (door && isOnScreen(door)) return door;

  const piece = `[data-piece='${department}']`;
  const onScreen = [...document.querySelectorAll(`main ${piece}`)].find(isOnScreen);
  return onScreen ?? document.querySelector(`header ${piece}`);
}

function isOnScreen(element: Element): boolean {
  const { top, bottom } = element.getBoundingClientRect();
  return bottom > 40 && top < window.innerHeight - 40;
}

export async function grow(sheet: HTMLElement, department: DepartmentId, origin: Element): Promise<void> {
  cover(sheet, department);
  putDown(sheet);

  // Phones stack the doors, so there the colour is enough.
  const walksIn = isDoor(origin) && window.innerWidth >= 1000;
  if (walksIn) {
    pickUp(sheet, department, origin);
    void walk(sheet, origin, 'in', DURATION.grow);
  }
  await play(sheet, framesFrom(department, origin), DURATION.grow);
  rememberHow(walksIn ? 'door' : 'logo');
}

export async function shrink(sheet: HTMLElement, department: DepartmentId): Promise<void> {
  rememberHow('back');
  if (isHolding(sheet, department) && window.innerWidth >= 1000) settle(sheet);
  else putDown(sheet);
  cover(sheet, department);

  await scrollRestored();
  const origin = findOrigin(department);
  if (origin) {
    if (isDoor(origin) && isHolding(sheet, department)) void walk(sheet, origin, 'out', DURATION.shrink);
    await play(sheet, framesFrom(department, origin).reverse(), DURATION.shrink);
  }
  uncover(sheet);
}

function cover(sheet: HTMLElement, department: DepartmentId): void {
  sheet.style.background = `var(--${department})`;
  sheet.hidden = false;
}

export function uncover(sheet: HTMLElement): void {
  sheet.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
  sheet.hidden = true;
}

/** After a walk the page behind has the same picture and name in the same place, so the sheet can melt into it. */
export async function dissolve(sheet: HTMLElement): Promise<void> {
  await play(sheet, [{ opacity: 1 }, { opacity: 0 }], DURATION.dissolve);
  uncover(sheet);
}

/** What you have just watched does not need to arrive a second time. motion.css reads this. */
function rememberHow(entrance: 'door' | 'logo' | 'back'): void {
  document.documentElement.dataset.entrance = entrance;
}

/** Going from page to page inside a department: everything arrives as usual. */
export function forgetHow(): void {
  delete document.documentElement.dataset.entrance;
}

/** The back button scrolls the page to where you left it just after it renders. Two frames later it is in place. */
async function scrollRestored(): Promise<void> {
  const twoFrames = new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  await Promise.race([twoFrames, wait(100)]);
}

const framesFrom = (department: DepartmentId, origin: Element): Keyframe[] =>
  isDoor(origin) ? doorFrames(origin) : growthFrames(department, origin);

const isDoor = (element: Element) => element.hasAttribute('data-door');

/** The door's own edges move out to the edges of the window. */
function doorFrames(door: Element): Keyframe[] {
  const { top, right, bottom, left } = door.getBoundingClientRect();
  const sides = [top, window.innerWidth - right, window.innerHeight - bottom, left];
  const inset = sides.map((side) => `${Math.max(0, side).toFixed(1)}px`).join(' ');
  return [{ clipPath: `inset(${inset})` }, { clipPath: 'inset(0px 0px 0px 0px)' }];
}

function growthFrames(department: DepartmentId, piece: Element): Keyframe[] {
  const corners = cornersOnScreen(department, piece);
  const centre = midpoint(corners[0]!, corners[3]!);
  const reach = Math.max(...windowCorners().map((corner) => Math.hypot(corner[0] - centre[0], corner[1] - centre[1])));
  const square = piece.getBoundingClientRect().width / widthInSquares(department);
  const fullScale = (1.15 * reach) / (2 * square); // the centre sits at least two squares inside the piece

  return Array.from({ length: STEPS + 1 }, (_, step) => {
    const scale = fullScale ** (step / STEPS);
    const points = corners.map(([x, y]) => {
      const left = centre[0] + (x - centre[0]) * scale;
      const top = centre[1] + (y - centre[1]) * scale;
      return `${left.toFixed(1)}px ${top.toFixed(1)}px`;
    });
    return { clipPath: `polygon(${points.join(', ')})` };
  });
}

function cornersOnScreen(department: DepartmentId, piece: Element): Point[] {
  const { corners } = markPieces[department];
  const box = piece.getBoundingClientRect();
  const square = box.width / widthInSquares(department);
  const left = Math.min(...corners.map(([x]) => x));
  const top = Math.min(...corners.map(([, y]) => y));
  return corners.map(([x, y]) => [box.left + (x - left) * square, box.top + (y - top) * square]);
}

function widthInSquares(department: DepartmentId): number {
  const columns = markPieces[department].corners.map(([x]) => x);
  return Math.max(...columns) - Math.min(...columns);
}

const midpoint = (a: Point, b: Point): Point => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];

const windowCorners = (): Point[] => [
  [0, 0],
  [window.innerWidth, 0],
  [0, window.innerHeight],
  [window.innerWidth, window.innerHeight],
];
