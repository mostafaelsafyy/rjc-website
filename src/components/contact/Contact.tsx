import Image from 'next/image';
import { Grid } from '@/components/layout/Grid';
import { Screen } from '@/components/layout/Screen';
import { Heading } from '@/components/type/Heading';
import { contact } from '@/content/contact';
import { site } from '@/content/site';
import { contactPictures } from '@/images';
import type { Theme } from '@/lib/theme';
import { ContactForm } from './ContactForm';
import styles from './Contact.module.css';

/** The last thing on every page, in that page's colour. One backlog item, waiting on the floor. */
export function Contact({ theme }: { theme: Theme }) {
  return (
    <Screen bleed id="contact" aria-labelledby="contact-title" className={styles.screen}>
      <Grid className={styles.contact}>
        <Heading id="contact-title" size="giant" className={styles.title}>
          {contact.title}
        </Heading>
        <div className={styles.direct} data-reveal="rise">
          <p>{contact.promise}</p>
          <p>{contact.terms}</p>
        </div>
        <div className={styles.form} data-reveal="rise">
          <ContactForm />
        </div>
        <a href={`mailto:${site.email}`} className={styles.email}>
          {site.email}
        </a>
      </Grid>
      <div className={styles.picture}>
        <Image src={contactPictures[theme]} alt="" sizes="100vw" />
      </div>
    </Screen>
  );
}
