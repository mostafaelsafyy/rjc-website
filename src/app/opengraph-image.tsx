import { site } from '@/content/site';
import { shareImage, shareImageSize } from '@/lib/shareImage';

export const alt = site.name;
export const size = shareImageSize;
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return shareImage('main');
}
