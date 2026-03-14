import { useState, useMemo } from 'react';
import { Languages, Search } from 'lucide-react';
import { glossaryData } from '../data/glossary';
import { useAppStore } from '../store/useAppStore';
import { filterGlossary } from '../lib/filters';
import { GlossaryCard } from '../components/cards/GlossaryCard';
import { CategoryFilter } from '../components/ui/CategoryFilter';
import { EmptyState } from '../components/ui/EmptyState';
import type { ContentCategory } from '../types/content';

export function GlossaryPage() {
  const [selectedCategory, setSelectedCategory] = useState<ContentCategory | null>(null);
  const [localSearch, setLocalSearch] = useState('');
  const { playerLevel, spoilerMode } = useAppStore();

  const availableCategories = useMemo(() => {
    const cats = new Set(glossaryData.map((g) => g.category));
    return Array.from(cats) as ContentCategory[];
  }, []);

  const filtered = useMemo(() => {
    let items = filterGlossary(glossaryData, playerLevel, spoilerMode, selectedCategory);
    if (localSearch.trim()) {
      const q = localSearch.trim().toLowerCase();
      items = items.filter(
        (item) =>
          item.englishTerm.toLowerCase().includes(q) ||
          item.hebrewExplanation.toLowerCase().includes(q)
      );
    }
    return items;
  }, [playerLevel, spoilerMode, selectedCategory, localSearch]);

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
          <Languages size={20} className="text-green-600" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-text">מילון מונחים</h1>
          <p className="text-xs text-text-muted">
            {filtered.length} מונחים — אנגלית → עברית
          </p>
        </div>
      </div>

      <div className="relative">
        <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted" />
        <input
          type="text"
          value={localSearch}
          onChange={(e) => setLocalSearch(e.target.value)}
          placeholder="חפשו מונח באנגלית או בעברית..."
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
          <GlossaryCard key={entry.id} entry={entry} />
        ))}
      </div>

      {filtered.length === 0 && (
        <EmptyState
          title="לא נמצאו מונחים"
          description="נסו לחפש מונח אחר או לשנות את הפילטרים"
          type="search"
        />
      )}
    </div>
  );
}
