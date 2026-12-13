'use client';

import Image from 'next/image';
import { useId, useState, type CSSProperties } from 'react';
import { ArrowIcon } from '@/components/icons/ArrowIcon';
import { PlusIcon } from '@/components/icons/PlusIcon';
import { Halves } from '@/components/layout/Halves';
import { SiteLink } from '@/components/links/SiteLink';
import { Heading } from '@/components/type/Heading';
import type { DepartmentId } from '@/content/departments';
import { serviceHref, type Service, type ServiceId } from '@/content/services';
import { servicePictures } from '@/images';
import styles from './ServiceBrowser.module.css';

type ServiceBrowserProps = {
  department: DepartmentId;
  services: Service[];
  title: string;
  titleHref?: string;
  /** The page's own title, above the first list. Its picture is loaded first */
  heading?: string;
};

/** A department's services as an accordion, beside a picture of the one that is open. */
export function ServiceBrowser({ department, services, title, titleHref, heading }: ServiceBrowserProps) {
  const id = useId();
  const [open, setOpen] = useState<ServiceId | undefined>(services[0]?.id);

  // The picture you see, and the one it arrives on top of.
  const [[shown, before], setPictures] = useState<[ServiceId | undefined, ServiceId | undefined]>([open, undefined]);

  const toggle = (service: ServiceId) => {
    const isClosing = service === open;
    setOpen(isClosing ? undefined : service);
    if (!isClosing && service !== shown) setPictures([service, shown]);
  };

  const picture = (
    <>
      <Heading size="giant" href={titleHref} className={styles.title}>
        {title}
      </Heading>
      <div className={styles.pictures} data-reveal="picture">
        {services.map((service, index) => (
          <Image
            key={service.id}
            preload={Boolean(heading) && index === 0}
            src={servicePictures[service.id]}
            alt=""
            sizes="(width < 1000px) 1px, 50vw"
            data-layer={service.id === shown ? 'shown' : service.id === before ? 'before' : undefined}
            className={service.id === shown ? 'arrives' : undefined}
          />
        ))}
      </div>
    </>
  );

  return (
    <div className={styles.browser}>
      {heading && (
        <Heading as="h1" size="headline" className={styles.heading}>
          {heading}
        </Heading>
      )}
      <Halves picture={picture} theme={department}>
        <ul className={styles.services}>
          {services.map((service, index) => {
            const isOpen = service.id === open;
            return (
              <li
                key={service.id}
                className={`${styles.service} ruled`}
                data-open={isOpen}
                data-reveal="rule"
                style={{ '--i': index } as CSSProperties}
              >
                <h3>
                  <button
                    type="button"
                    className={styles.toggle}
                    aria-expanded={isOpen}
                    aria-controls={`${id}-${service.id}`}
                    onClick={() => toggle(service.id)}
                  >
                    <span>{service.name}</span>
                    <PlusIcon open={isOpen} className={styles.plus} />
                  </button>
                </h3>
                <div id={`${id}-${service.id}`} className={styles.panel} inert={!isOpen}>
                  <div className={styles.inner}>
                    <Image
                      src={servicePictures[service.id]}
                      alt=""
                      data-theme={department}
                      sizes="(width < 1000px) 100vw, 1px"
                      className={styles.small}
                    />
                    <p className={styles.description}>{service.description}</p>
                    <ul className={styles.includes}>
                      {service.includes.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <SiteLink href={serviceHref(service)} className={styles.more}>
                      See this service
                      <span className="visually-hidden">: {service.name}</span>
                      <ArrowIcon className={styles.arrow} />
                    </SiteLink>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </Halves>
    </div>
  );
}
