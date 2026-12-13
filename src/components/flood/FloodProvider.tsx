'use client';

import { usePathname, useRouter } from 'next/navigation';
import {
  createContext,
  use,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useTransition,
  type ReactNode,
} from 'react';
import { Mark } from '@/components/brand/Mark';
import { Grid } from '@/components/layout/Grid';
import { useWaiting } from '@/components/loader/Waiting';
import { Heading } from '@/components/type/Heading';
import { departments } from '@/content/departments';
import { departmentOf, dissolve, findOrigin, forgetHow, grow, shrink, uncover } from './flood';
import styles from './FloodProvider.module.css';

/** Starts the flood if the link enters a department. Returns true when it has taken over the navigation. */
type Enter = (href: string) => boolean;

const FloodContext = createContext<Enter>(() => false);

export const useFlood = (): Enter => use(FloodContext);

const prefersStillness = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function FloodProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const department = departmentOf(pathname);
  const previous = useRef(department);
  const sheet = useRef<HTMLDivElement>(null);
  /** Where the sheet is taking you, until that page is there. */
  const heading = useRef<string>(undefined);
  const [isWaiting, startTransition] = useTransition();
  useWaiting(isWaiting);

  /** The journey is off: you chose something else, or the page never came. */
  const giveUp = useCallback(() => {
    if (!heading.current) return;
    heading.current = undefined;
    forgetHow();
    if (sheet.current) uncover(sheet.current);
  }, []);

  const enter = useCallback<Enter>(
    (href) => {
      if (heading.current === href) return true; // a second click on the same door

      const target = departmentOf(href);
      const origin = target && findOrigin(target);
      if (!target || !origin || !sheet.current || target === department || prefersStillness()) {
        giveUp();
        return false;
      }

      heading.current = href;
      void grow(sheet.current, target, origin).then(() => {
        if (heading.current === href) startTransition(() => router.push(href));
      });
      return true;
    },
    [department, giveUp, router],
  );

  // The new page has arrived: take the sheet away, or shrink it back into the logo when leaving a department.
  useLayoutEffect(() => {
    const from = previous.current;
    previous.current = department;
    if (from === department) forgetHow();
    if (!sheet.current || from === department) return;
    heading.current = undefined;

    if (from && !department && !prefersStillness()) void shrink(sheet.current, from);
    else if (sheet.current.dataset.holds) void dissolve(sheet.current);
    else uncover(sheet.current);
  }, [department, pathname]);

  // You went back while the page was loading, or it failed and the browser shows this page again as it was left.
  useEffect(() => {
    const onShow = (event: PageTransitionEvent) => {
      if (event.persisted) giveUp();
    };
    window.addEventListener('popstate', giveUp);
    window.addEventListener('pageshow', onShow);
    return () => {
      window.removeEventListener('popstate', giveUp);
      window.removeEventListener('pageshow', onShow);
    };
  }, [giveUp]);

  return (
    <FloodContext value={enter}>
      {children}
      <div ref={sheet} className={styles.sheet} hidden aria-hidden="true">
        <canvas className={styles.picture} />
        <Grid className={styles.waiting}>
          <Mark />
        </Grid>
        {departments.map(({ id, name }) => (
          <Grid key={id} className={styles.page} data-name={id}>
            <Heading as="p" size="name" className={styles.name}>
              {name}
            </Heading>
          </Grid>
        ))}
      </div>
    </FloodContext>
  );
}
