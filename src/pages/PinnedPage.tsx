import { Bookmark } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { faqData } from '../data/faq';
import { tipsData } from '../data/tips';
import { guidesData } from '../data/guides';
import { encyclopediaData } from '../data/encyclopedia';
import { FaqCard } from '../components/cards/FaqCard';
import { TipCard } from '../components/cards/TipCard';
import { EncyclopediaCard } from '../components/cards/EncyclopediaCard';
import { EmptyState } from '../components/ui/EmptyState';

const allContent = [...faqData, ...tipsData, ...guidesData, ...encyclopediaData];

export function PinnedPage() {
  const { pinnedIds } = useAppStore();
  const pinned = allContent.filter((item) => pinnedIds.includes(item.id));

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
          <Bookmark size={20} className="text-accent" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-text">פריטים שמורים</h1>
          <p className="text-xs text-text-muted">{pinned.length} פריטים</p>
        </div>
      </div>

      <div className="space-y-3">
        {pinned.map((item) => {
          if (item.type === 'faq') return <FaqCard key={item.id} entry={item} />;
          if (item.type === 'tip') return <TipCard key={item.id} entry={item} />;
          if (item.type === 'card') return <EncyclopediaCard key={item.id} entry={item} />;
          return <FaqCard key={item.id} entry={item} />;
        })}
      </div>

      {pinned.length === 0 && (
        <EmptyState
          title="אין פריטים שמורים"
          description="לחצו על סמל השמירה בכל כרטיס כדי לשמור אותו כאן"
          type="generic"
        />
      )}
    </div>
  );
}
