export interface HeroSlide {
  id: string;
  badge: string;
  pinkTitle: string;
  navyTitle: string;
  subtitle: string;
  ctaLabel: string;
  ctaAction: 'appointment' | 'services' | 'chat';
}

export interface PrimaryService {
  id: 'braces' | 'kids' | 'hygiene' | 'therapy';
  title: string;
  description: string;
  accentTitle?: boolean;
  priceFrom: string;
}

export interface Doctor {
  id: string;
  name: string;
  role: string;
  details: string;
  experience: string;
  image: string;
}

export interface PriceCategory {
  id: string;
  label: string;
  items: { name: string; price: string; note?: string }[];
}

export const CLINIC_INFO = {
  name: 'Клиника Майоровой',
  fullName: 'Клиника ортодонта Майоровой',
  subtitle: 'Центр ортодонтии и эстетики · Ярославль',
  locationShort: 'г. Ярославль, ЖК «Волга Парк»',
  addressLine1: 'г. Ярославль, ЖК «Волга Парк»',
  addressLine2: 'ул. Академика Колмогорова, д. 26',
  fullAddress: 'г. Ярославль, Фрунзенский р-н, ЖК «Волга Парк», ул. Академика Колмогорова, д. 26 (вход со стороны «Локомотива»)',
  phoneDisplay: '+7 (920) 109-10-00',
  phoneHref: 'tel:+79201091000',
  phoneSecondDisplay: '+7 (961) 157-64-01',
  phoneSecondHref: 'tel:+79611576401',
  hoursShort: 'Приём по предварительной записи',
  vkHandle: 'vk.com/orthodontmayorova',
  vkUrl: 'https://vk.com/orthodontmayorova',
  instagramHandle: '@may_orth',
  taplinkHandle: 'taplink.cc/may_orth',
  taplinkUrl: 'https://taplink.cc/may_orth',
  award: 'Рейтинг 5.0 · Яндекс Карты и ПроДокторов',
  rating: '5.0',
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'ortho',
    badge: 'Ярославль · ЖК «Волга Парк» · Рейтинг 5.0',
    pinkTitle: 'Красивая улыбка',
    navyTitle: 'в Клинике ортодонта Майоровой',
    subtitle: 'Брекет-системы, элайнеры, 3D-сканирование будущего результата и бережная стоматология для взрослых и детей.',
    ctaLabel: 'Записаться',
    ctaAction: 'appointment',
  },
  {
    id: 'scan',
    badge: 'Цифровая ортодонтия без слепков',
    pinkTitle: '3D-диагностика улыбки',
    navyTitle: 'увидите результат до начала лечения',
    subtitle: 'Точное 3D-сканирование, подробный пошаговый план коррекции прикуса и понятный расчёт стоимости.',
    ctaLabel: 'Пройти диагностику',
    ctaAction: 'appointment',
  },
  {
    id: 'kids',
    badge: 'Детский ортодонт · стаж главврача 15+ лет',
    pinkTitle: 'Детская ортодонтия',
    navyTitle: 'бережное исправление прикуса без стресса',
    subtitle: 'Пластинки, элайнеры, брекеты и деликатная детская профгигиена в тёплой и спокойной атмосфере.',
    ctaLabel: 'Смотреть услуги',
    ctaAction: 'services',
  },
];

export const PRIMARY_SERVICES: PrimaryService[] = [
  {
    id: 'braces',
    title: 'Брекеты и элайнеры',
    description: 'Исправление прикуса любой сложности, 3D-сканирование и точный прогноз улыбки.',
    accentTitle: true,
    priceFrom: 'консультация от 1 000 ₽',
  },
  {
    id: 'kids',
    title: 'Детская ортодонтия',
    description: 'Ранняя коррекция прикуса, пластинки, аппараты и бережный подход к каждому ребёнку.',
    accentTitle: false,
    priceFrom: 'от 1 000 ₽',
  },
  {
    id: 'hygiene',
    title: 'Гигиена и эстетика',
    description: 'Профессиональная чистка зубов взрослым и детям, обучение домашнему уходу и отбеливание.',
    accentTitle: true,
    priceFrom: 'от 5 500 ₽',
  },
  {
    id: 'therapy',
    title: 'Лечение и протезирование',
    description: 'Лечение кариеса и каналов, эстетическая реставрация, удаление, имплантация и коронки E-Max.',
    accentTitle: true,
    priceFrom: 'от 7 500 ₽',
  },
];

export const DOCTORS: Doctor[] = [
  {
    id: 'mayorova',
    name: 'Майорова Любовь Ивановна',
    role: 'Главный врач · Ортодонт, детский ортодонт',
    details: 'Основатель клиники. Сложные клинические случаи, брекеты, элайнеры и комплексное ведение взрослых и детей.',
    experience: 'Стаж 15+ лет',
    image: '/images/doctor-mayorova.jpg',
  },
  {
    id: 'karavanova',
    name: 'Караванова Ирина Николаевна',
    role: 'Стоматолог-ортодонт, детский ортодонт',
    details: 'Исправление прикуса у детей и взрослых, подбор оптимальной аппаратуры и комфортное сопровождение.',
    experience: 'Ортодонтия',
    image: '/images/doctor-karavanova.jpg',
  },
  {
    id: 'romanova',
    name: 'Романова Альбина Ивановна',
    role: 'Детский ортодонт',
    details: 'Бережный приём детей и подростков, профилактика нарушений прикуса, пластинки и элайнеры.',
    experience: 'Детский приём',
    image: '/images/doctor-romanova.jpg',
  },
  {
    id: 'kolmakova',
    name: 'Колмакова Дарья Сергеевна',
    role: 'Стоматолог-терапевт, гигиенист',
    details: 'Профессиональная гигиена взрослым и детям, лечение кариеса и подготовка к установке брекетов.',
    experience: 'Терапия и гигиена',
    image: '/images/doctor-kolmakova.jpg',
  },
];

export const PRICE_CATEGORIES: PriceCategory[] = [
  {
    id: 'ortho',
    label: 'Ортодонтия',
    items: [
      { name: 'Консультация ортодонта / стоматолога', price: 'от 1 000 ₽', note: 'Осмотр и рекомендации по прикусу' },
      { name: '3D-сканирование и компьютерная диагностика результата', price: 'от 3 000 ₽', note: 'Без классических слепков' },
      { name: 'Изготовление индивидуального элайнера (этап)', price: 'от 6 000 ₽' },
      { name: 'Активация брекет-системы (установленной в другой клинике)', price: 'от 7 500 ₽' },
      { name: 'Комплексный курс: брекет-система / элайнеры под ключ', price: 'по плану лечения', note: 'Точный расчёт после 3D-диагностики' },
    ],
  },
  {
    id: 'hygiene',
    label: 'Гигиена и профилактика',
    items: [
      { name: 'Профессиональная гигиена для детей (6–14 лет)', price: 'от 5 500 ₽', note: 'Бережная чистка + обучение уходу' },
      { name: 'Комплексная профгигиена полости рта (взрослые)', price: 'от 6 500 ₽', note: 'Рекомендована перед установкой брекетов' },
      { name: 'Профессиональное отбеливание эмали', price: 'по консультации' },
      { name: 'Снятие ортодонтического аппарата', price: 'от 3 000 ₽' },
    ],
  },
  {
    id: 'therapy',
    label: 'Терапия и хирургия',
    items: [
      { name: 'Лечение кариеса с эстетической реставрацией', price: 'от 7 500 ₽' },
      { name: 'Лечение пульпита / периодонтита', price: 'от 12 000 ₽' },
      { name: 'Удаление зуба (включая сложные случаи)', price: 'от 8 000 ₽' },
    ],
  },
  {
    id: 'implants',
    label: 'Имплантация и ортопедия',
    items: [
      { name: 'Имплантация зуба (хирургический этап)', price: 'от 33 000 ₽' },
      { name: 'Керамическая коронка E-Max', price: 'от 35 000 ₽' },
      { name: 'Комплексная эстетическая реабилитация улыбки', price: 'по плану лечения' },
    ],
  },
];

export const CLINIC_ADVANTAGES = [
  {
    title: 'Специализация на ортодонтии',
    text: 'Работаем с брекетами, элайнерами и сложными случаями прикуса у взрослых и детей по современным протоколам.',
  },
  {
    title: '3D-прогноз будущей улыбки',
    text: 'Цифровое сканирование вместо дискомфортных слепков — вы заранее понимаете этапы и итоговый результат.',
  },
  {
    title: 'Бережный детский приём',
    text: 'Уютная, спокойная атмосфера в ЖК «Волга Парк», где дети не боятся врача и с удовольствием приходят на осмотры.',
  },
  {
    title: 'Рейтинг 5.0 в Ярославле',
    text: 'Высокие оценки пациентов на Яндекс Картах, 2ГИС и ПроДокторов, подробные планы лечения без скрытых доплат.',
  },
];
