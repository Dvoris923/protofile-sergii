import type { ReactNode } from 'react';
import { Footer } from './Footer';
import { Header } from './Header';
import { Meta } from '../layout/Meta';
import { AppConfig } from '../utils/AppConfig';

type BaseProps = {
  title?: string;
  description?: string;
  canonical?: string;
  children: ReactNode;
};

const Base = ({
  title = AppConfig.site_name,
  description = AppConfig.description,
  canonical,
  children,
}: BaseProps) => (
  <div className="text-gray-600 antialiased">
    <Meta title={title} description={description} canonical={canonical} />
    <Header />
    <main>{children}</main>
    <Footer />
  </div>
);

export { Base };