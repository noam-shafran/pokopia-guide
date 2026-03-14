import { useState } from 'react';
import { ChevronDown, Bookmark, BookmarkCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { ContentEntry } from '../../types/content';
import { useAppStore } from '../../store/useAppStore';
import { Badge } from '../ui/Badge';
import { getCategoryInfo } from '../../data/categories';

interface FaqCardProps {
  entry: ContentEntry;
}

export function FaqCard({ entry }: FaqCardProps) {
  const [expanded, setExpanded] = useState(false);
  const { pinnedIds, togglePin, addRecentlyViewed } = useAppStore();
  const isPinned = pinnedIds.includes(entry.id);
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
        <div className="flex-1 min-w-0">
          {entry.englishTerm && (
            <span className="english-term text-sm mb-1">{entry.englishTerm}</span>
          )}
          <h3 className="font-semibold text-text leading-relaxed">
            {entry.hebrewQuestion || entry.hebrewTitle}
          </h3>
          {!expanded && (
            <p className="text-sm text-text-muted mt-1 line-clamp-2">{entry.shortAnswer}</p>
          )}
          <div className="flex items-center gap-2 mt-2">
            {catInfo && (
              <Badge variant="muted">{catInfo.hebrewName}</Badge>
            )}
            <Badge variant="primary">רמה {entry.minLevel}+</Badge>
          </div>
        </div>
        <ChevronDown
          size={20}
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
              <p className="text-sm leading-relaxed text-text whitespace-pre-line">
                {entry.detailedAnswer}
              </p>

              {entry.quickTips && entry.quickTips.length > 0 && (
                <div className="mt-3 bg-primary/5 rounded-xl p-3">
                  <p className="text-xs font-semibold text-primary mb-1.5">טיפים מהירים:</p>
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
                  <p className="text-xs font-semibold text-accent mb-1.5">טעויות נפוצות:</p>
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

              {entry.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-3">
                  {entry.tags.slice(0, 6).map((tag) => (
                    <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-border-light text-text-muted">
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex justify-end mt-3">
                <button
                  onClick={(e) => { e.stopPropagation(); togglePin(entry.id); }}
                  className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs transition-all cursor-pointer ${
                    isPinned ? 'text-accent bg-accent/10' : 'text-text-muted hover:text-accent hover:bg-accent/5'
                  }`}
                >
                  {isPinned ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
                  {isPinned ? 'שמור' : 'שמירה'}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
