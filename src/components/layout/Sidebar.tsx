import { useLocation, useNavigate } from 'react-router-dom';
import {
  Home, HelpCircle, BookOpen, Grid3X3, Languages,
  Lightbulb, Bookmark, Clock,
} from 'lucide-react';

const mainNav = [
  { path: '/', icon: Home, label: 'דף הבית' },
  { path: '/faq', icon: HelpCircle, label: 'שאלות נפוצות' },
  { path: '/guide', icon: BookOpen, label: 'מדריכים' },
  { path: '/tips', icon: Lightbulb, label: 'טיפים' },
  { path: '/encyclopedia', icon: Grid3X3, label: 'אנציקלופדיה' },
  { path: '/glossary', icon: Languages, label: 'מילון מונחים' },
];

const secondaryNav = [
  { path: '/pinned', icon: Bookmark, label: 'שמורים' },
  { path: '/recent', icon: Clock, label: 'נצפו לאחרונה' },
];

export function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <aside className="hidden md:flex flex-col w-56 shrink-0 bg-surface border-l border-border-light h-[calc(100dvh-57px)] sticky top-[57px] overflow-y-auto">
      <nav className="flex flex-col gap-1 p-3">
        {mainNav.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer text-right ${
                isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-text-muted hover:bg-surface-hover hover:text-text'
              }`}
            >
              <item.icon size={18} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="border-t border-border-light mx-3 my-2" />

      <nav className="flex flex-col gap-1 p-3">
        {secondaryNav.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex items-center gap-3 px-3 py-2 rounded-xl text-sm transition-all cursor-pointer text-right ${
                isActive
                  ? 'bg-primary/10 text-primary font-medium'
                  : 'text-text-muted hover:bg-surface-hover hover:text-text'
              }`}
            >
              <item.icon size={16} />
              {item.label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
