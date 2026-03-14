import { Search, Filter } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description?: string;
  type?: 'search' | 'filter' | 'generic';
}

const icons = {
  search: <Search size={48} className="text-text-light" />,
  filter: <Filter size={48} className="text-text-light" />,
  generic: <Search size={48} className="text-text-light" />,
};

export function EmptyState({ title, description, type = 'generic' }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="mb-4 opacity-40">{icons[type]}</div>
      <h3 className="text-lg font-semibold text-text-muted mb-2">{title}</h3>
      {description && <p className="text-sm text-text-light max-w-xs">{description}</p>}
    </div>
  );
}
