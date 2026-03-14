import { useState } from 'react';
import { Sparkles, BookOpen, Shield } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { LEVEL_BANDS } from '../../types/content';
import { Button } from '../ui/Button';

const steps = [
  {
    icon: <Sparkles size={40} className="text-primary" />,
    title: 'ברוכים הבאים ל-Pokopia Guide!',
    description: 'המדריך האישי שלכם להרפתקה ב-Pokopia. נעזור לכם להתקדם בצורה הכי חכמה.',
  },
  {
    icon: <BookOpen size={40} className="text-secondary" />,
    title: 'תוכן מותאם לרמה שלכם',
    description: 'בחרו את הרמה הנוכחית שלכם ותראו רק מה שרלוונטי. בלי ספוילרים, בלי עומס.',
  },
  {
    icon: <Shield size={40} className="text-accent" />,
    title: 'מוגן מספוילרים',
    description: 'תוכן עתידי מוסתר כברירת מחדל. תמיד תוכלו לשנות את ההגדרה הזו.',
  },
];

export function Onboarding() {
  const [step, setStep] = useState(0);
  const [selectedLevel, setSelectedLevel] = useState(1);
  const { completeOnboarding, setPlayerLevel } = useAppStore();

  function handleFinish() {
    setPlayerLevel(selectedLevel);
    completeOnboarding();
  }

  if (step < steps.length) {
    const current = steps[step];
    return (
      <div className="fixed inset-0 z-[60] bg-background flex items-center justify-center p-6">
        <div className="max-w-sm text-center animate-fade-in">
          <div className="mb-6">{current.icon}</div>
          <h2 className="text-xl font-bold text-text mb-3">{current.title}</h2>
          <p className="text-text-muted leading-relaxed mb-8">{current.description}</p>

          <div className="flex items-center justify-center gap-3 mb-6">
            {steps.map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full transition-all ${
                  i === step ? 'bg-primary w-6' : i < step ? 'bg-primary/40' : 'bg-border'
                }`}
              />
            ))}
          </div>

          <Button onClick={() => setStep(step + 1)} size="lg" className="w-full">
            {step < steps.length - 1 ? 'המשך' : 'בואו נתחיל!'}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[60] bg-background flex items-center justify-center p-6">
      <div className="max-w-sm text-center animate-fade-in">
        <h2 className="text-xl font-bold text-text mb-2">מה הרמה שלכם?</h2>
        <p className="text-text-muted text-sm mb-6">בחרו את הרמה הנוכחית שלכם במשחק</p>

        <div className="bg-surface rounded-2xl p-6 card-shadow mb-4">
          <span className="text-4xl font-bold text-primary">{selectedLevel}</span>
          <input
            type="range"
            min={1}
            max={50}
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(Number(e.target.value))}
            className="w-full accent-primary mt-4"
            dir="ltr"
          />
          <div className="flex justify-between text-xs text-text-muted mt-1" dir="ltr">
            <span>1</span>
            <span>50</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 mb-6">
          {Object.entries(LEVEL_BANDS).map(([, info]) => (
            <button
              key={info.hebrewName}
              onClick={() => setSelectedLevel(info.min)}
              className="text-xs py-2 px-3 rounded-xl bg-surface-hover hover:bg-border-light
                         text-text-muted transition-all cursor-pointer"
            >
              {info.hebrewName}
            </button>
          ))}
        </div>

        <Button onClick={handleFinish} size="lg" className="w-full">
          יאללה, קדימה!
        </Button>
      </div>
    </div>
  );
}
