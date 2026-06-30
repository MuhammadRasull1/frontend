// src/components/QuoteScreen.tsx
import { useState, useEffect } from 'react';
import { Btn, Divider, Icons } from './ui';
import { fmt, calcMaterialsTotal, calcWorkerTotal, buildClientQuote } from '../utils/calculator';
import { useLang } from '../types';
import type { ProjectState } from '../types';

const LS_KEY = 'brigadir_quote_draft';

interface Props {
  state:         ProjectState;
  brigadierName: string;
  onReset:       () => void;
  onBack:        () => void;
}

interface DraftValues {
  workers:    number | '';
  commission: number | '';
  grand:      number | '';
}

function toNum(v: number | ''): number {
  return v === '' ? 0 : v;
}

function loadDraft(): { draft: DraftValues; grandDirty: boolean } | null {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || !parsed.draft || typeof parsed.draft !== 'object') {
      return null;
    }
    const d = parsed.draft;
    if (typeof d.workers === 'undefined' || typeof d.commission === 'undefined' || typeof d.grand === 'undefined') {
      return null;
    }
    return parsed;
  } catch { return null; }
}

function saveDraft(draft: DraftValues, grandDirty: boolean): void {
  try { localStorage.setItem(LS_KEY, JSON.stringify({ draft, grandDirty })); }
  catch { /* ignore */ }
}

interface EditableRowProps {
  label:       string;
  value:       number | '';
  color:       string;
  badge?:      string;
  onChange:    (raw: string) => void;
  onCommit:    () => void;
  hint?:       string;
  enterNumber: string;
}

function EditableRow({ label, value, color, badge, onChange, onCommit, hint, enterNumber }: EditableRowProps) {
  const [focused, setFocused] = useState(false);
  const isEmpty = value === '';

  return (
    <div className="px-4 py-3.5">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 flex-wrap">
            <p style={{ color: 'var(--tg-theme-hint-color,#8e8e93)' }} className="text-sm">{label}</p>
            {badge && (
              <span
                style={{ background: 'var(--tg-theme-bg-color,#efeff4)', color: 'var(--tg-theme-hint-color,#8e8e93)' }}
                className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full"
              >
                {badge}
              </span>
            )}
          </div>
          {hint && !focused && (
            <p style={{ color: 'var(--tg-theme-hint-color,#8e8e93)' }} className="text-[11px] mt-0.5 opacity-60">{hint}</p>
          )}
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <input
            type="number"
            value={value}
            min={0}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => { setFocused(false); onCommit(); }}
            onKeyDown={(e) => { if (e.key === 'Enter') (e.target as HTMLInputElement).blur(); }}
            placeholder="0"
            style={{
              background: focused ? 'var(--tg-theme-bg-color,#efeff4)' : 'transparent',
              color,
              border: focused ? `1.5px solid ${color}` : '1.5px solid transparent',
              outline: 'none',
              textAlign: 'right',
            }}
            className="w-36 rounded-xl px-3 py-1.5 text-sm font-bold transition-all duration-150"
          />
          {!focused && (
            <span style={{ color: 'var(--tg-theme-hint-color,#8e8e93)', opacity: 0.5 }}>
              <Icons.Edit />
            </span>
          )}
        </div>
      </div>
      {isEmpty && (
        <p className="text-[11px] mt-1" style={{ color: '#ff3b30' }}>{enterNumber}</p>
      )}
    </div>
  );
}

export function QuoteScreen({ state, brigadierName, onReset, onBack }: Props) {
  const { t } = useLang();
  const { materials, workers, area, commission } = state;
  const currency = area.currency;

  const materialsTotal = calcMaterialsTotal(materials);
  const seedWorker     = calcWorkerTotal(workers, area.totalArea);
  const seedComm       = commission.type === 'percent'
    ? Math.round(((materialsTotal + seedWorker) * commission.value) / 100)
    : commission.value;
  const seedGrand = materialsTotal + seedWorker + seedComm;

  const [draft, setDraft] = useState<DraftValues>(() => {
    const saved = loadDraft();
    return saved?.draft ?? { workers: seedWorker, commission: seedComm, grand: seedGrand };
  });
  const [grandDirty, setGrandDirty] = useState<boolean>(() => loadDraft()?.grandDirty ?? false);

  useEffect(() => { saveDraft(draft, grandDirty); }, [draft, grandDirty]);

  function handleWorkersChange(raw: string): void {
    setDraft((p) => ({ ...p, workers: raw === '' ? '' : parseFloat(raw) }));
  }
  function handleCommChange(raw: string): void {
    setDraft((p) => ({ ...p, commission: raw === '' ? '' : parseFloat(raw) }));
  }
  function handleGrandChange(raw: string): void {
    setDraft((p) => ({ ...p, grand: raw === '' ? '' : parseFloat(raw) }));
  }
  function commitWorkers(): void {
    setDraft((p) => {
      const w = toNum(p.workers), c = toNum(p.commission);
      return { ...p, workers: w, grand: materialsTotal + w + c };
    });
  }
  function commitComm(): void {
    setDraft((p) => {
      const w = toNum(p.workers), c = toNum(p.commission);
      return { ...p, commission: c, grand: materialsTotal + w + c };
    });
  }
  function commitGrand(): void {
    setGrandDirty(true);
    setDraft((p) => {
      const g = toNum(p.grand), w = toNum(p.workers);
      return { ...p, grand: g, commission: Math.max(0, g - materialsTotal - w) };
    });
  }
  function handleReset(): void {
    try { localStorage.removeItem(LS_KEY); } catch { /* ignore */ }
    onReset();
  }

  const workersVal  = toNum(draft.workers);
  const commAmount  = toNum(draft.commission);
  const grandTotal  = toNum(draft.grand);

  const commPct = (materialsTotal + workersVal) > 0
    ? ((commAmount / (materialsTotal + workersVal)) * 100).toFixed(1)
    : '0';

  const hasErrors   = draft.workers === '' || draft.commission === '' || draft.grand === '';
  const clientLines = buildClientQuote(materials, grandTotal, t);
  const today        = new Date().toLocaleDateString(currency === 'USD' ? 'en-US' : 'ru-RU', {
    day: '2-digit', month: 'long', year: 'numeric',
  });

  return (
    <div className="flex flex-col gap-4 pb-8">

      {/* Шапка */}
      <div style={{ background: 'var(--tg-theme-button-color,#2AABEE)' }} className="rounded-3xl px-6 py-7 text-center">
        <p style={{ color: 'var(--tg-theme-button-text-color,#fff)', opacity: 0.75 }} className="text-xs font-semibold uppercase tracking-widest mb-2">
          {t.quoteTitle}
        </p>
        <p style={{ color: 'var(--tg-theme-button-text-color,#fff)' }} className={`font-bold tracking-tight ${hasErrors ? 'text-2xl opacity-50' : 'text-5xl'}`}>
          {hasErrors ? t.fillFields : fmt(grandTotal, currency)}
        </p>
        <p style={{ color: 'var(--tg-theme-button-text-color,#fff)', opacity: 0.65 }} className="text-sm mt-2">
          {t.object} · {area.totalArea} {t.sqm} · {today}
        </p>
        <p style={{ color: 'var(--tg-theme-button-text-color,#fff)', opacity: 0.65 }} className="text-xs mt-1">
          {t.executor}: {brigadierName}
        </p>
      </div>

      {/* Состав работ */}
      <div>
        <p style={{ color: 'var(--tg-theme-hint-color,#8e8e93)' }} className="text-xs font-semibold uppercase tracking-widest px-1 pt-2 pb-2">
          {t.worksTitle}
        </p>
        <div style={{ background: 'var(--tg-theme-secondary-bg-color,#fff)' }} className="rounded-2xl overflow-hidden">
          {clientLines.map((line, i) => (
            <div key={i}>
              <div className="px-4 py-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <p style={{ color: 'var(--tg-theme-text-color,#1c1c1e)' }} className="text-sm font-medium">
                      {line.category}
                    </p>
                    <p style={{ color: 'var(--tg-theme-hint-color,#8e8e93)' }} className="text-xs mt-0.5 leading-relaxed">
                      {line.description}
                    </p>
                  </div>
                  <p style={{ color: 'var(--tg-theme-text-color,#1c1c1e)' }} className="text-sm font-semibold whitespace-nowrap pt-0.5">
                    {fmt(line.amount, currency)}
                  </p>
                </div>
              </div>
              {i < clientLines.length - 1 && <Divider />}
            </div>
          ))}
        </div>
      </div>

      {/* ПУЭ / ГОСТ */}
      <div style={{ background: 'var(--tg-theme-secondary-bg-color,#fff)' }} className="rounded-2xl px-5 py-4">
        <div className="flex items-center gap-2 mb-3">
          <span style={{ color: 'var(--tg-theme-button-color,#2AABEE)' }}><Icons.Doc /></span>
          <p style={{ color: 'var(--tg-theme-text-color,#1c1c1e)' }} className="text-sm font-semibold">{t.techTitle}</p>
        </div>
        <p style={{ color: 'var(--tg-theme-hint-color,#8e8e93)' }} className="text-xs leading-relaxed">
          {t.techBody}{' '}
          <span style={{ color: 'var(--tg-theme-text-color,#1c1c1e)' }} className="font-medium">ПУЭ-7 (гл. 1.1, 1.3, 2.1)</span>,{' '}
          <span style={{ color: 'var(--tg-theme-text-color,#1c1c1e)' }} className="font-medium">ГОСТ Р 50571-1-2009</span>{' '}
          {t.techAnd}{' '}
          <span style={{ color: 'var(--tg-theme-text-color,#1c1c1e)' }} className="font-medium">СНиП 3.05.06-85</span>.{' '}
          {t.techDetails}{' '}
          {t.guarantee} — <span style={{ color: 'var(--tg-theme-text-color,#1c1c1e)' }} className="font-medium">{t.years}</span>.
        </p>
      </div>

      {/* 🔒 Внутренняя раскладка */}
      <div>
        <div className="flex items-center justify-between px-1 pt-2 pb-2">
          <p style={{ color: 'var(--tg-theme-hint-color,#8e8e93)' }} className="text-xs font-semibold uppercase tracking-widest">
            {t.internalTitle}
          </p>
          <p style={{ color: 'var(--tg-theme-hint-color,#8e8e93)' }} className="text-[11px]">{t.tapHint}</p>
        </div>
        <div style={{ background: 'var(--tg-theme-secondary-bg-color,#fff)' }} className="rounded-2xl overflow-hidden">
          <div className="px-4 py-3.5 flex items-center justify-between">
            <p style={{ color: 'var(--tg-theme-hint-color,#8e8e93)' }} className="text-sm">{t.materialsLine}</p>
            <div className="flex items-center gap-1.5">
              <p style={{ color: 'var(--tg-theme-text-color,#1c1c1e)' }} className="text-sm font-bold">{fmt(materialsTotal, currency)}</p>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--tg-theme-hint-color,#8e8e93)', opacity: 0.35 }}>
                <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
            </div>
          </div>
          <Divider />
          <EditableRow
            label={t.workersLine}
            value={draft.workers}
            color="#ff9500"
            onChange={handleWorkersChange}
            onCommit={commitWorkers}
            hint={t.workersHint}
            enterNumber={t.enterNumber}
          />
          <Divider />
          <EditableRow
            label={t.commissionLine}
            value={draft.commission}
            color="var(--tg-theme-button-color,#2AABEE)"
            badge={`${commPct}%`}
            onChange={handleCommChange}
            onCommit={commitComm}
            hint={grandDirty ? t.commHintDirty : `${commPct}% ${t.commHintBase}`}
            enterNumber={t.enterNumber}
          />
        </div>
      </div>

      {/* Итоговая сумма */}
      <div>
        <p style={{ color: 'var(--tg-theme-hint-color,#8e8e93)' }} className="text-xs font-semibold uppercase tracking-widest px-1 pb-2">
          {t.totalTitle}
        </p>
        <div style={{ background: 'var(--tg-theme-secondary-bg-color,#fff)' }} className="rounded-2xl overflow-hidden">
          <EditableRow
            label={t.totalLabel}
            value={draft.grand}
            color="var(--tg-theme-button-color,#2AABEE)"
            onChange={handleGrandChange}
            onCommit={commitGrand}
            hint={t.totalHint}
            enterNumber={t.enterNumber}
          />
          {grandDirty && draft.commission !== '' && (
            <div className="px-4 pb-3">
              <div style={{ background: 'var(--tg-theme-bg-color,#efeff4)', borderLeft: '2.5px solid var(--tg-theme-button-color,#2AABEE)' }} className="rounded-xl px-3 py-2">
                <p style={{ color: 'var(--tg-theme-hint-color,#8e8e93)' }} className="text-[11px]">
                  {t.recalcNote}{' '}
                  <span style={{ color: 'var(--tg-theme-button-color,#2AABEE)' }} className="font-semibold">{fmt(commAmount, currency)}</span>{' '}
                  ({commPct}%)
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-2 pt-1">
        <Btn variant="ghost" onClick={onBack}>{t.back}</Btn>
        <Btn variant="ghost" onClick={handleReset}>{t.newCalc}</Btn>
      </div>

    </div>
  );
}