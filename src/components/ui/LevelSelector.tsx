import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Sparkles } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { getLevelBand, LEVEL_BANDS } from '../../types/content';

interface LevelSelectorProps {
  compact?: boolean;
}

export function LevelSelector({ compact = false }: LevelSelectorProps) {
  const { playerLevel, setPlayerLevel } = useAppStore();
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const band = getLevelBand(playerLevel);
  const bandInfo = LEVEL_BANDS[band];

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`
          flex items-center gap-2 rounded-xl border-2 border-primary/20
          bg-primary/5 hover:bg-primary/10 transition-all cursor-pointer
          ${compact ? 'px-2 py-1' : 'px-3 py-2'}
        `}
      >
        <Sparkles size={compact ? 14 : 16} className="text-primary" />
        <span className={`font-semibold text-primary ${compact ? 'text-xs' : 'text-sm'}`}>
          רמה {playerLevel}
        </span>
        <ChevronDown size={14} className={`text-primary transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full mt-2 left-0 right-auto z-50 w-72 rounded-2xl bg-surface card-shadow border border-border-light p-4 animate-fade-in">
          <p className="text-sm font-semibold mb-3 text-text">בחרו את הרמה הנוכחית שלכם</p>

          <input
            type="range"
            min={1}
            max={50}
            value={playerLevel}
            onChange={(e) => setPlayerLevel(Number(e.target.value))}
            className="w-full accent-primary mb-2"
            dir="ltr"
          />

          <div className="flex justify-between text-xs text-text-muted mb-3" dir="ltr">
            <span>1</span>
            <span>10</span>
            <span>20</span>
            <span>35</span>
            <span>50</span>
          </div>

          <div className="bg-primary/5 rounded-xl p-3 text-center">
            <span className="text-2xl font-bold text-primary">{playerLevel}</span>
            <p className="text-xs text-text-muted mt-1">{bandInfo.hebrewName}</p>
          </div>

          <div className="grid grid-cols-4 gap-1 mt-3">
            {Object.entries(LEVEL_BANDS).map(([key, info]) => (
              <button
                key={key}
                onClick={() => setPlayerLevel(info.min)}
                className={`text-xs py-1.5 rounded-lg transition-all cursor-pointer ${
                  band === key
                    ? 'bg-primary text-white font-semibold'
                    : 'bg-surface-hover hover:bg-border-light text-text-muted'
                }`}
              >
                {info.hebrewName}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
