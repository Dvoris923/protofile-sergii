// components/home/AboutSection.tsx
import Image from 'next/image';
import Link from 'next/link';

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#F5F2EC] py-16 text-[#313e4f] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Ліва колонка — фото */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-lg bg-[#E6E0D6] shadow-sm">
              <Image
                src="/category1.jpg"
                alt="Сергій Карнієнко з фотокамерою"
                width={640}
                height={720}
                className="[4/4.3] w-full object-cover grayscale transition-transform duration-700 ease-out hover:scale-[1.02]"
              />
            </div>
          </div>

          {/* Права колонка — текст і дії */}
          <div className="lg:col-span-7 lg:pl-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#7A746B]">
              Про мене
            </p>

            <h2
              id="about-heading"
              className="font-cormorant mt-3 text-4xl font-normal not-italic tracking-tight text-[#232A34] sm:text-5xl"
            >
              Привіт, я Сергій
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#4A525D] sm:text-[15px]">
              <p>
                Я фотограф і відеограф із{' '}
                <strong className="font-semibold text-[#232A34]">
                  Нововолинська
                </strong>
                . Знімаю людей — їхні характери, стосунки, свята та прості
                моменти, які згодом стають найдорожчими.
              </p>

              <p>
                Я люблю свою справу та постійно вдосконалюю свої навички. Завжди
                на зв&apos;язку, уважно вислухаю ваші побажання та зроблю все,
                щоб ви залишилися задоволені результатом.
              </p>

              <p>
                Якщо ви ніколи не фотографувались — це не проблема. Під час
                зйомки я підкажу пози й допоможу почуватися впевнено.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 sm:gap-8">
              <Link
                href="/contacts"
                className="inline-flex items-center justify-center rounded-sm bg-[#2F3B4A] px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F6F3EF] transition-colors duration-300 hover:bg-[#B6A185] hover:text-[#161616]"
              >
                Обговорити зйомку
              </Link>

              <span
                aria-hidden="true"
                className="font-cormorant select-none text-2xl italic text-[#9E886B] sm:text-[26px]"
              >
                Сергій Карнєєнко
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}