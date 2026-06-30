// src/components/StepCommission.tsx
import { useLang } from '../types';
import { Card, Icons } from './ui';
import { fmt } from '../utils/calculator';

// Создаем локальную простую кнопку, чтобы не зависеть от импортов из ui, если они ломаются
interface BtnProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost';
  children: React.ReactNode;
}

function LocalBtn({ variant = 'primary', children, ...props }: BtnProps) {
  const isPrimary = variant === 'primary';
  return (
    <button
      {...props}
      style={{
        background: isPrimary ? 'var(--tg-theme-button-color,#2AABEE)' : 'transparent',
        color: isPrimary ? 'var(--tg-theme-button-text-color,#fff)' : 'var(--tg-theme-button-color,#2AABEE)',
        border: isPrimary ? 'none' : '1px solid transparent',
      }}
      className="flex-1 py-3 rounded-xl text-sm font-bold transition-all duration-150 cursor-pointer text-center"
    >
      {children}
    </button>
  );
}

interface CommissionData {
  type: 'percent' | 'fixed';
  value: number;
}

interface Props {
  commission: CommissionData;
  onChange: (data: CommissionData) => void;
  base: number;
  currency: 'UZS' | 'USD';
  onNext: () => void;
  onBack: () => void;
}

export function StepCommission({ commission, onChange, base, currency, onNext, onBack }: Props) {
  const { t } = useLang();

  const earning = commission.type === 'percent'
    ? Math.round((base * commission.value) / 100)
    : commission.value;

  return (
    <div className="flex flex-col gap-4">
      {/* Карточка-предупреждение */}
      <Card variant="warning">
        <div className="flex items-start gap-2.5">
          <span className="text-amber-500 mt-0.5 shrink-0">
            <Icons.Percent />
          </span>
          <div>
            <p className="text-sm font-semibold text-amber-900">{t.commTitle}</p>
            <p className="text-xs text-amber-700/90 mt-0.5 leading-relaxed">{t.commBody}</p>
          </div>
        </div>
      </Card>

      {/* Выбор режима комиссии */}
      <div style={{ background: 'var(--tg-theme-secondary-bg-color,#fff)' }} className="rounded-2xl p-4 flex flex-col gap-3">
        <p style={{ color: 'var(--tg-theme-hint-color,#8e8e93)' }} className="text-xs font-semibold uppercase tracking-widest px-1">
          {t.commMode}
        </p>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => onChange({ type: 'percent', value: 10 })}
            style={{
              background: commission.type === 'percent' ? 'var(--tg-theme-button-color,#2AABEE)' : 'var(--tg-theme-bg-color,#efeff4)',
              color: commission.type === 'percent' ? 'var(--tg-theme-button-text-color,#fff)' : 'var(--tg-theme-text-color,#1c1c1e)',
            }}
            className="py-2.5 rounded-xl text-sm font-bold transition-all duration-150 border-none cursor-pointer"
          >
            {t.commPercent}
          </button>
          <button
            onClick={() => onChange({ type: 'fixed', value: currency === 'USD' ? 100 : 1_000_000 })}
            style={{
              background: commission.type === 'fixed' ? 'var(--tg-theme-button-color,#2AABEE)' : 'var(--tg-theme-bg-color,#efeff4)',
              color: commission.type === 'fixed' ? 'var(--tg-theme-button-text-color,#fff)' : 'var(--tg-theme-text-color,#1c1c1e)',
            }}
            className="py-2.5 rounded-xl text-sm font-bold transition-all duration-150 border-none cursor-pointer"
          >
            {t.commFixed}
          </button>
        </div>
      </div>

      {/* Поле ввода значения комиссии */}
      <div style={{ background: 'var(--tg-theme-secondary-bg-color,#fff)' }} className="rounded-2xl p-4 flex flex-col gap-2">
        <div className="flex items-center justify-between gap-3 px-1">
          <p style={{ color: 'var(--tg-theme-hint-color,#8e8e93)' }} className="text-sm">
            {commission.type === 'percent' ? t.commPercentLabel : t.commFixedLabel(currency)}
          </p>
          <div className="flex items-center gap-1">
            <input
              type="number"
              value={commission.value || ''}
              min={0}
              onChange={(e) => {
                const val = e.target.value === '' ? 0 : parseFloat(e.target.value);
                onChange({ ...commission, value: val });
              }}
              placeholder="0"
              style={{ background: 'var(--tg-theme-bg-color,#efeff4)', color: 'var(--tg-theme-text-color,#1c1c1e)' }}
              className="w-28 text-right font-bold text-sm px-3 py-1.5 rounded-xl border-none outline-none focus:ring-2 focus:ring-sky-400"
            />
            <span style={{ color: 'var(--tg-theme-text-color,#1c1c1e)' }} className="text-sm font-bold px-1">
              {commission.type === 'percent' ? '%' : ''}
            </span>
          </div>
        </div>

        <div className="h-[1px] bg-zinc-100 my-1" />

        {/* Результат: Твой заработок */}
        <div className="flex items-center justify-between px-1 py-0.5">
          <p style={{ color: 'var(--tg-theme-hint-color,#8e8e93)' }} className="text-sm">{t.commEarning}</p>
          <p style={{ color: 'var(--tg-theme-button-color,#2AABEE)' }} className="text-base font-bold">
            {fmt(earning, currency)}
          </p>
        </div>
      </div>

      {/* Кнопки навигации */}
      <div className="flex gap-2 mt-2">
        <LocalBtn variant="ghost" onClick={onBack}>
          {t.back}
        </LocalBtn>
        <LocalBtn variant="primary" onClick={onNext}>
          {t.toQuote}
        </LocalBtn>
      </div>
    </div>
  );
}