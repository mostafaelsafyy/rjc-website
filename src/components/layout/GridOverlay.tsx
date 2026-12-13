'use client';

import { useEffect, useState } from 'react';
import { Grid } from './Grid';
import styles from './GridOverlay.module.css';

/** Development only: press g to see the columns. */
export function GridOverlay() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggle = (event: KeyboardEvent) => {
      const isTyping = event.target instanceof HTMLInputElement;
      if (event.key === 'g' && !isTyping && !event.metaKey && !event.ctrlKey) setVisible((value) => !value);
    };
    window.addEventListener('keydown', toggle);
    return () => window.removeEventListener('keydown', toggle);
  }, []);

  if (!visible) return null;

  return (
    <div className={styles.overlay} aria-hidden="true">
      <Grid className={styles.columns}>
        {Array.from({ length: 12 }, (_, index) => (
          <i key={index} />
        ))}
      </Grid>
    </div>
  );
}
