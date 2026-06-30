
// src/components/StepArea.tsx
import { Card, Input, Btn, StepDots, Icons } from './ui';
import { useLang } from '../types';
import type { AreaInfo } from '../types';

interface Props {
  data: AreaInfo;
  onChange: (d: AreaInfo) => void;
  onNext: () => void;
  onCurrencyChange: (c: 'UZS' | 'USD') => void;
}

export function StepArea({ data, onChange, onNext, onCurrencyChange }: Props) {
  const valid = data.totalArea > 0 && data.ceilingHeight > 0;
  const { t } = useLang();
  const currency = data.currency;

  return (
    <div className="flex flex-col gap-4">
      <StepDots total={5} current={0} />

      <Card>
        <div className="flex items-center gap-2 mb-4">
          <span style={{ color: 'var(--tg-theme-button-color,#2AABEE)' }}><Icons.Area /></span>
          <p style={{ color: 'var(--tg-theme-text-color,#1c1c1e)' }} className="text-base font-semibold">
            {t.stepAreaTitle}
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <Input
            label={t.area}
            value={data.totalArea || ''}
            onChange={(v) => onChange({ ...data, totalArea: v === '' ? 0 : parseFloat(v) })}
            suffix={t.sqm}
            min={1}
            step={0.5}
          />
          <Input
            label={t.ceiling}
            value={data.ceilingHeight || ''}
            onChange={(v) => onChange({ ...data, ceilingHeight: v === '' ? 0 : parseFloat(v) })}
            suffix={t.m}
            min={2}
            step={0.1}
          />

          <div className="flex flex-col gap-1">
            <p style={{ color: 'var(--tg-theme-hint-color,#8e8e93)' }} className="text-xs font-medium">
              {t.currencyLabel}
            </p>
            <div className="flex gap-2">
              {(['UZS', 'USD'] as const).map((c) => (
                <button
                  key={c}
                  onClick={() => onCurrencyChange(c)}
                  style={
                    currency === c
                      ? { background: 'var(--tg-theme-button-color,#2AABEE)', color: 'var(--tg-theme-button-text-color,#fff)' }
                      : { background: 'var(--tg-theme-bg-color,#efeff4)', color: 'var(--tg-theme-hint-color,#8e8e93)' }
                  }
                  className="flex-1 py-2 rounded-xl text-sm font-semibold active:scale-95 transition-all duration-150 cursor-pointer"
                >
                  {c === 'UZS' ? `🇺🇿 so'm` : `🇺🇸 USD`}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {data.totalArea > 0 && (
        <div
          style={{ background: 'var(--tg-theme-secondary-bg-color,#fff)', borderLeft: '3px solid var(--tg-theme-button-color,#2AABEE)' }}
          className="rounded-2xl px-4 py-3"
        >
          <p style={{ color: 'var(--tg-theme-hint-color,#8e8e93)' }} className="text-xs font-semibold uppercase tracking-wide mb-1">
            {t.pueHint}
          </p>
          <p style={{ color: 'var(--tg-theme-text-color,#1c1c1e)' }} className="text-xs leading-relaxed">
            {t.pueBody(data.totalArea)}
          </p>
        </div>
      )}

      <Btn onClick={onNext} disabled={!valid} fullWidth>
        {t.calcVolumes}
      </Btn>
    </div>
  );
}
