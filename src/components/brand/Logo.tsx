import { site } from '@/content/site';
import { MARK_HEIGHT } from './markGeometry';
import { MarkPieces } from './Mark';
import styles from './Logo.module.css';

/** Width of the symbol plus the name, in logo units. */
export const LOGO_WIDTH = 244.36;

/** Symbol and name together. The name sits on the lower corners of the side pieces. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox={`0 0 ${LOGO_WIDTH} ${MARK_HEIGHT}`} className={className} role="img" aria-label={site.name}>
      <LogoShapes />
    </svg>
  );
}

export function LogoShapes() {
  return (
    <>
      <MarkPieces />
      <text x="79.05" y="40.92" className={styles.name}>
        {site.name}
      </text>
    </>
  );
}
