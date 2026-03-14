import { useState, useMemo } from 'react';
import { BookOpen, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { guidesData } from '../data/guides';
import { useAppStore } from '../store/useAppStore';
import { filterContentEntries, isSpoilerContent } from '../lib/filters';
import { Badge } from '../components/ui/Badge';
import { SpoilerBlock } from '../components/ui/SpoilerBlock';
import { EmptyState } from '../components/ui/EmptyState';
import type { ContentEntry } from '../types/content';
import { getCategoryInfo } from '../data/categories';

function GuideCard({ entry }: { entry: ContentEntry }) {
  const [expanded, setExpanded] = useState(false);
  const { addRecentlyViewed } = useAppStore();
  const catInfo = getCategoryInfo(entry.category);

  function handleExpand() {
    setExpanded(!expanded);
    if (!expanded) addRecentlyViewed(entry.id);
  }

  return (
    <div className="bg-surface rounded-2xl card-shadow border border-border-light overflow-hidden transition-all hover:card-shadow-hover">
      <button
        onClick={handleExpand}
        className="w-full flex items-start gap-3 p-4 text-right cursor-pointer"
      >
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
          style={{ backgroundColor: (catInfo?.color ?? '#7B68C4') + '15' }}
        >
          <BookOpen size={20} style={{ color: catInfo?.color ?? '#7B68C4' }} />
        </div>
        <div className="flex-1 min-w-0">
          {entry.englishTerm && (
            <span className="english-term text-xs mb-1">{entry.englishTerm}</span>
          )}
          <h3 className="font-semibold text-text text-sm">{entry.hebrewTitle}</h3>
          <p className="text-xs text-text-muted mt-1 line-clamp-2">{entry.shortAnswer}</p>
          <div className="flex gap-2 mt-2">
            {catInfo && <Badge variant="muted">{catInfo.hebrewName}</Badge>}
            <Badge variant="primary">רמה {entry.minLevel}+</Badge>
          </div>
        </div>
        <ChevronDown
          size={16}
          className={`shrink-0 mt-1 text-text-muted transition-transform duration-300 ${
            expanded ? 'rotate-180' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 border-t border-border-light pt-3">
              <div className="text-sm leading-relaxed text-text whitespace-pre-line">
                {entry.detailedAnswer}
              </div>

              {entry.quickTips && entry.quickTips.length > 0 && (
                <div className="mt-3 bg-primary/5 rounded-xl p-3">
                  <p className="text-xs font-semibold text-primary mb-1.5">טיפים:</p>
                  <ul className="space-y-1">
                    {entry.quickTips.map((tip, i) => (
                      <li key={i} className="text-xs text-text/80 flex items-start gap-1.5">
                        <span className="text-primary mt-0.5">•</span>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {entry.mistakesToAvoid && entry.mistakesToAvoid.length > 0 && (
                <div className="mt-3 bg-accent/5 rounded-xl p-3">
                  <p className="text-xs font-semibold text-accent mb-1.5">שגיאות נפוצות:</p>
                  <ul className="space-y-1">
                    {entry.mistakesToAvoid.map((m, i) => (
                      <li key={i} className="text-xs text-text/80 flex items-start gap-1.5">
                        <span className="text-accent mt-0.5">✕</span>
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function GuidePage() {
  const { playerLevel, spoilerMode } = useAppStore();

  const filtered = useMemo(
    () => filterContentEntries(guidesData, playerLevel, spoilerMode, null),
    [playerLevel, spoilerMode]
  );

  const spoilerItems = useMemo(() => {
    if (spoilerMode !== 'reveal') return [];
    return guidesData.filter((item) => isSpoilerContent(item, playerLevel));
  }, [playerLevel, spoilerMode]);

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
          <BookOpen size={20} className="text-purple-600" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-text">מדריכים</h1>
          <p className="text-xs text-text-muted">{filtered.length} מדריכים לרמה שלכם</p>
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map((entry) => (
          <GuideCard key={entry.id} entry={entry} />
        ))}
      </div>

      {spoilerItems.length > 0 && (
        <SpoilerBlock label={`${spoilerItems.length} מדריכים מרמות גבוהות יותר`}>
          <div className="space-y-3 mt-3">
            {spoilerItems.map((entry) => (
              <GuideCard key={entry.id} entry={entry} />
            ))}
          </div>
        </SpoilerBlock>
      )}

      {filtered.length === 0 && spoilerItems.length === 0 && (
        <EmptyState title="אין מדריכים זמינים" description="נסו לשנות את הרמה" type="filter" />
      )}
    </div>
  );
}
