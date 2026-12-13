import type { HTMLAttributes } from 'react';
import styles from './Grid.module.css';

type GridProps = HTMLAttributes<HTMLElement> & {
  as?: 'div' | 'section' | 'article' | 'header' | 'footer';
};

/** The one grid every layout sits on: 12 columns, 4 on a phone. */
export function Grid({ as: Tag = 'div', className = '', ...props }: GridProps) {
  return <Tag className={`${styles.grid} ${className}`} {...props} />;
}
