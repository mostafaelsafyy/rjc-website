import { Grid } from '@/components/layout/Grid';
import { Heading } from '@/components/type/Heading';
import { SectionHead } from './SectionHead';
import styles from './Typefaces.module.css';

const alphabet = ['ABCDEFGHIJKLM', 'NOPQRSTUVWXYZ', 'abcdefghijklmn', 'opqrstuvwxyz', '0123456789&?!'];

export function Typefaces() {
  return (
    <Grid className={styles.type}>
      <SectionHead title="Two weights">
        Bold for headlines, regular for reading. Nothing in between. The bigger the type, the tighter the letters.
      </SectionHead>

      <div aria-hidden="true" className={styles.alphabet}>
        <Heading as="p" size="giant">
          {alphabet}
        </Heading>
      </div>

      <div className={styles.faces}>
        <div>
          <Heading as="h3" size="title">
            Inter Tight Bold
          </Heading>
          <p>The logo name, headlines, service names and buttons. Always aligned left, with lines set close together.</p>
        </div>
        <div>
          <h3 className={styles.regular}>Inter Regular</h3>
          <p>
            Paragraphs, lists, tables and captions. Inter Bold picks out a label inside text. Numbers in tables line
            up in columns.
          </p>
        </div>
      </div>
    </Grid>
  );
}
