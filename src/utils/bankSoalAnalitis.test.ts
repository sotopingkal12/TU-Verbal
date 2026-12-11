import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import type { QuizQuestion, QuizSessionRecord } from '../types';
import {
  ALL_BATCH_KEYS,
  ANALITIS_BATCH_KEYS,
  DEDUKTIF_BATCH_KEYS,
  buildQuizSession,
  filterQuestionsBySubtest,
  filterQuestionsBySubtestAndBatch,
  getQuestionSubtest,
} from './logicEngine';
import { computeMasteryAnalytics } from './historyAnalytics';
import { computeGlobalSpeedAnalytics } from './catAnalytics';

const deduktifBank: QuizQuestion[] = (
  JSON.parse(
    fs.readFileSync(path.resolve(process.cwd(), 'src/data/bankSoal.json'), 'utf8')
  ) as QuizQuestion[]
).map((q) => ({ ...q, subtest: 'deduktif' }));

const analitisBank: QuizQuestion[] = (
  JSON.parse(
    fs.readFileSync(path.resolve(process.cwd(), 'src/data/bankSoalAnalitis.json'), 'utf8')
  ) as QuizQuestion[]
).map((q) => ({ ...q, subtest: 'analitis' }));

const fullBank: QuizQuestion[] = [...deduktifBank, ...analitisBank];

test('Bank Soal Analitis contains all 61 verified questions across 6 batches with exact schema integrity', () => {
  assert.equal(deduktifBank.length, 80);
  assert.equal(analitisBank.length, 61);
  assert.equal(fullBank.length, 141);

  const uniqueIds = new Set(fullBank.map((q) => q.id));
  assert.equal(uniqueIds.size, 141, 'All 141 TIU questions must have unique IDs');

  const batchCounts: Record<string, number> = {};
  for (const q of analitisBank) {
    const key = String(q.batch);
    batchCounts[key] = (batchCounts[key] ?? 0) + 1;

    assert.equal(getQuestionSubtest(q), 'analitis');
    assert.ok(q.premise.trim().length > 20, `${q.id} premise must be non-empty`);
    assert.ok(q.stem.trim().length > 10, `${q.id} stem must be non-empty`);
    assert.ok(q.proof.trim().length > 20, `${q.id} proof must be non-empty`);
    assert.ok(q.scheme.trim().length > 2, `${q.id} scheme must be non-empty`);
    assert.ok(
      q.moduleIdx === 11 || q.moduleIdx === 12,
      `${q.id} must link to Unit 4 (11) or Unit 5 (12), got ${q.moduleIdx}`
    );
    assert.equal(q.options.length, 5, `${q.id} must have 5 options`);
    const correctCount = q.options.filter((o) => o.isCorrect).length;
    assert.equal(correctCount, 1, `${q.id} must have exactly 1 correct option`);
    for (const opt of q.options) {
      assert.ok(opt.text.trim().length > 0, `${q.id} option text must be non-empty`);
      assert.ok(opt.reason.trim().length > 0, `${q.id} option reason must be non-empty`);
    }
  }

  assert.deepEqual(batchCounts, {
    '11': 24,
    '12': 12,
    '14': 3,
    '15': 7,
    '16': 8,
    '17': 7,
  });
});

test('Subtest and batch filtering isolate Deduktif, Analitis, and combined TIU pools accurately', () => {
  assert.equal(filterQuestionsBySubtest(fullBank, 'all').length, 141);
  assert.equal(filterQuestionsBySubtest(fullBank, 'deduktif').length, 80);
  assert.equal(filterQuestionsBySubtest(fullBank, 'analitis').length, 61);

  for (const key of DEDUKTIF_BATCH_KEYS) {
    assert.ok(filterQuestionsBySubtestAndBatch(fullBank, 'deduktif', key).length > 0);
    assert.equal(filterQuestionsBySubtestAndBatch(fullBank, 'analitis', key).length, 0);
  }
  for (const key of ANALITIS_BATCH_KEYS) {
    assert.ok(filterQuestionsBySubtestAndBatch(fullBank, 'analitis', key).length > 0);
    assert.equal(filterQuestionsBySubtestAndBatch(fullBank, 'deduktif', key).length, 0);
  }

  const analitisSession = buildQuizSession(fullBank, {
    subtest: 'analitis',
    batch: 'all',
    count: 80, // should clamp to 61
    mode: 'exam',
    shuffleQuestions: true,
    shuffleOptions: true,
    prioritizeUnseen: true,
  });
  assert.equal(analitisSession.length, 61);
  assert.ok(analitisSession.every((q) => getQuestionSubtest(q) === 'analitis'));

  const batch14Session = buildQuizSession(fullBank, {
    subtest: 'analitis',
    batch: '14',
    count: 10, // should clamp to 3
    mode: 'study',
    shuffleQuestions: false,
    shuffleOptions: false,
    prioritizeUnseen: false,
  });
  assert.equal(batch14Session.length, 3);
  assert.deepEqual(
    batch14Session.map((q) => q.id),
    ['SRC-ANL-13', 'SRC-ANL-14', 'SRC-ANL-15']
  );
});

test('Mastery and CAT speed analytics track all 12 TIU batches including Analitis batches 11-17', () => {
  const sampleSession: QuizSessionRecord = {
    id: 'sess-anl-1',
    mode: 'exam',
    batch: 'all:analitis',
    startedAt: '2026-12-11T08:00:00.000Z',
    completedAt: '2026-12-11T08:03:00.000Z',
    durationSec: 180,
    totalQuestions: 2,
    correctCount: 1,
    wrongCount: 1,
    unansweredCount: 0,
    accuracyPct: 50,
    shuffleQuestions: true,
    shuffleOptions: true,
    timeLimitSec: 108,
    targetSecPerQuestion: 54,
    items: [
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
      {
        questionId: 'ANL-40',
        batch: 17,
        scheme: 'Meja Melingkar 6 Kursi',
        moduleIdx: 11,
        isCorrect: false,
        unanswered: false,
        chosenText: 'A',
        chosenReason: 'Melanggar posisi berseberangan',
        correctText: 'C',
        timeSpentSec: 70,
        wasFlagged: true,
      },
    ],
  };

  const mastery = computeMasteryAnalytics([sampleSession], '2026-12-11');
  assert.equal(mastery.byBatch.length, ALL_BATCH_KEYS.length);
  const b11 = mastery.byBatch.find((b) => b.batch === '11');
  const b17 = mastery.byBatch.find((b) => b.batch === '17');
  assert.equal(b11?.attempts, 1);
  assert.equal(b11?.accuracyPct, 100);
  assert.equal(b17?.attempts, 1);
  assert.equal(b17?.accuracyPct, 0);

  const speed = computeGlobalSpeedAnalytics([sampleSession], 54);
  assert.equal(speed.byBatchSpeed.length, ALL_BATCH_KEYS.length);
  assert.equal(speed.byBatchSpeed.find((b) => b.batch === '11')?.avgSec, 45);
  assert.equal(speed.byBatchSpeed.find((b) => b.batch === '17')?.avgSec, 70);
});
