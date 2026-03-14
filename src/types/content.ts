export type ContentType = 'faq' | 'guide' | 'tip' | 'card' | 'glossary';

export type ContentCategory =
  | 'crafting'
  | 'building'
  | 'resources'
  | 'friendship'
  | 'traversal'
  | 'moves'
  | 'unlockables'
  | 'qol'
  | 'general'
  | 'pokemon'
  | 'items'
  | 'locations';

export type LevelBand = 'beginner' | 'early' | 'mid' | 'advanced';

export type SpoilerLevel = 1 | 2 | 3 | 4;

export type SpoilerMode = 'safe' | 'reveal' | 'show-all';

export interface ContentImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface ContentEntry {
  id: string;
  type: ContentType;
  category: ContentCategory;
  englishTerm?: string;
  hebrewTitle: string;
  hebrewQuestion?: string;
  shortAnswer: string;
  detailedAnswer: string;
  images?: ContentImage[];
  tags: string[];
  relatedEntries?: string[];
  minLevel: number;
  maxLevel?: number;
  levelBand: LevelBand;
  spoilerLevel: SpoilerLevel;
  priority: number;
  recommendedAtLevel?: number[];
  mistakesToAvoid?: string[];
  quickTips?: string[];
}

export interface GlossaryEntry {
  id: string;
  englishTerm: string;
  hebrewExplanation: string;
  category: ContentCategory;
  relatedTerms?: string[];
  minLevel: number;
  spoilerLevel: SpoilerLevel;
}

export interface ChecklistItem {
  id: string;
  text: string;
  levelBand: LevelBand;
  category: ContentCategory;
}

export interface CategoryInfo {
  id: ContentCategory;
  hebrewName: string;
  icon: string;
  color: string;
}

export const LEVEL_BANDS: Record<LevelBand, { min: number; max: number; hebrewName: string }> = {
  beginner: { min: 1, max: 10, hebrewName: 'מתחילים' },
  early: { min: 11, max: 20, hebrewName: 'התקדמות מוקדמת' },
  mid: { min: 21, max: 35, hebrewName: 'אמצע המשחק' },
  advanced: { min: 36, max: 50, hebrewName: 'מתקדם' },
};

export function getLevelBand(level: number): LevelBand {
  if (level <= 10) return 'beginner';
  if (level <= 20) return 'early';
  if (level <= 35) return 'mid';
  return 'advanced';
}
