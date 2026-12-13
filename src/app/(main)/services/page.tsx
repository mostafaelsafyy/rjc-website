import type { Metadata } from 'next';
import { Screen } from '@/components/layout/Screen';
import { ServiceBrowser } from '@/components/services/ServiceBrowser';
import { departments } from '@/content/departments';
import { servicesIn } from '@/content/services';

export const metadata: Metadata = { title: 'Services', alternates: { canonical: '/services' } };

export default function ServicesPage() {
  return departments.map(({ id, name }, index) => (
    <Screen key={id} bleed>
      <ServiceBrowser
        department={id}
        services={servicesIn(id)}
        title={name}
        titleHref={`/${id}`}
        heading={index === 0 ? 'Services' : undefined}
      />
    </Screen>
  ));
}
