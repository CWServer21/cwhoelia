import { Inter, Lora } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const lora = Lora({ subsets: ['latin'], variable: '--font-lora' });
// Only used in one customer logo, so it must not delay the first paint.
const loraItalic = Lora({
  subsets: ['latin'],
  style: 'italic',
  weight: '600',
  variable: '--font-lora-italic',
  preload: false,
});

export const fontVariables = `${inter.variable} ${lora.variable} ${loraItalic.variable}`;
