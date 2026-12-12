// components/Hero.tsx
import Image from "next/image";
import Link from "next/link";
import { Cormorant_Garamond, Manrope } from "next/font/google";

const manrope = Manrope({ subsets: ["latin", "cyrillic"] });
const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: "300",
  style: ["normal", "italic"],
});

export default function Hero() {
  return (
    <section
      className={`${manrope.className} hero-section relative flex min-h-dvh w-full items-end overflow-hidden bg-[#0e141d]`}
    >
      <Image
        src="/Hero_img.webp"
        alt="Гірський пейзаж"
        fill
        priority
        sizes="100vw"
        className="hero-bg object-cover"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60"
      />

      <div className="relative z-10 w-full px-6 pb-12 pt-32 text-[#f6f3ef] md:px-10 md:pb-20">
        <p className="hero-item hero-delay-1 text-[11px] uppercase leading-[1.5] tracking-[0.35em] text-[#d0bea5]">
          Фото &amp; Відео · Нововолинськ, Україна
        </p>

        <h1
          className={`${cormorant.className} hero-item hero-delay-2 mt-5 max-w-5xl text-5xl font-light leading-none sm:text-6xl lg:text-[88px]`}
        >
          Історії, які хочеться
          <br />
          <em className="text-[#d0bea5]">переглядати</em> знову
        </h1>

        <div className="hero-item hero-delay-3 mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-md text-base leading-6 text-[#eeeae5]">
            Фотографія та відео, що зберігають емоції, атмосферу й
            найважливіші моменти життя.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contacts"
              className="border border-[#f6f3ef] bg-[#f6f3ef] px-7 py-[15px] text-center text-[11px] uppercase tracking-[0.22em] text-[#161616] transition-colors hover:bg-transparent hover:text-[#f6f3ef]"
            >
              Записатися на зйомку
            </Link>
            <Link
              href="/portfolio"
              className="border border-[#f6f3ef]/60 px-7 py-[15px] text-center text-[11px] uppercase tracking-[0.22em] text-[#f6f3ef] transition-colors hover:bg-[#f6f3ef] hover:text-[#161616]"
            >
              Переглянути портфоліо
            </Link>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="hero-item hero-delay-4 absolute right-10 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center gap-3 text-[#eeeae5] lg:flex"
      >
        <span className="[writing-mode:vertical-rl] text-[10px] uppercase tracking-[0.3em]">
          Гортайте
        </span>
        <span className="h-14 w-px bg-[#eeeae5]/60" />
      </div>

      <style jsx>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(22px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes zoomInSoft {
          from {
            opacity: 0.75;
            transform: scale(1.06);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .hero-bg {
          animation: zoomInSoft 1.2s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .hero-item {
          opacity: 0;
          animation: fadeUp 0.85s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .hero-delay-1 {
          animation-delay: 0.15s;
        }

        .hero-delay-2 {
          animation-delay: 0.3s;
        }

        .hero-delay-3 {
          animation-delay: 0.45s;
        }

        .hero-delay-4 {
          animation-delay: 0.65s;
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-bg,
          .hero-item {
            animation: none;
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}
