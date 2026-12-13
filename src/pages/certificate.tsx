import PageHero from '@/templates/PageHero';
import CertificateSection from '@/templates/CertificateSection';
import { HERO_DATA } from '@/data/heroes';
import { PAGE_DESCRIPTIONS } from '@/data/descriptions';
import { Base } from '@/templates/Base';

export default function certificatePage() {
  return (
    <Base
      title="Сертифікати"
      description={PAGE_DESCRIPTIONS.certificate}
    >
      <PageHero config={HERO_DATA.certificate} />
      <CertificateSection  />
    </Base>
  );
}