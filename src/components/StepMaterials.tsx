// src/components/StepMaterials.tsx
import { Section, Row, Divider, Btn, StepDots, Label } from './ui';
import { fmt, calcMaterialsTotal } from '../utils/calculator';
import { useLang } from '../types';
import type { MaterialItem } from '../types';

interface Props {
  materials: MaterialItem[];
  onChange: (m: MaterialItem[]) => void;
  currency: 'UZS' | 'USD';
  onNext: () => void;
  onBack: () => void;
}

export function StepMaterials({ materials, onChange, currency, onNext, onBack }: Props) {
  const { t } = useLang();

  function update(id: string, field: 'qty' | 'pricePerUnit', raw: string) {
    onChange(
      materials.map((m) =>
        m.id === id ? { ...m, [field]: parseFloat(raw) || 0 } : m,
      ),
    );
  }

  const total = calcMaterialsTotal(materials);

  return (
    <div className="flex flex-col gap-4">
      <StepDots total={5} current={2} />

      <Section title={t.materialsTitle}>
        {materials.map((m, i) => (
          <div key={m.id}>
            <Row className="flex-col items-start gap-2">
              <p style={{ color: 'var(--tg-theme-text-color,#1c1c1e)' }} className="text-sm font-medium w-full">
                {m.name}
              </p>
              <div className="flex gap-2 w-full">
                <div className="flex-1">
                  <Label>{t.qty} ({m.unit})</Label>
                  <input
                    type="number"
                    value={m.qty}
                    min={0}
                    onChange={(e) => update(m.id, 'qty', e.target.value)}
                    style={{
                      background: 'var(--tg-theme-bg-color,#efeff4)',
                      color: 'var(--tg-theme-text-color,#1c1c1e)',
                      border: 'none',
                      outline: 'none',
                    }}
                    className="w-full rounded-xl px-3 py-2 text-sm font-medium mt-1"
                  />
                </div>
                <div className="flex-1">
                  <Label>{t.price} / {m.unit}</Label>
                  <input
                    type="number"
                    value={m.pricePerUnit}
                    min={0}
                    onChange={(e) => update(m.id, 'pricePerUnit', e.target.value)}
                    style={{
                      background: 'var(--tg-theme-bg-color,#efeff4)',
                      color: 'var(--tg-theme-text-color,#1c1c1e)',
                      border: 'none',
                      outline: 'none',
                    }}
                    className="w-full rounded-xl px-3 py-2 text-sm font-medium mt-1"
                  />
                </div>
              </div>
              <div className="flex justify-between w-full">
                <span style={{ color: 'var(--tg-theme-hint-color,#8e8e93)' }} className="text-xs">{t.lineTotal}</span>
                <span style={{ color: 'var(--tg-theme-button-color,#2AABEE)' }} className="text-xs font-bold">
                  {fmt(m.qty * m.pricePerUnit, currency)}
                </span>
              </div>
            </Row>
            {i < materials.length - 1 && <Divider />}
          </div>
        ))}
      </Section>

      {/* Total bar */}
      <div
        style={{ background: 'var(--tg-theme-secondary-bg-color,#fff)' }}
        className="rounded-2xl px-5 py-4 flex items-center justify-between"
      >
        <p style={{ color: 'var(--tg-theme-hint-color,#8e8e93)' }} className="text-sm">
          {t.totalMaterials}
        </p>
        <p style={{ color: 'var(--tg-theme-text-color,#1c1c1e)' }} className="text-base font-bold">
          {fmt(total, currency)}
        </p>
      </div>

      <div className="flex gap-2">
        <Btn variant="ghost" onClick={onBack}>{t.back}</Btn>
        <Btn onClick={onNext} fullWidth>{t.toWorkers}</Btn>
      </div>
    </div>
  );
}
