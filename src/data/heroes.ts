export type HeroAction = {
  label: string;
  href: string;
  variant?: 'primary' | 'secondary';
};

export type HeroConfig = {
  imageSrc: string;
  imageAlt: string;
  imageClassName?: string;
  overlayClassName?: string;
  minHeightClassName?: string;
  eyebrow?: string;
  titleBeforeAccent: string;
  titleAccent: string;
  titleAfterAccent?: string;
  accentClassName?: string;
};

export const HERO_DATA = {
  home: {
    imageSrc: '/Hero_img.webp',
    imageAlt: 'Гірський пейзаж',
    minHeightClassName: 'min-h-dvh',
    overlayClassName: 'bg-gradient-to-b from-black/40 via-black/20 to-black/60',
    titleBeforeAccent: 'Сергій Карнєєнко\n',
    titleAccent: 'Фотограф із Нововолинська',
    accentClassName: 'text-3xl sm:text-4xl lg:text-5xl',
  },
  portfolio: {
    imageSrc: '/Hero_img.webp',
    imageAlt: 'Гірський пейзаж',
    imageClassName: 'object-cover object-top',
    minHeightClassName: 'min-h-[560px]',
    overlayClassName: 'bg-gradient-to-b from-black/60 via-black/35 to-black/75',
    eyebrow: 'Портфоліо',
    titleBeforeAccent: 'Кадри, у яких живе ',
    titleAccent: 'емоція',
  },
   albums: {
    imageSrc: '/Hero_img.webp',
    imageAlt: 'Гірський пейзаж',
    imageClassName: 'object-cover object-top',
    minHeightClassName: 'min-h-[560px]',
    overlayClassName: 'bg-gradient-to-b from-black/60 via-black/35 to-black/75',
    eyebrow: 'Каталог',
    titleBeforeAccent: 'Фотокниги, які ',
    titleAccent: 'хочеться ',
    titleAfterAccent: 'тримати в руках',
  },
   calculator: {
    imageSrc: '/fotokniga.webp', // можете змінити на інше фото для портфоліо
    imageAlt: 'Гірський пейзаж',
    imageClassName: 'object-cover object-top',
    minHeightClassName: 'min-h-[560px]',
    overlayClassName: 'bg-gradient-to-b from-black/60 via-black/35 to-black/75',
    eyebrow: 'Калькулятор',
    titleBeforeAccent: 'Порахуйте вартість ',
    titleAccent: 'фотокниги',
  },
   certificate: {
    imageSrc: '/fotokniga.webp', // можете змінити на інше фото для портфоліо
    imageAlt: 'Гірський пейзаж',
    imageClassName: 'object-cover object-top',
    minHeightClassName: 'min-h-[560px]',
    overlayClassName: 'bg-gradient-to-b from-black/60 via-black/35 to-black/75',
    eyebrow: 'Подарунковий сертифікат',
    titleBeforeAccent: 'Подаруйте емоції, які ',
    titleAccent: 'залишаються ',
    titleAfterAccent: 'назавжди',
  },
   reviews: {
    imageSrc: '/fotokniga.webp', // можете змінити на інше фото для портфоліо
    imageAlt: 'Гірський пейзаж',
    imageClassName: 'object-cover object-top',
    minHeightClassName: 'min-h-[560px]',
    overlayClassName: 'bg-gradient-to-b from-black/60 via-black/35 to-black/75',
    eyebrow: 'Відгуки',
    titleBeforeAccent: 'Враження після ',
    titleAccent: 'зйомки',
  },
  contacts: {
    imageSrc: '/Hero_img.webp', // можете змінити на інше фото для портфоліо
    imageAlt: 'Гірський пейзаж',
    imageClassName: 'object-cover object-top',
    minHeightClassName: 'min-h-[560px]',
    overlayClassName: 'bg-gradient-to-b from-black/60 via-black/35 to-black/75',
    eyebrow: 'Контакти',
    titleBeforeAccent: 'Давайте створимо щось ',
    titleAccent: 'особливе',
  },
  
} satisfies Record<string, HeroConfig>;