import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildQuizSession,
  buildRetrySession,
  computeBayes,
  computeExpectedValue,
  computeSeriesProbability,
  evaluateEquivalences,
  evaluateTruthRow,
  filterQuestionsByBatch,
  formatRupiah,
  formatTimer,
  searchModules,
  shuffleArray,
  simulateMontyHallBatch,
} from './logicEngine';
import type { ModuleItem, QuizQuestion } from '../types';

function makeSeededRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (1664525 * s + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const SAMPLE_BANK: QuizQuestion[] = Array.from({ length: 12 }, (_, idx) => ({
  id: `B${idx < 6 ? 1 : 2}-0${(idx % 6) + 1}`,
  batch: idx < 6 ? 1 : 2,
  scheme: 'Barbara',
  premise: `Premis ${idx + 1}`,
  stem: 'Kesimpulan sah adalah...',
  proof: 'Bukti formal',
  moduleIdx: 3,
  options: [
    { text: `Opsi A-${idx}`, isCorrect: true, reason: 'Benar' },
    { text: `Opsi B-${idx}`, isCorrect: false, reason: 'Salah B' },
    { text: `Opsi C-${idx}`, isCorrect: false, reason: 'Salah C' },
    { text: `Opsi D-${idx}`, isCorrect: false, reason: 'Salah D' },
    { text: `Opsi E-${idx}`, isCorrect: false, reason: 'Salah E' },
  ],
}));

test('shuffleArray preserves elements without mutating source', () => {
  const source = [1, 2, 3, 4, 5, 6, 7, 8];
  const shuffled = shuffleArray(source, makeSeededRng(42));
  assert.deepEqual(source, [1, 2, 3, 4, 5, 6, 7, 8]);
  assert.deepEqual([...shuffled].sort((a, b) => a - b), source);
  assert.notDeepEqual(shuffled, source);
});

test('buildQuizSession clamps count to batch size and shuffles questions and options', () => {
  const session = buildQuizSession(
    SAMPLE_BANK,
    {
      batch: '1',
      count: 20, // exceeds batch 1 size (6)
      mode: 'study',
      shuffleQuestions: true,
      shuffleOptions: true,
      prioritizeUnseen: false,
    },
    [],
    makeSeededRng(101)
  );

  assert.equal(session.length, 6);
  assert.ok(session.every((q) => q.batch === 1));
  const ids = session.map((q) => q.id);
  const unshuffledIds = filterQuestionsByBatch(SAMPLE_BANK, '1').map((q) => q.id);
  assert.notDeepEqual(ids, unshuffledIds);

  // Every question keeps exactly 1 correct option after shuffling
  for (const q of session) {
    assert.equal(q.presentedOptions.length, 5);
    assert.equal(q.presentedOptions.filter((o) => o.isCorrect).length, 1);
  }
  // At least one question moved its correct answer away from index 0
  assert.ok(session.some((q) => !q.presentedOptions[0].isCorrect));
});

test('buildQuizSession prioritizes unseen questions before recycling seen ones', () => {
  const seenIds = ['B1-01', 'B1-02', 'B1-03', 'B1-04'];
  const session = buildQuizSession(
    SAMPLE_BANK,
    {
      batch: '1',
      count: 3,
      mode: 'study',
      shuffleQuestions: true,
      shuffleOptions: false,
      prioritizeUnseen: true,
    },
    seenIds,
    makeSeededRng(7)
  );

  assert.equal(session.length, 3);
  const firstTwoIds = new Set(session.slice(0, 2).map((q) => q.id));
  assert.deepEqual(firstTwoIds, new Set(['B1-05', 'B1-06']));
  assert.ok(seenIds.includes(session[2].id));
});

test('buildRetrySession shuffles missed questions and preserves correctness', () => {
  const retry = buildRetrySession(SAMPLE_BANK.slice(0, 5), true, makeSeededRng(19));
  assert.equal(retry.length, 5);
  assert.ok(retry.every((q) => q.presentedOptions.filter((o) => o.isCorrect).length === 1));
});

test('formatRupiah never produces double signs like +-Rp', () => {
  assert.equal(formatRupiah(130000, true), '+Rp130.000');
  assert.equal(formatRupiah(-5000, true), '-Rp5.000');
  assert.equal(formatRupiah(0, true), 'Rp0');
  assert.equal(formatRupiah(-20000, false), '-Rp20.000');
});

test('computeBayes matches classic 1% base rate, 90% sensitivity, 5% FPR', () => {
  const res = computeBayes(1, 90, 5, 10000);
  assert.equal(Math.round(res.tp), 90);
  assert.equal(Math.round(res.fp), 495);
  assert.ok(Math.abs(res.posteriorPct - 15.3846) < 0.01);
  assert.ok(Math.abs(res.falsePositiveSharePct - 84.6154) < 0.01);
});

test('computeExpectedValue evaluates negative, positive, and neutral bets', () => {
  const neg = computeExpectedValue(20000, 10, 150000);
  assert.equal(neg.netWin, 130000);
  assert.equal(neg.netLose, -20000);
  assert.equal(Math.round(neg.ev), -5000);
  assert.equal(neg.verdict, 'negative');

  const losingEvenOnWin = computeExpectedValue(20000, 50, 10000);
  assert.equal(losingEvenOnWin.netWin, -10000);
  assert.equal(formatRupiah(losingEvenOnWin.netWin, true), '-Rp10.000');

  const fair = computeExpectedValue(10000, 50, 20000);
  assert.equal(fair.verdict, 'neutral');
});

test('computeSeriesProbability computes dice 2x accurately', () => {
  const res = computeSeriesProbability(100 / 6, 2);
  // 1 - (5/6)^2 = 11/36 ≈ 30.5556%
  assert.ok(Math.abs(res.atLeastOnePct - 30.5556) < 0.01);
  assert.ok(res.naiveSumPct > res.atLeastOnePct);
});

test('evaluateTruthRow and evaluateEquivalences obey propositional logic', () => {
  const tf = evaluateTruthRow(true, false);
  assert.equal(tf.implies, false);
  assert.equal(tf.isVacuous, false);

  const ft = evaluateTruthRow(false, true);
  assert.equal(ft.implies, true);
  assert.equal(ft.isVacuous, true);

  const eq = evaluateEquivalences(false, true);
  assert.equal(eq.deMorganMatch, true);
  assert.equal(eq.contrapositiveMatch, true);
  assert.equal(eq.converseDiffersHere, true);
});

test('simulateMontyHallBatch converges near 2/3 switch vs 1/3 stay', () => {
  const sim = simulateMontyHallBatch(3000, makeSeededRng(12345));
  assert.equal(sim.switchWins + sim.stayWins, 3000);
  const swRate = sim.switchWins / sim.trials;
  assert.ok(swRate > 0.63 && swRate < 0.70, `Expected switch rate near 2/3, got ${swRate}`);
});

test('searchModules filters and produces snippet', () => {
  const mods: ModuleItem[] = [
    {
      id: 0,
      shortTitle: '1. Fondasi',
      title: 'Modul 1',
      plainTitle: 'Modul 1',
      html: '<p>Silogisme deduktif</p>',
      searchText: 'Modul 1 membahas silogisme deduktif dan validitas argumen.',
      lab: null,
    },
    {
      id: 6,
      shortTitle: '7. Bayes',
      title: 'Modul 7',
      plainTitle: 'Modul 7',
      html: '<p>Teorema Bayes</p>',
      searchText: 'Teorema Bayes menghitung probabilitas posterior dengan base rate.',
      lab: ['lab-bayes', 'Buka Lab Bayes'],
    },
  ];
  const hits = searchModules(mods, 'bayes');
  assert.equal(hits.length, 1);
  assert.equal(hits[0].module.id, 6);
  assert.ok(hits[0].snippet && hits[0].snippet.toLowerCase().includes('bayes'));
});

test('formatTimer formats mm:ss cleanly', () => {
  assert.equal(formatTimer(0), '00:00');
  assert.equal(formatTimer(65), '01:05');
  assert.equal(formatTimer(3661), '61:01');
});
