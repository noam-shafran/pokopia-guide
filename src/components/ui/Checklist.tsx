import { Check } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import type { ChecklistItem } from '../../types/content';

interface ChecklistProps {
  title: string;
  items: ChecklistItem[];
}

export function Checklist({ title, items }: ChecklistProps) {
  const { completedChecklistIds, toggleChecklistItem } = useAppStore();
  const completedCount = items.filter((i) => completedChecklistIds.includes(i.id)).length;

  return (
    <div className="bg-surface rounded-2xl card-shadow border border-border-light p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-text text-sm">{title}</h3>
        <span className="text-xs text-text-muted">
          {completedCount}/{items.length}
        </span>
      </div>

      <div className="w-full bg-border-light rounded-full h-1.5 mb-3">
        <div
          className="bg-primary rounded-full h-1.5 transition-all duration-500"
          style={{ width: `${(completedCount / items.length) * 100}%` }}
        />
      </div>

      <div className="space-y-1.5">
        {items.map((item) => {
          const completed = completedChecklistIds.includes(item.id);
          return (
            <button
              key={item.id}
              onClick={() => toggleChecklistItem(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-right transition-all cursor-pointer ${
                completed ? 'bg-primary/5' : 'hover:bg-surface-hover'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-all ${
                  completed ? 'bg-primary border-primary' : 'border-border'
                }`}
              >
                {completed && <Check size={12} className="text-white" />}
              </div>
              <span
                className={`text-sm ${
                  completed ? 'text-text-muted line-through' : 'text-text'
                }`}
              >
                {item.text}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
