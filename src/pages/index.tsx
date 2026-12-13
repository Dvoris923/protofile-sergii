import { Hero } from '@/templates/Hero';
import { Base } from '../templates/Base';
import { HERO_DATA } from '@/data/heroes';


export default function HomePage() {
  return (
    <Base>
      <Hero config={HERO_DATA.home} />
    </Base>
  );
}