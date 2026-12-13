import type { AppProps } from 'next/app';
import { Manrope, Cormorant_Garamond } from 'next/font/google';

import '../styles/global.css';
import '@/styles/hero-animations.css';

const manrope = Manrope({
  subsets: ['latin', 'cyrillic'],
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
});

const cormorantItalic = Cormorant_Garamond({
  subsets: ['latin', 'cyrillic', 'cyrillic-ext'],
  style: ['italic'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const MyApp = ({ Component, pageProps }: AppProps) => (
  <main className={`${manrope.className} ${cormorantItalic.variable}`}>
    <Component {...pageProps} />
  </main>
);

export default MyApp;