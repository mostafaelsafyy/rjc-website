import type { StaticImageData } from 'next/image';
import type { DepartmentId } from '@/content/departments';
import heor from './team/heor.jpg';
import heor1 from './team/heor-1.jpg';
import heor2 from './team/heor-2.jpg';
import heor3 from './team/heor-3.jpg';
import heor4 from './team/heor-4.jpg';
import heor5 from './team/heor-5.jpg';
import tech from './team/tech.jpg';
import tech1 from './team/tech-1.jpg';
import tech2 from './team/tech-2.jpg';
import tech3 from './team/tech-3.jpg';
import tech4 from './team/tech-4.jpg';
import tech5 from './team/tech-5.jpg';
import tech6 from './team/tech-6.jpg';
import tech7 from './team/tech-7.jpg';
import tech8 from './team/tech-8.jpg';
import marketing from './team/marketing.jpg';
import marketing1 from './team/marketing-1.jpg';
import marketing2 from './team/marketing-2.jpg';
import marketing3 from './team/marketing-3.jpg';
import marketing4 from './team/marketing-4.jpg';
import marketing5 from './team/marketing-5.jpg';

/**
 * A department's team as one object with a piece for every role, in the order of the list. `all` has every piece
 * in sand. In `pieces` one is raised and the rest are dimmed, the same way the logo names a department.
 */
export const teamPictures: Record<DepartmentId, { all: StaticImageData; pieces: StaticImageData[] }> = {
  heor: { all: heor, pieces: [heor1, heor2, heor3, heor4, heor5] },
  tech: { all: tech, pieces: [tech1, tech2, tech3, tech4, tech5, tech6, tech7, tech8] },
  marketing: { all: marketing, pieces: [marketing1, marketing2, marketing3, marketing4, marketing5] },
};
