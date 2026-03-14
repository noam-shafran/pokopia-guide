import { useState, useMemo } from 'react';
import { Grid3X3, Search } from 'lucide-react';
import { encyclopediaData } from '../data/encyclopedia';
import { useAppStore } from '../store/useAppStore';
import { filterContentEntries } from '../lib/filters';
import { EncyclopediaCard } from '../components/cards/EncyclopediaCard';
import { CategoryFilter } from '../components/ui/CategoryFilter';
import { EmptyState } from '../components/ui/EmptyState';
import type { ContentCategory } from '../types/content';

export function EncyclopediaPage() {
  const [selectedCategory, setSelectedCategory] = useState<ContentCategory | null>(null);
  const [localSearch, setLocalSearch] = useState('');
  const { playerLevel, spoilerMode } = useAppStore();

  const availableCategories = useMemo(() => {
    const cats = new Set(encyclopediaData.map((e) => e.category));
    return Array.from(cats) as ContentCategory[];
  }, []);

  const filtered = useMemo(() => {
    let items = filterContentEntries(encyclopediaData, playerLevel, spoilerMode, selectedCategory);
    if (localSearch.trim()) {
      const q = localSearch.trim().toLowerCase();
      items = items.filter(
        (item) =>
          item.hebrewTitle.toLowerCase().includes(q) ||
          item.englishTerm?.toLowerCase().includes(q) ||
          item.shortAnswer.toLowerCase().includes(q) ||
          item.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    return items;
  }, [playerLevel, spoilerMode, selectedCategory, localSearch]);

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
          <Grid3X3 size={20} className="text-blue-600" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-text">אנציקלופדיה</h1>
          <p className="text-xs text-text-muted">{filtered.length} כרטיסים</p>
        </div>
      </div>

      <div className="relative">
        <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted" />
        <input
          type="text"
          value={localSearch}
          onChange={(e) => setLocalSearch(e.target.value)}
          placeholder="חפשו פריט, מיקום או פוקימון..."
          className="w-full pr-10 pl-4 py-2.5 rounded-xl bg-surface border border-border
                     text-sm text-text placeholder:text-text-light
                     focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          dir="auto"
        />
      </div>

      <CategoryFilter
        selected={selectedCategory}
        onChange={setSelectedCategory}
        availableCategories={availableCategories}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {filtered.map((entry) => (
          <EncyclopediaCard key={entry.id} entry={entry} />
        ))}
      </div>

      {filtered.length === 0 && (
        <EmptyState
          title="לא נמצאו כרטיסים"
          description="נסו לחפש מונח אחר או לשנות את הפילטרים"
          type="search"
        />
      )}
    </div>
  );
}
