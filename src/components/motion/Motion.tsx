'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { onOpen } from '@/components/loader/opening';

/** Runs before the first paint, so nothing flashes in and then hides. Gives up if the scripts never arrive. */
export const motionScript = `(function(){
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var root = document.documentElement;
  root.dataset.motion = root.dataset.loading = '';
  setTimeout(function(){
    if (window.motionReady) return;
    delete root.dataset.motion;
    delete root.dataset.loading;
  }, 4000);
})()`;

declare global {
  interface Window {
    motionReady?: boolean;
  }
}

/** Marks everything with data-reveal as seen the first time it comes on screen. See src/styles/motion.css. */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    window.motionReady = true;

    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, boundingClientRect, target } of entries) {
        const isAbove = boundingClientRect.bottom < 0;
        if (!isIntersecting && !isAbove) continue;
        target.setAttribute('data-seen', '');
        observer.unobserve(target);
      }
    });
    const callOff = onOpen(() =>
      document.querySelectorAll('[data-reveal]:not([data-seen])').forEach((element) => observer.observe(element)),
    );

    return () => {
      callOff();
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
