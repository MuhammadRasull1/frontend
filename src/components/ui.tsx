// src/components/ui.tsx
// Shared primitive UI components — all styled via TG CSS variables

import type { ReactNode, CSSProperties } from 'react';

// ─── Layout ──────────────────────────────────────────────────────────────────

export function Card({ children, className = '', variant, style }: { children: ReactNode; className?: string; variant?: 'default' | 'warning'; style?: CSSProperties }) {
  const bg = variant === 'warning' ? '#fffbeb' : 'var(--tg-theme-secondary-bg-color, #ffffff)';
  return (
    <div
      style={{ background: bg, ...style }}
      className={`rounded-3xl px-5 py-5 shadow-sm ${className}`}
    >
      {children}
    </div>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <p
        style={{ color: 'var(--tg-theme-hint-color, #8e8e93)' }}
        className="text-xs font-semibold uppercase tracking-widest px-1 pt-5 pb-2"
      >
        {title}
      </p>
      <div
        style={{ background: 'var(--tg-theme-secondary-bg-color, #ffffff)' }}
        className="rounded-2xl overflow-hidden"
      >
        {children}
      </div>
    </div>
  );
}

export function Row({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`flex items-center gap-3 px-4 py-3.5 ${className}`}>
      {children}
    </div>
  );
}

export function Divider({ className = '' }: { className?: string } = {}) {
  return (
    <div
      style={{ background: 'var(--tg-theme-hint-color, #c6c6c8)', opacity: 0.2 }}
      className={`h-px mx-4 ${className}`}
    />
  );
}

// ─── Typography ──────────────────────────────────────────────────────────────

export function Label({ children }: { children: ReactNode }) {
  return (
    <p style={{ color: 'var(--tg-theme-hint-color, #8e8e93)' }} className="text-xs font-medium">
      {children}
    </p>
  );
}

// ─── Inputs ──────────────────────────────────────────────────────────────────

interface InputProps {
  label: string;
  value: string | number;
  onChange: (v: string) => void;
  type?: string;
  suffix?: string;
  min?: number;
  step?: number;
}

export function Input({ label, value, onChange, type = 'number', suffix, min, step }: InputProps) {
  return (
    <div className="flex flex-col gap-1">
      <Label>{label}</Label>
      <div className="flex items-center gap-1">
        <input
          type={type}
          value={value}
          min={min}
          step={step}
          onChange={(e) => onChange(e.target.value)}
          style={{
            background: 'var(--tg-theme-bg-color, #efeff4)',
            color: 'var(--tg-theme-text-color, #1c1c1e)',
            border: '1px solid var(--tg-theme-hint-color, #c6c6c8)',
            outline: 'none',
          }}
          className="flex-1 rounded-xl px-3 py-2 text-sm font-medium w-full"
        />
        {suffix && <span style={{ color: 'var(--tg-theme-hint-color, #8e8e93)' }} className="text-xs">{suffix}</span>}
      </div>
    </div>
  );
}

// ─── Buttons ─────────────────────────────────────────────────────────────────

interface BtnProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'ghost' | 'danger';
  fullWidth?: boolean;
  disabled?: boolean;
  style?: CSSProperties;
}

const btnStyles: Record<string, CSSProperties> = {
  primary: {
    background: 'var(--tg-theme-button-color, #2AABEE)',
    color: 'var(--tg-theme-button-text-color, #ffffff)',
  },
  ghost: {
    background: 'var(--tg-theme-bg-color, #efeff4)',
    color: 'var(--tg-theme-text-color, #1c1c1e)',
  },
  danger: {
    background: 'transparent',
    color: '#ff3b30',
  },
};

export function Btn({ children, onClick, variant = 'primary', fullWidth, disabled, style }: BtnProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{ ...btnStyles[variant], opacity: disabled ? 0.5 : 1, ...style }}
      className={`text-sm font-semibold px-4 py-2.5 rounded-xl active:scale-95 transition-transform duration-100 cursor-pointer ${fullWidth ? 'w-full' : ''}`}
    >
      {children}
    </button>
  );
}

export function PillBtn({ children, onClick, active = false }: { children: ReactNode; onClick?: () => void; active?: boolean }) {
  return (
    <button
      onClick={onClick}
      style={
        active
          ? { background: 'var(--tg-theme-button-color, #2AABEE)', color: 'var(--tg-theme-button-text-color, #fff)' }
          : { background: 'var(--tg-theme-bg-color, #efeff4)', color: 'var(--tg-theme-hint-color, #8e8e93)' }
      }
      className="text-xs font-semibold px-3 py-1.5 rounded-full active:scale-95 transition-all duration-150 cursor-pointer"
    >
      {children}
    </button>
  );
}

// ─── Progress Bar ─────────────────────────────────────────────────────────────

export function ProgressBar({ value, max }: { value: number; max: number }) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  return (
    <div
      style={{ background: 'var(--tg-theme-hint-color, #c6c6c8)', opacity: 0.3 }}
      className="w-full h-1.5 rounded-full overflow-hidden"
    >
      <div
        style={{
          width: `${pct}%`,
          background: 'var(--tg-theme-button-color, #2AABEE)',
          opacity: 1,
        }}
        className="h-full rounded-full transition-all duration-500"
      />
    </div>
  );
}

// ─── Step indicator ───────────────────────────────────────────────────────────

export function StepDots({ total, current }: { total: number; current: number }) {
  return (
    <div className="flex items-center justify-center gap-1.5 py-3">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          style={{
            background: i === current
              ? 'var(--tg-theme-button-color, #2AABEE)'
              : 'var(--tg-theme-hint-color, #c6c6c8)',
            opacity: i === current ? 1 : 0.4,
          }}
          className={`h-1.5 rounded-full transition-all duration-300 ${i === current ? 'w-5' : 'w-1.5'}`}
        />
      ))}
    </div>
  );
}

// ─── Icons ───────────────────────────────────────────────────────────────────

export { Icons } from '../utils/icons';
