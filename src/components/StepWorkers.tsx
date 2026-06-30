// src/components/StepWorkers.tsx
import { Card, Section, Row, Divider, Btn, StepDots, Icons, Label } from './ui';
import { fmt, calcWorkerTotal } from '../utils/calculator';
import { useLang } from '../types';
import type { WorkerRate } from '../types';

interface Props {
  rates: WorkerRate[];
  onChange: (r: WorkerRate[]) => void;
  area: number;
  currency: 'UZS' | 'USD';
  onNext: () => void;
  onBack: () => void;
}

export function StepWorkers({ rates, onChange, area, currency, onNext, onBack }: Props) {
  const { t } = useLang();

  function updateRate(index: number, value: string) {
    const next = rates.map((r, i) =>
      i === index ? { ...r, ratePerSqM: parseFloat(value) || 0 } : r,
    );
    onChange(next);
  }

  const total = calcWorkerTotal(rates, area);

  return (
    <div className="flex flex-col gap-4">
      <StepDots total={5} current={3} />

      {/* Confidentiality notice */}
      <Card>
        <div className="flex items-start gap-3">
          <span style={{ color: '#ff9500' }}>
            <Icons.Workers />
          </span>
          <div>
            <p style={{ color: 'var(--tg-theme-text-color,#1c1c1e)' }} className="text-sm font-semibold">
              {t.hiddenFromClient}
            </p>
            <p style={{ color: 'var(--tg-theme-hint-color,#8e8e93)' }} className="text-xs mt-1 leading-relaxed">
              {t.hiddenBody}
            </p>
          </div>
        </div>
      </Card>

      <Section title={t.workerRatesTitle}>
        {rates.map((r, i) => (
          <div key={i}>
            <Row className="gap-3">
              <div className="flex-1 min-w-0">
                <p style={{ color: 'var(--tg-theme-text-color,#1c1c1e)' }} className="text-sm font-medium truncate">
                  {r.label}
                </p>
                <p style={{ color: 'var(--tg-theme-hint-color,#8e8e93)' }} className="text-xs mt-0.5">
                  × {area} {t.sqm} = {fmt(r.ratePerSqM * area, currency)}
                </p>
              </div>
              <div className="w-28">
                <Label>{t.rateLabel}</Label>
                <input
                  type="number"
                  value={r.ratePerSqM}
                  min={0}
                  onChange={(e) => updateRate(i, e.target.value)}
                  style={{
                    background: 'var(--tg-theme-bg-color,#efeff4)',
                    color: 'var(--tg-theme-text-color,#1c1c1e)',
                    border: 'none',
                    outline: 'none',
                  }}
                  className="w-full rounded-xl px-3 py-2 text-sm font-medium mt-1"
                />
              </div>
            </Row>
            {i < rates.length - 1 && <Divider />}
          </div>
        ))}
      </Section>

      {/* Worker total */}
      <div
        style={{ background: 'var(--tg-theme-secondary-bg-color,#fff)' }}
        className="rounded-2xl px-5 py-4 flex items-center justify-between"
      >
        <div>
          <p style={{ color: 'var(--tg-theme-hint-color,#8e8e93)' }} className="text-xs">{t.teamCost}</p>
          <p style={{ color: 'var(--tg-theme-text-color,#1c1c1e)' }} className="text-base font-bold mt-0.5">
            {fmt(total, currency)}
          </p>
        </div>
        <div
          style={{ background: '#fff3e0', color: '#e65100' }}
          className="text-xs font-semibold px-3 py-1.5 rounded-full"
        >
          {t.onlyForYou}
        </div>
      </div>

      <div className="flex gap-2">
        <Btn variant="ghost" onClick={onBack}>{t.back}</Btn>
        <Btn onClick={onNext} fullWidth>{t.toCommission}</Btn>
      </div>
    </div>
  );
}
