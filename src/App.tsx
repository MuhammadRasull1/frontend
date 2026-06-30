// src/App.tsx
import { useState } from 'react';
import { useTelegram } from './hooks/useTelegram';
import { LangProvider, useLang } from './types';
import { Calculator } from './components/Calculator';
import { ProjectsList } from './components/ProjectsList';
import type { MockProject } from './components/ProjectsList';
import type { ProjectState } from './types';
import {
  recommendVolumes,
  buildDefaultMaterials,
  buildDefaultWorkerRates,
} from './utils/calculator';

type Screen = 'projects' | 'calculator';
type Step = 'area' | 'volumes' | 'materials' | 'workers' | 'commission' | 'quote';

function mockProjectToState(p: MockProject): ProjectState {
  const areaInfo = { totalArea: p.area, ceilingHeight: 2.7, currency: p.currency };
  const volumes = recommendVolumes(areaInfo);
  const materials = buildDefaultMaterials(volumes, p.currency);
  
  return {
    area: areaInfo,
    volumes,
    materials,
    workers: buildDefaultWorkerRates(p.currency),
    commission: { type: 'fixed', value: p.commission }
  };
}

function CalculatorContainer() {
  const { user } = useTelegram();
  const { lang } = useLang();
  
  const [screen, setScreen] = useState<Screen>('projects');
  const [selectedState, setSelectedState] = useState<ProjectState | null>(null);
  const [initialStep, setInitialStep] = useState<Step>('area');

  const brigadierName = [user?.firstName, user?.lastName].filter(Boolean).join(' ') || (lang === 'ru' ? 'Бригадир' : 'Brigadir');

  function handleSelectProject(project: MockProject) {
    setSelectedState(mockProjectToState(project));
    setInitialStep(project.status === 'draft' ? 'area' : 'quote');
    setScreen('calculator');
  }

  function handleCreateNew() {
    setSelectedState(null);
    setInitialStep('area');
    setScreen('calculator');
  }

  function handleBackToProjects() {
    setScreen('projects');
  }

  return (
    <div
      style={{
        minHeight: 'var(--tg-viewport-height, 100vh)',
        background: 'var(--tg-theme-bg-color, #efeff3)',
        color: 'var(--tg-theme-text-color, #1c1c1e)',
      }}
      className="font-sans overflow-y-auto transition-colors duration-200 relative"
    >
      {screen === 'projects' ? (
        <div className="w-full max-w-sm mx-auto px-4">
          <ProjectsList
            onSelectProject={handleSelectProject}
            onCreateNew={handleCreateNew}
            brigadierName={brigadierName}
          />
        </div>
      ) : (
        <Calculator
          firstName={user?.firstName || 'User'}
          lastName={user?.lastName || ''}
          initialState={selectedState}
          initialStep={initialStep}
          onBackToProjects={handleBackToProjects}
        />
      )}
    </div>
  );
}

function App() {
  return (
    <LangProvider>
      <CalculatorContainer />
    </LangProvider>
  );
}

export default App;