import type { CategoryInfo } from '../types/content';

export const categories: CategoryInfo[] = [
  { id: 'general', hebrewName: 'כללי', icon: 'Sparkles', color: '#2B9E8F' },
  { id: 'crafting', hebrewName: 'יצירה', icon: 'Hammer', color: '#E8944A' },
  { id: 'building', hebrewName: 'בנייה', icon: 'Building2', color: '#7B68C4' },
  { id: 'resources', hebrewName: 'משאבים', icon: 'Gem', color: '#4A9DE8' },
  { id: 'friendship', hebrewName: 'חברות פוקימון', icon: 'Heart', color: '#E85A7A' },
  { id: 'traversal', hebrewName: 'תנועה וחקירה', icon: 'Map', color: '#5ABF5A' },
  { id: 'moves', hebrewName: 'מהלכים', icon: 'Zap', color: '#F5C542' },
  { id: 'unlockables', hebrewName: 'תכנים נפתחים', icon: 'Lock', color: '#9B59B6' },
  { id: 'qol', hebrewName: 'טיפים שימושיים', icon: 'Lightbulb', color: '#F39C12' },
  { id: 'pokemon', hebrewName: 'פוקימון', icon: 'CircleDot', color: '#E74C3C' },
  { id: 'items', hebrewName: 'פריטים', icon: 'Package', color: '#3498DB' },
  { id: 'locations', hebrewName: 'מיקומים', icon: 'MapPin', color: '#27AE60' },
];

export function getCategoryInfo(id: string): CategoryInfo | undefined {
  return categories.find((c) => c.id === id);
}
