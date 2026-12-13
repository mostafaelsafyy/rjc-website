import Image from 'next/image';
import { Logo, LOGO_WIDTH, LogoShapes } from '@/components/brand/Logo';
import { Mark } from '@/components/brand/Mark';
import { MARK_HEIGHT } from '@/components/brand/markGeometry';
import { Grid } from '@/components/layout/Grid';
import { departmentIds, getDepartment, type DepartmentId } from '@/content/departments';
import { SectionHead } from './SectionHead';
import styles from './LogoUse.module.css';

const piecePosition: Record<DepartmentId, string> = {
  heor: 'Left piece',
  tech: 'Bottom piece',
  marketing: 'Right piece',
};

export function LogoUse() {
  return (
    <Grid className={styles.logo}>
      <SectionHead title="The logo">
        Keep clear space around it equal to the height of the letter R. On sand it has its three colours. On a
        department colour it is all sand.
      </SectionHead>

      <div className={styles.clearSpace}>
        <ClearSpace />
      </div>
      <div className={styles.onColour}>
        {departmentIds.map((id) => (
          <div key={id} data-theme={id}>
            <Logo />
          </div>
        ))}
      </div>

      {departmentIds.map((id) => (
        <div key={id} className={styles.example}>
          <div className={styles.marks}>
            <Mark lit={id} />
          </div>
          <p className={styles.name}>{getDepartment(id).name}</p>
          <p>{piecePosition[id]}</p>
        </div>
      ))}
      <div className={styles.example}>
        <div className={styles.marks}>
          <Image src="/brand/rjc-app-icon.svg" alt="" width={88} height={88} />
          <Image src="/brand/rjc-symbol-small.svg" alt="" width={39} height={32} />
          <Image src="/brand/rjc-symbol-small.svg" alt="" width={20} height={16} />
        </div>
        <p className={styles.name}>App icon and small sizes</p>
        <p>Below 32 px the gaps get wider</p>
      </div>
    </Grid>
  );
}

/** Height of the capital R in logo units. */
const R = 31.177;

/** The logo inside its clear space, drawn from the real measurements. */
function ClearSpace() {
  const middleX = (LOGO_WIDTH - R) / 2;
  const middleY = (MARK_HEIGHT - R) / 2;
  const squares: [x: number, y: number][] = [
    [-R, middleY],
    [LOGO_WIDTH, middleY],
    [middleX, -R],
    [middleX, MARK_HEIGHT],
  ];

  return (
    <svg
      viewBox={`${-R} ${-R} ${LOGO_WIDTH + 2 * R} ${MARK_HEIGHT + 2 * R}`}
      role="img"
      aria-label="RJ Cloud logo with clear space the height of the letter R on every side"
    >
      <rect x={-R} y={-R} width={LOGO_WIDTH + 2 * R} height={MARK_HEIGHT + 2 * R} className={styles.space} />
      <rect width={LOGO_WIDTH} height={MARK_HEIGHT} className={styles.logoArea} />
      {squares.map(([x, y]) => (
        <text key={`${x} ${y}`} x={x + R / 2} y={y + R} className={styles.measure}>
          R
        </text>
      ))}
      <LogoShapes />
    </svg>
  );
}
