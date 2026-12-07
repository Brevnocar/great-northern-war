import { narva } from './narva';
import { lesnaya } from './lesnaya';
import { poltava } from './poltava';
import type { Battle, BattleSlug, SectionKey } from './types';

export const battles: Record<BattleSlug, Battle> = { narva, lesnaya, poltava };
export const battleList: Battle[] = [narva, lesnaya, poltava];

export const sectionOrder: SectionKey[] = [
  'background',
  'battle',
  'aftermath',
  'people',
  'map',
  'quiz',
];

export const sectionLabels: Record<SectionKey, string> = {
  background: 'Предыстория',
  battle: 'Сражение',
  aftermath: 'Последствия',
  people: 'Люди',
  map: 'Карта',
  quiz: 'Тест',
};

export function isBattleSlug(value: string | undefined): value is BattleSlug {
  return value === 'narva' || value === 'lesnaya' || value === 'poltava';
}

export function isSectionKey(value: string | undefined): value is SectionKey {
  return !!value && sectionOrder.includes(value as SectionKey);
}

export function getBattle(slug: string | undefined): Battle | undefined {
  return isBattleSlug(slug) ? battles[slug] : undefined;
}
