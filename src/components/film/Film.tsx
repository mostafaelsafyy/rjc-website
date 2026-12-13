'use client';

import { useEffect, useRef, useState } from 'react';
import { isLoading, onOpen } from '@/components/loader/opening';
import { useMedia } from '@/lib/useMedia';
import styles from './Film.module.css';

type FilmProps = {
  /** File name in public/film, without .mp4. Phones get its square cut, name-square.mp4 */
  name: string;
  loop?: boolean;
  /** For a film that waits for the pointer. A touch screen has none, so there it plays once when it comes on screen */
  isPointedAt?: boolean;
  /** Adds a pause button, which any moving picture that keeps going needs */
  pausable?: boolean;
  className?: string;
};

/** How much of the film has to be on screen before it loads and plays */
const ENOUGH = 0.35;

const prefersStillness = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * A silent film over a still of its own first frame. It stays invisible until it really plays, so a visitor who
 * asks for less motion, or whose browser blocks it, simply sees the still.
 */
export function Film({ name, loop = true, isPointedAt = true, pausable = false, className = '' }: FilmProps) {
  const video = useRef<HTMLVideoElement>(null);
  const [isOnScreen, setIsOnScreen] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const canPoint = useMedia('(hover: hover)', true);
  const shouldPlay = isOnScreen && !isPaused && (isPointedAt || !canPoint);

  useEffect(() => {
    if (!video.current) return;
    const observer = new IntersectionObserver(
      (entries) => setIsOnScreen((entries.at(-1)?.intersectionRatio ?? 0) >= ENOUGH),
      { threshold: ENOUGH },
    );
    observer.observe(video.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const film = video.current;
    if (!film) return;
    if (!shouldPlay || prefersStillness()) return film.pause();

    const play = () => {
      if (document.hidden || isLoading() || (film.ended && !film.loop)) return;
      film.play().catch((error: DOMException) => {
        // A phone saving power waits for a tap, so the button has to say Play.
        if (error.name === 'NotAllowedError') setIsPaused(true);
      });
    };
    const callOff = onOpen(play);
    // Browsers stop films in a tab you leave, and not all of them start again when you come back.
    document.addEventListener('visibilitychange', play);
    window.addEventListener('pageshow', play);
    return () => {
      callOff();
      document.removeEventListener('visibilitychange', play);
      window.removeEventListener('pageshow', play);
    };
  }, [shouldPlay]);

  return (
    <>
      <video
        ref={video}
        muted
        playsInline
        loop={loop && isPointedAt}
        preload={isOnScreen ? 'auto' : 'none'}
        aria-hidden="true"
        tabIndex={-1}
        data-started={hasStarted}
        onPlaying={() => setHasStarted(true)}
        className={`${styles.film} ${className}`}
      >
        <source src={`/film/${name}-square.mp4`} type="video/mp4" media="(width < 760px)" />
        <source src={`/film/${name}.mp4`} type="video/mp4" />
      </video>
      {pausable && (
        <button
          type="button"
          className={styles.pause}
          aria-label={isPaused ? 'Play the film' : 'Pause the film'}
          onClick={() => setIsPaused(!isPaused)}
        >
          <svg viewBox="0 0 12 12" aria-hidden="true" fill="currentColor">
            <path d={isPaused ? 'M2 0v12l10-6z' : 'M1 0h3.5v12H1zM7.5 0H11v12H7.5z'} />
          </svg>
        </button>
      )}
    </>
  );
}
