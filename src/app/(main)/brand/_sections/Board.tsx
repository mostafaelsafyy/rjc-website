import { MARK_WIDTH } from '@/components/brand/markGeometry';
import { MarkPieces } from '@/components/brand/Mark';
import { Grid } from '@/components/layout/Grid';
import { Screen } from '@/components/layout/Screen';
import { Heading } from '@/components/type/Heading';
import styles from './Board.module.css';

/** Half the size of the drawn grid, in squares. It runs far past the logo so it fills any window. */
const REACH = { x: 90, y: 40 };

const steps = (reach: number) => Array.from({ length: 2 * reach + 1 }, (_, index) => index - reach);

const gridLines = [
  ...steps(REACH.x).map((x) => `M${x} ${-REACH.y}v${2 * REACH.y}`),
  ...steps(REACH.y).map((y) => `M${-REACH.x} ${y}h${2 * REACH.x}`),
].join('');

/** The logo alone, on the square grid it is drawn on. One unit of this drawing is one square. */
export function Board() {
  return (
    <Screen className={styles.screen}>
      <div className={styles.board}>
        <svg viewBox="-18 -15 36 30" role="img" aria-label="The RJ Cloud logo on its square grid">
          <path d={gridLines} className={styles.lines} />
          <g transform={`translate(-16 -13) scale(${32 / MARK_WIDTH})`} className={styles.mark}>
            <MarkPieces />
          </g>
        </svg>
      </div>
      <Grid className={styles.intro}>
        <Heading as="h1" size="headline" className={styles.title}>
          RJ Cloud brand
        </Heading>
        <p className={styles.text}>
          The logo is drawn on a square grid, 32 squares wide and 26 high. Every corner sits where two lines cross.
        </p>
      </Grid>
    </Screen>
  );
}
