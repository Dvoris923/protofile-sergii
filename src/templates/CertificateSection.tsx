// src/templates/CertificateSection.tsx
type CertificateSectionProps = {
  imageSrc?: string;
  imageAlt?: string;
  onOrderClick?: () => void;
};

const certificateDetails = [
  {
    label: "Вартість",
    value: "від 2 000 грн",
  },
  {
    label: "Варіанти",
    value: "Фотосесія · Сума · Дизайн",
  },
  {
    label: "Де отримати",
    value: "Нововолинськ",
  },
];

export default function CertificateSection({
  imageSrc = "/Certificate.jpg",
  imageAlt = "Подарунковий сертифікат на фотосесію та фотоапарат Canon",
  onOrderClick,
}: CertificateSectionProps) {
  return (
    <section
      id="gift-certificate"
      aria-labelledby="certificate-heading"
      className="bg-[#F5F2EC] py-10 text-[#313e4f] sm:py-14 lg:py-16"
    >
      <div className="w-full px-5 sm:px-8 lg:px-[40px]">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Ліва колонка з контентом */}
          <div className="w-full lg:col-span-6">
            <div className="w-full lg:max-w-xl">
              <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#7A746B]">
                ПОДАРУНОК
              </p>

              <h2
                id="certificate-heading"
                className="font-cormorant mt-4 text-4xl font-normal not-italic leading-[1.08] tracking-tight text-[#232A34] sm:text-5xl xl:text-[56px]"
              >
                Сертифікат, який не
                <br />
                загубиться в шухляді
              </h2>

              <p className="mt-6 w-full text-sm leading-relaxed text-[#6E6A63] sm:text-[15px]">
                Подарунок на зйомку — це не річ, а час, увага та кадри, які
                залишаться з людиною надовго. Оберіть тип сертифіката, впишіть
                ім&apos;я отримувача та побажання — прев&apos;ю оновиться одразу.
              </p>

              {/* Список характеристик */}
              <dl className="mt-9 w-full border-t border-[#313e4f]/15">
                {certificateDetails.map(({ label, value }) => (
                  <div
                    key={label}
                    className="flex items-center justify-between gap-4 border-b border-[#313e4f]/15 py-4 text-sm sm:text-[15px]"
                  >
                    <dt className="text-[#7A746B]">{label}</dt>
                    <dd className="text-right font-normal text-[#232A34]">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Кнопки дій */}
              <div className="mt-9 flex w-full flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                {onOrderClick ? (
                  <button
                    type="button"
                    onClick={onOrderClick}
                    className="inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-md bg-[#C2B39B] px-7 text-[11px] font-medium uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-[#AE9D83] sm:w-auto"
                  >
                    ЗАМОВИТИ СЕРТИФІКАТ
                  </button>
                ) : (
                  <a
                    href="#contacts"
                    className="inline-flex h-12 w-full items-center justify-center rounded-md bg-[#C2B39B] px-7 text-[11px] font-medium uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-[#AE9D83] sm:w-auto"
                  >
                    ЗАМОВИТИ СЕРТИФІКАТ
                  </a>
                )}

                <a
                  href="tel:+380931924417"
                  className="inline-flex h-12 w-full items-center justify-center rounded-md border border-[#313e4f]/25 bg-transparent px-7 text-[11px] font-medium uppercase tracking-[0.2em] text-[#232A34] transition-all duration-300 hover:border-[#232A34] hover:bg-[#232A34] hover:text-[#F5F2EC] sm:w-auto"
                >
                  ЗАТЕЛЕФОНУВАТИ
                </a>
              </div>
            </div>
          </div>

          {/* Права колонка з фото */}
          <div className="w-full lg:col-span-6">
            <figure className="overflow-hidden rounded-xl border border-[#313e4f]/12 bg-[#EAE5DC]">
              <div className="aspect-[4/6] max-h-[650px] w-full overflow-hidden">
                <img
                  src={imageSrc}
                  alt={imageAlt}
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <figcaption className="border-t border-[#313e4f]/10 bg-[#F9F7F3] px-4 py-2.5 text-center text-[11px] text-[#7A746B]">
                Попередній вигляд. Оформлення бланка може відрізнятися.
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}