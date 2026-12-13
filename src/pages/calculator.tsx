import PageHero from '@/templates/PageHero';
import { HERO_DATA } from '@/data/heroes';
import { PAGE_DESCRIPTIONS } from '@/data/descriptions';
import { Base } from '@/templates/Base';
import { PhotobookCalculator } from '@/templates/PhotobookCalculator';

export default function calculatorPage() {
  return (
    <Base
      title="Калькулятор"
      description={PAGE_DESCRIPTIONS.calculator}
    >
      <PageHero config={HERO_DATA.calculator} />
      <PhotobookCalculator />
    </Base>
  );
}