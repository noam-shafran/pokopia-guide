import { Clock } from 'lucide-react';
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

export function RecentPage() {
  const { recentlyViewedIds } = useAppStore();
  const recent = recentlyViewedIds
    .map((id) => allContent.find((item) => item.id === id))
    .filter(Boolean) as typeof allContent;

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
          <Clock size={20} className="text-blue-600" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-text">נצפו לאחרונה</h1>
          <p className="text-xs text-text-muted">{recent.length} פריטים</p>
        </div>
      </div>

      <div className="space-y-3">
        {recent.map((item) => {
          if (item.type === 'faq') return <FaqCard key={item.id} entry={item} />;
          if (item.type === 'tip') return <TipCard key={item.id} entry={item} />;
          if (item.type === 'card') return <EncyclopediaCard key={item.id} entry={item} />;
          return <FaqCard key={item.id} entry={item} />;
        })}
      </div>

      {recent.length === 0 && (
        <EmptyState
          title="עדיין לא צפיתם בכלום"
          description="גלשו באתר — הפריטים שצפיתם בהם יופיעו כאן"
          type="generic"
        />
      )}
    </div>
  );
}
