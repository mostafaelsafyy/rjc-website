/** In the order they are read out everywhere: HEOR, Tech, Marketing. */
export const departmentIds = ['heor', 'tech', 'marketing'] as const;

export type DepartmentId = (typeof departmentIds)[number];

export type Department = {
  id: DepartmentId;
  name: string;
  description: string;
  team: string[];
};

const content: Record<DepartmentId, Omit<Department, 'id'>> = {
  heor: {
    name: 'HEOR',
    description:
      'Extra capacity for HEOR consultancies: peak seasons and demand from our solutions. Overflow projects taken in your name, under your lead.',
    team: ['HEOR consultant', 'Health economist', 'Literature analyst', 'Medical writer', 'Data analyst'],
  },
  tech: {
    name: 'Tech',
    description: 'Platforms, webapps, websites, models, calculators, and custom-made solutions.',
    team: [
      'Full-stack developer',
      'Backend developer',
      'Frontend developer',
      'UI/UX designer',
      'QA / tester',
      'DevOps',
      'Security specialist',
      'AI engineer',
    ],
  },
  marketing: {
    name: 'Marketing',
    description: 'Digital marketing, workshops, ads, content and video for specialist audiences.',
    team: ['Marketing strategist', 'Content writer', 'Video editor', 'Ads specialist', 'Brand designer'],
  },
};

export const departments: Department[] = departmentIds.map((id) => ({ id, ...content[id] }));

export const getDepartment = (id: DepartmentId): Department => ({ id, ...content[id] });

export const isDepartmentId = (value: string | undefined): value is DepartmentId =>
  departmentIds.some((id) => id === value);
