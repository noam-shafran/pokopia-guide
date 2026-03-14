import { useState } from 'react';
import { ChevronDown, Bookmark, BookmarkCheck, Package, MapPin, Zap, CircleDot } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { ContentEntry, ContentCategory } from '../../types/content';
import { useAppStore } from '../../store/useAppStore';
import { Badge } from '../ui/Badge';
import { getCategoryInfo } from '../../data/categories';

const categoryIcons: Partial<Record<ContentCategory, React.ReactNode>> = {
  items: <Package size={24} className="text-blue-500" />,
  locations: <MapPin size={24} className="text-green-500" />,
  moves: <Zap size={24} className="text-amber-500" />,
  pokemon: <CircleDot size={24} className="text-red-500" />,
};

interface EncyclopediaCardProps {
  entry: ContentEntry;
}

export function EncyclopediaCard({ entry }: EncyclopediaCardProps) {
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
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
          style={{ backgroundColor: (catInfo?.color ?? '#2B9E8F') + '15' }}
        >
          {categoryIcons[entry.category] ?? (
            <Package size={24} style={{ color: catInfo?.color ?? '#2B9E8F' }} />
          )}
        </div>
        <div className="flex-1 min-w-0">
          {entry.englishTerm && (
            <span className="english-term text-base">{entry.englishTerm}</span>
          )}
          <h3 className="font-semibold text-text text-sm">{entry.hebrewTitle}</h3>
          <p className="text-xs text-text-muted mt-1 line-clamp-2">{entry.shortAnswer}</p>
          <div className="flex items-center gap-2 mt-2">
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
              <p className="text-sm leading-relaxed text-text whitespace-pre-line">
                {entry.detailedAnswer}
              </p>

              {entry.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-3">
                  {entry.tags.slice(0, 8).map((tag) => (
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
