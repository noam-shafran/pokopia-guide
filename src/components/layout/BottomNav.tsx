import { useLocation, useNavigate } from 'react-router-dom';
import { Home, HelpCircle, BookOpen, Grid3X3, Languages } from 'lucide-react';

const navItems = [
  { path: '/', icon: Home, label: 'בית' },
  { path: '/faq', icon: HelpCircle, label: 'שאלות' },
  { path: '/guide', icon: BookOpen, label: 'מדריכים' },
  { path: '/encyclopedia', icon: Grid3X3, label: 'אנציקלופדיה' },
  { path: '/glossary', icon: Languages, label: 'מילון' },
];

export function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-surface/90 backdrop-blur-lg border-t border-border-light md:hidden">
      <div className="flex items-center justify-around px-2 py-1 pb-[max(0.25rem,env(safe-area-inset-bottom))]">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl transition-all cursor-pointer min-w-[3.5rem] ${
                isActive
                  ? 'text-primary'
                  : 'text-text-muted hover:text-text'
              }`}
            >
              <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
