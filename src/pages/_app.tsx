import type { AppProps } from 'next/app';
import { Manrope, Cormorant_Garamond } from 'next/font/google';
import Head from 'next/head';

import '../styles/global.css';
import '@/styles/hero-animations.css';

const manrope = Manrope({
  subsets: ['latin', 'cyrillic'],
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin', 'cyrillic', 'cyrillic-ext'],
  style: ['normal', 'italic'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const MyApp = ({ Component, pageProps }: AppProps) => (
  <>
    <Head>
  <link rel="icon" href="/favicon.ico" />
</Head>
    <main className={`${manrope.className} ${cormorant.variable}`}>
      <Component {...pageProps} />
    </main>
  </>
);

export default MyApp;