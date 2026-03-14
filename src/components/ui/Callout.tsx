import { AlertTriangle, Lightbulb, Star, Info } from 'lucide-react';
import type { ReactNode } from 'react';

interface CalloutProps {
  children: ReactNode;
  type?: 'tip' | 'warning' | 'best-practice' | 'info';
  title?: string;
}

const styles = {
  tip: {
    bg: 'bg-primary/5 border-primary/30',
    icon: <Lightbulb size={18} className="text-primary shrink-0" />,
    defaultTitle: 'טיפ',
  },
  warning: {
    bg: 'bg-accent/5 border-accent/30',
    icon: <AlertTriangle size={18} className="text-accent shrink-0" />,
    defaultTitle: 'שימו לב',
  },
  'best-practice': {
    bg: 'bg-secondary/10 border-secondary/40',
    icon: <Star size={18} className="text-amber-600 shrink-0" />,
    defaultTitle: 'עצה מומלצת',
  },
  info: {
    bg: 'bg-blue-50 border-blue-200',
    icon: <Info size={18} className="text-blue-500 shrink-0" />,
    defaultTitle: 'מידע',
  },
};

export function Callout({ children, type = 'tip', title }: CalloutProps) {
  const style = styles[type];
  return (
    <div className={`rounded-xl border-2 p-4 ${style.bg}`}>
      <div className="flex items-center gap-2 mb-1 font-semibold text-sm">
        {style.icon}
        <span>{title || style.defaultTitle}</span>
      </div>
      <div className="text-sm leading-relaxed text-text/80">{children}</div>
    </div>
  );
}
