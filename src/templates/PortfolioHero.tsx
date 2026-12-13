// components/PortfolioHero.tsx
import Image from "next/image";
import { Cormorant_Garamond, Manrope } from "next/font/google";

const manrope = Manrope({ subsets: ["latin", "cyrillic"] });
const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: "300",
  style: ["normal", "italic"],
});

export default function PortfolioHero() {
  return (
    <section
      className={`${manrope.className} hero-section relative flex min-h-[560px] items-end overflow-hidden bg-[#0e141d]`}
    >
      <Image
        src="/Hero_img.webp"
        alt="Гірський пейзаж"
        fill
        priority
        sizes="100vw"
        className="hero-bg object-cover object-top"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/35 to-black/75"
      />

      <div className="relative z-10 w-full px-6 pb-12 pt-32 md:px-10 md:pb-20">
        <p className="hero-item hero-delay-1 text-[11px] uppercase leading-[1.5] tracking-[0.35em] text-[#d0bea5]">
          Портфоліо
        </p>

        <h1
          className={`${cormorant.className} hero-item hero-delay-2 mt-5 max-w-4xl text-5xl font-light leading-none text-[#f6f3ef] md:text-7xl`}
        >
          Кадри, у яких живе{" "}
          <em className="text-[#d0bea5]">емоція</em>
        </h1>

        <p className="hero-item hero-delay-3 mt-6 max-w-xl text-base leading-6 text-[#eeeae5]/90">
          Вибрані роботи з різних зйомок: портрети, сімейні історії,
          свята, репортаж і відео. Натисніть на фото, щоб переглянути
          його на весь екран.
        </p>
      </div>
    </section>
  );
}