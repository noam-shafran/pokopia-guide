import type { ChecklistItem } from '../types/content';

export const checklistsData: Record<string, { title: string; items: ChecklistItem[] }> = {
  'beginner-essentials': {
    title: 'רשימת ביצוע למתחילים (רמות 1-10)',
    items: [
      { id: 'cl-b1', text: 'בחרו פוקימון התחלתי', levelBand: 'beginner', category: 'pokemon' },
      { id: 'cl-b2', text: 'השלימו את ה-Tutorial', levelBand: 'beginner', category: 'general' },
      { id: 'cl-b3', text: 'אספו 10 Wood Planks', levelBand: 'beginner', category: 'resources' },
      { id: 'cl-b4', text: 'בנו Base Camp ליד מקור מים', levelBand: 'beginner', category: 'building' },
      { id: 'cl-b5', text: 'צרו Stone Pickaxe', levelBand: 'beginner', category: 'crafting' },
      { id: 'cl-b6', text: 'הדליקו לפחות 3 Campfires באזורים שונים', levelBand: 'beginner', category: 'traversal' },
      { id: 'cl-b7', text: 'העלו Friendship לרמה 3', levelBand: 'beginner', category: 'friendship' },
      { id: 'cl-b8', text: 'דברו עם Ranger Milo', levelBand: 'beginner', category: 'general' },
      { id: 'cl-b9', text: 'גלו את אזור Rocky Ridge', levelBand: 'beginner', category: 'traversal' },
      { id: 'cl-b10', text: 'שמרו לפחות 5 Berry Snack במלאי', levelBand: 'beginner', category: 'items' },
    ],
  },
  'early-progression': {
    title: 'רשימת ביצוע להתקדמות מוקדמת (רמות 11-20)',
    items: [
      { id: 'cl-e1', text: 'בנו Partner Lodge', levelBand: 'early', category: 'building' },
      { id: 'cl-e2', text: 'גייסו פוקימון שני', levelBand: 'early', category: 'pokemon' },
      { id: 'cl-e3', text: 'בנו Iron Forge', levelBand: 'early', category: 'crafting' },
      { id: 'cl-e4', text: 'צרו Iron Pickaxe', levelBand: 'early', category: 'crafting' },
      { id: 'cl-e5', text: 'השתמשו ב-Cooperation Mode', levelBand: 'early', category: 'friendship' },
      { id: 'cl-e6', text: 'העלו Friendship של פוקימון אחד ל-5', levelBand: 'early', category: 'friendship' },
      { id: 'cl-e7', text: 'פתחו Wind Glider (רמה 20)', levelBand: 'early', category: 'traversal' },
      { id: 'cl-e8', text: 'גלו את כל אזורי המפה הבסיסית', levelBand: 'early', category: 'traversal' },
    ],
  },
  'mid-goals': {
    title: 'רשימת ביצוע לאמצע המשחק (רמות 21-35)',
    items: [
      { id: 'cl-m1', text: 'הכנסו ל-Crystal Caves', levelBand: 'mid', category: 'locations' },
      { id: 'cl-m2', text: 'מצאו Ancient Blueprint ראשון', levelBand: 'mid', category: 'unlockables' },
      { id: 'cl-m3', text: 'פתחו Special Move ל-2 פוקימונים', levelBand: 'mid', category: 'moves' },
      { id: 'cl-m4', text: 'בצעו Combo Move ראשון', levelBand: 'mid', category: 'moves' },
      { id: 'cl-m5', text: 'הגיעו ל-Misty Cliffs', levelBand: 'mid', category: 'locations' },
      { id: 'cl-m6', text: 'אספו Starstone ראשון', levelBand: 'mid', category: 'resources' },
      { id: 'cl-m7', text: 'התחילו את ה-Elemental Arcs', levelBand: 'mid', category: 'unlockables' },
    ],
  },
  'advanced-mastery': {
    title: 'רשימת ביצוע למתקדמים (רמות 36-50)',
    items: [
      { id: 'cl-a1', text: 'השלימו את כל 4 ה-Elemental Arcs', levelBand: 'advanced', category: 'unlockables' },
      { id: 'cl-a2', text: 'הגיעו ל-Legendary Shrine', levelBand: 'advanced', category: 'locations' },
      { id: 'cl-a3', text: 'גייסו Legendary Partner ראשון', levelBand: 'advanced', category: 'pokemon' },
      { id: 'cl-a4', text: 'העלו Efficiency Rating מעל 150', levelBand: 'advanced', category: 'building' },
      { id: 'cl-a5', text: 'בנו Star Forge', levelBand: 'advanced', category: 'crafting' },
      { id: 'cl-a6', text: 'העלו Friendship של כל הפוקימונים ל-10', levelBand: 'advanced', category: 'friendship' },
    ],
  },
};
