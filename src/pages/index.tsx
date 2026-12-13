import PageHero from '@/templates/PageHero';
import { Base } from '../templates/Base';
import { HERO_DATA } from '@/data/heroes';


export default function HomePage() {
  return (
    <Base>
      <PageHero config={HERO_DATA.home} />
    </Base>
  );
}