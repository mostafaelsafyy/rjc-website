import type { Metadata } from 'next';
import { Grid } from '@/components/layout/Grid';
import { Screen } from '@/components/layout/Screen';
import { Heading } from '@/components/type/Heading';
import { privacy } from '@/content/privacy';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Privacy',
  description: privacy.description,
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <Screen>
      <Grid as="article" className={styles.notice}>
        <Heading as="h1" size="giant" className={styles.title}>
          {privacy.title}
        </Heading>
        <p className={styles.lead}>{privacy.lead}</p>
        {privacy.sections.map(({ title, text }) => (
          <section key={title} className={styles.section}>
            <Heading size="title">{title}</Heading>
            <p>{text}</p>
          </section>
        ))}
        <p className={styles.updated}>{privacy.updated}</p>
      </Grid>
    </Screen>
  );
}
