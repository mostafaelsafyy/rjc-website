import type { ReactNode } from 'react';
import type { DepartmentId } from '@/content/departments';
import styles from './Halves.module.css';

type HalvesProps = {
  /** A big title and, on a desktop, the picture behind it */
  picture: ReactNode;
  theme?: DepartmentId;
  children: ReactNode;
};

/** A picture on the left half, up to the edge of the window, and a list on the right half, under the navigation. */
export function Halves({ picture, theme, children }: HalvesProps) {
  return (
    <div className={styles.halves}>
      <div className={styles.picture} data-theme={theme}>
        {picture}
      </div>
      <div className={styles.list}>{children}</div>
    </div>
  );
}
