import PageHero from '@/templates/PageHero';
import { HERO_DATA } from '@/data/heroes';
import { PAGE_DESCRIPTIONS } from '@/data/descriptions';
import { Base } from '@/templates/Base';
import AlbumsSection from '@/templates/AlbumsSection';

export default function calculatorPage() {
  return (
    <Base
      title="Альбоми"
      description={PAGE_DESCRIPTIONS.albums}
    >
      <PageHero config={HERO_DATA.albums} />
      <AlbumsSection />
    </Base>
  );
}