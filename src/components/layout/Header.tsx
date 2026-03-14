import { Search } from 'lucide-react';
import { LevelSelector } from '../ui/LevelSelector';

interface HeaderProps {
  onSearchOpen: () => void;
}

export function Header({ onSearchOpen }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-surface/80 backdrop-blur-lg border-b border-border-light">
      <div className="max-w-5xl mx-auto flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
            <span className="text-white text-sm font-bold">P</span>
          </div>
          <h1 className="text-lg font-bold text-text hidden sm:block">
            Pokopia Guide
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <LevelSelector compact />
          <button
            onClick={onSearchOpen}
            className="flex items-center gap-2 px-3 py-2 rounded-xl
                       bg-surface-hover hover:bg-border-light transition-all cursor-pointer
                       text-text-muted text-sm"
          >
            <Search size={16} />
            <span className="hidden sm:inline">חיפוש...</span>
          </button>
        </div>
      </div>
    </header>
  );
}
