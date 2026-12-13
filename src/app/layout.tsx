import type { Metadata } from 'next';
import { Inter, Inter_Tight } from 'next/font/google';
import type { ReactNode } from 'react';
import { FloodProvider } from '@/components/flood/FloodProvider';
import { GridOverlay } from '@/components/layout/GridOverlay';
import { Motion, motionScript } from '@/components/motion/Motion';
import { site } from '@/content/site';
import '@/styles/tokens.css';
import '@/styles/themes.css';
import '@/styles/base.css';
import '@/styles/motion.css';

// Downloaded when the site is built and served from our own domain, as the privacy notice says.
const inter = Inter({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-inter' });
const interTight = Inter_Tight({ subsets: ['latin'], weight: '700', variable: '--font-inter-tight' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.title} | ${site.name}`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { type: 'website', siteName: site.name, locale: 'en_GB' },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${interTight.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      <body>
        <FloodProvider>{children}</FloodProvider>
        <Motion />
        {process.env.NODE_ENV === 'development' && <GridOverlay />}
      </body>
    </html>
  );
}
