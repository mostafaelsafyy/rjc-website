import type { DepartmentId } from './departments';

/** Every service, in the order it is listed. Connections are checked against this list at compile time. */
const serviceIds = [
  'heor-modelling',
  'heor-research',
  'heor-journals',
  'heor-literature',
  'heor-interviews',
  'tech-models',
  'tech-apps',
  'tech-widgets',
  'tech-platforms',
  'tech-websites',
  'marketing-strategy',
  'marketing-social',
  'marketing-seo',
  'marketing-analytics',
  'marketing-ads',
] as const;

export type ServiceId = (typeof serviceIds)[number];

export type Service = {
  id: ServiceId;
  department: DepartmentId;
  /** Last part of the address: /heor/literature-reviews */
  slug: string;
  name: string;
  description: string;
  includes: string[];
  connected: ServiceId[];
  tool?: { label: string; href: string };
};

const content: Record<ServiceId, Omit<Service, 'id'>> = {
  'heor-modelling': {
    department: 'heor',
    slug: 'health-economic-modelling-support',
    name: 'Health economic modelling support',
    description: 'Extra hands for your modelling team, working in your name and under your lead.',
    includes: ['Excel templates', 'Adaptation', 'Backend and frontend QC', 'Model validation', 'Input research', 'Analysis'],
    connected: ['tech-models', 'heor-literature'],
  },
  'heor-research': {
    department: 'heor',
    slug: 'research-support',
    name: 'Research support',
    description: 'Desk research and analysis to fill capacity gaps in peak seasons.',
    includes: ['Desk research', 'Data analysis', 'Evidence summaries', 'Slide-ready reporting'],
    connected: ['heor-literature', 'heor-interviews'],
  },
  'heor-journals': {
    department: 'heor',
    slug: 'journal-submissions',
    name: 'Journal submissions',
    description: 'From manuscript to submission: writing, formatting and responding to reviewers.',
    includes: ['Manuscript writing', 'Formatting to journal guidelines', 'Submission and revision support'],
    connected: ['heor-literature'],
  },
  'heor-literature': {
    department: 'heor',
    slug: 'literature-reviews',
    name: 'Literature reviews',
    description: 'Structured searching, screening and extraction of the published evidence.',
    includes: ['Systematic literature reviews', 'Targeted literature reviews', 'Data extraction'],
    connected: ['heor-journals', 'heor-modelling'],
  },
  'heor-interviews': {
    department: 'heor',
    slug: 'interviews-and-survey-collection',
    name: 'Interviews and survey collection',
    description: 'Primary data collection to inform models and value stories.',
    includes: ['Interview guides', 'Survey design', 'Data collection', 'Analysis and reporting'],
    connected: ['heor-research', 'marketing-analytics'],
  },
  'tech-models': {
    department: 'tech',
    slug: 'health-economic-models',
    name: 'Digital custom made health economic models',
    description:
      'Your health economic model rebuilt as a working web tool: every input a field or slider, results in seconds, with a printable report.',
    includes: ['Cost-effectiveness models', 'Budget impact models', 'Excel-to-web conversion', 'Interactive results and reports'],
    connected: ['heor-modelling', 'tech-apps'],
    tool: { label: 'Cost-benefit decision tool (demo)', href: 'https://demo-coreva.pages.dev' },
  },
  'tech-apps': {
    department: 'tech',
    slug: 'web-applications',
    name: 'Web applications',
    description: 'Standalone calculators, decision tools and dashboards, built to your brief.',
    includes: ['Calculators', 'Decision tools', 'Dashboards', 'Automation and document pipelines'],
    connected: ['tech-models', 'marketing-analytics'],
  },
  'tech-widgets': {
    department: 'tech',
    slug: 'widgets-and-landing-pages',
    name: 'Widgets and landing pages',
    description:
      'Interactive previews for your website and campaign landing pages that bring qualified traffic into the full tools.',
    includes: ['Interactive widgets', 'Campaign landing pages', 'Links into the full platform'],
    connected: ['marketing-ads', 'tech-platforms'],
  },
  'tech-platforms': {
    department: 'tech',
    slug: 'platforms',
    name: 'Platforms',
    description: "Multi-user portals that bring a company's models, evidence and training together in one place.",
    includes: [
      'Model hub',
      'Value dossier and publications',
      'Training for sales and medical teams',
      'Users and permissions',
      'Usage analytics',
    ],
    connected: ['tech-models', 'marketing-analytics'],
    tool: { label: 'Multi-product platform (demo)', href: 'https://rjc-demo-platform.vercel.app' },
  },
  'tech-websites': {
    department: 'tech',
    slug: 'websites',
    name: 'Websites',
    description: 'Websites built by Tech and shaped by Marketing: fast, accessible and easy to keep up to date.',
    includes: ['Design and build', 'Content management', 'Performance and accessibility', 'Hosting and handover'],
    connected: ['marketing-seo', 'tech-widgets'],
  },
  'marketing-strategy': {
    department: 'marketing',
    slug: 'marketing-strategy-and-planning',
    name: 'Marketing strategy and planning',
    description: 'A clear plan for reaching specialist audiences, from positioning to channels.',
    includes: ['Positioning', 'Audience and channel plan', 'Conversion goals', 'Workshops'],
    connected: ['marketing-social', 'marketing-seo'],
  },
  'marketing-social': {
    department: 'marketing',
    slug: 'social-media-management',
    name: 'Social media management',
    description: 'Content and design for the channels your audience uses.',
    includes: ['Content', 'Graphic design for posts', 'Articles', 'Webinars', 'Sales and marketing collaterals'],
    connected: ['marketing-strategy', 'marketing-ads'],
  },
  'marketing-seo': {
    department: 'marketing',
    slug: 'seo-aeo-geo-optimization',
    name: 'SEO/AEO/GEO optimization',
    description: 'Be found by search engines, answer engines and generative AI.',
    includes: ['SEO: search engines', 'AEO: answer engines', 'GEO: generative engines', 'Keyword and content research'],
    connected: ['tech-websites', 'marketing-analytics'],
  },
  'marketing-analytics': {
    department: 'marketing',
    slug: 'analytics-and-reporting',
    name: 'Analytics and reporting',
    description: 'What is working, in one place, reported on a regular rhythm.',
    includes: ['Dashboards', 'Campaign and funnel reporting', 'Website analytics', 'Regular summaries'],
    connected: ['tech-platforms', 'tech-apps'],
  },
  'marketing-ads': {
    department: 'marketing',
    slug: 'ads-and-automation',
    name: 'Ads and automation',
    description: 'Campaigns tied to your landing pages, with the follow-up automated.',
    includes: ['Campaigns', 'Landing pages', 'Email and workflow automation'],
    connected: ['tech-widgets', 'marketing-social'],
  },
};

const getService = (id: ServiceId): Service => ({ id, ...content[id] });

export const services: Service[] = serviceIds.map(getService);

export const servicesIn = (department: DepartmentId): Service[] =>
  services.filter((service) => service.department === department);

export const findService = (department: string, slug: string): Service | undefined =>
  services.find((service) => service.department === department && service.slug === slug);

export const connectedServices = (service: Service): Service[] => service.connected.map(getService);

export const serviceHref = (service: Service): string => `/${service.department}/${service.slug}`;
