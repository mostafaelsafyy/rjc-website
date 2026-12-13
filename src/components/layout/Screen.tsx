import type { HTMLAttributes } from 'react';
import styles from './Screen.module.css';

type ScreenProps = HTMLAttributes<HTMLElement> & {
  /** Leaves out the space above and below, for pictures that run to the edges. */
  bleed?: boolean;
};

/**
 * One section of a page. On a desktop it fills the window under the header exactly: the first child takes
 * the free space and anything after it is a strip along the bottom.
 */
export function Screen({ bleed = false, className = '', ...props }: ScreenProps) {
  return <section className={`${styles.screen} ${bleed ? styles.bleed : ''} ${className}`} {...props} />;
}
