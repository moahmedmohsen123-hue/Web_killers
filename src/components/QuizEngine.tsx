import { CheckCircle2, XCircle, ArrowLeft, Sparkles } from 'lucide-react';
import { useState } from 'react';
import type { QuizQuestion } from '../data/educationalContent';
import { RippleButton } from './RippleButton';

interface QuizEngineProps {
  questions: QuizQuestion[];
  onComplete: (score: number, total: number) => void;
  finishButtonLabel: string;
}

export function QuizEngine({ questions, onComplete, finishButtonLabel }: QuizEngineProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [shakeWrong, setShakeWrong] = useState(false);

  const currentQuestion = questions[currentIndex];
  const isAnswered = selectedOption !== null;
  const isCorrect = isAnswered && selectedOption === currentQuestion.correctIndex;
  const isLast = currentIndex === questions.length - 1;

  const progressPercent = ((currentIndex + (isAnswered ? 1 : 0)) / questions.length) * 100;

  const handleSelect = (optionIdx: number) => {
    if (isAnswered) return; // Prevent selecting multiple answers for the same question
    setSelectedOption(optionIdx);

    if (optionIdx === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    } else {
      setShakeWrong(true);
      window.setTimeout(() => setShakeWrong(false), 450);
    }
  };

  const handleNext = () => {
    if (!isAnswered) return;
    if (isLast) {
      onComplete(score, questions.length);
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setSelectedOption(null);
    setShakeWrong(false);
  };

  return (
    <div className="space-y-6">
      {/* Progress Header */}
      <div className="glass-panel rounded-2xl p-4 sm:p-5">
        <div className="flex items-center justify-between gap-4 text-sm text-[#F5F5F5]/80 mb-3">
          <span className="font-semibold text-[#00BFFF]">
            السؤال <span className="font-mono-tech">{currentIndex + 1}</span> من{' '}
            <span className="font-mono-tech">{questions.length}</span>
          </span>
          <span className="text-xs sm:text-sm text-[#F5F5F5]/70">{currentQuestion.topicTag}</span>
        </div>
        <div
          className="h-2.5 w-full rounded-full bg-white/10 overflow-hidden"
          role="progressbar"
          aria-valuenow={Math.round(progressPercent)}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full rounded-full bg-gradient-to-l from-[#FF2D95] to-[#00BFFF] transition-transform duration-300 ease-out origin-right"
            style={{ transform: `scaleX(${progressPercent / 100})` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div
        className={`glass-panel rounded-3xl p-5 sm:p-8 transition-all ${
          shakeWrong ? 'animate-shake border-[#FF2D95]/70' : ''
        } ${isCorrect ? 'animate-celebrate border-[#00BFFF]/60 neon-glow-blue' : ''}`}
      >
        <h2 className="text-xl sm:text-2xl font-bold text-[#F5F5F5] leading-relaxed mb-6">
          {currentQuestion.question}
        </h2>

        <div className="grid grid-cols-1 gap-3.5">
          {currentQuestion.options.map((option, idx) => {
            const isThisSelected = selectedOption === idx;
            const isThisCorrect = idx === currentQuestion.correctIndex;

            let optionStyle =
              'bg-white/[0.03] border-white/15 hover:border-[#00BFFF]/60 hover:bg-[#007BA7]/15 text-[#F5F5F5]';

            if (isAnswered) {
              if (isThisCorrect) {
                optionStyle =
                  'bg-[#00BFFF]/15 border-[#00BFFF] text-[#F5F5F5] shadow-[0_0_20px_rgba(0,191,255,0.2)]';
              } else if (isThisSelected && !isThisCorrect) {
                optionStyle = 'bg-[#FF2D95]/15 border-[#FF2D95] text-[#F5F5F5]';
              } else {
                optionStyle = 'bg-white/[0.015] border-white/10 text-[#F5F5F5]/45';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelect(idx)}
                className={`w-full min-h-[52px] text-right rounded-2xl border px-4 py-3.5 sm:px-5 sm:py-4 transition-all duration-150 flex items-center justify-between gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00BFFF] ${
                  isAnswered ? 'cursor-default' : 'cursor-pointer active:scale-[0.99]'
                } ${optionStyle}`}
              >
                <div className="flex items-center gap-3.5">
                  <span className="font-mono-tech text-xs sm:text-sm w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span className="text-sm sm:text-base font-medium leading-relaxed">{option}</span>
                </div>

                {isAnswered && isThisCorrect && (
                  <CheckCircle2 className="w-5 h-5 text-[#00BFFF] shrink-0" aria-hidden="true" />
                )}
                {isAnswered && isThisSelected && !isThisCorrect && (
                  <XCircle className="w-5 h-5 text-[#FF2D95] shrink-0" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        {/* Instant Feedback Panel */}
        {isAnswered && (
          <div
            role="status"
            aria-live="polite"
            className={`mt-6 rounded-2xl p-4 sm:p-5 border animate-page-enter ${
              isCorrect
                ? 'bg-[#00BFFF]/10 border-[#00BFFF]/40'
                : 'bg-[#FF2D95]/10 border-[#FF2D95]/40'
            }`}
          >
            <div className="flex items-center gap-2 font-bold text-base mb-1.5">
              {isCorrect ? (
                <>
                  <Sparkles className="w-5 h-5 text-[#00BFFF]" aria-hidden="true" />
                  <span className="text-[#00BFFF]">أحسنت! إجابة صحيحة</span>
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 text-[#FF2D95]" aria-hidden="true" />
                  <span className="text-[#FF2D95]">محاولة قريبة — إليك التوضيح</span>
                </>
              )}
            </div>
            <p className="text-sm sm:text-base text-[#F5F5F5]/90 leading-relaxed">
              {currentQuestion.explanation}
            </p>
          </div>
        )}

        {/* Next Action */}
        <div className="mt-6 flex justify-end">
          {isAnswered && (
            <RippleButton
              type="button"
              onClick={handleNext}
              variant={isLast ? 'rose' : 'primary'}
              className="w-full sm:w-auto"
            >
              <span>{isLast ? finishButtonLabel : 'السؤال التالي'}</span>
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </RippleButton>
          )}
        </div>
      </div>
    </div>
  );
}
