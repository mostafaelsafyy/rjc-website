import { Grid } from '@/components/layout/Grid';
import { Heading } from '@/components/type/Heading';
import { site } from '@/content/site';
import styles from './WorkedWith.module.css';

/** The clients, as a strip along the bottom of a screen. */
export function WorkedWith() {
  return (
    <Grid>
      <div className={`${styles.strip} ruled`} data-reveal="rule">
        <h2 className={styles.label}>Worked with</h2>
        <ul className={styles.names}>
          {site.workedWith.map((name) => (
            <li key={name}>
              <Heading as="p" size="title">
                {name}
              </Heading>
            </li>
          ))}
        </ul>
      </div>
    </Grid>
  );
}
