import { Sparkles } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { faqData } from '../../data/faq';
import { tipsData } from '../../data/tips';
import { getRelevantNow } from '../../lib/filters';
import type { ContentEntry } from '../../types/content';

export function RelevantNow() {
  const { playerLevel } = useAppStore();
  const allContent = [...faqData, ...tipsData];
  const relevant = getRelevantNow(allContent, playerLevel).slice(0, 4);

  if (relevant.length === 0) return null;

  return (
    <div className="bg-primary/5 rounded-2xl p-4 border border-primary/10">
      <div className="flex items-center gap-2 mb-3">
        <Sparkles size={18} className="text-primary" />
        <h2 className="font-bold text-text">רלוונטי עכשיו — רמה {playerLevel}</h2>
      </div>
      <div className="space-y-2">
        {relevant.map((item) => (
          <RelevantItem key={item.id} entry={item} />
        ))}
      </div>
    </div>
  );
}

function RelevantItem({ entry }: { entry: ContentEntry }) {
  return (
    <div className="bg-surface rounded-xl p-3 card-shadow">
      <div className="flex items-start gap-2">
        <div className="flex-1 min-w-0">
          {entry.englishTerm && (
            <span className="english-term text-xs">{entry.englishTerm}</span>
          )}
          <h4 className="text-sm font-medium text-text">{entry.hebrewTitle}</h4>
          <p className="text-xs text-text-muted mt-0.5 line-clamp-1">{entry.shortAnswer}</p>
        </div>
        <span className={`shrink-0 text-[10px] px-2 py-0.5 rounded-full font-medium ${
          entry.type === 'faq' ? 'bg-primary/10 text-primary' : 'bg-secondary/20 text-amber-700'
        }`}>
          {entry.type === 'faq' ? 'שאלה' : 'טיפ'}
        </span>
      </div>
    </div>
  );
}
