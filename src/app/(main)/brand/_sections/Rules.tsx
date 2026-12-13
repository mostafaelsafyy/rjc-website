import type { ReactNode } from 'react';
import { Grid } from '@/components/layout/Grid';
import { Heading } from '@/components/type/Heading';
import { always, files, never } from '@/content/brand';
import styles from './Rules.module.css';

export function Rules() {
  return (
    <Grid className={styles.rules}>
      <Column title="Always" items={always} />
      <Column title="Never" items={never} />
      <Column
        title="Files"
        items={files.map(({ name, file }) => (
          <a key={file} href={`/brand/${file}`} download className={styles.file}>
            <span>{name}</span>
            <span>{file.split('.').pop()?.toUpperCase()}</span>
          </a>
        ))}
      />
    </Grid>
  );
}

function Column({ title, items }: { title: string; items: ReactNode[] }) {
  return (
    <div className={styles.column}>
      <Heading size="headline">{title}</Heading>
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
