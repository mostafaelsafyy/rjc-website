import Image from 'next/image';
import type { CSSProperties } from 'react';
import { Grid } from '@/components/layout/Grid';
import { Heading } from '@/components/type/Heading';
import { approach } from '@/content/home';
import { hub } from '@/images';
import styles from './Approach.module.css';

/** One big statement beside its picture, three shapes that work as one machine, and the two that follow from it. */
export function Approach() {
  return (
    <Grid className={styles.approach}>
      {approach.map(({ label, title, text }, index) => (
        <div
          key={label}
          className={`${styles.statement} ruled`}
          data-reveal="rule"
          style={{ '--i': index } as CSSProperties}
        >
          <Heading size={index === 0 ? 'giant' : 'headline'} className={styles.title}>
            {title}
          </Heading>
          <div className={styles.text}>
            <p className={styles.label}>{label}</p>
            <p>{text}</p>
          </div>
        </div>
      ))}
      <div className={styles.picture} data-reveal="picture">
        <Image src={hub} alt="" sizes="(width < 1000px) 100vw, 50vw" className="arrives" />
      </div>
    </Grid>
  );
}
