import type { GlossaryEntry } from '../../types/content';
import { Badge } from '../ui/Badge';
import { getCategoryInfo } from '../../data/categories';

interface GlossaryCardProps {
  entry: GlossaryEntry;
}

export function GlossaryCard({ entry }: GlossaryCardProps) {
  const catInfo = getCategoryInfo(entry.category);

  return (
    <div className="bg-surface rounded-2xl card-shadow border border-border-light p-4 transition-all hover:card-shadow-hover">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <span className="english-term text-lg">{entry.englishTerm}</span>
          <p className="text-sm text-text leading-relaxed mt-1">
            {entry.hebrewExplanation}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 mt-3">
        {catInfo && <Badge variant="muted">{catInfo.hebrewName}</Badge>}
        <Badge variant="primary">רמה {entry.minLevel}+</Badge>
        {entry.relatedTerms && entry.relatedTerms.length > 0 && (
          <div className="flex gap-1 mr-auto">
            {entry.relatedTerms.slice(0, 3).map((term) => (
              <span
                key={term}
                className="text-[10px] px-1.5 py-0.5 rounded bg-primary/5 text-primary font-english"
              >
                {term}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
