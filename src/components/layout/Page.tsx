import type { ReactNode } from 'react';
import { Contact } from '@/components/contact/Contact';
import { SiteLink } from '@/components/links/SiteLink';
import { Loader } from '@/components/loader/Loader';
import type { Theme } from '@/lib/theme';
import { Footer } from './Footer';
import { Header } from './Header';
import styles from './Page.module.css';

/** The frame around every page. Its theme is the colour rule: sand, or the department you are in. */
export function Page({ theme = 'main', children }: { theme?: Theme; children: ReactNode }) {
  return (
    <div id="page" data-theme={theme}>
      <SiteLink href="#main" className={styles.skip}>
        Skip to content
      </SiteLink>
      <Header />
      <main id="main">
        {children}
        <Contact theme={theme} />
      </main>
      <Footer />
      <Loader />
    </div>
  );
}
