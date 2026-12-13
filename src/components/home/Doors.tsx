'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Film } from '@/components/film/Film';
import { ArrowIcon } from '@/components/icons/ArrowIcon';
import { Screen } from '@/components/layout/Screen';
import { SiteLink } from '@/components/links/SiteLink';
import { Heading } from '@/components/type/Heading';
import { departments, type DepartmentId } from '@/content/departments';
import { filmStills } from '@/images';
import styles from './Doors.module.css';

/** The way in: three doors, each already in its own colour. The one you point at opens wider and starts to move. */
export function Doors() {
  const [active, setActive] = useState<DepartmentId>();

  return (
    <Screen bleed id="departments" aria-label="Departments">
      <div className={styles.doors}>
        {departments.map(({ id, name, description }) => (
          <SiteLink
            key={id}
            href={`/${id}`}
            data-theme={id}
            data-door={id}
            className={styles.door}
            onPointerEnter={() => setActive(id)}
            onPointerLeave={() => setActive(undefined)}
            onFocus={() => setActive(id)}
            onBlur={() => setActive(undefined)}
          >
            <div className={styles.picture} data-reveal="picture">
              <div className="arrives">
                <Image src={filmStills[id]} alt="" sizes="(width < 1000px) 240vw, 100vw" />
                <Film name={id} isPointedAt={active === id} />
              </div>
            </div>
            <div className={styles.words}>
              <Heading size="giant" className={styles.name}>
                {name}
              </Heading>
              <p>{description}</p>
            </div>
            <ArrowIcon className={styles.arrow} />
          </SiteLink>
        ))}
      </div>
    </Screen>
  );
}
