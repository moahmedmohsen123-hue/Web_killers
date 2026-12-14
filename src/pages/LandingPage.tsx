import { ArrowLeft, Cpu, Layers, Sparkles, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ParticleField } from '../components/ParticleField';
import { RippleButton } from '../components/RippleButton';
import { DEVELOPERS, LANDING_CONTENT } from '../data/educationalContent';

const JOURNEY_LINKS = [
  {
    to: '/evolution',
    icon: Layers,
    title: 'رحلة التطور التاريخي',
    desc: 'من الصمامات المفرغة إلى الحوسبة السحابية',
    accent: 'text-[#00BFFF] border-[#00BFFF]/30 hover:border-[#00BFFF]',
  },
  {
    to: '/moores-law',
    icon: Cpu,
    title: 'قانون مور وطاقة الخوادم',
    desc: 'محاكاة تضاعف الترانزستورات ومراكز البيانات',
    accent: 'text-[#FF2D95] border-[#FF2D95]/30 hover:border-[#FF2D95]',
  },
  {
    to: '/challenge',
    icon: Trophy,
    title: 'الاختبار والتحدي النهائي',
    desc: 'اختبر فهمك واحصل على تقييمك الفوري',
    accent: 'text-[#00BFFF] border-[#007BA7]/40 hover:border-[#00BFFF]',
  },
] as const;

export function LandingPage() {
  return (
    <div className="relative min-h-[calc(100dvh-4rem)] flex flex-col justify-center overflow-hidden">
      <ParticleField />

      {/* Futuristic radial lighting */}
      <div
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] sm:w-[540px] sm:h-[540px] rounded-full bg-gradient-to-tr from-[#007BA7]/25 via-[#00BFFF]/15 to-[#FF2D95]/20 blur-[100px] animate-pulse-halo"
        aria-hidden="true"
      />

      <section className="relative z-10 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="max-w-3xl mx-auto text-center">
          {/* Course Topic Label */}
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#00BFFF] mb-4">
            <Sparkles className="w-4 h-4 text-[#FF2D95]" aria-hidden="true" />
            <span>تطور تكنولوجيا المعلومات والتحول الاجتماعي</span>
          </div>

          {/* Main Heading */}
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#F5F5F5] leading-[1.15] mb-5">
            <span className="bg-gradient-to-l from-[#00BFFF] via-[#F5F5F5] to-[#FF2D95] bg-clip-text text-transparent">
              {LANDING_CONTENT.heading}
            </span>
          </h1>

          {/* Supporting Text */}
          <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#00BFFF] mb-4">
            {LANDING_CONTENT.supportingText}
          </p>

          {/* Inspiring Motivational Message */}
          <p className="text-sm sm:text-base lg:text-lg text-[#F5F5F5]/80 leading-relaxed max-w-2xl mx-auto mb-8">
            {LANDING_CONTENT.motivationalMessage}
          </p>

          {/* Primary Glowing Neon CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <RippleButton
              to="/evolution"
              variant="rose"
              size="lg"
              className="w-full sm:w-auto min-w-[240px] text-lg shadow-[0_0_32px_rgba(255,45,149,0.45)]"
            >
              <span>{LANDING_CONTENT.ctaLabel}</span>
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            </RippleButton>

            <RippleButton
              to="/quiz"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
            >
              <span>انتقل مباشرة للاختبار</span>
            </RippleButton>
          </div>

          {/* Integrated Developer Credits Plaque */}
          <div
            className="glass-panel rounded-2xl px-5 py-5 sm:px-8 sm:py-6 max-w-xl mx-auto border border-[#00BFFF]/30 neon-glow-blue mb-12"
            dir="ltr"
          >
            <p className="font-mono-tech text-[11px] sm:text-xs tracking-[0.22em] text-[#FF2D95] font-semibold mb-3">
              {LANDING_CONTENT.creditsLabel}
            </p>
            <div className="h-px w-24 mx-auto bg-gradient-to-r from-transparent via-[#00BFFF]/70 to-transparent mb-3" />
            <div className="flex flex-col gap-1.5 font-mono-tech text-sm sm:text-base font-semibold text-[#F5F5F5]">
              <span>{DEVELOPERS[0]}</span>
              <span>{DEVELOPERS[1]}</span>
            </div>
          </div>
        </div>

        {/* Interactive Learning Path Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 max-w-5xl mx-auto">
          {JOURNEY_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`glass-panel rounded-2xl p-5 border transition-all duration-200 hover:-translate-y-1 flex items-start gap-4 group ${item.accent}`}
              >
                <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="text-right">
                  <h2 className="font-display text-base sm:text-lg font-bold text-[#F5F5F5] mb-1">
                    {item.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#F5F5F5]/70 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
