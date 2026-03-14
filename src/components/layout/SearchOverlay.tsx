import { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowLeft, HelpCircle, BookOpen, Lightbulb, Grid3X3, Languages } from 'lucide-react';
import { searchAll, type SearchResult } from '../../lib/search';
import { useAppStore } from '../../store/useAppStore';
import { useNavigate } from 'react-router-dom';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const typeIcons: Record<string, React.ReactNode> = {
  faq: <HelpCircle size={16} className="text-primary" />,
  guide: <BookOpen size={16} className="text-purple-500" />,
  tip: <Lightbulb size={16} className="text-amber-500" />,
  card: <Grid3X3 size={16} className="text-blue-500" />,
  glossary: <Languages size={16} className="text-green-500" />,
};

const typeLabels: Record<string, string> = {
  faq: 'שאלה',
  guide: 'מדריך',
  tip: 'טיפ',
  card: 'כרטיס',
  glossary: 'מילון',
};

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const { addSearchQuery, searchHistory } = useAppStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setResults([]);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    if (query.trim().length >= 2) {
      setResults(searchAll(query));
    } else {
      setResults([]);
    }
  }, [query]);

  function handleSelect(result: SearchResult) {
    addSearchQuery(query);
    onClose();
    if (result.type === 'glossary') {
      navigate('/glossary');
    } else if (result.type === 'faq') {
      navigate('/faq');
    } else if (result.type === 'guide') {
      navigate('/guide');
    } else if (result.type === 'tip') {
      navigate('/tips');
    } else {
      navigate('/encyclopedia');
    }
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-md animate-fade-in">
      <div className="max-w-2xl mx-auto px-4 pt-4">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-surface-hover cursor-pointer transition-all">
            <X size={20} />
          </button>
          <div className="flex-1 relative">
            <Search size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="חפשו מונח באנגלית או שאלה בעברית..."
              className="w-full pr-10 pl-4 py-3 rounded-xl bg-surface border border-border
                         text-text placeholder:text-text-light focus:outline-none
                         focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm"
              dir="auto"
            />
          </div>
        </div>

        {query.length < 2 && searchHistory.length > 0 && (
          <div className="mb-4">
            <p className="text-xs text-text-muted mb-2 font-medium">חיפושים אחרונים</p>
            <div className="flex flex-wrap gap-2">
              {searchHistory.map((q) => (
                <button
                  key={q}
                  onClick={() => setQuery(q)}
                  className="px-3 py-1 rounded-full bg-surface-hover text-sm text-text-muted
                             hover:text-text transition-all cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="max-h-[70vh] overflow-y-auto">
          {results.map((result) => (
            <button
              key={result.id}
              onClick={() => handleSelect(result)}
              className="w-full flex items-start gap-3 p-3 rounded-xl hover:bg-surface-hover
                         transition-all cursor-pointer text-right mb-1"
            >
              <div className="mt-1 shrink-0">{typeIcons[result.type]}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  {result.englishTerm && (
                    <span className="english-term text-sm">{result.englishTerm}</span>
                  )}
                  <span className="text-xs text-text-muted">{typeLabels[result.type]}</span>
                </div>
                <p className="text-sm font-medium text-text truncate">{result.title}</p>
                <p className="text-xs text-text-muted truncate">{result.subtitle}</p>
              </div>
              <ArrowLeft size={14} className="mt-2 text-text-light shrink-0" />
            </button>
          ))}

          {query.length >= 2 && results.length === 0 && (
            <div className="text-center py-12">
              <Search size={40} className="mx-auto mb-3 text-text-light opacity-40" />
              <p className="text-text-muted">לא נמצאו תוצאות עבור "{query}"</p>
              <p className="text-xs text-text-light mt-1">נסו מונח אחר או בדקו את האיות</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
