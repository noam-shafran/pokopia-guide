import { useState } from 'react';
import { EyeOff, Eye } from 'lucide-react';

interface SpoilerBlockProps {
  children: React.ReactNode;
  label?: string;
}

export function SpoilerBlock({ children, label = 'תוכן עתידי — לחצו לחשיפה' }: SpoilerBlockProps) {
  const [revealed, setRevealed] = useState(false);

  if (revealed) {
    return (
      <div className="relative">
        <button
          onClick={() => setRevealed(false)}
          className="absolute top-2 left-2 z-10 flex items-center gap-1 text-xs text-text-muted hover:text-text cursor-pointer"
        >
          <EyeOff size={12} />
          הסתר
        </button>
        <div className="animate-fade-in">{children}</div>
      </div>
    );
  }

  return (
    <button
      onClick={() => setRevealed(true)}
      className="w-full rounded-xl border-2 border-dashed border-border p-6 text-center
                 backdrop-blur-sm bg-surface-hover/50 hover:bg-surface-hover
                 transition-all cursor-pointer group"
    >
      <Eye size={24} className="mx-auto mb-2 text-text-muted group-hover:text-primary transition-colors" />
      <p className="text-sm text-text-muted group-hover:text-text transition-colors">{label}</p>
    </button>
  );
}
