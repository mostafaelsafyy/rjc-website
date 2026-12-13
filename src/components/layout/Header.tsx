'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Logo } from '@/components/brand/Logo';
import { PlusIcon } from '@/components/icons/PlusIcon';
import { SiteLink } from '@/components/links/SiteLink';
import { contact } from '@/content/contact';
import { departments } from '@/content/departments';
import { site } from '@/content/site';
import { Grid } from './Grid';
import styles from './Header.module.css';

const links = [...departments.map(({ id, name }) => ({ id, href: `/${id}`, name })), { href: '/services', name: 'Services' }];

/** Logo on the first column, pages on the seventh, the call on the last. On a phone the pages sit behind a plus. */
export function Header() {
  const pathname = usePathname();

  // Remembers the page the menu was opened on, so going to another page closes it.
  const [openedOn, setOpenedOn] = useState<string>();
  const isOpen = openedOn === pathname;
  const close = () => setOpenedOn(undefined);
  const toggle = useRef<HTMLButtonElement>(null);

  // While the menu is open the page behind it is out of reach, so every way out has to close it.
  useEffect(() => {
    if (!isOpen) return;
    const behind = document.querySelectorAll<HTMLElement>('main, footer');
    const hasNoMenu = window.matchMedia('(width >= 760px)'); // a phone on its side shows the whole header
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      close();
      toggle.current?.focus();
    };

    behind.forEach((element) => (element.inert = true));
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    hasNoMenu.addEventListener('change', close);
    return () => {
      close(); // also when Back closed it, or it would open again on the way forward
      behind.forEach((element) => (element.inert = false));
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      hasNoMenu.removeEventListener('change', close);
    };
  }, [isOpen]);

  return (
    <header className={styles.bar} data-open={isOpen}>
      <Grid className={styles.header}>
        <SiteLink href="/" className={styles.logo} aria-label={`${site.name} home`} onClick={close}>
          <Logo />
        </SiteLink>

        <button
          ref={toggle}
          type="button"
          className={styles.toggle}
          aria-expanded={isOpen}
          aria-controls="menu"
          onClick={() => setOpenedOn(isOpen ? undefined : pathname)}
        >
          Menu
          <PlusIcon open={isOpen} className={styles.plus} />
        </button>

        <nav id="menu" className={styles.nav} aria-label="Main">
          {links.map(({ href, name, ...link }) => {
            const isInside = pathname.startsWith(`${href}/`);
            return (
              <SiteLink
                key={href}
                href={href}
                className={styles.link}
                aria-current={pathname === href ? 'page' : isInside || undefined}
                onClick={close}
              >
                {'id' in link && <i data-colour={link.id} className={styles.swatch} />}
                {name}
              </SiteLink>
            );
          })}
          <SiteLink href="#contact" className={styles.call} onClick={close}>
            {contact.action}
          </SiteLink>
        </nav>
      </Grid>
    </header>
  );
}
