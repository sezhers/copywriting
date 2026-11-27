export const locales = ['et', 'en', 'ru'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'et';

type Nav = {
  home: string;
  seo: string;
  translation: string;
  proofreading: string;
  contact: string;
};

type Form = {
  name: string;
  email: string;
  subject: string;
  message: string;
  send: string;
  success: string;
  error: string;
};

type Dict = {
  nav: Nav;
  form: Form;
  footer: string;
  skipToContent: string;
};

export const ui: Record<Locale, Dict> = {
  et: {
    nav: {
      home: 'Avaleht',
      seo: 'SEO copywriting',
      translation: 'Tõlkimine',
      proofreading: 'Toimetamine',
      contact: 'Võta ühendust',
    },
    form: {
      name: 'Sinu nimi',
      email: 'Sinu email',
      subject: 'Teema',
      message: 'Sõnum',
      send: 'Saada',
      success: 'Aitäh! Sinu sõnum on saadetud, vastan esimesel võimalusel.',
      error: 'Midagi läks valesti. Proovi palun uuesti või kirjuta otse olga@copywriting.ee.',
    },
    footer: 'Kõik õigused kaitstud.',
    skipToContent: 'Liigu sisu juurde',
  },
  en: {
    nav: {
      home: 'Home',
      seo: 'SEO Copywriting',
      translation: 'Translation',
      proofreading: 'Proofreading',
      contact: 'Contact',
    },
    form: {
      name: 'Your name',
      email: 'Your email',
      subject: 'Subject',
      message: 'Your message',
      send: 'Send',
      success: "Thanks! Your message has been sent, I'll get back to you soon.",
      error: 'Something went wrong. Please try again or email olga@copywriting.ee directly.',
    },
    footer: 'All rights reserved.',
    skipToContent: 'Skip to content',
  },
  ru: {
    nav: {
      home: 'Главная',
      seo: 'SEO-копирайтинг',
      translation: 'Перевод',
      proofreading: 'Правка',
      contact: 'Контакты',
    },
    form: {
      name: 'Имя',
      email: 'Эл. почта',
      subject: 'Тема',
      message: 'Сообщение',
      send: 'Отправить',
      success: 'Спасибо! Сообщение отправлено, я свяжусь с вами при первой возможности.',
      error: 'Что-то пошло не так. Попробуйте снова или напишите на olga@copywriting.ee.',
    },
    footer: 'Все права защищены.',
    skipToContent: 'Перейти к содержанию',
  },
};

export const paths: Record<Locale, Nav & { base: string }> = {
  et: {
    base: '/',
    home: '/',
    seo: '/seo-copywriting/',
    translation: '/tolkimine/',
    proofreading: '/toimetamine/',
    contact: '/vota-uhendust/',
  },
  en: {
    base: '/en/',
    home: '/en/',
    seo: '/en/seo-copy/',
    translation: '/en/translation/',
    proofreading: '/en/proofreading/',
    contact: '/en/contact/',
  },
  ru: {
    base: '/ru/',
    home: '/ru/',
    seo: '/ru/seo/',
    translation: '/ru/perevod/',
    proofreading: '/ru/pravka/',
    contact: '/ru/kontakty/',
  },
};
