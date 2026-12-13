import type { MetadataRoute } from 'next';
import { site } from '@/content/site';

// AI crawlers are welcome: in B2B pharma, vendors are increasingly found through AI answers.
const aiCrawlers = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'PerplexityBot',
  'Google-Extended',
  'Applebot-Extended',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: ['*', ...aiCrawlers].map((userAgent) => ({ userAgent, allow: '/' })),
    sitemap: `${site.url}/sitemap.xml`,
  };
}
