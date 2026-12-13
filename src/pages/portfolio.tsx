import PageHero from '@/templates/PageHero';
import { HERO_DATA } from '@/data/heroes';
import { PAGE_DESCRIPTIONS } from '@/data/descriptions';
import { Base } from '@/templates/Base';

export default function PortfolioPage() {
  return (
    <Base
      title="Портфоліо"
      description={PAGE_DESCRIPTIONS.portfolio}
    >
      <PageHero config={HERO_DATA.portfolio} />
    </Base>
  );
}