import type { ReactNode } from 'react';
import { Grid } from '@/components/layout/Grid';
import { Heading } from '@/components/type/Heading';
import { typeSizes } from '@/content/brand';
import { approach } from '@/content/home';
import styles from './TypeSizes.module.css';

/** Real words from the site, each at its real size. */
const samples: Record<(typeof typeSizes)[number]['name'], ReactNode> = {
  Giant: (
    <Heading as="p" size="giant">
      Certainty.
    </Heading>
  ),
  Headline: (
    <Heading as="p" size="headline">
      A hub, not a marketplace
    </Heading>
  ),
  Title: (
    <Heading as="p" size="title">
      Health economic modelling support
    </Heading>
  ),
  Lead: <p className={styles.lead}>{approach[1]?.text}</p>,
  Text: <p className={styles.text}>{approach[2]?.text}</p>,
};

export function TypeSizes() {
  return (
    <Grid>
      {typeSizes.map(({ name, size, phone }) => (
        <div key={name} className={styles.size}>
          <div className={styles.spec}>
            <p className={styles.name}>{name}</p>
            <p>{size}</p>
            <p>{phone}</p>
          </div>
          <div className={styles.sample}>{samples[name]}</div>
        </div>
      ))}
    </Grid>
  );
}
