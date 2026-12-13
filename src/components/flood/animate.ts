const EASING = 'cubic-bezier(0.45, 0, 0.35, 1)';

/** Plays and holds the last frame. Resolves when it ends. */
export async function play(element: HTMLElement, frames: Keyframe[], duration: number): Promise<void> {
  const animation = element.animate(frames, { duration, easing: EASING, fill: 'both' });
  const finished = animation.finished.catch(() => undefined);
  await Promise.race([finished, wait(duration + 300)]);
}

/** A background tab pauses animations and frames, so a timer makes sure nothing waits forever. */
export const wait = (milliseconds: number) => new Promise((resolve) => setTimeout(resolve, milliseconds));
