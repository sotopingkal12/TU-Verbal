import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import type { QuizQuestion, QuizSessionRecord } from '../types';
import {
  ALL_BATCH_KEYS,
  ANALITIS_BATCH_KEYS,
  DEDUKTIF_BATCH_KEYS,
  INDUKTIF_BATCH_KEYS,
  buildQuizSession,
  filterQuestionsBySubtest,
  filterQuestionsBySubtestAndBatch,
  getQuestionBatchKey,
  getQuestionSubtest,
} from './logicEngine';
import { computeMasteryAnalytics } from './historyAnalytics';
import { computeGlobalSpeedAnalytics } from './catAnalytics';

const deduktifCoreBank: QuizQuestion[] = (
  JSON.parse(
    fs.readFileSync(path.resolve(process.cwd(), 'src/data/bankSoal.json'), 'utf8')
  ) as QuizQuestion[]
).map((q) => ({ ...q, subtest: 'deduktif' }));

const deduktifBaruBank: QuizQuestion[] = (
  JSON.parse(
    fs.readFileSync(
      path.resolve(process.cwd(), 'src/data/bankSoalSilogismeBaru.json'),
      'utf8'
    )
  ) as QuizQuestion[]
).map((q) => ({ ...q, subtest: 'deduktif' }));

const deduktifBank: QuizQuestion[] = [...deduktifCoreBank, ...deduktifBaruBank];

const induktifBank: QuizQuestion[] = (
  JSON.parse(
    fs.readFileSync(path.resolve(process.cwd(), 'src/data/bankSoalInduktif.json'), 'utf8')
  ) as QuizQuestion[]
).map((q) => ({ ...q, subtest: 'induktif' }));

const analitisBank: QuizQuestion[] = (
  JSON.parse(
    fs.readFileSync(path.resolve(process.cwd(), 'src/data/bankSoalAnalitis.json'), 'utf8')
  ) as QuizQuestion[]
).map((q) => ({ ...q, subtest: 'analitis' }));

const fullBank: QuizQuestion[] = [...deduktifBank, ...induktifBank, ...analitisBank];

test('Full 239-question TIU bank maintains exact counts, unique IDs, and schema integrity across all 3 subtests', () => {
  assert.equal(deduktifCoreBank.length, 80);
  assert.equal(deduktifBaruBank.length, 32);
  assert.equal(deduktifBank.length, 112);
  assert.equal(induktifBank.length, 66);
  assert.equal(analitisBank.length, 61);
  assert.equal(fullBank.length, 239);

  const uniqueIds = new Set(fullBank.map((q) => q.id));
  assert.equal(uniqueIds.size, 239, 'All 239 TIU questions must have unique IDs');

  for (const q of fullBank) {
    assert.ok(q.premise.trim().length > 10, `${q.id} premise must be non-empty`);
    assert.ok(q.stem.trim().length > 5, `${q.id} stem must be non-empty`);
    assert.ok(q.proof.trim().length > 10, `${q.id} proof must be non-empty`);
    assert.ok(q.scheme.trim().length > 2, `${q.id} scheme must be non-empty`);
    assert.equal(q.options.length, 5, `${q.id} must have 5 options`);
    const correctCount = q.options.filter((o) => o.isCorrect).length;
    assert.equal(correctCount, 1, `${q.id} must have exactly 1 correct option`);
    for (const opt of q.options) {
      assert.ok(opt.text.trim().length > 0, `${q.id} option text must be non-empty`);
      assert.ok(opt.reason.trim().length > 0, `${q.id} option reason must be non-empty`);
    }
  }

  const deduktifBaruBatches: Record<string, number> = {};
  for (const q of deduktifBaruBank) {
    assert.equal(getQuestionSubtest(q), 'deduktif');
    assert.ok(q.moduleIdx >= 0 && q.moduleIdx <= 4, `${q.id} must link to Deduktif module 0..4`);
    deduktifBaruBatches[String(q.batch)] = (deduktifBaruBatches[String(q.batch)] ?? 0) + 1;
  }
  assert.deepEqual(deduktifBaruBatches, { '7': 10, '8': 10, '9': 12 });

  const induktifBatches: Record<string, number> = {};
  for (const q of induktifBank) {
    assert.equal(getQuestionSubtest(q), 'induktif');
    assert.ok(
      q.moduleIdx === 9 || q.moduleIdx === 10,
      `${q.id} must link to Unit 2 (9) or Unit 3 (10), got ${q.moduleIdx}`
    );
    induktifBatches[String(q.batch)] = (induktifBatches[String(q.batch)] ?? 0) + 1;
  }
  assert.deepEqual(induktifBatches, {
    '10': 24,
    '13': 12,
    '14': 7,
    '15': 8,
    '16': 7,
    '17': 8,
  });

  const analitisBatches: Record<string, number> = {};
  for (const q of analitisBank) {
    assert.equal(getQuestionSubtest(q), 'analitis');
    assert.ok(
      q.moduleIdx === 11 || q.moduleIdx === 12,
      `${q.id} must link to Unit 4 (11) or Unit 5 (12), got ${q.moduleIdx}`
    );
    analitisBatches[String(q.batch)] = (analitisBatches[String(q.batch)] ?? 0) + 1;
  }
  assert.deepEqual(analitisBatches, {
    '11': 24,
    '12': 12,
    '14': 3,
    '15': 7,
    '16': 8,
    '17': 7,
  });
});

test('Subtest and collision-free batch keys strictly prevent mixing across overlapping batches 14-17', () => {
  assert.equal(ALL_BATCH_KEYS.length, 21);
  assert.equal(filterQuestionsBySubtest(fullBank, 'all').length, 239);
  assert.equal(filterQuestionsBySubtest(fullBank, 'deduktif').length, 112);
  assert.equal(filterQuestionsBySubtest(fullBank, 'induktif').length, 66);
  assert.equal(filterQuestionsBySubtest(fullBank, 'analitis').length, 61);

  for (const key of DEDUKTIF_BATCH_KEYS) {
    const inDed = filterQuestionsBySubtestAndBatch(fullBank, 'deduktif', key);
    assert.ok(inDed.length > 0, `Deduktif batch ${key} must be non-empty`);
    assert.ok(inDed.every((q) => getQuestionSubtest(q) === 'deduktif'));
    assert.equal(filterQuestionsBySubtestAndBatch(fullBank, 'induktif', key).length, 0);
    assert.equal(filterQuestionsBySubtestAndBatch(fullBank, 'analitis', key).length, 0);
  }

  for (const key of INDUKTIF_BATCH_KEYS) {
    const inInd = filterQuestionsBySubtestAndBatch(fullBank, 'induktif', key);
    const inAll = filterQuestionsBySubtestAndBatch(fullBank, 'all', key);
    assert.ok(inInd.length > 0, `Induktif batch ${key} must be non-empty`);
    assert.equal(inAll.length, inInd.length);
    assert.ok(inAll.every((q) => getQuestionSubtest(q) === 'induktif'));
    assert.equal(filterQuestionsBySubtestAndBatch(fullBank, 'deduktif', key).length, 0);
    assert.equal(filterQuestionsBySubtestAndBatch(fullBank, 'analitis', key).length, 0);
  }

  for (const key of ANALITIS_BATCH_KEYS) {
    const inAnl = filterQuestionsBySubtestAndBatch(fullBank, 'analitis', key);
    const inAll = filterQuestionsBySubtestAndBatch(fullBank, 'all', key);
    assert.ok(inAnl.length > 0, `Analitis batch ${key} must be non-empty`);
    assert.equal(inAll.length, inAnl.length);
    assert.ok(inAll.every((q) => getQuestionSubtest(q) === 'analitis'));
    assert.equal(filterQuestionsBySubtestAndBatch(fullBank, 'deduktif', key).length, 0);
    assert.equal(filterQuestionsBySubtestAndBatch(fullBank, 'induktif', key).length, 0);
  }

  // Overlapping batch numbers 14, 15, 16, 17 must never cross-contaminate
  const ind14 = filterQuestionsBySubtestAndBatch(fullBank, 'all', 'induktif:14');
  const anl14 = filterQuestionsBySubtestAndBatch(fullBank, 'all', 'analitis:14');
  assert.equal(ind14.length, 7);
  assert.equal(anl14.length, 3);
  assert.ok(ind14.every((q) => q.id.startsWith('SRC-IND-')));
  assert.ok(anl14.every((q) => q.id.startsWith('SRC-ANL-')));

  const ind15 = filterQuestionsBySubtestAndBatch(fullBank, 'all', 'induktif:15');
  const anl15 = filterQuestionsBySubtestAndBatch(fullBank, 'all', 'analitis:15');
  assert.equal(ind15.length, 8);
  assert.equal(anl15.length, 7);
  assert.ok(ind15.every((q) => q.id.startsWith('IND-')));
  assert.ok(anl15.every((q) => q.id.startsWith('ANL-')));

  const batch9Session = buildQuizSession(fullBank, {
    subtest: 'deduktif',
    batch: '9',
    count: 20,
    mode: 'study',
    shuffleQuestions: false,
    shuffleOptions: false,
    prioritizeUnseen: false,
  });
  assert.equal(batch9Session.length, 12);
  assert.equal(batch9Session[0].id, 'B9-01');
  assert.equal(batch9Session[11].id, 'B9-12');

  const induktifSession = buildQuizSession(fullBank, {
    subtest: 'induktif',
    batch: 'all',
    count: 100, // clamps to 66
    mode: 'exam',
    shuffleQuestions: true,
    shuffleOptions: true,
    prioritizeUnseen: true,
  });
  assert.equal(induktifSession.length, 66);
  assert.ok(induktifSession.every((q) => getQuestionSubtest(q) === 'induktif'));

  const analitisSession = buildQuizSession(fullBank, {
    subtest: 'analitis',
    batch: 'all',
    count: 80, // clamps to 61
    mode: 'exam',
    shuffleQuestions: true,
    shuffleOptions: true,
    prioritizeUnseen: true,
  });
  assert.equal(analitisSession.length, 61);
  assert.ok(analitisSession.every((q) => getQuestionSubtest(q) === 'analitis'));
});

test('Mastery and CAT speed analytics separate overlapping Batch 15 Induktif vs Analitis across all 21 batches', () => {
  assert.equal(getQuestionBatchKey({ questionId: 'B9-01', batch: 9 }), '9');
  assert.equal(getQuestionBatchKey({ questionId: 'IND-25', batch: 15 }), 'induktif:15');
  assert.equal(getQuestionBatchKey({ questionId: 'ANL-25', batch: 15 }), 'analitis:15');

  const sampleSession: QuizSessionRecord = {
    id: 'sess-tiu-3sub',
    mode: 'exam',
    batch: 'all',
    startedAt: '2026-12-13T08:00:00.000Z',
    completedAt: '2026-12-13T08:04:00.000Z',
    durationSec: 240,
    totalQuestions: 4,
    correctCount: 3,
    wrongCount: 1,
    unansweredCount: 0,
    accuracyPct: 75,
    shuffleQuestions: true,
    shuffleOptions: true,
    timeLimitSec: 216,
    targetSecPerQuestion: 54,
    items: [
      {
        questionId: 'B9-01',
        batch: 9,
        scheme: 'Efek Perubahan Kata Kunci',
        moduleIdx: 4,
        isCorrect: true,
        unanswered: false,
        chosenText: 'A',
        chosenReason: 'Tepat',
        correctText: 'A',
        timeSpentSec: 32,
        wasFlagged: false,
      },
      {
        questionId: 'IND-25',
        batch: 15,
        scheme: 'Analogi Kuat',
        moduleIdx: 9,
        isCorrect: true,
        unanswered: false,
        chosenText: 'D',
        chosenReason: 'Tepat',
        correctText: 'D',
        timeSpentSec: 41,
        wasFlagged: false,
      },
      {
        questionId: 'ANL-25',
        batch: 15,
        scheme: 'Urutan 6 Unsur',
        moduleIdx: 11,
        isCorrect: false,
        unanswered: false,
        chosenText: 'B',
        chosenReason: 'Salah posisi',
        correctText: 'E',
        timeSpentSec: 70,
        wasFlagged: true,
      },
      {
        questionId: 'ANL-01',
        batch: 11,
        scheme: 'Urutan Linear 6 Unsur',
        moduleIdx: 11,
        isCorrect: true,
        unanswered: false,
        chosenText: 'B',
        chosenReason: 'Tepat',
        correctText: 'B',
        timeSpentSec: 45,
        wasFlagged: false,
      },
    ],
  };

  const mastery = computeMasteryAnalytics([sampleSession], '2026-12-13');
  assert.equal(mastery.byBatch.length, ALL_BATCH_KEYS.length);
  assert.equal(mastery.byBatch.find((b) => b.batch === '9')?.accuracyPct, 100);
  assert.equal(mastery.byBatch.find((b) => b.batch === 'induktif:15')?.attempts, 1);
  assert.equal(mastery.byBatch.find((b) => b.batch === 'induktif:15')?.accuracyPct, 100);
  assert.equal(mastery.byBatch.find((b) => b.batch === 'analitis:15')?.attempts, 1);
  assert.equal(mastery.byBatch.find((b) => b.batch === 'analitis:15')?.accuracyPct, 0);
  assert.equal(mastery.byBatch.find((b) => b.batch === 'analitis:11')?.accuracyPct, 100);

  const speed = computeGlobalSpeedAnalytics([sampleSession], 54);
  assert.equal(speed.byBatchSpeed.length, ALL_BATCH_KEYS.length);
  assert.equal(speed.byBatchSpeed.find((b) => b.batch === '9')?.avgSec, 32);
  assert.equal(speed.byBatchSpeed.find((b) => b.batch === 'induktif:15')?.avgSec, 41);
  assert.equal(speed.byBatchSpeed.find((b) => b.batch === 'analitis:15')?.avgSec, 70);
  assert.equal(speed.byBatchSpeed.find((b) => b.batch === 'analitis:11')?.avgSec, 45);
});
