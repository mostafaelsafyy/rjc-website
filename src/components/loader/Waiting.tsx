'use client';

import { useLinkStatus } from 'next/link';
import { useEffect } from 'react';

/** While this is true the pieces of the logo in the header take turns. See "Waiting" in src/styles/motion.css. */
export function useWaiting(isWaiting: boolean): void {
  useEffect(() => {
    if (!isWaiting) return;
    document.documentElement.dataset.waiting = '';
    return () => {
      delete document.documentElement.dataset.waiting;
    };
  }, [isWaiting]);
}

/** Put inside a link, it reports when the page behind that link takes its time. */
export function Waiting() {
  useWaiting(useLinkStatus().pending);
  return null;
}
