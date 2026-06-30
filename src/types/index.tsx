// src/types/index.tsx
import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

// ─── Domain types ─────────────────────────────────────────────────────────────

export interface AreaInfo {
  totalArea: number;
  ceilingHeight: number;
  currency: 'UZS' | 'USD';
}

export interface ElectricalVolumes {
  cableMeters: number;
  outletPoints: number;
  switchPoints: number;
  lightingPoints: number;
}

export interface MaterialItem {
  id: string;
  name: string;
  unit: string;
  qty: number;
  pricePerUnit: number;
}

export interface WorkerRate {
  label: string;
  ratePerSqM: number;
}

export interface CommissionSettings {
  type: 'percent' | 'fixed';
  value: number;
}

export interface ProjectState {
  area: AreaInfo;
  volumes: ElectricalVolumes;
  materials: MaterialItem[];
  workers: WorkerRate[];
  commission: CommissionSettings;
}

export interface QuoteLine {
  category: string;
  description: string;
  amount: number;
}

// ─── i18n ─────────────────────────────────────────────────────────────────────

export type Lang = 'ru' | 'uz';

export const dict = {
  ru: {
    appSubtitle:       'Электромонтаж · Калькулятор',

    stepAreaTitle:     'Параметры объекта',
    area:              'Общая площадь',
    ceiling:           'Высота потолков',
    currencyLabel:     'Валюта расчёта',
    pueHint:           'АВТО-РЕКОМЕНДАЦИЯ ПО ПУЭ-7',
    pueBody:           (a: number) => `Для ${a} кв.м. система рассчитает кабельные трассы, точки подключения и автоматы на следующем шаге. Все параметры можно скорректировать вручную.`,
    calcVolumes:       'Рассчитать объёмы →',

    volumesTitle:      'Объёмы работ',
    pueAutoTitle:      'Объёмы авто-рассчитаны по ПУЭ-7',
    pueAutoBody:       'Скорректируй любое значение вручную под реальный объект.',
    cable:             'Кабель NYM 2×2.5',
    outlets:           'Розеточные группы',
    switches:           'Выключатели',
    lighting:          'Точки освещения',
    toMaterials:       'Материалы →',
    enterNumber:       'Введите число',

    materialsTitle:    'Материалы и комплектующие',
    qty:               'Кол-во',
    price:             'Цена',
    lineTotal:         'Итого по позиции:',
    totalMaterials:    'Итого материалы',
    toWorkers:         'Мастера →',

    hiddenFromClient:  '🔒 Скрыто от клиента',
    hiddenBody:        'Ставки мастеров — твои внутренние расходы. В КП для клиента эта информация не отображается.',
    workerRatesTitle:  'Ставки мастеров (за кв.м.)',
    rateLabel:         'Ставка / кв.м.',
    teamCost:          'Себестоимость команды',
    onlyForYou:        'Только для тебя',
    toCommission:      'Моя комиссия →',

    commTitle:         '🔒 Твоя личная комиссия',
    commBody:          'По договоренности с клиентом. В КП не отображается — включается в общую сумму.',
    commMode:          'Способ расчёта комиссии',
    commPercent:       '% от сметы',
    commFixed:         'Фикс. сумма',
    commPercentLabel:  'Процент комиссии',
    commFixedLabel:    (c: string) => `Сумма (${c})`,
    commEarning:       'Твой заработок',
    toQuote:           'Сформировать КП →',

    quoteTitle:        'Коммерческое предложение',
    fillFields:        'Заполни все поля',
    object:            'Объект',
    executor:          'Исполнитель',

    worksTitle:        'Состав работ (для клиента)',
    catRough:          'Черновые электромонтажные работы',
    catRoughDesc:      'Штробление стен и полов, прокладка кабельных трасс, монтаж распаечных коробок, установка подрозетников',
    catFinish:         'Чистовые и отделочные работы',
    catFinishDesc:     'Установка розеток, выключателей и светильников после финишной отделки помещения',
    catMaterials:      'Материалы и комплектующие',
    catMaterialsDesc:  'Кабель NYM, розетки, выключатели, автоматические выключатели, распределительный щит',
    catCommission:     'Пусконаладка и проверка',
    catCommissionDesc: 'Замер сопротивления изоляции, проверка всех линий под нагрузкой, сдача объекта заказчику',
    catDocs:           'Проектная документация и надзор',
    catDocsDesc:       'Составление однолинейной схемы, акты выполненных работ, гарантийный лист на 2 года',

    techTitle:         'Техническое обоснование',
    techBody:          'Все электромонтажные работы выполняются в соответствии с',
    techAnd:           'и',
    techDetails:       'Кабели НГ-LS, соединения WAGO/опрессовка, тестирование изоляции перед сдачей.',
    guarantee:         'Гарантия',
    years:             '2 года',

    internalTitle:     '🔒 Внутренняя раскладка',
    tapHint:           'Тапни цифру — введи своё',
    materialsLine:     'Материалы (себестоимость)',
    workersLine:       'Работа мастеров',
    workersHint:       'Измени если договорились на другую сумму',
    commissionLine:    'Моя комиссия',
    commHintDirty:     'пересчитана из итога',
    commHintBase:      'от базы',
    totalTitle:        'Итоговая сумма КП',
    totalLabel:        'Сумма для клиента',
    totalHint:         'Округли — комиссия пересчитается автоматически',
    recalcNote:        '✦ Твоя комиссия:',

    back:              '← Назад',
    newCalc:           'Новый расчёт',

    sqm:               'кв.м.',
    m:                 'м.',
    pcs:               'шт',
    mp:                'м.п.',
  },
  uz: {
    appSubtitle:       'Elektr montaj · Kalkulyator',

    stepAreaTitle:     'Ob\'ekt parametrlari',
    area:              'Umumiy maydon',
    ceiling:           'Shift balandligi',
    currencyLabel:     'Hisob valyutasi',
    pueHint:           'PUE-7 BO\'YICHA AVTOMATIK TAVSIYA',
    pueBody:           (a: number) => `${a} kv.m. uchun tizim keyingi bosqichda kabel yo'llarini, ulanish nuqtalarini va avtomatlarni hisoblaydi. Barcha parametrlarni qo'lda o'zgartirish mumkin.`,
    calcVolumes:       'Hajmlarni hisoblash →',

    volumesTitle:      'Ish hajmlari',
    pueAutoTitle:      'Hajmlar PUE-7 bo\'yicha avtomatik hisoblandi',
    pueAutoBody:       'Har qanday qiymatni real ob\'ektga mos ravishda qo\'lda o\'zgartiring.',
    cable:             'Kabel NYM 2×2.5',
    outlets:           'Rozetka guruhlari',
    switches:          'Kalitlar',
    lighting:          'Yoritish nuqtalari',
    toMaterials:       'Materiallar →',
    enterNumber:       'Raqam kiriting',

    materialsTitle:    'Materiallar va jihozlar',
    qty:               'Miqdor',
    price:             'Narx',
    lineTotal:         'Pozitsiya jami:',
    totalMaterials:    'Materiallar jami',
    toWorkers:         'Ustalar →',

    hiddenFromClient:  '🔒 Mijozdan yashirin',
    hiddenBody:        'Usta stavkalari — sizning ichki xarajatlaringiz. Bu ma\'lumot KT da ko\'rsatilmaydi.',
    workerRatesTitle:  'Usta stavkalari (kv.m. uchun)',
    rateLabel:         'Stavka / kv.m.',
    teamCost:          'Jamoa tannarxi',
    onlyForYou:        'Faqat siz uchun',
    toCommission:      'Mening komissiyam →',

    commTitle:         '🔒 Shaxsiy komissiyangiz',
    commBody:          'Mijoz bilan kelishuv asosida. KT da ko\'rsatilmaydi — umumiy summaga qo\'shiladi.',
    commMode:          'Komissiya hisoblash usuli',
    commPercent:       '% smetadan',
    commFixed:         'Belgilangan summa',
    commPercentLabel:  'Komissiya foizi',
    commFixedLabel:    (c: string) => `Summa (${c})`,
    commEarning:       'Sizning daromadingiz',
    toQuote:           'KT yaratish →',

    quoteTitle:        'Tijorat taklifi',
    fillFields:        'Barcha maydonlarni to\'ldiring',
    object:            'Ob\'ekt',
    executor:          'Ijrochi',

    worksTitle:        'Ishlar tarkibi (mijoz uchun)',
    catRough:          'Qo\'pol elektr montaj ishlari',
    catRoughDesc:      'Devor va polni kesish, kabel yo\'llarini yotqizish, tarqatish qutilarini o\'rnatish, rozetka qutilarini o\'rnatish',
    catFinish:         'Pardozlash ishlari',
    catFinishDesc:     'Oxirgi pardozdan keyin rozetka, kalit va chiroqlarni o\'rnatish',
    catMaterials:      'Materiallar va jihozlar',
    catMaterialsDesc:  'NYM kabeli, rozetkalar, kalitlar, avtomatik uzgichlar, taqsimot qutisi',
    catCommission:     'Ishga tushirish va tekshirish',
    catCommissionDesc: 'Izolyatsiya qarshiligini o\'lchash, barcha liniyalarni yuklanish ostida tekshirish, ob\'ektni topshirish',
    catDocs:           'Loyiha hujjatlari va nazorat',
    catDocsDesc:       'Bir liniyali sxema tuzish, bajarilgan ishlar dalolatnomasi, 2 yillik kafolat varaqasi',

    techTitle:         'Texnik asoslash',
    techBody:          'Barcha elektr montaj ishlari quyidagilarga muvofiq bajariladi:',
    techAnd:           'va',
    techDetails:       'НГ-LS kabellar, WAGO/presslovchi ulanmalar, topshirishdan oldin izolyatsiyani tekshirish.',
    guarantee:         'Kafolat',
    years:             '2 yil',

    internalTitle:     '🔒 Ichki taqsimlash',
    tapHint:           'Raqamni bosing — o\'zgartiring',
    materialsLine:     'Materiallar (tannarx)',
    workersLine:       'Ustalar ishi',
    workersHint:       'Boshqa summa bo\'yicha kelishgan bo\'lsangiz o\'zgartiring',
    commissionLine:    'Mening komissiyam',
    commHintDirty:     'jami summadan qayta hisoblandi',
    commHintBase:      'bazadan',
    totalTitle:        'KT yakuniy summasi',
    totalLabel:        'Mijoz uchun summa',
    totalHint:         'Yaxlitlang — komissiya avtomatik qayta hisoblanadi',
    recalcNote:        '✦ Sizning komissiyangiz:',

    back:              '← Orqaga',
    newCalc:           'Yangi hisob',

    sqm:               'kv.m.',
    m:                 'm.',
    pcs:               'dona',
    mp:                'metr',
  },
} as const;

export type Dict = {
  [K in keyof typeof dict.ru]: typeof dict.ru[K] extends (...args: any[]) => any
    ? typeof dict.ru[K]
    : string;
};

// ─── LocalStorage ──────────────────────────────────────────────────────────────

const LS_LANG_KEY = 'brigadir_lang';

function loadLang(): Lang {
  try { return (localStorage.getItem(LS_LANG_KEY) as Lang) ?? 'ru'; }
  catch { return 'ru'; }
}

// ─── Context ──────────────────────────────────────────────────────────────────

interface LangContextValue {
  lang: Lang;
  t: Dict;
  toggleLang: () => void;
}

const LangContext = createContext<LangContextValue>({
  lang: 'ru',
  t: dict.ru,
  toggleLang: () => {},
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(loadLang);

  useEffect(() => {
    try { localStorage.setItem(LS_LANG_KEY, lang); } catch { /* ignore */ }
  }, [lang]);

  function toggleLang() {
    setLang((l) => (l === 'ru' ? 'uz' : 'ru'));
  }

  return (
    <LangContext.Provider value={{ lang, t: dict[lang], toggleLang }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang(): LangContextValue {
  return useContext(LangContext);
}