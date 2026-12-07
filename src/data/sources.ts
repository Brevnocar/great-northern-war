import type { SourceItem } from './types';

export const generalSources: SourceItem[] = [
  {
    title: 'Северная война 1700–1721',
    author: 'Большая российская энциклопедия',
    year: '2004–2017',
    kind: 'encyclopedia',
    url: 'https://old.bigenc.ru/domestic_history/text/3156064',
    note: 'Общая статья о войне; использована для хронологии и контекста.',
  },
  {
    title: 'Северная война',
    author: 'Русская Википедия',
    year: 'статья обновляется',
    kind: 'encyclopedia',
    url: 'https://ru.wikipedia.org/wiki/Северная_война',
    note: 'Третичный источник; использован только для сверки дат и общей канвы.',
  },
  {
    title: 'Great Northern War',
    author: 'English Wikipedia',
    year: 'статья обновляется',
    kind: 'encyclopedia',
    url: 'https://en.wikipedia.org/wiki/Great_Northern_War',
    note: 'Англоязычная версия; помогает сверять западную историографию.',
  },
  {
    title: 'Полтава. Рассказ о гибели одной армии',
    author: 'Петер Энглунд',
    year: '1995',
    kind: 'book',
    publisher: 'Новое литературное обозрение',
    note: 'Шведская перспектива на кампанию 1708–1709 годов.',
  },
  {
    title: 'Северная война и шведское нашествие на Россию',
    author: 'Евгений Тарле',
    year: '1958',
    kind: 'book',
    publisher: 'Издательство Академии наук СССР',
    note: 'Классическая работа советской историографии.',
  },
  {
    title: 'The Dawn of the Tsarist Empire: Poltava & the Russian Campaigns of 1708–1709',
    author: 'Nicholas Dorrell',
    year: '2009',
    kind: 'book',
    note: 'Современное англоязычное исследование кампаний 1708–1709 годов.',
  },
  {
    title: 'Poltava 1709: The Battle and the Swedish Army',
    author: 'Pavel Konovaltjuk, Einar Lyth',
    year: '2009',
    kind: 'book',
    note: 'Детальное исследование шведской армии и численности сторон.',
  },
  {
    title: 'Natural Earth 1:50m',
    author: 'Natural Earth',
    year: 'public domain',
    kind: 'map',
    url: 'https://www.naturalearthdata.com/',
    note: 'Основа для стилизованной современной карты театра войны на главной странице.',
  },
];

export const sourceKinds: Record<SourceItem['kind'], string> = {
  book: 'Книга',
  article: 'Статья',
  encyclopedia: 'Энциклопедия',
  map: 'Карта',
  museum: 'Музей',
  image: 'Изображение',
  primary: 'Источник эпохи',
};
