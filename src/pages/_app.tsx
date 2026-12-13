import type { AppProps } from 'next/app';

import '../styles/global.css';
import '@/styles/hero-animations.css';

const MyApp = ({ Component, pageProps }: AppProps) => (
  <Component {...pageProps} />
);

export default MyApp;
