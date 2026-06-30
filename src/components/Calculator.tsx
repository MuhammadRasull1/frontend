// src/components/Calculator.tsx
import { useState, useCallback, useEffect } from 'react';
import { StepArea }       from './StepArea';
import { StepVolumes }    from './StepVolumes';
import { StepMaterials }  from './StepMaterials';
import { StepWorkers }    from './StepWorkers';
import { StepCommission } from './StepCommission';
import { QuoteScreen }    from './QuoteScreen';
import { useLang } from '../types';
import {
  recommendVolumes,
  buildDefaultMaterials,
  buildDefaultWorkerRates,
  calcMaterialsTotal,
  calcWorkerTotal,
} from '../utils/calculator';
import type { ProjectState } from '../types';

const LS_STEP_KEY    = 'brigadir_step';
const LS_PROJECT_KEY = 'brigadir_project';

type Step = 'area' | 'volumes' | 'materials' | 'workers' | 'commission' | 'quote';

function makeInitialState(currency: 'UZS' | 'USD' = 'UZS'): ProjectState {
  return {
    area: { totalArea: 0, ceilingHeight: 2.7, currency },
    volumes: { cableMeters: 0, outletPoints: 0, switchPoints: 0, lightingPoints: 0 },
    materials: [],
    workers: buildDefaultWorkerRates(currency),
    commission: { type: 'percent', value: 10 },
  };
}

const STEPS: Step[] = ['area', 'volumes', 'materials', 'workers', 'commission', 'quote'];

function loadStep(): Step {
  try {
    const val = localStorage.getItem(LS_STEP_KEY) as Step;
    return STEPS.includes(val) ? val : 'area';
  } catch { return 'area'; }
}

function loadProject(): ProjectState {
  try {
    const raw = localStorage.getItem(LS_PROJECT_KEY);
    if (!raw) return makeInitialState('UZS');
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') {
      return makeInitialState('UZS');
    }
    const defaults = makeInitialState('UZS');
    return {
      ...defaults,
      ...parsed,
      area: parsed.area ? { ...defaults.area, ...parsed.area } : defaults.area,
      volumes: parsed.volumes ? { ...defaults.volumes, ...parsed.volumes } : defaults.volumes,
      commission: parsed.commission ? { ...defaults.commission, ...parsed.commission } : defaults.commission,
    };
  } catch { return makeInitialState('UZS'); }
}

interface Props {
  firstName: string;
  lastName:  string;
  initialState?: ProjectState | null;
  initialStep?: Step;
  onBackToProjects?: () => void;
}

export function Calculator({ firstName, lastName, initialState, initialStep, onBackToProjects }: Props) {
  const { t, lang, toggleLang } = useLang();

  const [step, setStep]       = useState<Step>(initialStep || loadStep);
  const [project, setProject] = useState<ProjectState>(initialState || loadProject);

  useEffect(() => {
    if (initialState) {
      setProject(initialState);
    }
  }, [initialState]);

  useEffect(() => {
    if (initialStep) {
      setStep(initialStep);
    }
  }, [initialStep]);

  const brigadierName = [firstName, lastName].filter(Boolean).join(' ') || (lang === 'ru' ? 'Бригадир' : 'Brigadir');

  useEffect(() => {
    try {
      localStorage.setItem(LS_STEP_KEY, step);
      localStorage.setItem(LS_PROJECT_KEY, JSON.stringify(project));
    } catch { /* ignore */ }
  }, [step, project]);

  const handleAreaNext = useCallback(() => {
    const volumes   = recommendVolumes(project.area);
    const materials = buildDefaultMaterials(volumes, project.area.currency);
    setProject((p) => ({ ...p, volumes, materials }));
    setStep('volumes');
  }, [project.area]);

  const handleVolumesNext = useCallback(() => {
    const materials = buildDefaultMaterials(project.volumes, project.area.currency);
    setProject((p) => ({ ...p, materials }));
    setStep('materials');
  }, [project.volumes, project.area.currency]);

  const handleCurrencyChange = useCallback((currency: 'UZS' | 'USD') => {
    setProject((p) => ({
      ...p,
      area: { ...p.area, currency },
      workers: buildDefaultWorkerRates(currency),
    }));
  }, []);

  function go(s: Step) { setStep(s); }

  function reset() {
    try {
      localStorage.removeItem(LS_STEP_KEY);
      localStorage.removeItem(LS_PROJECT_KEY);
      localStorage.removeItem('brigadir_quote_draft');
    } catch { /* ignore */ }
    setProject(makeInitialState('UZS'));
    setStep('area');
  }

  const base =
    calcMaterialsTotal(project.materials) +
    calcWorkerTotal(project.workers, project.area.totalArea);

  return (
    <div className="w-full max-w-sm mx-auto px-4">

      {/* Шапка — имя бригадира + переключатель языка + аватар */}
      <div className="flex items-center justify-between pt-5 pb-4">
        <div>
          <p style={{ color: 'var(--tg-theme-hint-color,#8e8e93)' }} className="text-xs font-medium">
            {t.appSubtitle}
          </p>
          <p style={{ color: 'var(--tg-theme-text-color,#1c1c1e)' }} className="text-base font-semibold">
            {brigadierName}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {onBackToProjects && (
            <button
              onClick={onBackToProjects}
              style={{
                background: 'var(--tg-theme-secondary-bg-color,#fff)',
                color: 'var(--tg-theme-hint-color,#8e8e93)',
              }}
              className="w-9 h-9 rounded-full flex items-center justify-center active:scale-95 transition-transform duration-100 cursor-pointer border-none"
              title={lang === 'ru' ? 'К списку проектов' : 'Loyihalar ro\'yxatiga'}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                <polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
            </button>
          )}

          <button
            onClick={toggleLang}
            style={{
              background: 'var(--tg-theme-secondary-bg-color,#fff)',
              color: 'var(--tg-theme-hint-color,#8e8e93)',
            }}
            className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold active:scale-95 transition-transform duration-100 cursor-pointer border-none"
          >
            <span style={{ color: lang === 'ru' ? 'var(--tg-theme-button-color,#2AABEE)' : undefined, opacity: lang === 'ru' ? 1 : 0.4 }}>RU</span>
            <span className="opacity-30">·</span>
            <span style={{ color: lang === 'uz' ? 'var(--tg-theme-button-color,#2AABEE)' : undefined, opacity: lang === 'uz' ? 1 : 0.4 }}>UZ</span>
          </button>

          <div
            style={{ background: 'var(--tg-theme-button-color,#2AABEE)', color: 'var(--tg-theme-button-text-color,#fff)' }}
            className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
          >
            {(firstName[0] || 'Б').toUpperCase()}
          </div>
        </div>
      </div>

      {step === 'area' && (
        <StepArea
          data={project.area}
          onChange={(area) => setProject((p) => ({ ...p, area }))}
          onNext={handleAreaNext}
          onCurrencyChange={handleCurrencyChange}
        />
      )}
      {step === 'volumes' && (
        <StepVolumes
          volumes={project.volumes}
          onChange={(volumes) => setProject((p) => ({ ...p, volumes }))}
          onNext={handleVolumesNext}
          onBack={() => go('area')}
        />
      )}
      {step === 'materials' && (
        <StepMaterials
          materials={project.materials}
          onChange={(materials) => setProject((p) => ({ ...p, materials }))}
          currency={project.area.currency}
          onNext={() => go('workers')}
          onBack={() => go('volumes')}
        />
      )}
      {step === 'workers' && (
        <StepWorkers
          rates={project.workers}
          onChange={(workers) => setProject((p) => ({ ...p, workers }))}
          area={project.area.totalArea}
          currency={project.area.currency}
          onNext={() => go('commission')}
          onBack={() => go('materials')}
        />
      )}
      {step === 'commission' && (
        <StepCommission
          commission={project.commission}
          onChange={(commission) => setProject((p) => ({ ...p, commission }))}
          base={base}
          currency={project.area.currency}
          onNext={() => go('quote')}
          onBack={() => go('workers')}
        />
      )}
      {step === 'quote' && (
        <QuoteScreen
          state={project}
          brigadierName={brigadierName}
          onReset={reset}
          onBack={() => go('commission')}
        />
      )}
    </div>
  );
}