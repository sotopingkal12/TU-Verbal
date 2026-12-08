import test from 'node:test';
import assert from 'node:assert/strict';
import type { QuizSessionRecord } from '../types';
import {
  BKN_TARGET_SEC_PER_QUESTION,
  CAT_PRESETS,
  classifySpeedQuadrant,
  computeBknScores,
  computeCountdownState,
  computeGlobalSpeedAnalytics,
  computeSessionSpeedSummary,
  findNextAttentionIndex,
} from './catAnalytics';

test('computeBknScores calculates +5 scoring, 175 projection, and 80 passing grade boundary', () => {
  const passBoundary = computeBknScores(16, 35);
  assert.equal(passBoundary.bknScore, 80);
  assert.equal(passBoundary.maxSessionBknScore, 175);
  assert.equal(passBoundary.projectedTiuScore, 80);
  assert.equal(passBoundary.passedOfficialGrade, true);

  const failBoundary = computeBknScores(15, 35);
  assert.equal(failBoundary.bknScore, 75);
  assert.equal(failBoundary.projectedTiuScore, 75);
  assert.equal(failBoundary.passedOfficialGrade, false);

  // Sprint 15 questions: 12/15 = 80% -> 140/175 projected
  const sprint = computeBknScores(12, 15);
  assert.equal(sprint.bknScore, 60);
  assert.equal(sprint.projectedTiuScore, 140);
  assert.equal(sprint.passedOfficialGrade, true);
});

test('CAT_PRESETS follow BKN 54 seconds per question pace', () => {
  for (const preset of CAT_PRESETS) {
    assert.equal(preset.targetSecPerQuestion, BKN_TARGET_SEC_PER_QUESTION);
    assert.equal(preset.timeLimitSec, preset.count * 54);
  }
});

test('classifySpeedQuadrant classifies all 4 quadrants including exact target boundary', () => {
  assert.equal(classifySpeedQuadrant(true, 54, 54), 'fast_correct');
  assert.equal(classifySpeedQuadrant(true, 55, 54), 'slow_correct');
  assert.equal(classifySpeedQuadrant(false, 22, 54), 'fast_wrong');
  assert.equal(classifySpeedQuadrant(false, 90, 54), 'slow_wrong');
});

test('computeCountdownState handles unlimited, short-quiz calm start, warn, critical, and expired transitions', () => {
  assert.equal(computeCountdownState(0, 120).isCountdown, false);
  // Short 5-question CAT (270s): must start calm, NOT critical!
  assert.equal(computeCountdownState(270, 3).urgency, 'calm');
  assert.equal(computeCountdownState(270, 210).urgency, 'warn'); // 60s left = 22%
  assert.equal(computeCountdownState(270, 240).urgency, 'critical'); // 30s left = 11% (<=40s threshold)
  // Full 35-question CAT (1890s): warns at <=25%, critical at <=5 min (300s)
  assert.equal(computeCountdownState(1890, 100).urgency, 'calm');
  assert.equal(computeCountdownState(1890, 1450).urgency, 'warn'); // 440s left = 23%
  assert.equal(computeCountdownState(1890, 1600).urgency, 'critical'); // 290s left (<=300s)
  assert.equal(computeCountdownState(1000, 1050).urgency, 'expired');
  assert.equal(computeCountdownState(1000, 1050).remainingSec, 0);
});

test('computeSessionSpeedSummary and computeGlobalSpeedAnalytics remain compatible with legacy untimed sessions', () => {
  const legacySession: QuizSessionRecord = {
    id: 'legacy_1',
    mode: 'study',
    batch: '1',
    startedAt: '2026-12-01T08:00:00Z',
    completedAt: '2026-12-01T08:05:00Z',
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
        scheme: 'Barbara',
        moduleIdx: 2,
        isCorrect: true,
        unanswered: false,
        chosenText: 'A',
        chosenReason: '',
        correctText: 'A',
      },
      {
        questionId: 'B1-02',
        batch: 1,
        scheme: 'Kontraposisi',
        moduleIdx: 1,
        isCorrect: false,
        unanswered: false,
        chosenText: 'B',
        chosenReason: 'Konvers salah',
        correctText: 'A',
      },
    ],
  };

  const catSession: QuizSessionRecord = {
    id: 'cat_1',
    mode: 'exam',
    batch: 'all',
    startedAt: '2026-12-07T09:00:00Z',
    completedAt: '2026-12-07T09:05:00Z',
    durationSec: 230,
    totalQuestions: 4,
    correctCount: 2,
    wrongCount: 2,
    unansweredCount: 0,
    accuracyPct: 50,
    shuffleQuestions: true,
    shuffleOptions: true,
    timeLimitSec: 216,
    targetSecPerQuestion: 54,
    timedOut: true,
    bknScore: 10,
    projectedTiuScore: 88,
    items: [
      {
        questionId: 'B1-01',
        batch: 1,
        scheme: 'Barbara',
        moduleIdx: 2,
        isCorrect: true,
        unanswered: false,
        chosenText: 'A',
        chosenReason: '',
        correctText: 'A',
        timeSpentSec: 30,
        wasFlagged: false,
      },
      {
        questionId: 'B2-01',
        batch: 2,
        scheme: 'Kontraposisi',
        moduleIdx: 1,
        isCorrect: true,
        unanswered: false,
        chosenText: 'A',
        chosenReason: '',
        correctText: 'A',
        timeSpentSec: 70,
        wasFlagged: true,
      },
      {
        questionId: 'B3-01',
        batch: 3,
        scheme: 'Sorites',
        moduleIdx: 3,
        isCorrect: false,
        unanswered: false,
        chosenText: 'B',
        chosenReason: 'Salah',
        correctText: 'A',
        timeSpentSec: 25,
        wasFlagged: false,
      },
      {
        questionId: 'B5-01',
        batch: 5,
        scheme: 'Jebakan',
        moduleIdx: 4,
        isCorrect: false,
        unanswered: false,
        chosenText: 'C',
        chosenReason: 'Salah',
        correctText: 'A',
        timeSpentSec: 105,
        wasFlagged: true,
      },
    ],
  };

  const sessSummary = computeSessionSpeedSummary(catSession.items, catSession.durationSec, 54);
  assert.equal(sessSummary.hasPerQuestionTiming, true);
  assert.equal(sessSummary.quadrants.fast_correct, 1);
  assert.equal(sessSummary.quadrants.slow_correct, 1);
  assert.equal(sessSummary.quadrants.fast_wrong, 1);
  assert.equal(sessSummary.quadrants.slow_wrong, 1);
  assert.equal(sessSummary.slowestItems[0].questionId, 'B5-01');
  assert.equal(sessSummary.flaggedTotal, 2);
  assert.equal(sessSummary.flaggedAccuracyPct, 50);

  const global = computeGlobalSpeedAnalytics([legacySession, catSession], 54);
  assert.equal(global.catSessionCount, 1);
  assert.equal(global.passedCatCount, 1);
  assert.equal(global.avgProjectedTiu, 88);
  assert.equal(global.timedItemCount, 4);
  assert.equal(global.avgSecOverall, 58); // (30+70+25+105)/4 = 57.5 -> 58
  assert.equal(global.slowestQuestions[0].questionId, 'B5-01');
  assert.deepEqual(global.questionIdsByQuadrant.slow_wrong, ['B5-01']);
  assert.equal(global.flaggedStats.totalFlagged, 2);
  assert.equal(global.flaggedStats.flaggedAccuracyPct, 50);
});

test('findNextAttentionIndex jumps circularly to next unanswered or flagged item', () => {
  const session = [{ id: 'Q1' }, { id: 'Q2' }, { id: 'Q3' }, { id: 'Q4' }];
  const answers = { Q1: 0, Q2: 1, Q4: 2 };
  const flagged = { Q1: true };

  // From Q1 (idx 0) -> Q3 (idx 2) is unanswered
  assert.equal(findNextAttentionIndex(session, 0, answers, flagged), 2);
  // From Q3 (idx 2) -> wraps around to Q1 (idx 0) which is flagged
  assert.equal(findNextAttentionIndex(session, 2, answers, flagged), 0);
  // All answered and unflagged -> null
  assert.equal(
    findNextAttentionIndex(session, 0, { Q1: 0, Q2: 1, Q3: 0, Q4: 2 }, {}),
    null
  );
});
