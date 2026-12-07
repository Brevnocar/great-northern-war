export type BattleSlug = 'narva' | 'lesnaya' | 'poltava';
export type SectionKey = 'background' | 'battle' | 'aftermath' | 'people' | 'map' | 'quiz';

export type ContentBlock = {
  id: string;
  kicker?: string;
  title: string;
  paragraphs: string[];
  list?: { term: string; text: string }[];
  quote?: { text: string; source: string };
  image?: string;
  imageCaption?: string;
  imageCredit?: string;
  note?: string;
};

export type BattleSection = {
  key: Exclude<SectionKey, 'people' | 'map' | 'quiz'>;
  label: string;
  title: string;
  kicker: string;
  intro: string;
  blocks: ContentBlock[];
};

export type TimelineEvent = {
  date: string;
  sort: string;
  title: string;
  text: string;
};

export type Person = {
  name: string;
  role: string;
  side: 'russia' | 'sweden' | 'other';
  years: string;
  image?: string;
  text: string;
  fate?: string;
};

export type Fact = {
  value: string;
  label: string;
  note?: string;
};

export type QuizQuestion = {
  q: string;
  options: string[];
  correct: number;
  explanation: string;
};

export type SourceItem = {
  title: string;
  author?: string;
  year?: string;
  publisher?: string;
  url?: string;
  kind: 'book' | 'article' | 'encyclopedia' | 'map' | 'museum' | 'image' | 'primary';
  note?: string;
};

export type Battle = {
  slug: BattleSlug;
  order: string;
  name: string;
  nameUpper: string;
  nameGenitive: string;
  year: string;
  dateHuman: string;
  place: string;
  result: string;
  resultTone: 'defeat' | 'victory';
  short: string;
  lede: string;
  cover: string;
  coverPosition?: string;
  stats: Fact[];
  sections: BattleSection[];
  timeline: TimelineEvent[];
  people: Person[];
  facts: Fact[];
  quiz: QuizQuestion[];
  sources: SourceItem[];
  nextSlug?: BattleSlug;
  prevSlug?: BattleSlug;
};
