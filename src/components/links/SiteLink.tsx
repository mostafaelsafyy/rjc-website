'use client';

import Link from 'next/link';
import type { ComponentProps } from 'react';
import { useFlood } from '@/components/flood/FloodProvider';
import { Waiting } from '@/components/loader/Waiting';

type SiteLinkProps = Omit<ComponentProps<typeof Link>, 'href' | 'onNavigate'> & { href: string };

/**
 * Goes to a place on this page and takes the keyboard along. The router only scrolls when the address changes, so
 * without this a link would work once.
 */
function goTo(href: string) {
  const { pathname, hash } = new URL(href, window.location.href);
  const place = pathname === window.location.pathname && hash && document.getElementById(hash.slice(1));
  if (!place) return;

  // One frame later, when the phone menu has let go of the page
  requestAnimationFrame(() => {
    place.tabIndex = -1;
    place.focus({ preventScroll: true });
    place.scrollIntoView();
  });
}

/** Every link inside the site. Entering a department plays the flood first; all other links just open. */
export function SiteLink({ href, children, ...props }: SiteLinkProps) {
  const enter = useFlood();

  return (
    <Link
      href={href}
      onNavigate={(event) => {
        if (enter(href)) event.preventDefault();
        else goTo(href);
      }}
      {...props}
    >
      {children}
      <Waiting />
    </Link>
  );
}
