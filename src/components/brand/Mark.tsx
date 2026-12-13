import { departmentIds, type DepartmentId } from '@/content/departments';
import { MARK_HEIGHT, MARK_WIDTH, markPieces } from './markGeometry';
import styles from './Mark.module.css';

type MarkProps = {
  /** Names a department: its piece stays solid and the other two are dimmed. */
  lit?: DepartmentId;
  className?: string;
};

/** The symbol. It always shows all three pieces and takes its colours from the page. */
export function Mark({ lit, className }: MarkProps) {
  return (
    <svg viewBox={`0 0 ${MARK_WIDTH} ${MARK_HEIGHT}`} className={className} aria-hidden="true">
      <MarkPieces lit={lit} />
    </svg>
  );
}

export function MarkPieces({ lit }: Pick<MarkProps, 'lit'>) {
  return departmentIds.map((id) => <MarkPiece key={id} id={id} dimmed={lit !== undefined && lit !== id} />);
}

export function MarkPiece({ id, dimmed = false }: { id: DepartmentId; dimmed?: boolean }) {
  return (
    <path d={markPieces[id].path} data-piece={id} className={`${styles[id]} ${dimmed ? styles.dimmed : ''}`} />
  );
}
