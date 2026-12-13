import type { Metadata } from 'next';
import { Screen } from '@/components/layout/Screen';
import { Board } from './_sections/Board';
import { ColourFields } from './_sections/ColourFields';
import { ColourPages } from './_sections/ColourPages';
import { DesignLanguage } from './_sections/DesignLanguage';
import { LogoUse } from './_sections/LogoUse';
import { Rules } from './_sections/Rules';
import { Shapes } from './_sections/Shapes';
import { TextPairs } from './_sections/TextPairs';
import { Typefaces } from './_sections/Typefaces';
import { TypeSizes } from './_sections/TypeSizes';

export const metadata: Metadata = {
  title: 'Brand',
  description: 'The RJ Cloud brand on one page: logo, colours, typography and design language.',
  alternates: { canonical: '/brand' },
};

export default function BrandPage() {
  return (
    <>
      <Board />
      <Screen>
        <LogoUse />
      </Screen>
      <Screen>
        <ColourPages />
      </Screen>
      <Screen>
        <ColourFields />
        <TextPairs />
      </Screen>
      <Screen>
        <Typefaces />
      </Screen>
      <Screen>
        <TypeSizes />
      </Screen>
      <Screen>
        <DesignLanguage />
      </Screen>
      <Screen>
        <Shapes />
      </Screen>
      <Screen>
        <Rules />
      </Screen>
    </>
  );
}
