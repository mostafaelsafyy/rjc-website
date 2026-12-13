import { ArrowIcon } from '@/components/icons/ArrowIcon';
import { Grid } from '@/components/layout/Grid';
import { Heading } from '@/components/type/Heading';
import type { Service } from '@/content/services';
import styles from './LiveTool.module.css';

/** A demo hosted elsewhere, so it opens in a new tab. */
export function LiveTool({ label, href }: NonNullable<Service['tool']>) {
  return (
    <Grid>
      <a href={href} target="_blank" rel="noopener" className={styles.link}>
        <span className={styles.label}>Live tool</span>
        <Heading as="p" size="title">
          {label}
        </Heading>
        <ArrowIcon out className={styles.arrow} />
        <span className="visually-hidden">, opens in a new tab</span>
      </a>
    </Grid>
  );
}
