/*
 * Whether the page is still behind the loader. The script in Motion.tsx sets data-loading before the first paint,
 * and Loader.tsx changes it to "open" when the curtain goes up and takes it away when it is gone.
 */

const OPEN = 'rjc:open';

export function isLoading(): boolean {
  const { loading } = document.documentElement.dataset;
  return loading !== undefined && loading !== 'open';
}

/** Runs `start` when the page opens, or at once if it already has. Returns a way to call it off. */
export function onOpen(start: () => void): () => void {
  if (!isLoading()) start();
  else window.addEventListener(OPEN, start, { once: true });
  return () => window.removeEventListener(OPEN, start);
}

export function setOpen(): void {
  document.documentElement.dataset.loading = 'open';
  window.dispatchEvent(new Event(OPEN));
}

export function setGone(): void {
  delete document.documentElement.dataset.loading;
}
