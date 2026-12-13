import Image from 'next/image';
import Link from 'next/link';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import type { HeroConfig } from '@/data/heroes';

const manrope = Manrope({ subsets: ['latin', 'cyrillic'] });
const cormorant = Cormorant_Garamond({
  subsets: ['latin', 'cyrillic'],
  weight: '300',
  style: ['normal', 'italic'],
});

type PageHeroProps = {
  config: HeroConfig;
};

export default function PageHero({ config }: PageHeroProps) {
  const {
    imageSrc,
    imageAlt,
    imageClassName = 'object-cover',
    overlayClassName = 'bg-gradient-to-b from-black/50 via-black/25 to-black/70',
    minHeightClassName = 'min-h-[560px]',
    eyebrow,
    titleBeforeAccent,
    titleAccent,
    titleAfterAccent = '',
    accentClassName = '',
  } = config;

  return (
    <section
      className={`${manrope.className} hero-section relative flex ${minHeightClassName} w-full items-end overflow-hidden bg-[#0e141d]`}
    >
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className={`hero-bg ${imageClassName}`}
      />

      <div
        aria-hidden="true"
        className={`absolute inset-0 ${overlayClassName}`}
      />

      <div className="relative z-10 w-full px-6 pb-12 pt-32 text-[#f6f3ef] md:px-10 md:pb-20">
        <p className="hero-item hero-delay-1 text-[11px] uppercase leading-[1.5] tracking-[0.35em] text-[#d0bea5]">
          {eyebrow}
        </p>

        <h1
          className={`${cormorant.className} hero-item hero-delay-2 mt-5 max-w-5xl whitespace-pre-line text-4xl font-light leading-none sm:text-6xl lg:text-[88px]`}
        >
          {titleBeforeAccent}
         <em className={`not-italic text-[#d0bea5] ${accentClassName}`}>
  {titleAccent}
        </em>
          {titleAfterAccent}
        </h1>
      </div>


    </section>
  );
}