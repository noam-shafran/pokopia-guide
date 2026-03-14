import type { ContentEntry, GlossaryEntry, SpoilerMode, ContentCategory, LevelBand } from '../types/content';
import { getLevelBand } from '../types/content';

export function filterByLevel<T extends { minLevel: number; maxLevel?: number }>(
  items: T[],
  playerLevel: number,
  spoilerMode: SpoilerMode
): T[] {
  if (spoilerMode === 'show-all') return items;
  return items.filter((item) => {
    if (spoilerMode === 'safe') {
      return item.minLevel <= playerLevel;
    }
    return true;
  });
}

export function filterByCategory<T extends { category: ContentCategory }>(
  items: T[],
  category: ContentCategory | null
): T[] {
  if (!category) return items;
  return items.filter((item) => item.category === category);
}

export function filterBySpoiler<T extends { spoilerLevel: number }>(
  items: T[],
  playerLevel: number,
  spoilerMode: SpoilerMode
): T[] {
  if (spoilerMode === 'show-all') return items;
  const currentBandIndex = ['beginner', 'early', 'mid', 'advanced'].indexOf(getLevelBand(playerLevel));
  return items.filter((item) => {
    if (spoilerMode === 'safe') {
      return item.spoilerLevel <= currentBandIndex + 1;
    }
    return true;
  });
}

export function isSpoilerContent(
  item: { spoilerLevel: number; minLevel: number },
  playerLevel: number
): boolean {
  const currentBandIndex = ['beginner', 'early', 'mid', 'advanced'].indexOf(getLevelBand(playerLevel));
  return item.spoilerLevel > currentBandIndex + 1;
}

export function getRelevantNow(items: ContentEntry[], playerLevel: number): ContentEntry[] {
  return items
    .filter((item) => item.recommendedAtLevel?.includes(playerLevel))
    .sort((a, b) => a.priority - b.priority);
}

export function filterContentEntries(
  items: ContentEntry[],
  playerLevel: number,
  spoilerMode: SpoilerMode,
  category: ContentCategory | null
): ContentEntry[] {
  let result = filterByLevel(items, playerLevel, spoilerMode);
  result = filterBySpoiler(result, playerLevel, spoilerMode);
  result = filterByCategory(result, category);
  return result.sort((a, b) => a.priority - b.priority);
}

export function filterGlossary(
  items: GlossaryEntry[],
  playerLevel: number,
  spoilerMode: SpoilerMode,
  category: ContentCategory | null
): GlossaryEntry[] {
  let result = filterByLevel(items, playerLevel, spoilerMode);
  result = filterBySpoiler(result, playerLevel, spoilerMode);
  result = filterByCategory(result, category);
  return result.sort((a, b) => a.englishTerm.localeCompare(b.englishTerm));
}

export function getLevelBandLabel(band: LevelBand): string {
  const labels: Record<LevelBand, string> = {
    beginner: 'מתחילים (1-10)',
    early: 'התקדמות מוקדמת (11-20)',
    mid: 'אמצע המשחק (21-35)',
    advanced: 'מתקדם (36-50)',
  };
  return labels[band];
}
