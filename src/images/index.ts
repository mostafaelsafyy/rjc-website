import type { StaticImageData } from 'next/image';
import type { ServiceId } from '@/content/services';
import type { Theme } from '@/lib/theme';
import contactHeor from './contact/heor.jpg';
import contactMain from './contact/main.jpg';
import contactMarketing from './contact/marketing.jpg';
import contactTech from './contact/tech.jpg';
import heor from './heor.jpg';
import hub from './hub.jpg';
import main from './main.jpg';
import mainSquareStart from './main-square-start.jpg';
import mainSquare from './main-square.jpg';
import mainStart from './main-start.jpg';
import marketing from './marketing.jpg';
import heorModelling from './services/heor-modelling.jpg';
import heorResearch from './services/heor-research.jpg';
import heorJournals from './services/heor-journals.jpg';
import heorLiterature from './services/heor-literature.jpg';
import heorInterviews from './services/heor-interviews.jpg';
import techModels from './services/tech-models.jpg';
import techApps from './services/tech-apps.jpg';
import techWidgets from './services/tech-widgets.jpg';
import techPlatforms from './services/tech-platforms.jpg';
import techWebsites from './services/tech-websites.jpg';
import marketingStrategy from './services/marketing-strategy.jpg';
import marketingSocial from './services/marketing-social.jpg';
import marketingSeo from './services/marketing-seo.jpg';
import marketingAnalytics from './services/marketing-analytics.jpg';
import marketingAds from './services/marketing-ads.jpg';
import tech from './tech.jpg';

/*
 * Every picture is taken from one angle, the one where the logo's diagonals appear: 3 up for every 5 across.
 * HEOR is made of lines, Tech of squares, Marketing of circles.
 */

/** The first frame of each film. */
export const filmStills = { heor, tech, marketing };

/** The opening film, before and after the three blocks line up into the logo. */
export const opening = { start: mainStart, end: main, squareStart: mainSquareStart, squareEnd: mainSquare };

/** The three departments as one machine. */
export { hub };

export const contactPictures: Record<Theme, StaticImageData> = {
  main: contactMain,
  heor: contactHeor,
  tech: contactTech,
  marketing: contactMarketing,
};

export const servicePictures: Record<ServiceId, StaticImageData> = {
  'heor-modelling': heorModelling,
  'heor-research': heorResearch,
  'heor-journals': heorJournals,
  'heor-literature': heorLiterature,
  'heor-interviews': heorInterviews,
  'tech-models': techModels,
  'tech-apps': techApps,
  'tech-widgets': techWidgets,
  'tech-platforms': techPlatforms,
  'tech-websites': techWebsites,
  'marketing-strategy': marketingStrategy,
  'marketing-social': marketingSocial,
  'marketing-seo': marketingSeo,
  'marketing-analytics': marketingAnalytics,
  'marketing-ads': marketingAds,
};
