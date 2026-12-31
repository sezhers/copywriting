import { paths, type Locale } from '../i18n/ui';

type ServiceEntry = {
  icon: 'translate' | 'edit' | 'seo';
  title: string;
  blurb: string;
  cta: string;
  href: string;
};

export const services: Record<Locale, ServiceEntry[]> = {
  et: [
    {
      icon: 'translate',
      title: 'Tõlkimine',
      blurb: 'Vene, inglise ja saksa keelesuunal, samuti eesti keelest — jõua suurema publikuni ka välisturgudel.',
      cta: 'Loe lähemalt',
      href: paths.et.translation,
    },
    {
      icon: 'edit',
      title: 'Toimetamine',
      blurb: 'Õigekiri, grammatika ja stiil korda — kaasahaarav sisu, mis näitab professionaalsust.',
      cta: 'Loe lähemalt',
      href: paths.et.proofreading,
    },
    {
      icon: 'seo',
      title: 'SEO copywriting',
      blurb: 'Kodulehe tekstid, mis on kirjutatud nii klientidele kui otsimootoritele.',
      cta: 'Loe lähemalt',
      href: paths.et.seo,
    },
  ],
  en: [
    {
      icon: 'translate',
      title: 'Translation',
      blurb: 'Between Russian, English and German, plus translation from Estonian — reach a bigger audience abroad.',
      cta: 'Learn more',
      href: paths.en.translation,
    },
    {
      icon: 'edit',
      title: 'Proofreading',
      blurb: 'Spelling, grammar and style fixed — engaging content that shows professionalism.',
      cta: 'Learn more',
      href: paths.en.proofreading,
    },
    {
      icon: 'seo',
      title: 'SEO Copywriting',
      blurb: 'Website copy written for the Estonian market and for search engines alike.',
      cta: 'Learn more',
      href: paths.en.seo,
    },
  ],
  ru: [
    {
      icon: 'translate',
      title: 'Перевод',
      blurb: 'Русский, английский, немецкий, а также перевод с эстонского — выходите на зарубежные рынки.',
      cta: 'Подробнее',
      href: paths.ru.translation,
    },
    {
      icon: 'edit',
      title: 'Правка',
      blurb: 'Орфография, грамматика и стиль — грамотный контент, который внушает доверие.',
      cta: 'Подробнее',
      href: paths.ru.proofreading,
    },
    {
      icon: 'seo',
      title: 'SEO-копирайтинг',
      blurb: 'Тексты для сайта, написанные для читателей из Эстонии и для поисковых систем.',
      cta: 'Подробнее',
      href: paths.ru.seo,
    },
  ],
};
