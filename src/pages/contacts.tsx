import PageHero from '@/templates/PageHero';
import { HERO_DATA } from '@/data/heroes';
import { PAGE_DESCRIPTIONS } from '@/data/descriptions';
import { ContactsSection } from '@/templates/ContactsSection';
import { Base } from '@/templates/Base';

export default function contactsPage() {
  return (
    <Base
      title="Контакти"
      description={PAGE_DESCRIPTIONS.contacts}
    >
      <PageHero config={HERO_DATA.contacts} />
      <ContactsSection />
    </Base>
  );
}