import { useState } from 'react';
import { Home, RotateCcw, Sparkles, Trophy } from 'lucide-react';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { QuizEngine } from '../components/QuizEngine';
import { RippleButton } from '../components/RippleButton';
import { DEVELOPERS, FINAL_CHALLENGE_QUESTIONS } from '../data/educationalContent';

function getPerformanceFeedback(score: number, total: number) {
  const ratio = total > 0 ? score / total : 0;
  if (ratio === 1) {
    return {
      rank: 'مستكشف تقني متميّز',
      message:
        'إنجاز باهر! لقد أتقنت فهم تطور تكنولوجيا المعلومات، وقانون مور، وطاقة الخوادم، والتحول الرقمي بامتياز.',
      accent: 'text-[#00BFFF]',
    };
  }
  if (ratio >= 0.6) {
    return {
      rank: 'باحث رقمي متقدّم',
      message:
        'أداء رائع جداً! لديك أساس قوي في مفاهيم تكنولوجيا المعلومات الحديثة، وبمراجعة سريعة ستصل للدرجة الكاملة.',
      accent: 'text-[#00BFFF]',
    };
  }
  return {
    rank: 'مبادر نحو المستقبل',
    message:
      'بداية جيدة! كل محاولة تقرّبك أكثر من فهم أسرار التكنولوجيا الحديثة. أعد المحاولة الآن لتتجاوز نتيجتك!',
    accent: 'text-[#FF2D95]',
  };
}

export function ChallengePage() {
  const [result, setResult] = useState<{ score: number; total: number } | null>(null);
  const [attemptKey, setAttemptKey] = useState(0);

  const handleRetry = () => {
    setResult(null);
    setAttemptKey((k) => k + 1);
  };

  const percentage = result ? Math.round((result.score / result.total) * 100) : 0;
  const feedback = result ? getPerformanceFeedback(result.score, result.total) : null;

  // SVG Circular ring math
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      <header className="space-y-2.5 text-center sm:text-right">
        <p className="text-xs sm:text-sm font-semibold text-[#FF2D95]">
          المحطة الختامية · التقييم الشامل
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#F5F5F5]">
          التحدي النهائي 🏆
        </h1>
        <p className="text-sm sm:text-base text-[#F5F5F5]/75">
          أسئلة شاملة تجمع بين تطور تكنولوجيا المعلومات، قانون مور، طاقة الخوادم، والتحول الرقمي.
        </p>
      </header>

      {result === null ? (
        <QuizEngine
          key={attemptKey}
          questions={FINAL_CHALLENGE_QUESTIONS}
          onComplete={(score, total) => setResult({ score, total })}
          finishButtonLabel="احسب النتيجة النهائية 🏆"
        />
      ) : (
        <div className="glass-panel rounded-3xl p-6 sm:p-10 text-center space-y-7 border-[#FF2D95]/45 neon-glow-rose animate-celebrate">
          {/* Animated Score Ring */}
          <div className="relative w-36 h-36 mx-auto flex items-center justify-center">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120" aria-hidden="true">
              <circle
                cx="60"
                cy="60"
                r={radius}
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="8"
              />
              <circle
                cx="60"
                cy="60"
                r={radius}
                fill="none"
                stroke="url(#scoreGrad)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                className="transition-all duration-700 ease-out"
              />
              <defs>
                <linearGradient id="scoreGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FF2D95" />
                  <stop offset="100%" stopColor="#00BFFF" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-3xl font-extrabold text-[#F5F5F5]">
                <AnimatedCounter value={percentage} />
                <span className="font-mono-tech text-lg text-[#00BFFF]">%</span>
              </div>
              <span className="font-mono-tech text-xs text-[#F5F5F5]/70">
                {result.score} / {result.total}
              </span>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 text-sm font-bold text-[#FF2D95]">
              <Trophy className="w-4 h-4" aria-hidden="true" />
              <span>{feedback?.rank}</span>
              <Sparkles className="w-4 h-4 text-[#00BFFF]" aria-hidden="true" />
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#F5F5F5]">
              أتممت التحدي النهائي!
            </h2>

            <p className="text-sm sm:text-base text-[#F5F5F5]/85 max-w-lg mx-auto leading-relaxed">
              {feedback?.message}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
            <RippleButton
              type="button"
              variant="primary"
              onClick={handleRetry}
              className="w-full sm:w-auto"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>إعادة التحدي</span>
            </RippleButton>

            <RippleButton to="/" variant="secondary" className="w-full sm:w-auto">
              <Home className="w-4 h-4" aria-hidden="true" />
              <span>العودة إلى البداية</span>
            </RippleButton>
          </div>

          {/* Subtle Developer Sign-off */}
          <div className="pt-4 border-t border-white/10 text-xs font-semibold" dir="ltr">
            <span className="font-mono-tech inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
              <span className="dev-name-aurora">{DEVELOPERS[0]}</span>
              <span className="text-[#F5F5F5]/40" aria-hidden="true">·</span>
              <span className="dev-name-aurora-alt">{DEVELOPERS[1]}</span>
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
