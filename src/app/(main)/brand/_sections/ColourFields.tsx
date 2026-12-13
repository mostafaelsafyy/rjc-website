'use client';

import { useEffect, useRef, useState } from 'react';
import { Heading } from '@/components/type/Heading';
import { colours } from '@/content/brand';
import styles from './ColourFields.module.css';

const COPIED_FOR = 1600;

/** The four colours in the share each one takes. Click one to copy its code. */
export function ColourFields() {
  const [copied, setCopied] = useState<string>();

  const timer = useRef<number>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy(hex: string) {
    const isCopied = await navigator.clipboard.writeText(hex).then(
      () => true,
      () => false,
    );
    clearTimeout(timer.current); // a second click starts the wait again
    timer.current = window.setTimeout(() => setCopied(undefined), COPIED_FOR);
    setCopied(isCopied ? hex : undefined);
  }

  return (
    <div className={styles.fields}>
      {colours.map(({ name, hex, rgb, use, theme }) => (
        <button key={hex} type="button" data-theme={theme} className={styles.field} onClick={() => copy(hex)}>
          <Heading as="p" size="title">
            {name}
          </Heading>
          <span className={styles.use}>{use}</span>
          <span className={styles.code}>
            <strong>{copied === hex ? 'Copied' : hex.toUpperCase()}</strong>
            RGB {rgb}
          </span>
        </button>
      ))}
      <p role="status" className="visually-hidden">
        {copied && `${copied} copied`}
      </p>
    </div>
  );
}
