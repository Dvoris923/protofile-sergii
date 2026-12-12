import type { ReactNode } from 'react';
import { Footer } from './Footer';
import { Header } from './Header';
import { Meta } from '../layout/Meta';
import { AppConfig } from '../utils/AppConfig';

type BaseProps = {
  children: ReactNode;
};

const Base = ({ children }: BaseProps) => (
  <div className="text-gray-600 antialiased">
    <Meta title={AppConfig.title} description={AppConfig.description} />
    <Header />
    <main lang="uk">{children}</main>
    <Footer />
  </div>
);

export { Base };