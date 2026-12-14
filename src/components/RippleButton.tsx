import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';

interface Ripple {
  id: number;
  x: number;
  y: number;
  size: number;
}

type Variant = 'primary' | 'secondary' | 'ghost' | 'rose';

interface BaseProps {
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  size?: 'md' | 'lg';
}

type ButtonProps = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: undefined;
  };

type LinkProps = BaseProps & {
  to: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
};

export type RippleButtonProps = ButtonProps | LinkProps;

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    'bg-gradient-to-l from-[#007BA7] via-[#0099CC] to-[#00BFFF] text-[#0A0A0A] font-bold border border-[#00BFFF]/70 shadow-[0_0_24px_rgba(0,191,255,0.35)] hover:shadow-[0_0_34px_rgba(0,191,255,0.55)]',
  rose:
    'bg-gradient-to-l from-[#FF2D95] to-[#00BFFF] text-[#0A0A0A] font-bold border border-[#FF2D95]/70 shadow-[0_0_28px_rgba(255,45,149,0.4)] hover:shadow-[0_0_38px_rgba(255,45,149,0.6)]',
  secondary:
    'bg-[#111520]/85 text-[#F5F5F5] font-semibold border border-[#00BFFF]/35 hover:border-[#00BFFF] hover:bg-[#007BA7]/20',
  ghost:
    'bg-transparent text-[#F5F5F5] font-medium border border-white/15 hover:border-[#FF2D95]/60 hover:bg-white/5',
};

const SIZE_CLASSES = {
  md: 'min-h-[44px] px-5 py-2.5 text-sm sm:text-base rounded-xl',
  lg: 'min-h-[54px] px-7 py-3.5 text-base sm:text-lg rounded-2xl',
};

export function RippleButton(props: RippleButtonProps) {
  const { children, variant = 'primary', size = 'md', className = '' } = props;
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const nextId = useRef(0);

  const spawnRipple = (clientX: number, clientY: number, currentTarget: HTMLElement) => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const rect = currentTarget.getBoundingClientRect();
    const sizeVal = Math.max(rect.width, rect.height);
    const x = clientX - rect.left - sizeVal / 2;
    const y = clientY - rect.top - sizeVal / 2;
    const id = ++nextId.current;
    setRipples((prev) => [...prev, { id, x, y, size: sizeVal }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 600);
  };

  const baseClasses = `relative inline-flex items-center justify-center gap-2.5 overflow-hidden select-none whitespace-nowrap shrink-0 transition-all duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00BFFF] cursor-pointer ${SIZE_CLASSES[size]} ${VARIANT_CLASSES[variant]} ${className}`;

  const rippleNodes = ripples.map((r) => (
    <span
      key={r.id}
      className="ripple-circle"
      style={{
        left: `${r.x}px`,
        top: `${r.y}px`,
        width: `${r.size}px`,
        height: `${r.size}px`,
      }}
      aria-hidden="true"
    />
  ));

  if ('to' in props && props.to !== undefined) {
    return (
      <Link
        to={props.to}
        className={baseClasses}
        onClick={(e) => {
          spawnRipple(e.clientX, e.clientY, e.currentTarget);
          props.onClick?.(e);
        }}
      >
        <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
        {rippleNodes}
      </Link>
    );
  }

  const { to: _unused, children: _c, variant: _v, size: _s, className: _cl, ...buttonRest } =
    props as ButtonProps;

  return (
    <button
      {...buttonRest}
      className={baseClasses}
      onClick={(e) => {
        spawnRipple(e.clientX, e.clientY, e.currentTarget);
        buttonRest.onClick?.(e);
      }}
    >
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      {rippleNodes}
    </button>
  );
}
