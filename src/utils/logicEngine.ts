import type {
  ActiveQuizQuestion,
  CurriculumSectionId,
  ModuleItem,
  QuizConfig,
  QuizQuestion,
  QuizSubtestId,
} from '../types';

export const CORE_MODULE_COUNT = 12;

export interface CurriculumSectionMeta {
  id: CurriculumSectionId;
  code: string;
  shortLabel: string;
  title: string;
  description: string;
  referenceNote: string;
}

export const CURRICULUM_SECTIONS: readonly CurriculumSectionMeta[] = [
  {
    id: 'induktif-analitis',
    code: 'Kategori 1',
    shortLabel: 'Induktif & Analitis',
    title: 'Penalaran Induktif & Analitis (6 Unit)',
    description:
      'Kurikulum lengkap 35 ribu kata terbagi menjadi 6 unit terpisah: Fondasi, Induktif 1A–1B, Analitis 2A–2B, dan Sintesis CAT.',
    referenceNote: '6 Unit Terpisah · ~35,5 rb kata',
  },
  {
    id: 'deduktif',
    code: 'Kategori 2',
    shortLabel: 'Logika Deduktif',
    title: 'Logika Deduktif & Silogisme (5 Modul)',
    description:
      'Fondasi deduksi, logika proposisional, proposisi kategorikal, silogisme Venn, dan translasi bahasa Indonesia.',
    referenceNote: '5 Modul Inti · Lab Venn & Tabel Kebenaran',
  },
  {
    id: 'probabilitas',
    code: 'Kategori 3',
    shortLabel: 'Bayes & Referensi',
    title: 'Probabilitas, Bayes & Glosarium',
    description:
      'Kalibrasi probabilitas, Teorema Bayes, Expected Value, serta glosarium istilah logika TIU CPNS 2026.',
    referenceNote: '1 Modul + Glosarium · Lab Bayes, Monty & EV',
  },
];

export function getModuleSection(mod: ModuleItem): CurriculumSectionId {
  if (mod.section) return mod.section;
  if (mod.id >= 8) return 'induktif-analitis';
  if (mod.id >= 6) return 'probabilitas';
  return 'deduktif';
}

export function getSectionModules(
  modules: readonly ModuleItem[],
  section: CurriculumSectionId
): ModuleItem[] {
  return modules.filter((m) => getModuleSection(m) === section);
}

/**
 * Safely resolve a module by its stable ID.
 * Remaps legacy id 5 (old merged Induktif stub) to id 8 (Unit 1: Fondasi Epistemologi).
 */
export function findModuleById(
  modules: readonly ModuleItem[],
  moduleId: number
): ModuleItem {
  const targetId = moduleId === 5 ? 8 : moduleId;
  return modules.find((m) => m.id === targetId) ?? modules[0];
}

export function countSectionProgress(
  modules: readonly ModuleItem[],
  doneModules: readonly number[],
  section: CurriculumSectionId
): { done: number; total: number; pct: number } {
  const core = modules.filter((m) => getModuleSection(m) === section && !m.isReference);
  const doneSet = new Set(doneModules);
  const done = core.filter((m) => doneSet.has(m.id)).length;
  const total = core.length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  return { done, total, pct };
}

export function countTotalCoreProgress(
  modules: readonly ModuleItem[],
  doneModules: readonly number[]
): { done: number; total: number; pct: number } {
  const core = modules.filter((m) => !m.isReference);
  const doneSet = new Set(doneModules);
  const done = core.filter((m) => doneSet.has(m.id)).length;
  const total = core.length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  return { done, total, pct };
}

export function countModuleWords(mod: ModuleItem): number {
  if (typeof mod.wordCount === 'number' && mod.wordCount > 0) return mod.wordCount;
  return mod.searchText.trim().split(/\s+/).filter(Boolean).length;
}

export function formatWordCountCompact(words: number): string {
  if (words >= 1000) {
    return `${(words / 1000).toFixed(1).replace('.', ',')} rb kata`;
  }
  return `${words.toLocaleString('id-ID')} kata`;
}

export function stripHtmlToSearchText(html: string): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

export const DEDUKTIF_BATCH_KEYS = ['1', '2', '3', '4', '5', '6'] as const;
export const ANALITIS_BATCH_KEYS = ['11', '12', '14', '15', '16', '17'] as const;
export const ALL_BATCH_KEYS = [...DEDUKTIF_BATCH_KEYS, ...ANALITIS_BATCH_KEYS] as const;

export interface QuizSubtestMeta {
  id: QuizSubtestId;
  label: string;
  shortLabel: string;
  description: string;
}

export const QUIZ_SUBTESTS: readonly QuizSubtestMeta[] = [
  {
    id: 'all',
    label: 'Semua TIU',
    shortLabel: 'Semua TIU',
    description: 'Campuran Logika Deduktif & Penalaran Analitis (12 Batch)',
  },
  {
    id: 'deduktif',
    label: 'Logika Deduktif',
    shortLabel: 'Deduktif',
    description: 'Silogisme kategorikal, kondisional, sorites & anti-jebakan (Batch 1–6)',
  },
  {
    id: 'analitis',
    label: 'Penalaran Analitis',
    shortLabel: 'Analitis',
    description: 'Urutan linear/melingkar, jadwal, matriks, penugasan & rute berarah (Batch 11–17)',
  },
];

export const BATCH_META: Record<
  string,
  { label: string; shortLabel: string; subtest?: 'deduktif' | 'analitis' }
> = {
  all: { label: 'Semua Batch TIU (141 Soal)', shortLabel: 'Semua TIU' },
  'all:deduktif': {
    label: 'Semua Batch Deduktif (80 Soal)',
    shortLabel: 'Semua Deduktif',
    subtest: 'deduktif',
  },
  'all:analitis': {
    label: 'Semua Batch Analitis (61 Soal)',
    shortLabel: 'Semua Analitis',
    subtest: 'analitis',
  },
  '1': {
    label: 'Batch 1 — Fondasi Kategorikal & Kondisional',
    shortLabel: 'Batch 1',
    subtest: 'deduktif',
  },
  '2': {
    label: 'Batch 2 — Kontraposisi & Jebakan Bahasa',
    shortLabel: 'Batch 2',
    subtest: 'deduktif',
  },
  '3': {
    label: 'Batch 3 — Silogisme 3 Premis & Sorites',
    shortLabel: 'Batch 3',
    subtest: 'deduktif',
  },
  '4': {
    label: 'Batch 4 — Variasi Figur 2–4 & Negasi',
    shortLabel: 'Batch 4',
    subtest: 'deduktif',
  },
  '5': {
    label: 'Batch 5 — Anti-Jebakan & Kontra-Contoh',
    shortLabel: 'Batch 5',
    subtest: 'deduktif',
  },
  '6': {
    label: 'Batch 6 — Campuran Tingkat Lanjut',
    shortLabel: 'Batch 6',
    subtest: 'deduktif',
  },
  '11': {
    label: 'Batch 11 — Analitis Inti: Urutan, Jadwal & Penugasan',
    shortLabel: 'Batch 11',
    subtest: 'analitis',
  },
  '12': {
    label: 'Batch 12 — Sumber Terverifikasi Penalaran Analitis',
    shortLabel: 'Batch 12',
    subtest: 'analitis',
  },
  '14': {
    label: 'Batch 14 — Pola Baru SKD: Rute & Matriks',
    shortLabel: 'Batch 14',
    subtest: 'analitis',
  },
  '15': {
    label: 'Batch 15 — Kloning Rute, Matriks & Jadwal',
    shortLabel: 'Batch 15',
    subtest: 'analitis',
  },
  '16': {
    label: 'Batch 16 — Kloning Evaluasi Daftar & Jadwal 4 Hari',
    shortLabel: 'Batch 16',
    subtest: 'analitis',
  },
  '17': {
    label: 'Batch 17 — Kloning Melingkar, Rute & Anggaran',
    shortLabel: 'Batch 17',
    subtest: 'analitis',
  },
  perbaikan: {
    label: 'Latihan Perbaikan Khusus',
    shortLabel: 'Perbaikan',
  },
};

export function getQuestionSubtest(
  q: Pick<QuizQuestion, 'batch' | 'subtest'>
): 'deduktif' | 'analitis' {
  if (q.subtest === 'analitis' || q.subtest === 'deduktif') return q.subtest;
  return q.batch >= 11 ? 'analitis' : 'deduktif';
}

export function getSubtestLabel(subtest: 'deduktif' | 'analitis'): string {
  return subtest === 'analitis' ? 'Penalaran Analitis' : 'Logika Deduktif';
}

/**
 * Pure Fisher-Yates shuffle returning a new array without mutating input.
 */
export function shuffleArray<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const result = items.slice();
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = result[i];
    result[i] = result[j];
    result[j] = tmp;
  }
  return result;
}

/**
 * Filter question bank by TIU subtest ('all', 'deduktif', or 'analitis').
 */
export function filterQuestionsBySubtest(
  bank: readonly QuizQuestion[],
  subtest: QuizSubtestId = 'all'
): QuizQuestion[] {
  if (subtest === 'all') return bank.slice();
  return bank.filter((q) => getQuestionSubtest(q) === subtest);
}

/**
 * Filter question bank by batch ('all' or numeric batch string).
 */
export function filterQuestionsByBatch(
  bank: readonly QuizQuestion[],
  batch: string
): QuizQuestion[] {
  if (batch === 'all') return bank.slice();
  return bank.filter((q) => String(q.batch) === batch);
}

/**
 * Filter question bank by both TIU subtest and batch.
 */
export function filterQuestionsBySubtestAndBatch(
  bank: readonly QuizQuestion[],
  subtest: QuizSubtestId = 'all',
  batch = 'all'
): QuizQuestion[] {
  const bySubtest = filterQuestionsBySubtest(bank, subtest);
  return filterQuestionsByBatch(bySubtest, batch);
}

/**
 * Build a quiz session with full support for:
 * - Subtest & batch filtering + safe count clamping
 * - Prioritizing unseen questions before recycling seen ones
 * - Independent randomization of question order and A–E option positions
 */
export function buildQuizSession(
  bank: readonly QuizQuestion[],
  config: QuizConfig,
  seenIds: readonly string[] = [],
  rng: () => number = Math.random
): ActiveQuizQuestion[] {
  const pool = filterQuestionsBySubtestAndBatch(
    bank,
    config.subtest ?? 'all',
    config.batch
  );
  if (pool.length === 0) return [];

  const targetCount = Math.max(1, Math.min(pool.length, Math.floor(config.count) || 1));
  const seenSet = new Set(seenIds);

  let orderedPool: QuizQuestion[];

  if (config.prioritizeUnseen && seenSet.size > 0) {
    const unseen = pool.filter((q) => !seenSet.has(q.id));
    const seen = pool.filter((q) => seenSet.has(q.id));
    const unseenOrdered = config.shuffleQuestions ? shuffleArray(unseen, rng) : unseen;
    const seenOrdered = config.shuffleQuestions ? shuffleArray(seen, rng) : seen;
    orderedPool = [...unseenOrdered, ...seenOrdered];
  } else {
    orderedPool = config.shuffleQuestions ? shuffleArray(pool, rng) : pool.slice();
  }

  const selected = orderedPool.slice(0, targetCount);

  return selected.map((q) => ({
    ...q,
    presentedOptions: config.shuffleOptions ? shuffleArray(q.options, rng) : q.options.slice(),
  }));
}

/**
 * Build a retry session strictly from missed questions, always freshly shuffled.
 */
export function buildRetrySession(
  questions: readonly QuizQuestion[],
  shuffleOptions = true,
  rng: () => number = Math.random
): ActiveQuizQuestion[] {
  return shuffleArray(questions, rng).map((q) => ({
    ...q,
    presentedOptions: shuffleOptions ? shuffleArray(q.options, rng) : q.options.slice(),
  }));
}

/**
 * Format Indonesian Rupiah safely without double-sign bugs (never "+-Rp5.000").
 */
export function formatRupiah(value: number, showPositiveSign = false): string {
  const rounded = Math.round(value);
  const absFormatted = Math.abs(rounded).toLocaleString('id-ID');
  if (rounded < 0) return `-Rp${absFormatted}`;
  if (rounded > 0 && showPositiveSign) return `+Rp${absFormatted}`;
  return `Rp${absFormatted}`;
}

export function formatDecimalId(value: number, digits = 2): string {
  return value.toFixed(digits).replace('.', ',');
}

export function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mm = String(Math.floor(safe / 60)).padStart(2, '0');
  const ss = String(safe % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

/**
 * Bayes 10,000-person natural frequency computation.
 */
export interface BayesResult {
  population: number;
  sick: number;
  healthy: number;
  tp: number;
  fn: number;
  fp: number;
  tn: number;
  totalPositive: number;
  totalNegative: number;
  posteriorPct: number;
  falsePositiveSharePct: number;
  tpWaffleCells: number;
}

export function computeBayes(
  baseRatePct: number,
  sensitivityPct: number,
  falsePositivePct: number,
  population = 10000
): BayesResult {
  const base = Math.min(100, Math.max(0, baseRatePct));
  const sens = Math.min(100, Math.max(0, sensitivityPct));
  const fpr = Math.min(100, Math.max(0, falsePositivePct));

  const sick = population * (base / 100);
  const healthy = population - sick;
  const tp = sick * (sens / 100);
  const fn = sick - tp;
  const fp = healthy * (fpr / 100);
  const tn = healthy - fp;
  const totalPositive = tp + fp;
  const totalNegative = fn + tn;
  const posteriorPct = totalPositive > 0 ? (tp / totalPositive) * 100 : 0;
  const falsePositiveSharePct = totalPositive > 0 ? 100 - posteriorPct : 0;

  return {
    population,
    sick,
    healthy,
    tp,
    fn,
    fp,
    tn,
    totalPositive,
    totalNegative,
    posteriorPct,
    falsePositiveSharePct,
    tpWaffleCells: Math.round(posteriorPct),
  };
}

/**
 * Expected Financial Value calculation.
 */
export interface ExpectedValueResult {
  netWin: number;
  netLose: number;
  ev: number;
  verdict: 'positive' | 'negative' | 'neutral';
}

export function computeExpectedValue(
  cost: number,
  winProbPct: number,
  grossPrize: number
): ExpectedValueResult {
  const safeCost = Math.max(0, Number.isFinite(cost) ? cost : 0);
  const prob = Math.min(100, Math.max(0, Number.isFinite(winProbPct) ? winProbPct : 0)) / 100;
  const safePrize = Math.max(0, Number.isFinite(grossPrize) ? grossPrize : 0);

  const netWin = safePrize - safeCost;
  const netLose = -safeCost;
  const ev = prob * netWin + (1 - prob) * netLose;
  const verdict = ev > 0.01 ? 'positive' : ev < -0.01 ? 'negative' : 'neutral';

  return { netWin, netLose, ev, verdict };
}

/**
 * Series Rule: P(at least once in n independent trials) = 1 - (1 - p)^n.
 */
export interface SeriesResult {
  neverPct: number;
  atLeastOnePct: number;
  naiveSumPct: number;
  overestimatePct: number;
}

export function computeSeriesProbability(
  singleProbPct: number,
  trials: number
): SeriesResult {
  const p = Math.min(100, Math.max(0, Number.isFinite(singleProbPct) ? singleProbPct : 0)) / 100;
  const n = Math.max(1, Math.min(100, Math.floor(Number.isFinite(trials) ? trials : 1)));
  const pNever = Math.pow(1 - p, n);
  const atLeastOnePct = (1 - pNever) * 100;
  const naiveSumPct = Math.min(100, p * n * 100);
  const overestimatePct = Math.max(0, naiveSumPct - atLeastOnePct);

  return {
    neverPct: pNever * 100,
    atLeastOnePct,
    naiveSumPct,
    overestimatePct,
  };
}

/**
 * Propositional truth table row evaluation.
 */
export interface TruthRow {
  p: boolean;
  q: boolean;
  notP: boolean;
  and: boolean;
  or: boolean;
  implies: boolean;
  isVacuous: boolean;
  iff: boolean;
  xor: boolean;
}

export function evaluateTruthRow(p: boolean, q: boolean): TruthRow {
  return {
    p,
    q,
    notP: !p,
    and: p && q,
    or: p || q,
    implies: !p || q,
    isVacuous: !p,
    iff: p === q,
    xor: p !== q,
  };
}

export function evaluateEquivalences(p: boolean, q: boolean) {
  const deMorganLeft = !(p && q);
  const deMorganRight = !p || !q;
  const implication = !p || q;
  const contrapositive = q || !p; // ¬Q → ¬P
  const converse = !q || p; // Q → P

  return {
    deMorganLeft,
    deMorganRight,
    deMorganMatch: deMorganLeft === deMorganRight,
    implication,
    contrapositive,
    contrapositiveMatch: implication === contrapositive,
    converse,
    converseDiffersHere: implication !== converse,
  };
}

/**
 * Monty Hall batch simulation.
 */
export function simulateMontyHallBatch(
  trials: number,
  rng: () => number = Math.random
): { switchWins: number; stayWins: number; trials: number } {
  const safeTrials = Math.max(0, Math.floor(trials));
  let switchWins = 0;
  let stayWins = 0;
  for (let i = 0; i < safeTrials; i++) {
    const prize = Math.floor(rng() * 3);
    const pick = Math.floor(rng() * 3);
    if (pick === prize) stayWins++;
    else switchWins++;
  }
  return { switchWins, stayWins, trials: safeTrials };
}

/**
 * Search modules and extract a readable snippet around the first occurrence.
 */
export interface ModuleSearchHit {
  module: ModuleItem;
  snippet: string | null;
}

export function searchModules(
  modules: readonly ModuleItem[],
  query: string
): ModuleSearchHit[] {
  const q = query.trim().toLowerCase();
  if (!q) {
    return modules.map((module) => ({ module, snippet: null }));
  }

  const hits: ModuleSearchHit[] = [];
  for (const mod of modules) {
    const hay = mod.searchText.toLowerCase();
    const pos = hay.indexOf(q);
    if (pos === -1) continue;

    const start = Math.max(0, pos - 34);
    const end = Math.min(mod.searchText.length, pos + q.length + 52);
    const raw = mod.searchText.slice(start, end).replace(/\s+/g, ' ').trim();
    const snippet = `${start > 0 ? '…' : ''}${raw}${end < mod.searchText.length ? '…' : ''}`;
    hits.push({ module: mod, snippet });
  }
  return hits;
}

/**
 * Estimate reading time in minutes from plain searchText word count.
 */
export function estimateReadMinutes(searchText: string): number {
  const words = searchText.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.round(words / 185));
}
