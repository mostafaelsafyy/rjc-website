import { Mark } from '@/components/brand/Mark';
import { Grid } from '@/components/layout/Grid';
import { SiteLink } from '@/components/links/SiteLink';
import { pages } from '@/content/brand';
import { SectionHead } from './SectionHead';
import styles from './ColourPages.module.css';

export function ColourPages() {
  return (
    <Grid className={styles.pages}>
      <SectionHead title="Four colours">
        The main pages are sand. Enter a department and the whole page becomes that department’s colour. Click a colour
        on the next screen to copy its code.
      </SectionHead>
      {pages.map(({ name, colour, href, theme }) => (
        <SiteLink key={name} href={href} className={styles.page}>
          <div data-theme={theme} className={styles.preview}>
            <Mark lit={theme === 'main' ? undefined : theme} />
          </div>
          <p className={styles.name}>{name}</p>
          <p>{colour}</p>
        </SiteLink>
      ))}
    </Grid>
  );
}
