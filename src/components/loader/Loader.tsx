'use client';

import { useEffect, useRef, useState } from 'react';
import { Mark, MarkPiece } from '@/components/brand/Mark';
import { MARK_HEIGHT, MARK_WIDTH } from '@/components/brand/markGeometry';
import { play, wait } from '@/components/flood/animate';
import { departmentIds } from '@/content/departments';
import { isLoading, setGone, setOpen } from './opening';
import styles from './Loader.module.css';

/** The least time between two pieces, so you can see each one arrive */
const PACE = 280;

/** Nobody waits longer than this, counted from the moment the page was asked for */
const LIMIT = 3500;

const OPENING = 900;

let hasBegun = false;

/**
 * The first thing you see: the whole logo, dimmed. A piece lights up for each thing that is ready, and then the logo
 * flies to its place in the header and takes the curtain with it. Only when the site is opened, never between pages.
 */
export function Loader() {
  const mark = useRef<HTMLDivElement>(null);
  const curtain = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(0);

  useEffect(() => {
    if (!isLoading() || hasBegun) return;
    hasBegun = true;

    void loadPieces(setLit).then(async () => {
      setOpen();
      if (mark.current && curtain.current) await open(mark.current, curtain.current);
      setGone();
    });
  }, []);

  return (
    <div className={styles.loader} aria-hidden="true">
      <div ref={curtain} className={styles.curtain} />
      <div ref={mark} className={styles.mark}>
        <div data-takes-turns>
          <Mark className={styles.dimmed} />
        </div>
        {departmentIds.map((id, index) => (
          <svg key={id} viewBox={`0 0 ${MARK_WIDTH} ${MARK_HEIGHT}`} className={styles[id]} data-lit={index < lit}>
            <MarkPiece id={id} />
          </svg>
        ))}
      </div>
    </div>
  );
}

/** Three things have to be ready, one for each piece: the type, the pictures you can see, and the page itself. */
async function loadPieces(setLit: (lit: number) => void): Promise<void> {
  const limit = wait(Math.max(0, LIMIT - performance.now()));
  let lit = 0;
  let turn = Promise.resolve<unknown>(undefined);

  await Promise.all(
    [document.fonts.ready, picturesOnScreen(), pageLoaded()].map(async (ready) => {
      await Promise.race([ready, limit]);
      turn = turn.then(() => {
        lit += 1;
        setLit(lit);
        return wait(PACE);
      });
      await turn;
    }),
  );
}

function picturesOnScreen(): Promise<unknown> {
  const pictures = [...document.images].filter((picture) => {
    const { top, bottom, width } = picture.getBoundingClientRect();
    return width > 0 && bottom > 0 && top < window.innerHeight;
  });
  return Promise.allSettled(pictures.map((picture) => picture.decode()));
}

function pageLoaded(): Promise<unknown> {
  if (document.readyState === 'complete') return Promise.resolve();
  return new Promise((resolve) => window.addEventListener('load', resolve, { once: true }));
}

async function open(mark: HTMLElement, curtain: HTMLElement): Promise<void> {
  await Promise.all([
    play(mark, [{ transform: 'none' }, { transform: ontoHeader(mark) }], OPENING),
    play(curtain, [{ clipPath: 'inset(0px 0px 0%)' }, { clipPath: 'inset(0px 0px 100%)' }], OPENING),
  ]);
}

/** The transform that lays the mark exactly over the one in the header. */
function ontoHeader(mark: HTMLElement): string {
  const from = mark.getBoundingClientRect();
  const to = document.querySelector('header [data-piece]')?.closest('svg')?.getBoundingClientRect();
  if (!to) return 'none';
  return `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${to.height / from.height})`;
}
