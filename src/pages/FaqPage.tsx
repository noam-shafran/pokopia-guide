import { useState, useMemo } from 'react';
import { HelpCircle, Search } from 'lucide-react';
import { faqData } from '../data/faq';
import { useAppStore } from '../store/useAppStore';
import { filterContentEntries, isSpoilerContent } from '../lib/filters';
import { FaqCard } from '../components/cards/FaqCard';
import { CategoryFilter } from '../components/ui/CategoryFilter';
import { EmptyState } from '../components/ui/EmptyState';
import { SpoilerBlock } from '../components/ui/SpoilerBlock';
import type { ContentCategory } from '../types/content';

export function FaqPage() {
  const [selectedCategory, setSelectedCategory] = useState<ContentCategory | null>(null);
  const [localSearch, setLocalSearch] = useState('');
  const { playerLevel, spoilerMode } = useAppStore();

  const availableCategories = useMemo(() => {
    const cats = new Set(faqData.map((f) => f.category));
    return Array.from(cats) as ContentCategory[];
  }, []);

  const filtered = useMemo(() => {
    let items = filterContentEntries(faqData, playerLevel, spoilerMode, selectedCategory);
    if (localSearch.trim()) {
      const q = localSearch.trim().toLowerCase();
      items = items.filter(
        (item) =>
          item.hebrewTitle.toLowerCase().includes(q) ||
          item.hebrewQuestion?.toLowerCase().includes(q) ||
          item.englishTerm?.toLowerCase().includes(q) ||
          item.shortAnswer.toLowerCase().includes(q) ||
          item.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    return items;
  }, [playerLevel, spoilerMode, selectedCategory, localSearch]);

  const spoilerItems = useMemo(() => {
    if (spoilerMode !== 'reveal') return [];
    return faqData.filter(
      (item) => isSpoilerContent(item, playerLevel) &&
        (!selectedCategory || item.category === selectedCategory)
    );
  }, [playerLevel, spoilerMode, selectedCategory]);

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <HelpCircle size={20} className="text-primary" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-text">שאלות נפוצות</h1>
          <p className="text-xs text-text-muted">{filtered.length} שאלות לרמה שלכם</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted" />
        <input
          type="text"
          value={localSearch}
          onChange={(e) => setLocalSearch(e.target.value)}
          placeholder="חפשו שאלה..."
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

      <div className="space-y-3">
        {filtered.map((entry) => (
          <FaqCard key={entry.id} entry={entry} />
        ))}
      </div>

      {spoilerItems.length > 0 && (
        <SpoilerBlock label={`${spoilerItems.length} שאלות מרמות גבוהות יותר`}>
          <div className="space-y-3 mt-3">
            {spoilerItems.map((entry) => (
              <FaqCard key={entry.id} entry={entry} />
            ))}
          </div>
        </SpoilerBlock>
      )}

      {filtered.length === 0 && spoilerItems.length === 0 && (
        <EmptyState
          title="לא נמצאו שאלות"
          description="נסו לחפש מונח אחר או לשנות את הפילטרים"
          type="search"
        />
      )}
    </div>
  );
}
