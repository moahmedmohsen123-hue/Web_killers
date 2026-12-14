import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { QuizEngine } from '../components/QuizEngine';
import { RippleButton } from '../components/RippleButton';
import { QUIZ_QUESTIONS } from '../data/educationalContent';

export function QuizPage() {
  const [completedScore, setCompletedScore] = useState<{ score: number; total: number } | null>(
    null
  );
  const [attemptKey, setAttemptKey] = useState(0);

  const handleRetry = () => {
    setCompletedScore(null);
    setAttemptKey((k) => k + 1);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      <header className="space-y-2.5 text-center sm:text-right">
        <p className="text-xs sm:text-sm font-semibold text-[#00BFFF]">
          المحور الثالث · مراجعة المفاهيم الأساسية
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#F5F5F5]">
          اختبر فهمك 🧠
        </h1>
        <p className="text-sm sm:text-base text-[#F5F5F5]/75">
          أجب عن الأسئلة الثلاثة التالية لقياس فهمك السريع لمراحل تطور التكنولوجيا وقانون مور.
        </p>
      </header>

      {completedScore === null ? (
        <QuizEngine
          key={attemptKey}
          questions={QUIZ_QUESTIONS}
          onComplete={(score, total) => setCompletedScore({ score, total })}
          finishButtonLabel="عرض نتيجة الاختبار"
        />
      ) : (
        <div className="glass-panel rounded-3xl p-6 sm:p-10 text-center space-y-6 border-[#00BFFF]/45 neon-glow-blue animate-celebrate">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-[#00BFFF]/15 border border-[#00BFFF]/40 flex items-center justify-center">
            <CheckCircle2 className="w-9 h-9 text-[#00BFFF]" aria-hidden="true" />
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#F5F5F5]">
              أكملت اختبار الفهم بنجاح!
            </h2>
            <p className="text-base sm:text-lg text-[#F5F5F5]/80">
              نتيجتك:{' '}
              <AnimatedCounter
                value={completedScore.score}
                className="text-2xl font-bold text-[#00BFFF]"
              />{' '}
              من <span className="font-mono-tech font-bold">{completedScore.total}</span>
            </p>
          </div>

          <p className="text-sm sm:text-base text-[#F5F5F5]/75 max-w-md mx-auto leading-relaxed">
            {completedScore.score === completedScore.total
              ? 'ممتاز! إجاباتك دقيقة وتظهر فهماً عميقاً للدرس. أنت مستعد تماماً للتحدي النهائي!'
              : 'خطوة رائعة! يمكنك مراجعة الدرس أو الانتقال مباشرة إلى التحدي النهائي لاختبار مهاراتك الشاملة.'}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <RippleButton type="button" variant="secondary" onClick={handleRetry} className="w-full sm:w-auto">
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>إعادة الاختبار</span>
            </RippleButton>

            <RippleButton to="/challenge" variant="rose" className="w-full sm:w-auto">
              <span>الانتقال إلى التحدي النهائي 🏆</span>
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </RippleButton>
          </div>
        </div>
      )}

      <div className="flex justify-start pt-2 border-t border-white/10">
        <RippleButton to="/moores-law" variant="ghost" className="w-full sm:w-auto">
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
          <span>العودة إلى قانون مور والخوادم</span>
        </RippleButton>
      </div>
    </div>
  );
}
