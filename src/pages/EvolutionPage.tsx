import { useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, Globe, Lightbulb, Users } from 'lucide-react';
import { RippleButton } from '../components/RippleButton';
import { StageIllustration } from '../components/StageIllustration';
import {
  EVOLUTION_INTRO,
  EVOLUTION_STAGES,
  SOCIAL_TRANSFORMATIONS,
} from '../data/educationalContent';

export function EvolutionPage() {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [selectedSocialId, setSelectedSocialId] = useState<string>(SOCIAL_TRANSFORMATIONS[0].id);

  const activeStage = EVOLUTION_STAGES[activeStageIdx];
  const activeSocial =
    SOCIAL_TRANSFORMATIONS.find((s) => s.id === selectedSocialId) ?? SOCIAL_TRANSFORMATIONS[0];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10 sm:space-y-14">
      {/* Page Header & Core Textbook Idea */}
      <header className="space-y-4 max-w-3xl">
        <p className="text-xs sm:text-sm font-semibold text-[#FF2D95]">
          المحور الأول · المراحل التاريخية والتحول المجتمعي
        </p>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F5F5F5]">
          {EVOLUTION_INTRO.title}
        </h1>
        <div className="glass-panel rounded-2xl p-5 border-[#00BFFF]/25">
          <div className="flex items-center gap-2 text-[#00BFFF] font-bold text-sm sm:text-base mb-1.5">
            <Lightbulb className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{EVOLUTION_INTRO.coreIdeaTitle}</span>
          </div>
          <p className="text-sm sm:text-base text-[#F5F5F5]/85 leading-relaxed">
            {EVOLUTION_INTRO.coreIdeaText}
          </p>
        </div>
      </header>

      {/* Interactive Timeline Section */}
      <section aria-label="الخط الزمني لتطور تكنولوجيا المعلومات" className="space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F5F5F5]">
            اضغط على أي مرحلة لاستكشاف تفاصيلها
          </h2>
          <span className="text-xs sm:text-sm text-[#00BFFF] font-mono-tech">
            {activeStageIdx + 1} / {EVOLUTION_STAGES.length}
          </span>
        </div>

        {/* Stage Selector Track (Touch-friendly on mobile & horizontal grid on desktop) */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
          role="tablist"
          aria-label="مراحل تطور تكنولوجيا المعلومات"
        >
          {EVOLUTION_STAGES.map((stage, idx) => {
            const isActive = idx === activeStageIdx;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveStageIdx(idx)}
                className={`min-h-[64px] text-right rounded-2xl p-4 border transition-all duration-200 cursor-pointer flex flex-col justify-between gap-1.5 focus-visible:outline-2 focus-visible:outline-[#00BFFF] ${
                  isActive
                    ? 'bg-gradient-to-br from-[#007BA7]/35 to-[#FF2D95]/20 border-[#00BFFF] neon-glow-blue'
                    : 'bg-white/[0.03] border-white/10 hover:border-[#00BFFF]/50 hover:bg-white/[0.05]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 w-full">
                  <span
                    className={`text-xs font-bold ${
                      isActive ? 'text-[#FF2D95]' : 'text-[#00BFFF]'
                    }`}
                  >
                    {stage.era}
                  </span>
                  <span className="font-mono-tech text-xs text-[#F5F5F5]/50">0{idx + 1}</span>
                </div>
                <span className="text-sm sm:text-base font-bold text-[#F5F5F5] leading-snug">
                  {stage.yearRange}
                </span>
              </button>
            );
          })}
        </div>

        {/* Expanded Interactive Stage Card */}
        <div
          key={activeStage.id}
          role="tabpanel"
          className="glass-panel rounded-3xl p-5 sm:p-8 border-[#00BFFF]/30 animate-page-enter"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Visual Illustration + Scale Comparison */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl bg-[#070B12] border border-white/10 p-4 flex flex-col items-center">
                <StageIllustration type={activeStage.illustrationKey} />
                <span className="mt-2 text-xs font-medium text-[#00BFFF]">
                  {activeStage.deviceSummary}
                </span>
              </div>

              {/* Visual Size vs Connectivity Comparison */}
              <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 space-y-3.5">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-[#F5F5F5]/80">
                    <span>الحجم الفيزيائي للجهاز</span>
                    <span className="text-[#FF2D95] font-semibold">{activeStage.scaleLabel}</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-l from-[#FF2D95] to-[#FF2D95]/60 transition-transform duration-500 origin-right"
                      style={{ transform: `scaleX(${activeStage.deviceSizePercent / 100})` }}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-[#F5F5F5]/80">
                    <span>اتساع الانتشار والترابط المجتمعي</span>
                    <span className="font-mono-tech text-[#00BFFF] font-semibold">
                      {activeStage.connectivityPercent}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-l from-[#00BFFF] to-[#007BA7] transition-transform duration-500 origin-right"
                      style={{ transform: `scaleX(${activeStage.connectivityPercent / 100})` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Stage Narrative & Societal Impact */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <div className="text-xs sm:text-sm font-semibold text-[#FF2D95] mb-1">
                  {activeStage.era} · {activeStage.yearRange}
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#F5F5F5]">
                  {activeStage.title}
                </h3>
              </div>

              <p className="text-sm sm:text-base text-[#F5F5F5]/85 leading-relaxed">
                {activeStage.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#007BA7]/15 border border-[#00BFFF]/25 p-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#00BFFF] mb-1.5">
                    <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>كيف غيّرت حياة الناس؟</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#F5F5F5]/85 leading-relaxed">
                    {activeStage.socialImpact}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#FF2D95]/10 border border-[#FF2D95]/25 p-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#FF2D95] mb-1.5">
                    <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>التحول التقني الرئيسي</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#F5F5F5]/85 leading-relaxed">
                    {activeStage.keyBreakthrough}
                  </p>
                </div>
              </div>

              {/* Prev / Next Timeline Step Controls */}
              <div className="flex items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  disabled={activeStageIdx === 0}
                  onClick={() => setActiveStageIdx((i) => Math.max(0, i - 1))}
                  className="min-h-[44px] px-4 py-2 rounded-xl border border-white/15 text-sm font-semibold text-[#F5F5F5] disabled:opacity-35 disabled:cursor-not-allowed hover:border-[#00BFFF] transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  <span>المرحلة السابقة</span>
                </button>

                <button
                  type="button"
                  disabled={activeStageIdx === EVOLUTION_STAGES.length - 1}
                  onClick={() =>
                    setActiveStageIdx((i) => Math.min(EVOLUTION_STAGES.length - 1, i + 1))
                  }
                  className="min-h-[44px] px-4 py-2 rounded-xl border border-[#00BFFF]/45 bg-[#00BFFF]/10 text-sm font-semibold text-[#00BFFF] disabled:opacity-35 disabled:cursor-not-allowed hover:bg-[#00BFFF]/20 transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>المرحلة التالية</span>
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Five Social Transformations Interactive Showcase */}
      <section className="space-y-5">
        <div className="space-y-1.5">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#F5F5F5]">
            خمسة تحولات مجتمعية أحدثتها تكنولوجيا المعلومات
          </h2>
          <p className="text-sm sm:text-base text-[#F5F5F5]/75">
            اضغط على أي تحوّل مجتمعي لترى كيف انعكس هذا التطور على يومنا الحديث:
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
            {SOCIAL_TRANSFORMATIONS.map((item) => {
              const isSelected = item.id === activeSocial.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedSocialId(item.id)}
                  className={`min-h-[54px] w-full text-right rounded-2xl px-4 py-3 border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                    isSelected
                      ? 'bg-[#007BA7]/25 border-[#00BFFF] text-[#F5F5F5]'
                      : 'bg-white/[0.025] border-white/10 text-[#F5F5F5]/80 hover:border-[#00BFFF]/40'
                  }`}
                >
                  <div>
                    <div className="font-bold text-sm sm:text-base">{item.title}</div>
                    <div className="text-xs text-[#00BFFF]">{item.shortAction}</div>
                  </div>
                  <ChevronLeft
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isSelected ? 'text-[#FF2D95] -translate-x-1' : 'text-[#F5F5F5]/40'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-6 glass-panel-rose rounded-3xl p-6 sm:p-7 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tech text-xs sm:text-sm text-[#FF2D95] font-semibold">
                  {activeSocial.englishLabel}
                </span>
                <span className="text-xs text-[#00BFFF]">{activeSocial.shortAction}</span>
              </div>
              <h3 className="font-display text-2xl font-extrabold text-[#F5F5F5]">
                {activeSocial.title}
              </h3>
              <p className="text-sm sm:text-base text-[#F5F5F5]/85 leading-relaxed">
                {activeSocial.description}
              </p>
            </div>

            <div className="mt-6 rounded-2xl bg-black/40 border border-white/10 p-4">
              <div className="text-xs font-bold text-[#00BFFF] mb-1">مثال من حياتنا اليومية</div>
              <p className="text-sm text-[#F5F5F5]/85">{activeSocial.example}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Page Footer Navigation */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10">
        <RippleButton to="/" variant="ghost" className="w-full sm:w-auto">
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
          <span>العودة للرئيسية</span>
        </RippleButton>

        <RippleButton to="/moores-law" variant="primary" className="w-full sm:w-auto">
          <span>التالي: قانون مور وطاقة الخوادم</span>
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        </RippleButton>
      </div>
    </div>
  );
}
