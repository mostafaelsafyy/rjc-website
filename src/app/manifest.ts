import type { MetadataRoute } from 'next';
import { site } from '@/content/site';
import { palette } from '@/lib/theme';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.name,
    start_url: '/',
    display: 'standalone',
    theme_color: palette.sand,
    background_color: palette.sand,
    icons: [
      { src: '/brand/rjc-app-icon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/brand/rjc-app-icon-maskable.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'maskable' },
    ],
  };
}
