import Image from 'next/image';
import { Film } from '@/components/film/Film';
import { Grid } from '@/components/layout/Grid';
import { Screen } from '@/components/layout/Screen';
import { ButtonLink } from '@/components/links/Button';
import { Heading } from '@/components/type/Heading';
import { contact } from '@/content/contact';
import { opening } from '@/content/home';
import { opening as pictures } from '@/images';
import styles from './Opening.module.css';

/** Three separate blocks, until you see them from the right angle. Then they are one company. */
export function Opening() {
  return (
    <Screen bleed className={styles.opening}>
      <Grid className={styles.words}>
        <Heading as="h1" size="giant" className={styles.headline}>
          {opening.headline}
        </Heading>
        <p className={styles.lead} data-reveal="rise">
          {opening.lead}
        </p>
        <div className={styles.action} data-reveal="rise">
          <ButtonLink href="#contact">{contact.action}</ButtonLink>
        </div>
      </Grid>
      <div className={`${styles.picture} sinks`}>
        <Image src={pictures.start} alt="" preload sizes="100vw" className={styles.start} />
        <Image src={pictures.squareStart} alt="" preload sizes="100vw" className={styles.squareStart} />
        <Film name="main" loop={false} />
        <Image src={pictures.end} alt="" sizes="100vw" className={styles.end} />
        <Image src={pictures.squareEnd} alt="" sizes="100vw" className={styles.squareEnd} />
      </div>
    </Screen>
  );
}
