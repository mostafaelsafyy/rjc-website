import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Film } from '@/components/film/Film';
import { Grid } from '@/components/layout/Grid';
import { Screen } from '@/components/layout/Screen';
import { ButtonLink } from '@/components/links/Button';
import { ServiceBrowser } from '@/components/services/ServiceBrowser';
import { Team } from '@/components/team/Team';
import { Heading } from '@/components/type/Heading';
import { WorkedWith } from '@/components/WorkedWith';
import { contact } from '@/content/contact';
import { getDepartment, isDepartmentId } from '@/content/departments';
import { servicesIn } from '@/content/services';
import { filmStills } from '@/images';
import styles from './page.module.css';

export async function generateMetadata({ params }: PageProps<'/[department]'>): Promise<Metadata> {
  const { department: id } = await params;
  if (!isDepartmentId(id)) return {};

  const { name, description } = getDepartment(id);
  return { title: name, description, alternates: { canonical: `/${id}` } };
}

export default async function DepartmentPage({ params }: PageProps<'/[department]'>) {
  const { department: id } = await params;
  if (!isDepartmentId(id)) notFound();

  const { name, description, team } = getDepartment(id);

  return (
    <>
      <Screen bleed className={styles.opening}>
        <Grid className={styles.words}>
          <Heading as="h1" size="name" className={styles.name}>
            {name}
          </Heading>
          <div className={styles.text} data-reveal="rise">
            <p>{description}</p>
            <ButtonLink href="#contact">{contact.action}</ButtonLink>
          </div>
        </Grid>
        <div className={`${styles.picture} sinks`}>
          <div className="arrives">
            <Image src={filmStills[id]} alt="" preload sizes="(width < 760px) 178vw, 100vw" />
            <Film name={id} pausable />
          </div>
        </div>
      </Screen>

      <Screen bleed>
        <ServiceBrowser department={id} services={servicesIn(id)} title="Services" />
      </Screen>

      <Screen bleed aria-labelledby="team" className={styles.team}>
        <Team department={id} roles={team} />
        <WorkedWith />
      </Screen>
    </>
  );
}
