import { useNavigate } from 'react-router-dom';
import {
  HelpCircle, BookOpen, Grid3X3, Languages, Lightbulb,
  Sparkles, ChevronLeft, CheckSquare,
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { getLevelBand, LEVEL_BANDS } from '../types/content';
import { RelevantNow } from '../components/features/RelevantNow';
import { Checklist } from '../components/ui/Checklist';
import { checklistsData } from '../data/checklists';
import { TipCard } from '../components/cards/TipCard';
import { tipsData } from '../data/tips';
import { filterContentEntries } from '../lib/filters';

const quickActions = [
  { path: '/faq', icon: HelpCircle, label: 'שאלות נפוצות', color: '#2B9E8F' },
  { path: '/guide', icon: BookOpen, label: 'מדריכים', color: '#7B68C4' },
  { path: '/tips', icon: Lightbulb, label: 'טיפים', color: '#F5C542' },
  { path: '/encyclopedia', icon: Grid3X3, label: 'אנציקלופדיה', color: '#4A9DE8' },
  { path: '/glossary', icon: Languages, label: 'מילון', color: '#27AE60' },
];

export function HomePage() {
  const navigate = useNavigate();
  const { playerLevel, spoilerMode } = useAppStore();
  const band = getLevelBand(playerLevel);
  const bandInfo = LEVEL_BANDS[band];

  const relevantTips = filterContentEntries(tipsData, playerLevel, spoilerMode, null).slice(0, 2);

  const checklistKey = band === 'beginner' ? 'beginner-essentials'
    : band === 'early' ? 'early-progression'
    : band === 'mid' ? 'mid-goals'
    : 'advanced-mastery';
  const checklist = checklistsData[checklistKey];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-l from-primary to-primary-dark rounded-2xl p-5 text-white">
        <div className="flex items-center gap-2 mb-1">
          <Sparkles size={20} />
          <span className="text-white/80 text-sm">שלום, מאמן!</span>
        </div>
        <h2 className="text-xl font-bold mb-1">רמה {playerLevel} — {bandInfo.hebrewName}</h2>
        <p className="text-white/70 text-sm">הנה מה שרלוונטי עבורכם עכשיו</p>
      </div>

      {/* Relevant Now */}
      <RelevantNow />

      {/* Quick Actions */}
      <div>
        <h2 className="font-bold text-text mb-3">ניווט מהיר</h2>
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
          {quickActions.map((action) => (
            <button
              key={action.path}
              onClick={() => navigate(action.path)}
              className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-surface card-shadow
                         border border-border-light hover:card-shadow-hover transition-all cursor-pointer"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: action.color + '15' }}
              >
                <action.icon size={20} style={{ color: action.color }} />
              </div>
              <span className="text-xs font-medium text-text">{action.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Featured Tips */}
      {relevantTips.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-text">טיפים לרמה שלכם</h2>
            <button
              onClick={() => navigate('/tips')}
              className="flex items-center gap-1 text-xs text-primary font-medium cursor-pointer hover:underline"
            >
              כל הטיפים
              <ChevronLeft size={14} />
            </button>
          </div>
          <div className="space-y-3">
            {relevantTips.map((tip) => (
              <TipCard key={tip.id} entry={tip} />
            ))}
          </div>
        </div>
      )}

      {/* Checklist */}
      {checklist && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <CheckSquare size={18} className="text-primary" />
            <h2 className="font-bold text-text">רשימת ביצוע</h2>
          </div>
          <Checklist title={checklist.title} items={checklist.items} />
        </div>
      )}
    </div>
  );
}
