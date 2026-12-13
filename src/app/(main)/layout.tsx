import type { ReactNode } from 'react';
import { Page } from '@/components/layout/Page';
import { themeViewport } from '@/lib/theme';

export const viewport = themeViewport('main');

export default function MainLayout({ children }: { children: ReactNode }) {
  return <Page>{children}</Page>;
}
