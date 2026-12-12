import { useState } from 'react';

const assetPathPrefix = '/assets';

const services = [
  {
    title: 'Детейлінг та полірування кузова',
    description: 'Відновлюємо глибину кольору та дзеркальний блиск лакофарбового покриття.',
    icon: 'variant=5.svg',
    titleSize: 'text-[15.9px]',
  },
  {
    title: 'Керамічне покриття',
    description: 'Надійний гідрофобний захист і насичений блиск на роки.',
    icon: 'variant=8.svg',
    titleSize: 'text-[15.9px]',
  },

  {
    title: 'Відновлення фар',
    description: 'Повертаємо прозорість оптики та покращуємо видимість уночі.',
    icon: 'variant=12.svg',
    titleSize: 'text-[16.7px]',
  },
];

function scrollToBlock(e: React.MouseEvent<HTMLAnchorElement>, targetId = 'booking') {
  const target = document.getElementById(targetId);
  if (!target) return;

  e.preventDefault();

  // Плавна прокрутка до блоку з урахуванням можливого фіксованого хедера
  target.scrollIntoView({
    behavior: 'smooth',
    block: 'start',
  });

  // Легкий акцент на блоці при досягненні
  target.classList.add(
    'ring-2',
    'ring-[#e11d48]/80',
    'bg-[#141416]',
    'transition-all',
    'duration-500',
  );

  window.setTimeout(() => {
    target.classList.remove('ring-2', 'ring-[#e11d48]/80', 'bg-[#141416]');
  }, 1100);
}

function DesignIcon({ file, arrow = false }: { file: string; arrow?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <svg
        width={arrow ? 18 : 21}
        height={arrow ? 18 : 21}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
        className="shrink-0 text-[#e11d48]"
      >
        <path d={arrow ? 'M6 18 18 6M6 6h12v12' : 'm12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5Z'} />
      </svg>
    );
  }
  return (
    <img
      src={`${assetPathPrefix}/${file}`}
      width={arrow ? 18 : 21}
      height={arrow ? 18 : 21}
      alt=""
      aria-hidden="true"
      onError={() => setFailed(true)}
      className="block shrink-0"
    />
  );
}

function ServiceCard({ service, index }: { service: typeof services[number]; index: number }) {
  return (
    <a
      href="#booking"
      onClick={(e) => scrollToBlock(e, 'booking')}
      rel="noopener noreferrer"
      aria-label={`${service.title} — перейти до запису (у новій вкладці)`}
      className="group relative flex min-h-[232px] min-w-0 flex-col border-r border-b border-[#29292c] bg-[#101011] px-[25px] pt-[27px] pb-[68px] text-left outline-none hover:bg-[#151517] focus-visible:z-10 focus-visible:bg-[#151517] focus-visible:ring-2 focus-visible:ring-[#e11d48] focus-visible:ring-inset"
    >
      <div className="flex w-full items-center justify-between">
        <DesignIcon file={service.icon} />
        <span className="text-xs leading-[13.5px] tracking-[1px] text-[#aaaab0]">
          /{String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <h3 className={`mt-[27px] ${service.titleSize} leading-[21.25px] tracking-[-0.3px] text-[#f4f4f5]`}>
        {service.title}
      </h3>
      <p className="mt-[9px] max-w-[310px] text-sm leading-[20px] text-[#aaaab0]">
        {service.description}
      </p>
      <span
  className="absolute right-[10px] bottom-[9px] flex size-11 items-center justify-center"
  aria-hidden="true"
>
  <span className="absolute inset-0 flex items-center justify-center transition-all duration-200 ease-out group-hover:scale-90 group-hover:opacity-0 group-focus-visible:scale-90 group-focus-visible:opacity-0">
    <DesignIcon file="variant=1.svg" arrow />
  </span>
  <span className="absolute inset-0 flex translate-x-0.5 translate-y-0.5 scale-90 items-center justify-center opacity-0 transition-all duration-200 ease-out group-hover:translate-x-0 group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:translate-y-0 group-focus-visible:scale-100 group-focus-visible:opacity-100">
    <DesignIcon file="variant=6.svg" arrow />
  </span>
</span>
    </a>
  );
}

export default function ServicesSection() {
  return (
    <main className="min-h-dvh overflow-x-hidden bg-[#0a0a0a] font-['Inter:Regular'] font-normal">
      <section
        id="services"
        aria-labelledby="services-heading"
        className="mx-auto w-[calc(100%-40px)] max-w-[1220px] py-[clamp(56px,5.47vw,105px)] md:w-[calc(100%-96px)] lg:w-[76%] xl:w-[63.55%]"
      >
        <header className="mb-[45px] flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-end">
          <div className="min-w-0 shrink-0">
            <p className="mb-[16px] flex items-center gap-[11px] font-['Inter:Bold'] text-xs leading-[13.5px] font-bold tracking-[2px] text-[#d5d5d7]">
              <span className="h-[2px] w-[27px] shrink-0 bg-[#e11d48]" aria-hidden="true" />
              НАШІ МОЖЛИВОСТІ
            </p>
            <h1
              id="services-heading"
              className="font-['Inter:Black'] text-[clamp(32px,2.885vw,55.4px)] leading-[1.026] font-black tracking-[-0.0576em] text-[#f4f4f5]"
            >
              ДОГЛЯД, ЩО
              <br />
              <span className="text-[#88888d]">МАЄ ЗНАЧЕННЯ.</span>
            </h1>
          </div>
          <p className="max-w-[320px] pb-1 text-sm leading-[20.4px] text-[#aaaab0] lg:ml-8">
            Кожна послуга — це точна робота майстрів, професійні матеріали та результат, який говорить сам за себе.
          </p>
        </header>
        <div className="grid grid-cols-1 border-t border-l border-[#29292c] md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <ServiceCard key={service.icon} service={service} index={index} />
          ))}
        </div>
      </section>
    </main>
  );
}