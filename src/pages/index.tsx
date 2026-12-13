import { Hero } from '@/templates/Hero';
import { Base } from '../templates/Base';
import { About } from '@/home/about';
import { HERO_DATA } from '@/data/heroes';
import { PAGE_DESCRIPTIONS } from '@/data/descriptions';


export default function HomePage() {
  return (
    <Base
          title="Контакти"
          description={PAGE_DESCRIPTIONS.home }
        >
      <Hero config={HERO_DATA.home} />
      <About />
    </Base>
  );
}