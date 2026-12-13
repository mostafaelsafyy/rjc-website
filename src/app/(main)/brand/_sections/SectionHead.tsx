import { Heading } from '@/components/type/Heading';
import styles from './SectionHead.module.css';

export function SectionHead({ title, children }: { title: string; children?: string }) {
  return (
    <div className={styles.head}>
      <Heading size="headline" className={styles.title}>
        {title}
      </Heading>
      {children && <p className={styles.text}>{children}</p>}
    </div>
  );
}
