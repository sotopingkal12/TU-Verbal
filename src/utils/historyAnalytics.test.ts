import test from 'node:test';
import assert from 'node:assert/strict';
import type { ModuleItem, QuizQuestion, QuizSessionRecord, UserProfile } from '../types';
import {
  buildAssessmentCsv,
  buildAssessmentMarkdown,
  buildBackupJson,
  classifyMastery,
  computeMasteryAnalytics,
  mergeSessionLists,
  parseBackupJson,
} from './historyAnalytics';

const SAMPLE_PROFILE: UserProfile = {
  displayName: 'Nadia Putri',
  targetFormation: 'Analis Kebijakan Ahli Pertama',
  targetScore: 145,
  dailyGoal: 20,
  avatarColor: 'indigo',
};

const SAMPLE_MODULES: ModuleItem[] = [
  {
    id: 0,
    shortTitle: '1. Fondasi Deduksi',
    title: 'Modul 1',
    plainTitle: 'Modul 1: Fondasi',
    html: '',
    searchText: '',
    lab: null,
  },
  {
    id: 1,
    shortTitle: '2. Logika Proposisional',
    title: 'Modul 2',
    plainTitle: 'Modul 2: Proposisional',
    html: '',
    searchText: '',
    lab: null,
  },
];

const SAMPLE_BANK: QuizQuestion[] = [
  {
    id: 'B1-01',
    batch: 1,
    scheme: 'Modus Ponens',
    premise: 'Jika hujan maka jalan basah. Hujan.',
    stem: 'Simpulan sah adalah...',
    proof: 'P -> Q, P |- Q',
    options: [
      { text: 'Jalan basah.', isCorrect: true, reason: 'Sah via Modus Ponens' },
      { text: 'Jalan kering.', isCorrect: false, reason: 'Kontradiksi' },
    ],
    moduleIdx: 1,
  },
  {
    id: 'B2-01',
    batch: 2,
    scheme: 'Kontraposisi',
    premise: 'Semua peserta wajib membawa KTP.',
    stem: 'Simpulan sah adalah...',
    proof: 'P -> Q <=> ~Q -> ~P',
    options: [
      { text: 'Yang tidak membawa KTP bukan peserta.', isCorrect: true, reason: 'Kontraposisi sah' },
      { text: 'Yang membawa KTP pasti peserta.', isCorrect: false, reason: 'Jebakan konvers' },
    ],
    moduleIdx: 1,
  },
];

const SESSIONS: QuizSessionRecord[] = [
  {
    id: 'sess-1',
    mode: 'study',
    batch: 'all',
    startedAt: '2026-12-07T08:00:00.000Z',
    completedAt: '2026-12-07T08:05:00.000Z',
    durationSec: 300,
    totalQuestions: 2,
    correctCount: 1,
    wrongCount: 1,
    unansweredCount: 0,
    accuracyPct: 50,
    shuffleQuestions: true,
    shuffleOptions: true,
    items: [
      {
        questionId: 'B1-01',
        batch: 1,
        scheme: 'Modus Ponens',
        moduleIdx: 1,
        isCorrect: true,
        unanswered: false,
        chosenText: 'Jalan basah.',
        chosenReason: 'Sah via Modus Ponens',
        correctText: 'Jalan basah.',
      },
      {
        questionId: 'B2-01',
        batch: 2,
        scheme: 'Kontraposisi',
        moduleIdx: 1,
        isCorrect: false,
        unanswered: false,
        chosenText: 'Yang membawa KTP pasti peserta.',
        chosenReason: 'Jebakan konvers',
        correctText: 'Yang tidak membawa KTP bukan peserta.',
      },
    ],
  },
  {
    id: 'sess-2',
    mode: 'exam',
    batch: '2',
    startedAt: '2026-12-07T09:00:00.000Z',
    completedAt: '2026-12-07T09:02:00.000Z',
    durationSec: 120,
    totalQuestions: 1,
    correctCount: 1,
    wrongCount: 0,
    unansweredCount: 0,
    accuracyPct: 100,
    shuffleQuestions: true,
    shuffleOptions: true,
    items: [
      {
        questionId: 'B2-01',
        batch: 2,
        scheme: 'Kontraposisi',
        moduleIdx: 1,
        isCorrect: true,
        unanswered: false,
        chosenText: 'Yang tidak membawa KTP bukan peserta.',
        chosenReason: 'Kontraposisi sah',
        correctText: 'Yang tidak membawa KTP bukan peserta.',
      },
    ],
  },
];

test('classifyMastery maps accuracy thresholds accurately', () => {
  assert.equal(classifyMastery(0, 0), 'untested');
  assert.equal(classifyMastery(5, 80), 'mastered');
  assert.equal(classifyMastery(5, 75), 'developing');
  assert.equal(classifyMastery(5, 40), 'priority');
});

test('computeMasteryAnalytics tracks accuracy, weak schemes, and later mistake resolution', () => {
  const analytics = computeMasteryAnalytics(SESSIONS, '2026-12-07');
  assert.equal(analytics.totalSessions, 2);
  assert.equal(analytics.totalAttempts, 3);
  assert.equal(analytics.totalCorrect, 2);
  assert.equal(analytics.totalWrong, 1);
  assert.equal(analytics.overallAccuracyPct, 67);
  assert.equal(analytics.todayAttempts, 3);
  assert.equal(analytics.uniqueAttemptedCount, 2);
  assert.equal(analytics.masteredQuestionCount, 2);

  assert.equal(analytics.masteredSchemes.length, 1);
  assert.equal(analytics.masteredSchemes[0].scheme, 'Modus Ponens');

  assert.equal(analytics.weakSchemes.length, 1);
  assert.equal(analytics.weakSchemes[0].scheme, 'Kontraposisi');
  assert.equal(analytics.weakSchemes[0].accuracyPct, 50);

  assert.equal(analytics.mistakeBank.length, 1);
  assert.equal(analytics.mistakeBank[0].questionId, 'B2-01');
  assert.equal(analytics.mistakeBank[0].resolvedLater, true);
  assert.equal(analytics.unresolvedMistakeCount, 0);
});

test('buildAssessmentMarkdown includes profile, mastered schemes, error patterns, and mistake bank', () => {
  const analytics = computeMasteryAnalytics(SESSIONS, '2026-12-07');
  const md = buildAssessmentMarkdown(
    SAMPLE_PROFILE,
    analytics,
    SESSIONS,
    SAMPLE_BANK,
    SAMPLE_MODULES,
    [0, 1],
    '2026-12-07T10:00:00.000Z'
  );
  assert.ok(md.includes('Nadia Putri'));
  assert.ok(md.includes('Analis Kebijakan Ahli Pertama'));
  assert.ok(md.includes('Modus Ponens'));
  assert.ok(md.includes('Kontraposisi'));
  assert.ok(md.includes('Jebakan konvers'));
  assert.ok(md.includes('B2-01'));
});

test('buildAssessmentCsv emits UTF-8 BOM and properly escaped rows', () => {
  const csv = buildAssessmentCsv(SESSIONS);
  assert.ok(csv.startsWith('\uFEFFSession_ID,Tanggal_Selesai'));
  assert.ok(csv.includes('B2-01,2,Kontraposisi,Salah'));
  assert.ok(csv.includes('Jebakan konvers'));
});

test('buildBackupJson and parseBackupJson round-trip safely and reject malformed input', () => {
  const raw = buildBackupJson(SAMPLE_PROFILE, [0, 1], ['B1-01', 'B2-01'], SESSIONS);
  const parsed = parseBackupJson(raw);
  assert.ok(parsed);
  assert.equal(parsed.profile.displayName, 'Nadia Putri');
  assert.equal(parsed.sessions.length, 2);
  assert.equal(parseBackupJson('not json'), null);
  assert.equal(parseBackupJson('{}'), null);
});

test('mergeSessionLists deduplicates by id and sorts newest first', () => {
  const merged = mergeSessionLists([SESSIONS[0]], [SESSIONS[0], SESSIONS[1]]);
  assert.equal(merged.length, 2);
  assert.equal(merged[0].id, 'sess-2');
  assert.equal(merged[1].id, 'sess-1');
});
