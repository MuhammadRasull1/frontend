// src/utils/calculator.ts
import type {
  AreaInfo,
  ElectricalVolumes,
  MaterialItem,
  WorkerRate,
  CommissionSettings,
  QuoteLine,
  Dict,
} from '../types';

// ─── Area-based recommendations (PUE-7) ──────────────────────────────────────

export function recommendVolumes(area: AreaInfo): ElectricalVolumes {
  const { totalArea, ceilingHeight } = area;
  const heightFactor    = ceilingHeight / 2.7;
  const cableMeters     = Math.round(totalArea * 15 * heightFactor);
  const outletPoints    = Math.max(2, Math.round(totalArea / 6));
  const switchPoints    = Math.max(1, Math.round(totalArea / 12));
  const lightingPoints  = Math.max(2, Math.round(totalArea / 4));
  return { cableMeters, outletPoints, switchPoints, lightingPoints };
}

// ─── Default materials ────────────────────────────────────────────────────────

export function buildDefaultMaterials(
  volumes: ElectricalVolumes,
  currency: 'UZS' | 'USD',
): MaterialItem[] {
  const usd = currency === 'USD';
  const cablePrice   = usd ? 0.45  : 5_800;
  const outletPrice  = usd ? 4.50  : 58_000;
  const switchPrice  = usd ? 3.80  : 49_000;
  const lightPrice   = usd ? 3.20  : 41_000;
  const breakerPrice = usd ? 8.00  : 103_000;
  const boxPrice     = usd ? 12.00 : 155_000;

  const breakerQty = Math.max(2, Math.round(
    (volumes.outletPoints + volumes.switchPoints + volumes.lightingPoints) / 4,
  ));

  return [
    { id: 'cable',    name: 'Кабель NYM 2×2.5 мм²',               unit: 'м.п.', qty: volumes.cableMeters,    pricePerUnit: cablePrice   },
    { id: 'outlets',  name: 'Розеточные группы (точка под ключ)',  unit: 'шт',   qty: volumes.outletPoints,   pricePerUnit: outletPrice  },
    { id: 'switches', name: 'Выключатели (точка под ключ)',        unit: 'шт',   qty: volumes.switchPoints,   pricePerUnit: switchPrice  },
    { id: 'lighting', name: 'Точки освещения (точка под ключ)',    unit: 'шт',   qty: volumes.lightingPoints, pricePerUnit: lightPrice   },
    { id: 'breakers', name: 'Автоматические выключатели',          unit: 'шт',   qty: breakerQty,             pricePerUnit: breakerPrice },
    { id: 'box',      name: 'Распределительный щит (монтаж)',      unit: 'шт',   qty: 1,                      pricePerUnit: boxPrice     },
  ];
}

// ─── Default worker rates ──────────────────────────────────────────────────────

export function buildDefaultWorkerRates(currency: 'UZS' | 'USD'): WorkerRate[] {
  const usd = currency === 'USD';
  return [
    { label: 'Монтажник-электрик',  ratePerSqM: usd ? 3.50 : 45_000 },
    { label: 'Помощник монтажника', ratePerSqM: usd ? 1.80 : 23_000 },
  ];
}

// ─── Cost calculations ────────────────────────────────────────────────────────

export function calcMaterialsTotal(materials: MaterialItem[]): number {
  return materials.reduce((sum, m) => sum + m.qty * m.pricePerUnit, 0);
}

export function calcWorkerTotal(workers: WorkerRate[], totalArea: number): number {
  return workers.reduce((sum, w) => sum + w.ratePerSqM * totalArea, 0);
}

export function calcCommission(base: number, settings: CommissionSettings): number {
  if (settings.type === 'percent') {
    return Math.round((base * settings.value) / 100);
  }
  return settings.value;
}

export function calcGrandTotal(
  materialsTotal: number,
  workerTotal: number,
  commissionAmount: number,
): number {
  return materialsTotal + workerTotal + commissionAmount;
}

// ─── Client-facing quote (i18n-aware, hides workers + commission) ───────────

export function buildClientQuote(
  materials: any[],
  grandTotal: number,
  t: Dict,
): QuoteLine[] {
  const materialTotal = calcMaterialsTotal(materials);
  const workTotal      = grandTotal - materialTotal;

  return [
    { category: t.catRough,      description: t.catRoughDesc,      amount: Math.round(workTotal * 0.55) },
    { category: t.catFinish,     description: t.catFinishDesc,     amount: Math.round(workTotal * 0.20) },
    { category: t.catMaterials,  description: t.catMaterialsDesc,  amount: materialTotal },
    { category: t.catCommission, description: t.catCommissionDesc, amount: Math.round(workTotal * 0.15) },
    { category: t.catDocs,       description: t.catDocsDesc,       amount: Math.round(workTotal * 0.10) },
  ];
}

// ─── Formatting ───────────────────────────────────────────────────────────────

export function fmt(value: number, currency: 'UZS' | 'USD'): string {
  if (currency === 'USD') {
    return '$' + value.toLocaleString('en-US', { maximumFractionDigits: 0 });
  }
  return value.toLocaleString('ru-RU', { maximumFractionDigits: 0 }) + ' сум';
}