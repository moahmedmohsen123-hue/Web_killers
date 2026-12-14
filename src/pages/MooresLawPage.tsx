import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Cpu,
  Flame,
  Info,
  Play,
  Server,
  Snowflake,
  ToggleLeft,
  ToggleRight,
  Wifi,
  Zap,
} from 'lucide-react';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { RippleButton } from '../components/RippleButton';
import {
  BEYOND_MINIATURIZATION,
  MOORES_CHALLENGES,
  MOORES_HYPOTHETICAL_DATA,
  MOORES_LAW_INTRO,
  SERVER_ENERGY_INTRO,
  SERVER_ENERGY_NODES,
  type ServerEnergyNode,
} from '../data/educationalContent';

const NODE_ICONS: Record<ServerEnergyNode['id'], typeof Zap> = {
  electricity: Zap,
  servers: Server,
  cooling: Snowflake,
  services: Wifi,
};

export function MooresLawPage() {
  const [selectedYearIdx, setSelectedYearIdx] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [transistorOn, setTransistorOn] = useState(true);
  const [activeEnergyId, setActiveEnergyId] = useState<ServerEnergyNode['id']>('electricity');
  const [highLoadMode, setHighLoadMode] = useState(false);

  const selectedPoint = MOORES_HYPOTHETICAL_DATA[selectedYearIdx];
  const activeEnergyNode =
    SERVER_ENERGY_NODES.find((n) => n.id === activeEnergyId) ?? SERVER_ENERGY_NODES[0];

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = window.setInterval(() => {
      setSelectedYearIdx((prev) => {
        if (prev >= MOORES_HYPOTHETICAL_DATA.length - 1) {
          setIsAutoPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1150);

    return () => window.clearInterval(timer);
  }, [isAutoPlaying]);

  const handlePlayDoubling = () => {
    setSelectedYearIdx(0);
    setIsAutoPlaying(true);
  };

  // Visual transistor grid count inside the silicon chip: 4 -> 8 -> 16 -> 32 glowing nodes
  const chipDotsCount = selectedPoint.blocksCount * 4;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-14 sm:space-y-16">
      {/* Page Title */}
      <header className="space-y-3 max-w-3xl">
        <p className="text-xs sm:text-sm font-semibold text-[#00BFFF]">
          المحور الثاني · هندسة المعالجات والبنية السحابية
        </p>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F5F5F5]">
          قانون مور وطاقة الخوادم
        </h1>
        <p className="text-sm sm:text-base text-[#F5F5F5]/80 leading-relaxed">
          تعرّف على السر الهندسي الذي جعل الأجهزة تتضاعف سرعتها كل عامين، ثم استكشف كيف تعتمد
          خدمات الإنترنت الحديثة على طاقة الخوادم وأنظمة التبريد.
        </p>
      </header>

      {/* ==================== SECTION A: MOORE'S LAW ==================== */}
      <section aria-labelledby="moores-law-heading" className="space-y-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#00BFFF]/15 border border-[#00BFFF]/40 flex items-center justify-center shrink-0">
            <Cpu className="w-5 h-5 text-[#00BFFF]" aria-hidden="true" />
          </div>
          <div>
            <span className="text-xs font-bold text-[#00BFFF]">القسم الأول</span>
            <h2
              id="moores-law-heading"
              className="font-display text-2xl sm:text-3xl font-extrabold text-[#F5F5F5]"
            >
              {MOORES_LAW_INTRO.sectionTitle}
            </h2>
          </div>
        </div>

        {/* Concept Foundation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          <div className="glass-panel rounded-2xl p-5 sm:p-6 space-y-3">
            <h3 className="font-display text-lg sm:text-xl font-bold text-[#00BFFF]">
              من هو غوردون مور وما قانون مور؟
            </h3>
            <p className="text-sm sm:text-base text-[#F5F5F5]/85 leading-relaxed">
              {MOORES_LAW_INTRO.whoWasMoore}
            </p>
            <p className="text-sm sm:text-base text-[#F5F5F5] font-medium leading-relaxed">
              {MOORES_LAW_INTRO.lawIdea}
            </p>
            <p className="text-xs sm:text-sm text-[#FF2D95] leading-relaxed">
              {MOORES_LAW_INTRO.observationNote}
            </p>
          </div>

          <div className="glass-panel rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#FF2D95]">
                ما هو الترانزستور؟
              </h3>
              <button
                type="button"
                onClick={() => setTransistorOn((v) => !v)}
                className={`min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                  transistorOn
                    ? 'bg-[#00BFFF]/15 border-[#00BFFF] text-[#00BFFF]'
                    : 'bg-white/5 border-white/20 text-[#F5F5F5]/70'
                }`}
              >
                {transistorOn ? (
                  <ToggleRight className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <ToggleLeft className="w-4 h-4" aria-hidden="true" />
                )}
                <span className="font-mono-tech">
                  {transistorOn ? 'ON · يمرر التيار' : 'OFF · يمنع التيار'}
                </span>
              </button>
            </div>
            <p className="text-sm sm:text-base text-[#F5F5F5]/85 leading-relaxed">
              {MOORES_LAW_INTRO.transistorDef}
            </p>
            <p className="text-xs sm:text-sm text-[#F5F5F5]/75 leading-relaxed">
              {MOORES_LAW_INTRO.impactSummary}
            </p>
          </div>
        </div>

        {/* Interactive Moore's Law Visualization Sandbox */}
        <div className="glass-panel rounded-3xl p-5 sm:p-8 border-[#00BFFF]/35 space-y-6">
          {/* Mandatory Hypothetical Disclaimer */}
          <div className="rounded-2xl bg-[#007BA7]/20 border border-[#00BFFF]/40 px-4 py-3 flex items-start gap-3">
            <Info className="w-5 h-5 text-[#00BFFF] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs sm:text-sm text-[#F5F5F5]/95 font-medium leading-relaxed">
              {MOORES_LAW_INTRO.disclaimer}
            </p>
          </div>

          {/* Year Selection Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="grid grid-cols-4 gap-2 sm:gap-3 flex-1 max-w-xl">
              {MOORES_HYPOTHETICAL_DATA.map((pt, idx) => {
                const isSelected = idx === selectedYearIdx;
                return (
                  <button
                    key={pt.year}
                    type="button"
                    onClick={() => {
                      setIsAutoPlaying(false);
                      setSelectedYearIdx(idx);
                    }}
                    className={`min-h-[48px] rounded-xl border font-mono-tech text-sm sm:text-base font-bold transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-gradient-to-br from-[#00BFFF] to-[#007BA7] text-[#0A0A0A] border-[#00BFFF] shadow-[0_0_20px_rgba(0,191,255,0.4)]'
                        : 'bg-white/[0.03] border-white/15 text-[#F5F5F5] hover:border-[#00BFFF]/60'
                    }`}
                  >
                    {pt.year}
                  </button>
                );
              })}
            </div>

            <RippleButton
              type="button"
              variant="secondary"
              onClick={handlePlayDoubling}
              className="w-full sm:w-auto"
            >
              <Play className="w-4 h-4 text-[#FF2D95]" aria-hidden="true" />
              <span>{isAutoPlaying ? 'جاري عرض التضاعف...' : 'شاهد التضاعف تلقائياً'}</span>
            </RippleButton>
          </div>

          {/* Interactive Stage: Counter + Chip Visualization + Exponential Blocks */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Numeric Counter & Exponential Blocks */}
            <div className="lg:col-span-6 rounded-2xl bg-[#070B12] border border-white/10 p-5 sm:p-6 flex flex-col justify-between gap-5">
              <div>
                <div className="text-xs text-[#F5F5F5]/60 mb-1">
                  القيمة الافتراضية لعام <span className="font-mono-tech">{selectedPoint.year}</span>
                </div>
                <div className="flex items-baseline gap-2.5">
                  <AnimatedCounter
                    value={selectedPoint.billions}
                    className="text-5xl sm:text-6xl font-extrabold text-[#00BFFF]"
                  />
                  <span className="font-display text-xl sm:text-2xl font-bold text-[#F5F5F5]">
                    {selectedPoint.billions === 1 || selectedPoint.billions === 2
                      ? 'مليار ترانزستور'
                      : 'مليارات ترانزستور'}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#FF2D95] mt-1 font-medium">
                  {selectedPoint.chipDensityNote}
                </p>
              </div>

              {/* Exponential Visual Blocks (1 -> 2 -> 4 -> 8 blocks) */}
              <div className="space-y-2.5">
                <div className="text-xs text-[#F5F5F5]/70">
                  تمثيل بصري للمضاعفة الأسّية (كل كتلة تمثل 1 مليار ترانزستور افتراضي):
                </div>
                <div className="grid grid-cols-4 gap-2.5">
                  {Array.from({ length: 8 }).map((_, i) => {
                    const active = i < selectedPoint.blocksCount;
                    return (
                      <div
                        key={i}
                        className={`h-11 sm:h-12 rounded-xl border flex items-center justify-center font-mono-tech text-xs font-bold transition-all duration-300 ${
                          active
                            ? 'bg-gradient-to-br from-[#00BFFF]/30 to-[#FF2D95]/25 border-[#00BFFF] text-[#F5F5F5] scale-100 shadow-[0_0_14px_rgba(0,191,255,0.25)]'
                            : 'bg-white/[0.02] border-white/10 text-[#F5F5F5]/20 scale-95'
                        }`}
                      >
                        1B
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Silicon Chip Die Density Visualization */}
            <div className="lg:col-span-6 rounded-2xl bg-[#070B12] border border-white/10 p-5 sm:p-6 flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between text-xs text-[#F5F5F5]/75">
                <span>محاكاة كثافة الشريحة الإلكترونية (تصغير + تضاعف)</span>
                <span className="font-mono-tech text-[#00BFFF]">
                  {chipDotsCount} وحدة تمثيلية
                </span>
              </div>

              {/* Silicon Die Frame */}
              <div className="relative flex-1 min-h-[180px] rounded-2xl bg-[#0B1220] border-2 border-[#007BA7]/60 p-4 flex items-center justify-center overflow-hidden">
                <div
                  className="grid gap-2 w-full h-full place-items-center transition-all duration-300"
                  style={{
                    gridTemplateColumns: `repeat(${selectedPoint.blocksCount === 1 ? 2 : selectedPoint.blocksCount === 2 ? 4 : selectedPoint.blocksCount === 4 ? 4 : 8}, minmax(0, 1fr))`,
                  }}
                >
                  {Array.from({ length: chipDotsCount }).map((_, idx) => (
                    <span
                      key={idx}
                      className={`rounded-full transition-all duration-300 ${
                        selectedPoint.blocksCount >= 8
                          ? 'w-2.5 h-2.5 sm:w-3 sm:h-3'
                          : 'w-4 h-4 sm:w-5 sm:h-5'
                      } ${
                        idx % 3 === 0
                          ? 'bg-[#FF2D95] shadow-[0_0_10px_#FF2D95]'
                          : 'bg-[#00BFFF] shadow-[0_0_10px_#00BFFF]'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <p className="text-xs text-[#F5F5F5]/65 leading-relaxed">
                لاحظ أن مساحة الشريحة ثابتة، ومع التصغير يتضاعف عدد الترانزستورات داخل المساحة نفسها
                عاماً بعد عام.
              </p>
            </div>
          </div>
        </div>

        {/* Modern Physical & Engineering Challenges */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-[#FF2D95] shrink-0" aria-hidden="true" />
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F5F5F5]">
              تحديات التصغير الحديثة: لماذا لا يستمر التضاعف إلى ما لا نهاية؟
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {MOORES_CHALLENGES.map((challenge) => (
              <div
                key={challenge.id}
                className="glass-panel-rose rounded-2xl p-5 space-y-2 border-[#FF2D95]/25"
              >
                <h4 className="font-display text-base sm:text-lg font-bold text-[#FF2D95]">
                  {challenge.title}
                </h4>
                <p className="text-xs font-semibold text-[#00BFFF]">{challenge.summary}</p>
                <p className="text-xs sm:text-sm text-[#F5F5F5]/85 leading-relaxed">
                  {challenge.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Beyond Miniaturization */}
          <div className="glass-panel rounded-2xl p-5 sm:p-6 space-y-3">
            <h4 className="font-display text-base sm:text-lg font-bold text-[#00BFFF]">
              كيف واصلت المعالجات تطورها رغم هذه التحديات؟
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {BEYOND_MINIATURIZATION.map((item) => (
                <div key={item.title} className="rounded-xl bg-white/[0.03] border border-white/10 p-4">
                  <div className="font-bold text-sm text-[#F5F5F5] mb-1">{item.title}</div>
                  <p className="text-xs sm:text-sm text-[#F5F5F5]/75 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="h-px bg-gradient-to-l from-transparent via-[#FF2D95]/50 to-transparent" />

      {/* ==================== SECTION B: SERVER ENERGY ==================== */}
      <section aria-labelledby="server-energy-heading" className="space-y-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#FF2D95]/15 border border-[#FF2D95]/40 flex items-center justify-center shrink-0">
            <Server className="w-5 h-5 text-[#FF2D95]" aria-hidden="true" />
          </div>
          <div>
            <span className="text-xs font-bold text-[#FF2D95]">القسم الثاني · إثراء تعليمي</span>
            <h2
              id="server-energy-heading"
              className="font-display text-2xl sm:text-3xl font-extrabold text-[#F5F5F5]"
            >
              {SERVER_ENERGY_INTRO.sectionTitle}
            </h2>
          </div>
        </div>

        {/* Clear Educational Extension Disclaimer */}
        <div className="rounded-2xl bg-[#FF2D95]/10 border border-[#FF2D95]/35 px-4 py-3.5 flex items-start gap-3">
          <Info className="w-5 h-5 text-[#FF2D95] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-sm text-[#F5F5F5]/90 leading-relaxed">
            {SERVER_ENERGY_INTRO.extensionNotice}
          </p>
        </div>

        {/* Simple Arabic Explanations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="glass-panel rounded-2xl p-5 space-y-2.5">
            <h3 className="font-display text-lg font-bold text-[#00BFFF]">
              ما هي الخوادم ومراكز البيانات؟
            </h3>
            <p className="text-sm text-[#F5F5F5]/85 leading-relaxed">
              {SERVER_ENERGY_INTRO.whatAreServers}
            </p>
            <p className="text-sm text-[#F5F5F5]/80 leading-relaxed">
              {SERVER_ENERGY_INTRO.whatAreDataCenters}
            </p>
          </div>

          <div className="glass-panel rounded-2xl p-5 space-y-2.5">
            <h3 className="font-display text-lg font-bold text-[#FF2D95]">
              تحديات الطاقة والحلول المستدامة
            </h3>
            <p className="text-sm text-[#F5F5F5]/85 leading-relaxed">
              {SERVER_ENERGY_INTRO.whyElectricity}
            </p>
            <p className="text-sm text-[#F5F5F5]/80 leading-relaxed">
              {SERVER_ENERGY_INTRO.sustainability}
            </p>
          </div>
        </div>

        {/* Interactive Flow Diagram: Electricity -> Servers -> Cooling Systems -> Internet Services */}
        <div className="glass-panel rounded-3xl p-5 sm:p-8 border-[#00BFFF]/30 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-xl font-bold text-[#F5F5F5]">
                مسار الطاقة في مراكز البيانات
              </h3>
              <p className="text-xs sm:text-sm text-[#F5F5F5]/70">
                اضغط على أي مكوّن في المخطط لفهم وظيفته وكيف يقلل الهدر الكهربائي:
              </p>
            </div>

            <button
              type="button"
              onClick={() => setHighLoadMode((v) => !v)}
              className={`min-h-[44px] px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer shrink-0 ${
                highLoadMode
                  ? 'bg-[#FF2D95]/20 border-[#FF2D95] text-[#FF2D95]'
                  : 'bg-[#00BFFF]/10 border-[#00BFFF]/40 text-[#00BFFF]'
              }`}
            >
              <Flame className="w-4 h-4" aria-hidden="true" />
              <span>{highLoadMode ? 'حالة ذروة الاستخدام الرقمي' : 'حالة التشغيل القياسي'}</span>
            </button>
          </div>

          {/* Interactive 4-Step Flow Chain */}
          <div className="grid grid-cols-1 md:grid-cols-7 gap-3 items-center">
            {SERVER_ENERGY_NODES.map((node, index) => {
              const Icon = NODE_ICONS[node.id];
              const isSelected = node.id === activeEnergyNode.id;

              return (
                <div key={node.id} className="contents">
                  <button
                    type="button"
                    onClick={() => setActiveEnergyId(node.id)}
                    className={`md:col-span-1 min-h-[104px] rounded-2xl p-4 border text-center flex flex-col items-center justify-center gap-2 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-gradient-to-b from-[#00BFFF]/25 to-[#FF2D95]/20 border-[#00BFFF] neon-glow-blue scale-[1.02]'
                        : 'bg-white/[0.03] border-white/15 hover:border-[#00BFFF]/55'
                    }`}
                  >
                    <Icon
                      className={`w-6 h-6 ${
                        isSelected
                          ? 'text-[#FF2D95]'
                          : highLoadMode && (node.id === 'servers' || node.id === 'cooling')
                            ? 'text-[#FF2D95]'
                            : 'text-[#00BFFF]'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="font-display font-bold text-sm text-[#F5F5F5]">
                      {node.title}
                    </span>
                    <span className="text-[11px] text-[#F5F5F5]/65 leading-tight">
                      {node.subtitle}
                    </span>
                  </button>

                  {index < SERVER_ENERGY_NODES.length - 1 && (
                    <div
                      className="hidden md:flex items-center justify-center text-[#00BFFF]"
                      aria-hidden="true"
                    >
                      <ArrowLeft className="w-5 h-5 animate-flow-rtl" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Active Component Explanation Panel */}
          <div
            key={activeEnergyNode.id}
            className="rounded-2xl bg-[#070B12] border border-[#00BFFF]/30 p-5 sm:p-6 animate-page-enter"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <h4 className="font-display text-lg sm:text-xl font-bold text-[#00BFFF]">
                {activeEnergyNode.title} — {activeEnergyNode.subtitle}
              </h4>
              <span className="text-xs font-medium text-[#FF2D95]">
                {activeEnergyNode.powerShare}
              </span>
            </div>
            <p className="text-sm sm:text-base text-[#F5F5F5]/85 leading-relaxed mb-3">
              {activeEnergyNode.description}
            </p>
            <div className="rounded-xl bg-[#007BA7]/15 border border-[#00BFFF]/25 px-4 py-3 text-xs sm:text-sm text-[#F5F5F5]/90">
              <strong className="text-[#00BFFF]">كيف نقلل الاستهلاك؟ </strong>
              {activeEnergyNode.efficiencyTip}
              {highLoadMode && (
                <span className="block mt-1 text-[#FF2D95]">
                  في وقت الذروة، ترتفع حرارة الخوادم وتعمل أنظمة التبريد بأقصى طاقتها للحفاظ على
                  استقرار الخدمات.
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Page Footer Navigation */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10">
        <RippleButton to="/evolution" variant="ghost" className="w-full sm:w-auto">
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
          <span>السابق: تطور التكنولوجيا</span>
        </RippleButton>

        <RippleButton to="/quiz" variant="rose" className="w-full sm:w-auto">
          <span>التالي: اختبر فهمك 🧠</span>
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        </RippleButton>
      </div>
    </div>
  );
}
