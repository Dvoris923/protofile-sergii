import PageHero from '@/templates/PageHero';
import { HERO_DATA } from '@/data/heroes';
import { PAGE_DESCRIPTIONS } from '@/data/descriptions';
import { Base } from '@/templates/Base';
import { ReviewsSection } from '@/templates/ReviewsSection';

export default function reviewsPage() {
  return (
    <Base
      title="Відгуки"
      description={PAGE_DESCRIPTIONS.reviews}
    >
      <PageHero config={HERO_DATA.reviews} />
      <ReviewsSection />
      
    </Base>
  );
}