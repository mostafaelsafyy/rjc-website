import type { CSSProperties } from 'react';
import { SiteLink } from '@/components/links/SiteLink';
import { opticalMargin } from './opticalMargin';
import styles from './Heading.module.css';

type HeadingProps = {
  as?: 'h1' | 'h2' | 'h3' | 'p';
  size: 'name' | 'giant' | 'headline' | 'title';
  /** An array sets one line per entry. */
  children: string | string[];
  href?: string;
  id?: string;
  className?: string;
};

/** Big headings rise into place word by word. Titles, the smallest size, are simply there. */
export function Heading({ as: Tag = 'h2', size, children, href, id, className = '' }: HeadingProps) {
  const lines = [children].flat();
  const rises = size !== 'title';
  const wordsBefore = (index: number) => lines.slice(0, index).join(' ').split(' ').filter(Boolean).length;

  const text = lines.map((line, index) => (
    <span key={line} className={styles.line} style={opticalMargin(line)}>
      {rises ? <Words text={line} from={wordsBefore(index)} /> : line}
      {index < lines.length - 1 && ' '}
    </span>
  ));

  return (
    <Tag id={id} className={`${styles.heading} ${styles[size]} ${className}`} data-reveal={rises ? 'words' : undefined}>
      {href ? (
        <SiteLink href={href} className={styles.link}>
          {text}
        </SiteLink>
      ) : (
        text
      )}
    </Tag>
  );
}

function Words({ text, from }: { text: string; from: number }) {
  return text.split(' ').map((word, index) => (
    <span key={index}>
      {index > 0 && ' '}
      <span className="word" style={{ '--word': from + index } as CSSProperties}>
        <span>{word}</span>
      </span>
    </span>
  ));
}
