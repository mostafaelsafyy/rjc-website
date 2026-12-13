import { SiteLink } from '@/components/links/SiteLink';
import { site } from '@/content/site';
import { Grid } from './Grid';
import styles from './Footer.module.css';

const links = [
  { href: '/#approach', label: 'Approach' },
  { href: '/#departments', label: 'Departments' },
  { href: '/services', label: 'Services' },
  { href: '/brand', label: 'Brand' },
  { href: '/privacy', label: 'Privacy' },
];

export function Footer() {
  return (
    <Grid as="footer" className={styles.footer}>
      <div className={styles.name}>
        <p>{site.tagline}</p>
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
      <div className={styles.where}>
        <p className={styles.label}>Where we work</p>
        <p>{site.whereWeWork}</p>
      </div>
      <ul className={styles.links}>
        {links.map(({ href, label }) => (
          <li key={href}>
            <SiteLink href={href}>{label}</SiteLink>
          </li>
        ))}
      </ul>
    </Grid>
  );
}
