import { ImageResponse } from 'next/og';
import { MARK_HEIGHT, MARK_WIDTH, markPieces } from '@/components/brand/markGeometry';
import { departmentIds, type DepartmentId } from '@/content/departments';
import { pageColour, palette, type Theme } from './theme';

export const shareImageSize = { width: 1200, height: 630 };

/** The picture shown when a page is shared: the whole logo on that page's colour. */
export const shareImage = (theme: Theme) =>
  new ImageResponse(<LogoOnColour theme={theme} markWidth={560} />, shareImageSize);

/** Image responses cannot read the stylesheet, so the colour rule is repeated here with plain values. */
export function LogoOnColour({ theme, markWidth }: { theme: Theme; markWidth: number }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        height: '100%',
        background: pageColour[theme],
      }}
    >
      <svg
        viewBox={`0 0 ${MARK_WIDTH} ${MARK_HEIGHT}`}
        width={markWidth}
        height={(markWidth * MARK_HEIGHT) / MARK_WIDTH}
      >
        {departmentIds.map((id) => (
          <path key={id} d={markPieces[id].path} {...pieceFill(theme, id)} />
        ))}
      </svg>
    </div>
  );
}

function pieceFill(theme: Theme, piece: DepartmentId) {
  if (theme === 'main') return { fill: pageColour[piece] };
  return { fill: palette.sand, fillOpacity: piece === theme ? 1 : 0.22 };
}
