import styles from './PlusIcon.module.css';

/** A plus that turns into a minus. The site's one sign for "there is more here". */
export function PlusIcon({ open = false, className = '' }: { open?: boolean; className?: string }) {
  return <span aria-hidden="true" data-open={open} className={`${styles.plus} ${className}`} />;
}
