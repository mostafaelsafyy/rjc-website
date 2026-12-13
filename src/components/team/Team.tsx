'use client';

import Image from 'next/image';
import { useState, type CSSProperties } from 'react';
import { Halves } from '@/components/layout/Halves';
import { Heading } from '@/components/type/Heading';
import type { DepartmentId } from '@/content/departments';
import { teamPictures } from '@/images/team';
import styles from './Team.module.css';

/** The team as one machine with a piece for every role. Point at a role and its piece comes up. */
export function Team({ department, roles }: { department: DepartmentId; roles: string[] }) {
  const [active, setActive] = useState<number>();
  const { all, pieces } = teamPictures[department];
  const order = (index: number) => ({ '--i': index }) as CSSProperties;

  const picture = (
    <>
      <Heading id="team" size="giant" className={styles.title}>
        The team
      </Heading>
      <div className={styles.machine} data-reveal="picture">
        <div className="arrives">
          <Image src={all} alt="" sizes="(width < 1000px) 100vw, 50vw" />
          {pieces.map((piece, index) => (
            <Image
              key={piece.src}
              src={piece}
              alt=""
              sizes="50vw"
              className={styles.piece}
              data-active={index === active}
              style={order(index)}
            />
          ))}
        </div>
      </div>
    </>
  );

  return (
    <Halves picture={picture}>
      <ul className={styles.roles} onPointerLeave={() => setActive(undefined)}>
        {roles.map((role, index) => (
          <li
            key={role}
            className={`${styles.role} ruled`}
            data-reveal="rule"
            data-active={index === active}
            style={order(index)}
            onPointerEnter={() => setActive(index)}
          >
            <span className={styles.name}>{role}</span>
          </li>
        ))}
      </ul>
    </Halves>
  );
}
