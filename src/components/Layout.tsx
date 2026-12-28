import React from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Home, Clock, Cpu, Brain, Trophy } from 'lucide-react';
import { DEVELOPERS } from '../data/educationalContent';

const NAV_ITEMS = [
  { to: '/', label: 'البداية', mobileLabel: 'البداية', icon: Home },
  { to: '/evolution', label: 'تطور التقنية', mobileLabel: 'التطور', icon: Clock },
  { to: '/moores-law', label: 'قانون مور والخوادم', mobileLabel: 'مور والطاقة', icon: Cpu },
  { to: '/quiz', label: 'اختبر فهمك', mobileLabel: 'الاختبار', icon: Brain },
  { to: '/challenge', label: 'التحدي النهائي', mobileLabel: 'التحدي', icon: Trophy },
] as const;

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const isLanding = location.pathname === '/';

  return (
    <div className="relative min-h-dvh flex flex-col bg-[#0A0A0A] text-[#F5F5F5] overflow-x-hidden">
      {/* Subtle Futuristic Ambient Backdrop */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="cyber-grid-bg absolute inset-0 opacity-60" />
        <div className="absolute -top-28 -right-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#007BA7]/20 blur-[110px]" />
        <div className="absolute top-1/3 -left-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#FF2D95]/15 blur-[120px]" />
      </div>

      {/* Desktop Top Navigation Bar (Strict 3-Zone Contract) */}
      <header className="hidden md:block sticky top-0 z-40 border-b border-white/10 bg-[#0A0A0A]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to="/"
            className="font-display text-lg font-extrabold tracking-tight text-[#F5F5F5] hover:text-[#00BFFF] transition-colors whitespace-nowrap shrink-0"
          >
            آفاق التقنية
          </Link>

          {/* Zone 2: 5 concise single-line text links */}
          <nav className="flex items-center gap-6" aria-label="التنقل الرئيسي">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                    isActive
                      ? 'text-[#00BFFF] border-[#00BFFF]'
                      : 'text-[#F5F5F5]/75 border-transparent hover:text-[#F5F5F5] hover:border-[#FF2D95]/60'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: 1 Primary CTA */}
          <div className="shrink-0">
            <Link
              to="/challenge"
              className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 text-xs font-bold rounded-xl bg-gradient-to-l from-[#FF2D95] to-[#00BFFF] text-[#0A0A0A] whitespace-nowrap shrink-0 hover:opacity-95 transition-opacity"
            >
              التحدي النهائي
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Slim Top Header (Static, non-sticky so sticky cap stays < 10%) */}
      <header className="md:hidden relative z-30 border-b border-white/10 bg-[#0A0A0A]/75 backdrop-blur-md">
        <div className="px-4 h-12 flex items-center justify-between">
          <Link
            to="/"
            className="font-display text-base font-extrabold text-[#F5F5F5] whitespace-nowrap shrink-0"
          >
            آفاق التقنية
          </Link>
          <span className="text-xs text-[#00BFFF] font-medium truncate max-w-[180px]">
            تطور تكنولوجيا المعلومات
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main
        key={location.pathname}
        className="relative z-10 flex-1 animate-page-enter pb-24 md:pb-12"
      >
        {children}
      </main>

      {/* Clean Footer (Hidden on landing where developers are showcased heroically, visible on inner pages or bottom of desktop) */}
      {!isLanding && (
        <footer className="relative z-10 border-t border-white/10 bg-[#0A0A0A]/80 py-6 px-4 mb-16 md:mb-0">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F5F5F5]/65">
            <span>تطور تكنولوجيا المعلومات والتحول الاجتماعي</span>
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono-tech text-[11px] sm:text-xs font-semibold" dir="ltr">
              <span className="dev-name-aurora">{DEVELOPERS[0]}</span>
              <span className="text-[#F5F5F5]/40" aria-hidden="true">·</span>
              <span className="dev-name-aurora-alt">{DEVELOPERS[1]}</span>
            </div>
          </div>
        </footer>
      )}

      {/* Mobile Fixed Bottom Tab Bar (<= 60px high, keeping sticky cap well below 15% of viewport) */}
      <nav
        aria-label="التنقل السفلي للجوال"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-[60px] bg-[#0A0A0A]/92 backdrop-blur-xl border-t border-[#00BFFF]/25"
      >
        <div className="grid grid-cols-5 h-full max-w-lg mx-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center gap-0.5 min-h-[44px] px-1 transition-colors ${
                    isActive ? 'text-[#00BFFF]' : 'text-[#F5F5F5]/60 hover:text-[#F5F5F5]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      className={`w-5 h-5 transition-transform ${isActive ? 'scale-110 text-[#FF2D95]' : ''}`}
                      aria-hidden="true"
                    />
                    <span className="text-[10px] font-semibold whitespace-nowrap truncate max-w-full">
                      {item.mobileLabel}
                    </span>
                  </>
                )}
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
