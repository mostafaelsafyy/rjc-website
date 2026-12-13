'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Grid } from '@/components/layout/Grid';
import { Heading } from '@/components/type/Heading';
import { shapes } from '@/content/brand';
import { filmStills } from '@/images';
import { SectionHead } from './SectionHead';
import styles from './Shapes.module.css';

export function Shapes() {
  return (
    <Grid className={styles.shapes}>
      <SectionHead title="One shape each">
        Every picture is taken from the one angle where the logo’s diagonals appear. Point at a picture to see how that
        department moves.
      </SectionHead>
      {shapes.map((shape) => (
        <Shape key={shape.department} {...shape} />
      ))}
    </Grid>
  );
}

function Shape({ department, name, text }: (typeof shapes)[number]) {
  const [plays, setPlays] = useState(0);

  return (
    <div className={styles.shape} onPointerEnter={() => setPlays(plays + 1)}>
      <div data-theme={department} className={styles.picture} data-reveal="picture">
        <Image key={plays} src={filmStills[department]} alt="" sizes="(width < 760px) 100vw, 33vw" className="arrives" />
      </div>
      <Heading as="h3" size="title">
        {name}
      </Heading>
      <p className={styles.text}>{text}</p>
    </div>
  );
}
