// src/components/ProjectsList.tsx
import { useState } from 'react';
import { Card, Btn, Divider } from './ui';
import { fmt } from '../utils/calculator';
import { useLang } from '../types';

export interface MockProject {
  id: string;
  name: string;
  address: string;
  area: number;
  date: string;
  status: 'draft' | 'in_progress' | 'completed';
  currency: 'UZS' | 'USD';
  grandTotal: number;
  materialsTotal: number;
  workerTotal: number;
  commission: number;
}

// Демонстрационные данные проектов
const MOCK_PROJECTS: MockProject[] = [
  {
    id: '1',
    name: 'ЖК Династия, кв. 42',
    address: 'ул. Амира Темура, д. 12',
    area: 75,
    date: '22.06.2026',
    status: 'completed',
    currency: 'UZS',
    grandTotal: 15_400_000,
    materialsTotal: 6_800_000,
    workerTotal: 5_100_000,
    commission: 3_500_000,
  },
  {
    id: '2',
    name: 'Офис на Чиланзаре, 2 этаж',
    address: 'Чиланзарский район, кв-л 4',
    area: 120,
    date: '18.06.2026',
    status: 'in_progress',
    currency: 'USD',
    grandTotal: 1_850,
    materialsTotal: 820,
    workerTotal: 636,
    commission: 394,
  },
  {
    id: '3',
    name: 'Коттедж Учтепа (Черновик)',
    address: 'Учтепинский район, ул. Фархадская',
    area: 210,
    date: '21.06.2026',
    status: 'draft',
    currency: 'UZS',
    grandTotal: 42_500_000,
    materialsTotal: 18_200_000,
    workerTotal: 14_280_000,
    commission: 10_020_000,
  },
];

interface Props {
  onSelectProject: (project: MockProject) => void;
  onCreateNew: () => void;
  brigadierName: string;
}

export function ProjectsList({ onSelectProject, onCreateNew, brigadierName }: Props) {
  const { lang } = useLang();
  const [filter, setFilter] = useState<'all' | 'draft' | 'in_progress' | 'completed'>('all');
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);

  // Фильтрация проектов
  const filteredProjects = MOCK_PROJECTS.filter((p) => {
    if (filter === 'all') return true;
    return p.status === filter;
  });

  // Расчет общей статистики по проектам (перевод USD в UZS по примерному курсу 12 800 для наглядности сумм)
  const UZS_EXCHANGE_RATE = 12800;
  const totalCommissionUZS = MOCK_PROJECTS.reduce((sum, p) => {
    const value = p.commission;
    return sum + (p.currency === 'USD' ? value * UZS_EXCHANGE_RATE : value);
  }, 0);

  const activeProjectsCount = MOCK_PROJECTS.filter(p => p.status === 'in_progress').length;

  const statusLabels: Record<string, string> = lang === 'ru' ? {
    all: 'Все',
    draft: 'Черновики',
    in_progress: 'В работе',
    completed: 'Завершены',
  } : {
    all: 'Barchasi',
    draft: 'Qoralama',
    in_progress: 'Jarayonda',
    completed: 'Bajarilgan',
  };

  const statusColors: Record<string, { bg: string; text: string; label: string }> = {
    draft: {
      bg: 'var(--tg-theme-bg-color, #efeff4)',
      text: 'var(--tg-theme-hint-color, #8e8e93)',
      label: lang === 'ru' ? 'Черновик' : 'Qoralama',
    },
    in_progress: {
      bg: '#e3f2fd',
      text: '#1e88e5',
      label: lang === 'ru' ? 'В работе' : 'Jarayonda',
    },
    completed: {
      bg: '#e8f5e9',
      text: '#43a047',
      label: lang === 'ru' ? 'Выполнен' : 'Bajarilgan',
    },
  };

  return (
    <div className="flex flex-col gap-4 pb-8">

      {/* Карточка аналитики для Прораба */}
      <Card className="mt-2" style={{ background: 'var(--tg-theme-button-color, #2AABEE)' }}>
        <div className="text-white">
          <p className="text-xs font-semibold opacity-75 uppercase tracking-wider">
            {lang === 'ru' ? 'Кабинет Прораба' : 'Prorab Kabineti'}
          </p>
          <h2 className="text-2xl font-bold mt-1 tracking-tight">
            {brigadierName}
          </h2>

          <Divider className="my-3 opacity-30" />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-[10px] opacity-75 uppercase">
                {lang === 'ru' ? 'Активные объекты' : 'Faol ob\'ektlar'}
              </p>
              <p className="text-xl font-bold mt-0.5">{activeProjectsCount}</p>
            </div>
            <div>
              <p className="text-[10px] opacity-75 uppercase">
                {lang === 'ru' ? 'Общий доход (прибыль)' : 'Umumiy daromad'}
              </p>
              <p className="text-xl font-bold mt-0.5">
                ~ {fmt(totalCommissionUZS, 'UZS')}
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Фильтры статусов */}
      <div className="flex gap-1 overflow-x-auto py-1">
        {(['all', 'draft', 'in_progress', 'completed'] as const).map((key) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            style={{
              background: filter === key ? 'var(--tg-theme-button-color, #2AABEE)' : 'var(--tg-theme-secondary-bg-color, #fff)',
              color: filter === key ? 'var(--tg-theme-button-text-color, #fff)' : 'var(--tg-theme-text-color, #1c1c1e)',
            }}
            className="px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-150 shadow-sm border-none cursor-pointer"
          >
            {statusLabels[key]}
          </button>
        ))}
      </div>

      {/* Список проектов */}
      <div>
        <p style={{ color: 'var(--tg-theme-hint-color, #8e8e93)' }} className="text-xs font-semibold uppercase tracking-widest px-1 pb-2">
          {lang === 'ru' ? 'Список объектов' : 'Ob\'ektlar ro\'yxati'} ({filteredProjects.length})
        </p>

        <div className="flex flex-col gap-3">
          {filteredProjects.map((project) => {
            const isExpanded = expandedProjectId === project.id;
            const status = statusColors[project.status];

            return (
              <div
                key={project.id}
                style={{ background: 'var(--tg-theme-secondary-bg-color, #fff)' }}
                className="rounded-3xl p-4 shadow-sm border border-transparent transition-all duration-200"
              >
                {/* Заголовок проекта и статус */}
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <h3 style={{ color: 'var(--tg-theme-text-color, #1c1c1e)' }} className="font-bold text-sm leading-snug">
                      {project.name}
                    </h3>
                    <p style={{ color: 'var(--tg-theme-hint-color, #8e8e93)' }} className="text-[11px] mt-0.5">
                      {project.address}
                    </p>
                  </div>
                  <span
                    style={{ background: status.bg, color: status.text }}
                    className="text-[9px] font-bold px-2 py-0.5 rounded-full shrink-0 uppercase tracking-wider"
                  >
                    {status.label}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs my-2">
                  <span style={{ color: 'var(--tg-theme-hint-color, #8e8e93)' }}>
                    {lang === 'ru' ? 'Площадь' : 'Maydon'}: <strong style={{ color: 'var(--tg-theme-text-color, #1c1c1e)' }}>{project.area} кв.м.</strong>
                  </span>
                  <span style={{ color: 'var(--tg-theme-hint-color, #8e8e93)' }}>
                    {lang === 'ru' ? 'Дата' : 'Sana'}: <strong style={{ color: 'var(--tg-theme-text-color, #1c1c1e)' }}>{project.date}</strong>
                  </span>
                </div>

                <Divider className="my-2.5 opacity-50" />

                {/* Основные финансы (Клиентские) */}
                <div className="flex items-center justify-between">
                  <div>
                    <p style={{ color: 'var(--tg-theme-hint-color, #8e8e93)' }} className="text-[10px] uppercase">
                      {lang === 'ru' ? 'Сумма для клиента (КП)' : 'Mijoz uchun summa'}
                    </p>
                    <p style={{ color: 'var(--tg-theme-button-color, #2AABEE)' }} className="text-base font-extrabold">
                      {fmt(project.grandTotal, project.currency)}
                    </p>
                  </div>
                  <button
                    onClick={() => setExpandedProjectId(isExpanded ? null : project.id)}
                    style={{ color: 'var(--tg-theme-button-color, #2AABEE)' }}
                    className="flex items-center gap-1 text-[11px] font-bold hover:opacity-80 transition-opacity border-none bg-transparent cursor-pointer"
                  >
                    <span>{isExpanded ? (lang === 'ru' ? 'Скрыть раскладку' : 'Taqsimotni yashirish') : (lang === 'ru' ? '🔒 Внутренняя раскладка' : '🔒 Ichki taqsimot')}</span>
                  </button>
                </div>

                {/* Раскрывающийся блок внутренней финансовой раскладки */}
                {isExpanded && (
                  <div
                    style={{ background: 'var(--tg-theme-bg-color, #efeff4)' }}
                    className="rounded-2xl p-3.5 mt-3 flex flex-col gap-2 border-l-2 border-amber-500 transition-all duration-300"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span style={{ color: 'var(--tg-theme-hint-color, #8e8e93)' }}>
                        {lang === 'ru' ? 'Материалы (себестоимость)' : 'Materiallar tannarxi'}:
                      </span>
                      <strong style={{ color: 'var(--tg-theme-text-color, #1c1c1e)' }}>
                        {fmt(project.materialsTotal, project.currency)}
                      </strong>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span style={{ color: 'var(--tg-theme-hint-color, #8e8e93)' }}>
                        {lang === 'ru' ? 'Работа мастеров (расход)' : 'Ustalarga to\'lov'}:
                      </span>
                      <strong style={{ color: '#ff9500' }}>
                        {fmt(project.workerTotal, project.currency)}
                      </strong>
                    </div>
                    <div className="h-[1px] bg-zinc-200/50 my-1" />
                    <div className="flex items-center justify-between text-xs">
                      <span style={{ color: 'var(--tg-theme-hint-color, #8e8e93)' }} className="font-semibold">
                        {lang === 'ru' ? 'Прибыль Прораба (комиссия)' : 'Prorab foydasi'}:
                      </span>
                      <strong style={{ color: '#43a047' }} className="text-sm">
                        {fmt(project.commission, project.currency)} ({(project.commission / (project.materialsTotal + project.workerTotal) * 100).toFixed(0)}%)
                      </strong>
                    </div>
                  </div>
                )}

                {/* Действия с проектом */}
                <div className="flex gap-2 mt-3.5">
                  <Btn
                    variant="ghost"
                    onClick={() => onSelectProject(project)}
                    fullWidth
                    style={{ padding: '6px 12px', fontSize: '12px' }}
                  >
                    {lang === 'ru' ? 'Смета / Детали' : 'Smeta / Tafsilotlar'}
                  </Btn>
                </div>

              </div>
            );
          })}
        </div>
      </div>

      {/* Кнопка создания нового проекта */}
      <div className="pt-2">
        <Btn onClick={onCreateNew} fullWidth>
          + {lang === 'ru' ? 'Новый объект' : 'Yangi ob\'ekt'}
        </Btn>
      </div>

    </div>
  );
}
