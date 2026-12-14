import type { EvolutionStage } from '../data/educationalContent';

interface StageIllustrationProps {
  type: EvolutionStage['illustrationKey'];
}

export function StageIllustration({ type }: StageIllustrationProps) {
  switch (type) {
    case 'eniac':
      return (
        <svg
          viewBox="0 0 280 170"
          className="w-full h-40 sm:h-44"
          role="img"
          aria-label="رسم توضيحي لحاسوب ENIAC والصمامات المفرغة"
        >
          <defs>
            <linearGradient id="eniacGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#007BA7" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#FF2D95" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <rect x="18" y="20" width="244" height="130" rx="14" fill="url(#eniacGrad)" stroke="#00BFFF" strokeOpacity="0.35" />
          {/* Three giant room-sized cabinets */}
          {[36, 108, 180].map((x, idx) => (
            <g key={x}>
              <rect x={x} y="36" width="60" height="98" rx="6" fill="#0D111A" stroke="#007BA7" strokeWidth="1.5" />
              {/* Vacuum tubes glowing */}
              <circle cx={x + 18} cy="56" r="5" fill={idx === 1 ? '#FF2D95' : '#00BFFF'} opacity="0.85" />
              <circle cx={x + 42} cy="56" r="5" fill="#00BFFF" opacity="0.55" />
              <rect x={x + 12} y="72" width="36" height="6" rx="2" fill="#007BA7" opacity="0.5" />
              <rect x={x + 12} y="86" width="36" height="6" rx="2" fill="#FF2D95" opacity="0.45" />
              <rect x={x + 12} y="102" width="24" height="18" rx="3" fill="#162032" stroke="#00BFFF" strokeOpacity="0.3" />
            </g>
          ))}
        </svg>
      );

    case 'pc':
      return (
        <svg
          viewBox="0 0 280 170"
          className="w-full h-40 sm:h-44"
          role="img"
          aria-label="رسم توضيحي للحاسوب الشخصي المكتبي"
        >
          <rect x="65" y="24" width="150" height="96" rx="12" fill="#0D111A" stroke="#00BFFF" strokeWidth="1.6" />
          <rect x="77" y="36" width="126" height="68" rx="6" fill="#07131D" stroke="#007BA7" />
          <path d="M95 58 H165 M95 72 H145 M95 86 H180" stroke="#00BFFF" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
          <circle cx="188" cy="58" r="5" fill="#FF2D95" />
          {/* Stand and keyboard */}
          <rect x="122" y="120" width="36" height="14" rx="2" fill="#007BA7" opacity="0.6" />
          <rect x="75" y="138" width="130" height="14" rx="5" fill="#121826" stroke="#00BFFF" strokeOpacity="0.45" />
        </svg>
      );

    case 'web':
      return (
        <svg
          viewBox="0 0 280 170"
          className="w-full h-40 sm:h-44"
          role="img"
          aria-label="رسم توضيحي لشبكة الإنترنت والويب"
        >
          <circle cx="140" cy="85" r="52" fill="#0D111A" stroke="#00BFFF" strokeWidth="1.6" />
          <ellipse cx="140" cy="85" rx="24" ry="52" fill="none" stroke="#007BA7" strokeWidth="1.4" />
          <line x1="88" y1="85" x2="192" y2="85" stroke="#007BA7" strokeWidth="1.4" />
          <path d="M98 58 Q140 68 182 58" fill="none" stroke="#00BFFF" strokeOpacity="0.55" />
          <path d="M98 112 Q140 102 182 112" fill="none" stroke="#00BFFF" strokeOpacity="0.55" />
          {/* Connected nodes */}
          <circle cx="58" cy="48" r="9" fill="#0D111A" stroke="#FF2D95" strokeWidth="1.8" />
          <circle cx="222" cy="48" r="9" fill="#0D111A" stroke="#00BFFF" strokeWidth="1.8" />
          <circle cx="222" cy="124" r="9" fill="#0D111A" stroke="#FF2D95" strokeWidth="1.8" />
          <circle cx="58" cy="124" r="9" fill="#0D111A" stroke="#00BFFF" strokeWidth="1.8" />
          <line x1="66" y1="52" x2="100" y2="70" stroke="#FF2D95" strokeOpacity="0.6" strokeDasharray="4 3" />
          <line x1="214" y1="52" x2="180" y2="70" stroke="#00BFFF" strokeOpacity="0.6" strokeDasharray="4 3" />
          <line x1="214" y1="120" x2="180" y2="100" stroke="#FF2D95" strokeOpacity="0.6" strokeDasharray="4 3" />
          <line x1="66" y1="120" x2="100" y2="100" stroke="#00BFFF" strokeOpacity="0.6" strokeDasharray="4 3" />
        </svg>
      );

    case 'smartphone':
      return (
        <svg
          viewBox="0 0 280 170"
          className="w-full h-40 sm:h-44"
          role="img"
          aria-label="رسم توضيحي للهواتف الذكية والأجهزة المحمولة"
        >
          {/* Wireless arcs */}
          <path d="M180 42 A32 32 0 0 1 206 68" fill="none" stroke="#FF2D95" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M188 30 A46 46 0 0 1 220 66" fill="none" stroke="#00BFFF" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
          {/* Phone body */}
          <rect x="104" y="20" width="72" height="130" rx="16" fill="#0D111A" stroke="#00BFFF" strokeWidth="2" />
          <rect x="112" y="34" width="56" height="96" rx="8" fill="#07131D" stroke="#007BA7" strokeOpacity="0.6" />
          {/* App grid */}
          <rect x="120" y="44" width="16" height="16" rx="4" fill="#00BFFF" opacity="0.85" />
          <rect x="144" y="44" width="16" height="16" rx="4" fill="#FF2D95" opacity="0.85" />
          <rect x="120" y="68" width="16" height="16" rx="4" fill="#007BA7" opacity="0.85" />
          <rect x="144" y="68" width="16" height="16" rx="4" fill="#00BFFF" opacity="0.45" />
          <rect x="120" y="94" width="40" height="22" rx="5" fill="#132238" stroke="#00BFFF" strokeOpacity="0.45" />
          <circle cx="140" cy="140" r="3.5" fill="#F5F5F5" opacity="0.5" />
        </svg>
      );

    case 'cloud':
      return (
        <svg
          viewBox="0 0 280 170"
          className="w-full h-40 sm:h-44"
          role="img"
          aria-label="رسم توضيحي للحوسبة السحابية والذكاء الاصطناعي"
        >
          {/* Cloud shape */}
          <path
            d="M84 106 H196 C214 106 226 93 226 78 C226 64 215 52 201 50 C196 31 177 20 156 20 C134 20 116 34 111 53 C92 54 74 68 74 86 C74 97 78 106 84 106 Z"
            fill="#0D1524"
            stroke="#00BFFF"
            strokeWidth="2"
          />
          {/* AI Neural core inside cloud */}
          <circle cx="140" cy="64" r="10" fill="#FF2D95" opacity="0.9" />
          <circle cx="112" cy="78" r="6" fill="#00BFFF" />
          <circle cx="168" cy="78" r="6" fill="#00BFFF" />
          <line x1="118" y1="75" x2="132" y2="67" stroke="#F5F5F5" strokeOpacity="0.6" strokeWidth="1.5" />
          <line x1="162" y1="75" x2="148" y2="67" stroke="#F5F5F5" strokeOpacity="0.6" strokeWidth="1.5" />
          {/* Data streams */}
          <line x1="110" y1="106" x2="90" y2="144" stroke="#00BFFF" strokeWidth="1.8" strokeDasharray="4 4" />
          <line x1="140" y1="106" x2="140" y2="144" stroke="#FF2D95" strokeWidth="1.8" strokeDasharray="4 4" />
          <line x1="170" y1="106" x2="190" y2="144" stroke="#00BFFF" strokeWidth="1.8" strokeDasharray="4 4" />
          <rect x="74" y="142" width="32" height="12" rx="4" fill="#111827" stroke="#00BFFF" strokeOpacity="0.6" />
          <rect x="124" y="142" width="32" height="12" rx="4" fill="#111827" stroke="#FF2D95" strokeOpacity="0.6" />
          <rect x="174" y="142" width="32" height="12" rx="4" fill="#111827" stroke="#00BFFF" strokeOpacity="0.6" />
        </svg>
      );
  }
}
