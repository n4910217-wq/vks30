import { ContactInfo, NavigationItem, ServiceItem } from './types';

export const COMPANY_NAME = "ВНЕШТОРГ КОНСЬЕРЖ СЕРВИС";

export const CONTACT_INFO: ContactInfo = {
  address: "Садовод, корпус А, вход 5, этаж 1, офис 1Г-100",
  phone: "+7 (903) 891-14-68",
  whatsappUrl: "https://wa.me/79038911468",
  telegramUrl: "https://t.me/vks_expert"
};

export const NAV_ITEMS: NavigationItem[] = [
  { label: "Главная", href: "#hero" },
  { label: "О компании", href: "#about" },
  { label: "Услуги", href: "#services" },
  { label: "Контакты", href: "#contact" },
];

export const SERVICES: ServiceItem[] = [
  {
    title: "Импорт под ключ",
    description: "Доставка товаров из любой страны с оформлением всех документов"
  },
  {
    title: "Разрешительные документы",
    description: "Сертификаты, декларации, лицензии, СГР"
  },
  {
    title: "Маркировка «Честный Знак»",
    description: "Регистрация, нанесение, отчётность"
  },
  {
    title: "Документы для торговли",
    description: "Полный пакет документов для импорта и реализации"
  },
  {
    title: "Логистика и доставка",
    description: "Оптимальные маршруты и надежные перевозчики"
  },
  {
    title: "Бухгалтерские услуги",
    description: "Юридическое и финансовое сопровождение"
  },
  {
    title: "Комплексное сопровождение",
    description: "Полная поддержка вашего бизнеса на всех этапах"
  }
];

export const ADVANTAGES: string[] = [
  "Правильное оформление",
  "Скорость работы",
  "Отсутствие штрафов",
  "Безопасность и законность"
];

export const ABOUT_TEXTS: string[] = [
  "Более 25 лет опыта.",
  "Работаем официально.",
  "Собственный Таможенный Склад.",
  "Сопровождаем предпринимателей рынка «Садовод» и импортёров по всей России."
];