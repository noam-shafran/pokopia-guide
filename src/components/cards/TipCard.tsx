import { useState } from 'react';
import { Lightbulb, ChevronDown, Bookmark, BookmarkCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { ContentEntry } from '../../types/content';
import { useAppStore } from '../../store/useAppStore';
import { Badge } from '../ui/Badge';

interface TipCardProps {
  entry: ContentEntry;
}

export function TipCard({ entry }: TipCardProps) {
  const [expanded, setExpanded] = useState(false);
  const { pinnedIds, togglePin, addRecentlyViewed } = useAppStore();
  const isPinned = pinnedIds.includes(entry.id);

  function handleExpand() {
    setExpanded(!expanded);
    if (!expanded) addRecentlyViewed(entry.id);
  }

  return (
    <div className="bg-surface rounded-2xl card-shadow border border-secondary/20 overflow-hidden transition-all hover:card-shadow-hover">
      <button
        onClick={handleExpand}
        className="w-full flex items-start gap-3 p-4 text-right cursor-pointer"
      >
        <div className="w-10 h-10 rounded-xl bg-secondary/15 flex items-center justify-center shrink-0">
          <Lightbulb size={20} className="text-amber-600" />
        </div>
        <div className="flex-1 min-w-0">
          {entry.englishTerm && (
            <span className="english-term text-xs mb-1">{entry.englishTerm}</span>
          )}
          <h3 className="font-semibold text-text leading-relaxed text-sm">{entry.hebrewTitle}</h3>
          <p className="text-xs text-text-muted mt-1 line-clamp-2">{entry.shortAnswer}</p>
          <Badge variant="secondary" size="sm">
            רמה {entry.minLevel}+
          </Badge>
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
            <div className="px-4 pb-4 border-t border-secondary/10 pt-3">
              <p className="text-sm leading-relaxed text-text whitespace-pre-line">
                {entry.detailedAnswer}
              </p>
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
