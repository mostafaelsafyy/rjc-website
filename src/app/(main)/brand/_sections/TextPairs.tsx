import { Grid } from '@/components/layout/Grid';
import { textPairs } from '@/content/brand';
import { contrast } from '@/lib/contrast';
import styles from './TextPairs.module.css';

/** Which text goes on which colour, and the two pairs to avoid. */
export function TextPairs() {
  return (
    <Grid className={styles.pairs}>
      {textPairs.map(({ name, text, background, note, avoid }) => (
        <div key={name} className={styles.pair}>
          <p aria-hidden="true" className={avoid ? styles.avoid : styles.sample} style={{ color: text, background }}>
            Aa
          </p>
          <p className={styles.name}>{name}</p>
          <p>{avoid ? note : [`Contrast ${contrast(text, background)} to 1`, note].filter(Boolean).join(', ')}</p>
        </div>
      ))}
    </Grid>
  );
}
