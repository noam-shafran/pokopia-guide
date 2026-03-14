import Fuse from 'fuse.js';
import type { ContentEntry, GlossaryEntry, ContentType } from '../types/content';
import { faqData } from '../data/faq';
import { tipsData } from '../data/tips';
import { guidesData } from '../data/guides';
import { encyclopediaData } from '../data/encyclopedia';
import { glossaryData } from '../data/glossary';

export interface SearchResult {
  id: string;
  type: ContentType | 'glossary';
  title: string;
  subtitle: string;
  englishTerm?: string;
  score: number;
}

const allContent: ContentEntry[] = [...faqData, ...tipsData, ...guidesData, ...encyclopediaData];

const contentFuse = new Fuse(allContent, {
  keys: [
    { name: 'englishTerm', weight: 2 },
    { name: 'hebrewTitle', weight: 1.5 },
    { name: 'hebrewQuestion', weight: 1.5 },
    { name: 'shortAnswer', weight: 1 },
    { name: 'tags', weight: 1.2 },
  ],
  threshold: 0.35,
  includeScore: true,
  minMatchCharLength: 2,
});

const glossaryFuse = new Fuse(glossaryData, {
  keys: [
    { name: 'englishTerm', weight: 2 },
    { name: 'hebrewExplanation', weight: 1 },
  ],
  threshold: 0.3,
  includeScore: true,
  minMatchCharLength: 2,
});

export function searchAll(query: string): SearchResult[] {
  if (!query.trim() || query.trim().length < 2) return [];

  const contentResults = contentFuse.search(query).map((r) => ({
    id: r.item.id,
    type: r.item.type as ContentType,
    title: r.item.hebrewTitle,
    subtitle: r.item.shortAnswer,
    englishTerm: r.item.englishTerm,
    score: r.score ?? 1,
  }));

  const glossaryResults = glossaryFuse.search(query).map((r) => ({
    id: r.item.id,
    type: 'glossary' as const,
    title: r.item.englishTerm,
    subtitle: r.item.hebrewExplanation,
    englishTerm: r.item.englishTerm,
    score: r.score ?? 1,
  }));

  return [...contentResults, ...glossaryResults].sort((a, b) => a.score - b.score);
}

export function getContentById(id: string): ContentEntry | undefined {
  return allContent.find((item) => item.id === id);
}

export function getGlossaryById(id: string): GlossaryEntry | undefined {
  return glossaryData.find((item) => item.id === id);
}
