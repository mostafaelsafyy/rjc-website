import type { MetadataRoute } from 'next';
import { departmentIds } from '@/content/departments';
import { serviceHref, services } from '@/content/services';
import { site } from '@/content/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/services', ...departmentIds.map((id) => `/${id}`), ...services.map(serviceHref), '/brand', '/privacy'];
  return paths.map((path) => ({ url: site.url + path }));
}
