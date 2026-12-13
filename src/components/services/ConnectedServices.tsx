import Image from 'next/image';
import { Heading } from '@/components/type/Heading';
import { getDepartment } from '@/content/departments';
import { serviceHref, type Service } from '@/content/services';
import { servicePictures } from '@/images';
import styles from './ConnectedServices.module.css';

/** The services this one hands over to, each in the colour of its own department. */
export function ConnectedServices({ services }: { services: Service[] }) {
  return (
    <ul className={styles.list}>
      {services.map((service) => (
        <li key={service.id} className={styles.service}>
          <div className={styles.picture} data-theme={service.department} data-reveal="picture">
            <div className="arrives">
              <Image src={servicePictures[service.id]} alt="" sizes="(width < 760px) 100vw, 25vw" />
            </div>
          </div>
          <p className={styles.department}>{getDepartment(service.department).name}</p>
          <Heading as="h3" size="title" href={serviceHref(service)} className={styles.name}>
            {service.name}
          </Heading>
        </li>
      ))}
    </ul>
  );
}
