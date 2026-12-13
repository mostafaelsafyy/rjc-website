import type { Metadata } from 'next';
import Image from 'next/image';
import { Grid } from '@/components/layout/Grid';
import { Page } from '@/components/layout/Page';
import { Screen } from '@/components/layout/Screen';
import { ButtonLink } from '@/components/links/Button';
import { Heading } from '@/components/type/Heading';
import { opening } from '@/images';
import styles from './not-found.module.css';

export const metadata: Metadata = { title: 'Page not found' };

/** The logo from the wrong angle: the three blocks are there, but they do not line up. */
export default function NotFound() {
  return (
    <Page>
      <Screen bleed>
        <Grid className={styles.message}>
          <Heading as="h1" size="giant">
            {['This page', 'is not here.']}
          </Heading>
          <p data-reveal="rise">The link may be old, or the page has moved.</p>
          <div data-reveal="rise">
            <ButtonLink href="/">Back to home</ButtonLink>
          </div>
        </Grid>
        <div className={styles.picture}>
          <Image src={opening.start} alt="" preload sizes="100vw" />
        </div>
      </Screen>
    </Page>
  );
}
