import type { DepartmentId } from '@/content/departments';
import { palette, type Theme } from '@/lib/theme';

export type Colour = { name: string; hex: string; rgb: string; use: string; theme: Theme };

export const colours: Colour[] = [
  {
    name: 'Wild Sand',
    hex: palette.sand,
    rgb: '228 238 240',
    use: 'The page, everywhere outside a department. Also all text on colour',
    theme: 'main',
  },
  { name: 'Deep Sea Green', hex: palette.green, rgb: '7 80 86', use: 'The page inside HEOR', theme: 'heor' },
  { name: 'Mirage', hex: palette.mirage, rgb: '22 35 42', use: 'The page inside Tech. Also all text on sand', theme: 'tech' },
  { name: 'Burnt Orange', hex: palette.orange, rgb: '212 103 57', use: 'The page inside Marketing', theme: 'marketing' },
];

export const pages: { name: string; colour: string; href: string; theme: Theme }[] = [
  { name: 'Main page', colour: 'Always sand', href: '/', theme: 'main' },
  { name: 'HEOR', colour: 'Deep Sea Green', href: '/heor', theme: 'heor' },
  { name: 'Tech', colour: 'Mirage', href: '/tech', theme: 'tech' },
  { name: 'Marketing', colour: 'Burnt Orange', href: '/marketing', theme: 'marketing' },
];

export const textPairs: { name: string; text: string; background: string; note?: string; avoid?: boolean }[] = [
  { name: 'Mirage on sand', text: palette.mirage, background: palette.sand },
  { name: 'Sand on Mirage', text: palette.sand, background: palette.mirage },
  { name: 'Sand on green', text: palette.sand, background: palette.green },
  { name: 'Sand on orange', text: palette.sand, background: palette.orange, note: 'bold only' },
  { name: 'Not Mirage on orange', text: palette.mirage, background: palette.orange, note: 'Text on colour is always sand', avoid: true },
  { name: 'Not green on Mirage', text: palette.green, background: palette.mirage, note: 'Too close to see', avoid: true },
];

export const typeSizes = [
  { name: 'Giant', size: '6.5% of the width', phone: 'Phone 17.6%' },
  { name: 'Headline', size: '34 to 60 px', phone: 'Phone 48 px' },
  { name: 'Title', size: '21 to 28 px', phone: 'Phone 26 px' },
  { name: 'Lead', size: '17 to 20 px', phone: 'Phone 18 px' },
  { name: 'Text', size: '16 px', phone: 'Phone 16 px' },
] as const;

export const always = [
  'Align text left',
  'Make one thing very big and keep the rest small',
  'Leave empty space around it',
  'Start on sand. The door to a department carries its colour, and inside it the whole page does',
  'Take every picture from the angle of the logo: 3 up for every 5 across',
  'Set text on colour in sand',
  'Show all three pieces of the logo, with two dimmed to name a department',
];

export const never = [
  'A department colour on anything but its own door, picture or page',
  'Stock photos. Our pictures are made of lines, squares and circles',
  'Shadows, gradients or rounded boxes in the layout. Light belongs in the pictures',
  'Centred or justified text',
  'One piece of the logo on its own',
  'A stretched, turned or recoloured logo',
  'Regular weight text on orange. It is always bold',
];

export const shapes: { department: DepartmentId; name: string; text: string }[] = [
  { department: 'heor', name: 'HEOR is the line', text: 'It measures. Its pictures are made of lines, and they rise into place.' },
  { department: 'tech', name: 'Tech is the square', text: 'It builds. Its pictures are made of blocks, and they are put together piece by piece.' },
  { department: 'marketing', name: 'Marketing is the circle', text: 'It spreads. Its pictures are made of rings, and they travel outward.' },
];

export const files = [
  { name: 'Logo symbol', file: 'rjc-symbol.svg' },
  { name: 'Logo symbol for department colours', file: 'rjc-symbol-mono-sand.svg' },
  { name: 'Logo symbol, one colour', file: 'rjc-symbol-mono-dark.svg' },
  { name: 'Logo symbol, below 32 px', file: 'rjc-symbol-small.svg' },
  { name: 'App icon', file: 'rjc-app-icon.svg' },
  { name: 'Colours and type for code', file: 'rjc-tokens.css' },
];
