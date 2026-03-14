import { useMemo } from 'react';
import { Lightbulb } from 'lucide-react';
import { tipsData } from '../data/tips';
import { useAppStore } from '../store/useAppStore';
import { filterContentEntries, isSpoilerContent } from '../lib/filters';
import { TipCard } from '../components/cards/TipCard';
import { SpoilerBlock } from '../components/ui/SpoilerBlock';
import { EmptyState } from '../components/ui/EmptyState';
import { getLevelBand, LEVEL_BANDS, type LevelBand } from '../types/content';

export function TipsPage() {
  const { playerLevel, spoilerMode } = useAppStore();
  const currentBand = getLevelBand(playerLevel);

  const filtered = useMemo(
    () => filterContentEntries(tipsData, playerLevel, spoilerMode, null),
    [playerLevel, spoilerMode]
  );

  const spoilerItems = useMemo(() => {
    if (spoilerMode !== 'reveal') return [];
    return tipsData.filter((item) => isSpoilerContent(item, playerLevel));
  }, [playerLevel, spoilerMode]);

  const grouped = useMemo(() => {
    const groups: Record<LevelBand, typeof filtered> = {
      beginner: [],
      early: [],
      mid: [],
      advanced: [],
    };
    filtered.forEach((item) => {
      groups[item.levelBand].push(item);
    });
    return groups;
  }, [filtered]);

  const bandOrder: LevelBand[] = ['beginner', 'early', 'mid', 'advanced'];
  const currentBandIdx = bandOrder.indexOf(currentBand);
  const sortedBands = [
    ...bandOrder.slice(currentBandIdx),
    ...bandOrder.slice(0, currentBandIdx),
  ].filter((b) => grouped[b].length > 0);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
          <Lightbulb size={20} className="text-amber-600" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-text">טיפים וטריקים</h1>
          <p className="text-xs text-text-muted">{filtered.length} טיפים לרמה שלכם</p>
        </div>
      </div>

      {sortedBands.map((band) => (
        <div key={band}>
          <h2 className="font-bold text-text mb-3 flex items-center gap-2">
            {LEVEL_BANDS[band].hebrewName}
            {band === currentBand && (
              <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">
                אתם כאן
              </span>
            )}
          </h2>
          <div className="space-y-3">
            {grouped[band].map((tip) => (
              <TipCard key={tip.id} entry={tip} />
            ))}
          </div>
        </div>
      ))}

      {spoilerItems.length > 0 && (
        <SpoilerBlock label={`${spoilerItems.length} טיפים מרמות גבוהות יותר`}>
          <div className="space-y-3 mt-3">
            {spoilerItems.map((tip) => (
              <TipCard key={tip.id} entry={tip} />
            ))}
          </div>
        </SpoilerBlock>
      )}

      {filtered.length === 0 && (
        <EmptyState title="אין טיפים זמינים" description="נסו לשנות את הרמה" type="filter" />
      )}
    </div>
  );
}
