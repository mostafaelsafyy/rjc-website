import type { Metadata } from 'next';
import { Approach } from '@/components/home/Approach';
import { Doors } from '@/components/home/Doors';
import { Opening } from '@/components/home/Opening';
import { JsonLd } from '@/components/JsonLd';
import { Screen } from '@/components/layout/Screen';
import { WorkedWith } from '@/components/WorkedWith';
import { site } from '@/content/site';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          '@type': 'Organization',
          name: site.name,
          url: site.url,
          email: site.email,
          description: site.description,
        }}
      />
      <Opening />
      <Doors />
      <Screen id="approach" aria-label="Approach">
        <Approach />
        <WorkedWith />
      </Screen>
    </>
  );
}
