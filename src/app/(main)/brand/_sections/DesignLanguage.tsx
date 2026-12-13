import type { ReactNode } from 'react';
import { Mark } from '@/components/brand/Mark';
import { Grid } from '@/components/layout/Grid';
import { Heading } from '@/components/type/Heading';
import { SectionHead } from './SectionHead';
import styles from './DesignLanguage.module.css';

export function DesignLanguage() {
  return (
    <Grid className={styles.language}>
      <SectionHead title="Design language">
        Three ideas build every layout: a grid, an angle and the whole logo.
      </SectionHead>

      <Poster title="One grid" text="Twelve columns. Every edge lines up with one." drawing={<GridDrawing />} />
      <Poster
        title="One angle"
        text="Every diagonal climbs 3 squares for every 5 across, like the logo."
        drawing={<AngleDrawing />}
      />
      <Poster
        title="One logo"
        text="Always all three pieces. To name a department, keep its piece and dim the other two."
        drawing={<Mark lit="marketing" className={styles.logo} />}
      />
    </Grid>
  );
}

function Poster({ title, text, drawing }: { title: string; text: string; drawing: ReactNode }) {
  return (
    <div className={styles.poster}>
      {drawing}
      <Heading as="h3" size="headline" className={styles.title}>
        {title}
      </Heading>
      <p className={styles.text}>{text}</p>
    </div>
  );
}

/** Twelve columns, 7.2 wide and 10 apart, with a page layout standing on the bottom. The columns run on past it. */
function GridDrawing() {
  const bars = [
    { y: 0, width: 77.2, height: 12 },
    { y: 16, width: 57.2, height: 12 },
    { y: 40, width: 27.2, height: 12 },
    { x: 60, y: 40, width: 47.2, height: 3 },
    { x: 60, y: 44.5, width: 47.2, height: 3 },
    { x: 60, y: 49, width: 37.2, height: 3 },
  ];
  return (
    <svg viewBox="0 0 117.2 52" className={styles.grid} aria-hidden="true">
      {Array.from({ length: 12 }, (_, column) => (
        <rect key={column} x={column * 10} y="-400" width="7.2" height="500" className={styles.quiet} />
      ))}
      {bars.map((bar) => (
        <rect key={`${bar.x} ${bar.y}`} {...bar} className={styles.solid} />
      ))}
    </svg>
  );
}

/** Bands that rise 72 over 120: the 3 in 5 slope of the logo. */
function AngleDrawing() {
  const bands = [
    { y: 58, tone: styles.quiet },
    { y: 84, tone: styles.solid },
    { y: 110, tone: styles.quiet },
    { y: 136, tone: styles.solid },
    { y: 162, tone: styles.quiet },
    { y: 188, tone: styles.solid },
  ];
  return (
    <svg viewBox="0 0 100 160" className={styles.angle} aria-hidden="true">
      {bands.map(({ y, tone }) => (
        <polygon key={y} points={`-10,${y + 66} 110,${y - 6} 110,${y + 14} -10,${y + 86}`} className={tone} />
      ))}
    </svg>
  );
}
