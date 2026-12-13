import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { CSSProperties } from 'react';
import { JsonLd } from '@/components/JsonLd';
import { Grid } from '@/components/layout/Grid';
import { Screen } from '@/components/layout/Screen';
import { ButtonLink } from '@/components/links/Button';
import { SiteLink } from '@/components/links/SiteLink';
import { ConnectedServices } from '@/components/services/ConnectedServices';
import { LiveTool } from '@/components/services/LiveTool';
import { Heading } from '@/components/type/Heading';
import { contact } from '@/content/contact';
import { getDepartment, isDepartmentId } from '@/content/departments';
import { connectedServices, findService, serviceHref, servicesIn } from '@/content/services';
import { site } from '@/content/site';
import { servicePictures } from '@/images';
import styles from './page.module.css';

type Props = PageProps<'/[department]/[service]'>;

export function generateStaticParams({ params }: { params: { department: string } }) {
  return isDepartmentId(params.department)
    ? servicesIn(params.department).map(({ slug }) => ({ service: slug }))
    : [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { department, service: slug } = await params;
  const service = findService(department, slug);
  if (!service) return {};

  return {
    title: service.name,
    description: service.description,
    alternates: { canonical: serviceHref(service) },
  };
}

export default async function ServicePage({ params }: Props) {
  const { department, service: slug } = await params;
  const service = findService(department, slug);
  if (!service) notFound();

  return (
    <>
      <JsonLd
        data={{
          '@type': 'Service',
          name: service.name,
          description: service.description,
          url: site.url + serviceHref(service),
          provider: { '@type': 'Organization', name: site.name, url: site.url },
        }}
      />
      <Screen bleed>
        <div className={styles.opening}>
          <div className={styles.words}>
            <SiteLink href={`/${service.department}`} className={styles.back}>
              {getDepartment(service.department).name}
            </SiteLink>
            <Heading as="h1" size="giant" className={styles.name}>
              {service.name}
            </Heading>
            <div className={styles.text} data-reveal="rise">
              <p>{service.description}</p>
              <ButtonLink href="#contact">{contact.action}</ButtonLink>
            </div>
          </div>
          <div className={`${styles.picture} sinks`}>
            <Image
              src={servicePictures[service.id]}
              alt=""
              preload
              sizes="(width < 1000px) 100vw, 50vw"
              className="arrives"
            />
          </div>
        </div>
      </Screen>

      <Screen>
        <Grid className={styles.details}>
          <div className={styles.includes}>
            <Heading size="headline">Includes</Heading>
            <ul>
              {service.includes.map((item, index) => (
                <li key={item} className="ruled" data-reveal="rule" style={{ '--i': index } as CSSProperties}>
                  <p>{item}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.connected}>
            <Heading size="headline">Connected services</Heading>
            <ConnectedServices services={connectedServices(service)} />
          </div>
        </Grid>
        {service.tool && <LiveTool {...service.tool} />}
      </Screen>
    </>
  );
}
