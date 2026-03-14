import type { ContentCategory } from '../../types/content';
import { categories } from '../../data/categories';

interface CategoryFilterProps {
  selected: ContentCategory | null;
  onChange: (category: ContentCategory | null) => void;
  availableCategories?: ContentCategory[];
}

export function CategoryFilter({ selected, onChange, availableCategories }: CategoryFilterProps) {
  const displayCategories = availableCategories
    ? categories.filter((c) => availableCategories.includes(c.id))
    : categories;

  return (
    <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
      <button
        onClick={() => onChange(null)}
        className={`shrink-0 px-3 py-1.5 rounded-full text-sm font-medium transition-all cursor-pointer ${
          selected === null
            ? 'bg-primary text-white'
            : 'bg-surface-hover text-text-muted hover:text-text'
        }`}
      >
        הכל
      </button>
      {displayCategories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onChange(selected === cat.id ? null : cat.id)}
          className={`shrink-0 px-3 py-1.5 rounded-full text-sm font-medium transition-all cursor-pointer ${
            selected === cat.id
              ? 'text-white'
              : 'bg-surface-hover text-text-muted hover:text-text'
          }`}
          style={selected === cat.id ? { backgroundColor: cat.color } : undefined}
        >
          {cat.hebrewName}
        </button>
      ))}
    </div>
  );
}
