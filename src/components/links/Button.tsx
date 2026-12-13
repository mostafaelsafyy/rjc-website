import type { ComponentPropsWithoutRef } from 'react';
import { ArrowIcon } from '@/components/icons/ArrowIcon';
import { SiteLink } from './SiteLink';
import styles from './links.module.css';

export function ButtonLink({ href, children }: { href: string; children: string }) {
  return (
    <SiteLink href={href} className={styles.button}>
      {children}
      <ArrowIcon className={styles.arrow} />
    </SiteLink>
  );
}

export function SubmitButton({
  children,
  ...props
}: Omit<ComponentPropsWithoutRef<'button'>, 'type' | 'className'>) {
  return (
    <button type="submit" className={styles.button} {...props}>
      {children}
      <ArrowIcon className={styles.arrow} />
    </button>
  );
}
