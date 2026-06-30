import { useState } from 'react';
import { Section, Row, Btn, StepDots } from './ui';
import { useLang } from '../types';
import type { ElectricalVolumes } from '../types';

type VolumeKey = keyof ElectricalVolumes;
type Draft = Record<VolumeKey, number | ''>;

interface StepVolumesProps {
  volumes: ElectricalVolumes;
  onChange: (volumes: ElectricalVolumes) => void;
  onNext: () => void;
  onBack: () => void;
}

export function StepVolumes({ volumes, onChange, onNext, onBack }: StepVolumesProps) {
  const { t } = useLang();
  const [draft, setDraft] = useState<Draft>(volumes);

  const FIELDS: Array<{ key: VolumeKey; label: string; suffix: string }> = [
    { key: 'cableMeters', label: t.cable, suffix: t.mp },
    { key: 'outletPoints', label: t.outlets, suffix: t.pcs },
    { key: 'switchPoints', label: t.switches, suffix: t.pcs },
    { key: 'lightingPoints', label: t.lighting, suffix: t.pcs },
  ];

  function handleChange(key: VolumeKey, raw: string) {
    const parsed: number | '' = raw === '' ? '' : parseInt(raw, 10);
    const next: Draft = { ...draft, [key]: parsed };
    setDraft(next);

    const isFilled = FIELDS.every((f) => next[f.key] !== '');
    if (isFilled) {
      onChange(next as ElectricalVolumes);
    }
  }

  const isDisabled = FIELDS.some((f) => draft[f.key] === '');

  return (
    <div>
      <StepDots total={5} current={1} />
      <Section title={t.volumesTitle}>
        {FIELDS.map((f) => (
          <Row key={f.key}>
            <label style={{ color: 'var(--tg-theme-text-color, #1c1c1e)', flex: 1 }}>{f.label}</label>
            <input
              type="number"
              value={draft[f.key]}
              onChange={(e) => handleChange(f.key, e.target.value)}
              placeholder="0"
              style={{
                background: 'var(--tg-theme-bg-color, #efeff4)',
                color: 'var(--tg-theme-text-color, #1c1c1e)',
                border: '1px solid var(--tg-theme-hint-color, #c6c6c8)',
                outline: 'none',
              }}
              className="w-20 rounded-xl px-3 py-2 text-sm font-medium text-right"
            />
            <span>{f.suffix}</span>
          </Row>
        ))}
      </Section>
      <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
        <Btn onClick={onBack}>{t.back}</Btn>
        <Btn onClick={onNext} disabled={isDisabled}>
          {t.toMaterials}
        </Btn>
      </div>
    </div>
  );
}