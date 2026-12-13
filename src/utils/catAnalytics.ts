import type {
  ActiveQuizQuestion,
  CatPresetId,
  QuizSessionItem,
  QuizSessionRecord,
} from '../types';
import { ALL_BATCH_KEYS, BATCH_META, getQuestionBatchKey } from './logicEngine';

export const BKN_TIU_STANDARD_QUESTIONS = 35;
export const BKN_TIU_POINTS_PER_CORRECT = 5;
export const BKN_TIU_MAX_SCORE = BKN_TIU_STANDARD_QUESTIONS * BKN_TIU_POINTS_PER_CORRECT; // 175
export const BKN_TIU_PASSING_GRADE = 80; // Ambang Batas TIU CPNS Umum (16/35 benar)
export const BKN_TARGET_SEC_PER_QUESTION = 54; // ~100 menit / 110 soal SKD ≈ 54.5 detik/soal

export interface CatPresetSpec {
  id: Exclude<CatPresetId, 'custom'>;
  title: string;
  subtitle: string;
  count: number;
  targetSecPerQuestion: number;
  timeLimitSec: number;
}

export const CAT_PRESETS: readonly CatPresetSpec[] = [
  {
    id: 'sprint15',
    title: 'Sprint TIU 15 Soal',
    subtitle: '13 menit 30 detik · Ritme 54 dtk/soal',
    count: 15,
    targetSecPerQuestion: BKN_TARGET_SEC_PER_QUESTION,
    timeLimitSec: 15 * BKN_TARGET_SEC_PER_QUESTION, // 810s = 13:30
  },
  {
    id: 'standard35',
    title: 'Standar TIU BKN 35 Soal',
    subtitle: '31 menit 30 detik · Skala penuh 0–175',
    count: 35,
    targetSecPerQuestion: BKN_TARGET_SEC_PER_QUESTION,
    timeLimitSec: 35 * BKN_TARGET_SEC_PER_QUESTION, // 1890s = 31:30
  },
  {
    id: 'marathon80',
    title: 'Maraton Penuh 80 Soal',
    subtitle: '72 menit · Uji ketahanan 80 soal acak',
    count: 80,
    targetSecPerQuestion: BKN_TARGET_SEC_PER_QUESTION,
    timeLimitSec: 80 * BKN_TARGET_SEC_PER_QUESTION, // 4320s = 72:00
  },
] as const;

export const PACE_OPTIONS: readonly { sec: number; label: string; desc: string }[] = [
  { sec: 45, label: '45 dtk/soal', desc: 'Cepat (cadangan waktu ekstra)' },
  { sec: 54, label: '54 dtk/soal', desc: 'Standar Resmi SKD BKN' },
  { sec: 75, label: '75 dtk/soal', desc: 'Adaptif / Ramah Pemula' },
  { sec: 0, label: 'Tanpa Batas', desc: 'Fokus akurasi tanpa hitung mundur' },
] as const;

export type SpeedQuadrant = 'fast_correct' | 'slow_correct' | 'fast_wrong' | 'slow_wrong';

export type CountdownUrgency = 'calm' | 'warn' | 'critical' | 'expired';

export interface BknScoreSummary {
  bknScore: number;
  maxSessionBknScore: number;
  projectedTiuScore: number;
  passedOfficialGrade: boolean;
}

/**
 * Compute raw BKN TIU score (+5 per correct, 0 wrong/unanswered)
 * and projected 35-question TIU scale score (0..175, passing grade = 80).
 */
export function computeBknScores(
  correctCount: number,
  totalQuestions: number
): BknScoreSummary {
  const safeTotal = Math.max(0, Math.floor(totalQuestions));
  const safeCorrect = Math.max(0, Math.min(safeTotal, Math.floor(correctCount)));
  const bknScore = safeCorrect * BKN_TIU_POINTS_PER_CORRECT;
  const maxSessionBknScore = safeTotal * BKN_TIU_POINTS_PER_CORRECT;
  const projectedTiuScore =
    safeTotal > 0 ? Math.round((safeCorrect / safeTotal) * BKN_TIU_MAX_SCORE) : 0;

  return {
    bknScore,
    maxSessionBknScore,
    projectedTiuScore,
    passedOfficialGrade: projectedTiuScore >= BKN_TIU_PASSING_GRADE,
  };
}

/**
 * Classify a single timed question attempt into the 4 Speed x Accuracy quadrants.
 */
export function classifySpeedQuadrant(
  isCorrect: boolean,
  timeSpentSec: number,
  targetSec: number = BKN_TARGET_SEC_PER_QUESTION
): SpeedQuadrant {
  const safeTarget = targetSec > 0 ? targetSec : BKN_TARGET_SEC_PER_QUESTION;
  const isFast = Math.max(0, timeSpentSec) <= safeTarget;
  if (isCorrect && isFast) return 'fast_correct';
  if (isCorrect && !isFast) return 'slow_correct';
  if (!isCorrect && isFast) return 'fast_wrong';
  return 'slow_wrong';
}

export function quadrantLabelId(q: SpeedQuadrant): string {
  switch (q) {
    case 'fast_correct':
      return 'Cepat & Tepat';
    case 'slow_correct':
      return 'Tepat tapi Lambat';
    case 'fast_wrong':
      return 'Cepat tapi Salah';
    case 'slow_wrong':
      return 'Lambat & Salah';
  }
}

export interface CountdownState {
  isCountdown: boolean;
  remainingSec: number;
  remainingPct: number;
  urgency: CountdownUrgency;
}

export function computeCountdownState(
  timeLimitSec: number | undefined,
  elapsedSec: number
): CountdownState {
  const limit = Math.max(0, Math.floor(timeLimitSec ?? 0));
  if (limit <= 0) {
    return {
      isCountdown: false,
      remainingSec: 0,
      remainingPct: 100,
      urgency: 'calm',
    };
  }

  const remainingSec = Math.max(0, limit - Math.max(0, Math.floor(elapsedSec)));
  const remainingPct = Math.round((remainingSec / limit) * 100);
  const criticalSecThreshold =
    limit >= 1200 ? 300 : limit >= 300 ? 60 : Math.max(15, Math.floor(limit * 0.15));

  let urgency: CountdownUrgency = 'calm';
  if (remainingSec <= 0) {
    urgency = 'expired';
  } else if (remainingPct <= 10 || remainingSec <= criticalSecThreshold) {
    urgency = 'critical';
  } else if (remainingPct <= 25) {
    urgency = 'warn';
  }

  return {
    isCountdown: true,
    remainingSec,
    remainingPct,
    urgency,
  };
}

export interface SessionSpeedSummary {
  targetSec: number;
  hasPerQuestionTiming: boolean;
  avgSecPerQuestion: number;
  avgSecCorrect: number | null;
  avgSecWrong: number | null;
  quadrants: Record<SpeedQuadrant, number>;
  slowestItems: {
    questionId: string;
    batch: number;
    scheme: string;
    moduleIdx: number;
    timeSpentSec: number;
    isCorrect: boolean;
    wasFlagged: boolean;
    quadrant: SpeedQuadrant;
  }[];
  flaggedTotal: number;
  flaggedCorrect: number;
  flaggedWrong: number;
  flaggedAccuracyPct: number | null;
}

/**
 * Compute per-session timing, quadrant distribution, slowest questions, and flag effectiveness.
 */
export function computeSessionSpeedSummary(
  items: readonly QuizSessionItem[],
  durationSec: number,
  targetSec: number = BKN_TARGET_SEC_PER_QUESTION
): SessionSpeedSummary {
  const safeTarget = targetSec > 0 ? targetSec : BKN_TARGET_SEC_PER_QUESTION;
  const quadrants: Record<SpeedQuadrant, number> = {
    fast_correct: 0,
    slow_correct: 0,
    fast_wrong: 0,
    slow_wrong: 0,
  };

  let timedCount = 0;
  let totalTimedSec = 0;
  let correctSecSum = 0;
  let correctTimedCount = 0;
  let wrongSecSum = 0;
  let wrongTimedCount = 0;
  let flaggedTotal = 0;
  let flaggedCorrect = 0;

  const timedEntries: SessionSpeedSummary['slowestItems'] = [];

  for (const item of items) {
    if (item.wasFlagged) {
      flaggedTotal++;
      if (item.isCorrect) flaggedCorrect++;
    }

    if (typeof item.timeSpentSec === 'number' && Number.isFinite(item.timeSpentSec)) {
      const sec = Math.max(0, Math.round(item.timeSpentSec));
      timedCount++;
      totalTimedSec += sec;
      const quad = classifySpeedQuadrant(item.isCorrect, sec, safeTarget);
      quadrants[quad]++;

      if (item.isCorrect) {
        correctSecSum += sec;
        correctTimedCount++;
      } else {
        wrongSecSum += sec;
        wrongTimedCount++;
      }

      timedEntries.push({
        questionId: item.questionId,
        batch: item.batch,
        scheme: item.scheme,
        moduleIdx: item.moduleIdx,
        timeSpentSec: sec,
        isCorrect: item.isCorrect,
        wasFlagged: Boolean(item.wasFlagged),
        quadrant: quad,
      });
    }
  }

  const hasPerQuestionTiming = timedCount > 0;
  const avgSecPerQuestion = hasPerQuestionTiming
    ? Math.round(totalTimedSec / timedCount)
    : items.length > 0
      ? Math.round(Math.max(0, durationSec) / items.length)
      : 0;

  const slowestItems = timedEntries
    .slice()
    .sort((a, b) => b.timeSpentSec - a.timeSpentSec)
    .slice(0, 5);

  const flaggedWrong = flaggedTotal - flaggedCorrect;

  return {
    targetSec: safeTarget,
    hasPerQuestionTiming,
    avgSecPerQuestion,
    avgSecCorrect: correctTimedCount > 0 ? Math.round(correctSecSum / correctTimedCount) : null,
    avgSecWrong: wrongTimedCount > 0 ? Math.round(wrongSecSum / wrongTimedCount) : null,
    quadrants,
    slowestItems,
    flaggedTotal,
    flaggedCorrect,
    flaggedWrong,
    flaggedAccuracyPct:
      flaggedTotal > 0 ? Math.round((flaggedCorrect / flaggedTotal) * 100) : null,
  };
}

export interface BatchSpeedStat {
  batch: string;
  label: string;
  shortLabel: string;
  timedAttempts: number;
  avgSec: number;
  accuracyPct: number;
  overTargetCount: number;
}

export interface SchemeSpeedStat {
  scheme: string;
  moduleIdx: number;
  timedAttempts: number;
  avgSec: number;
  accuracyPct: number;
  overTargetCount: number;
}

export interface SlowQuestionStat {
  questionId: string;
  batch: number;
  scheme: string;
  moduleIdx: number;
  attempts: number;
  avgSec: number;
  maxSec: number;
  accuracyPct: number;
  lastWrong: boolean;
}

export interface CatTrendPoint {
  id: string;
  completedAt: string;
  totalQuestions: number;
  correctCount: number;
  accuracyPct: number;
  projectedTiuScore: number;
  passedOfficialGrade: boolean;
  avgSec: number;
  timedOut: boolean;
  hasCountdown: boolean;
}

export interface GlobalSpeedAnalytics {
  targetSec: number;
  catSessionCount: number;
  passedCatCount: number;
  avgProjectedTiu: number | null;
  bestProjectedTiu: number | null;
  timedItemCount: number;
  avgSecOverall: number | null;
  avgSecCorrect: number | null;
  avgSecWrong: number | null;
  quadrants: Record<SpeedQuadrant, number>;
  questionIdsByQuadrant: Record<SpeedQuadrant, string[]>;
  byBatchSpeed: BatchSpeedStat[];
  bySchemeSpeed: SchemeSpeedStat[];
  slowestQuestions: SlowQuestionStat[];
  flaggedStats: {
    totalFlagged: number;
    flaggedCorrect: number;
    flaggedWrong: number;
    flaggedAccuracyPct: number | null;
  };
  catTrend: CatTrendPoint[];
}

/**
 * Pure cross-session CAT & per-question speed analytics engine.
 * Fully backward-compatible with legacy sessions that lack per-question timing.
 */
export function computeGlobalSpeedAnalytics(
  sessions: readonly QuizSessionRecord[],
  defaultTargetSec: number = BKN_TARGET_SEC_PER_QUESTION
): GlobalSpeedAnalytics {
  const safeDefaultTarget =
    defaultTargetSec > 0 ? defaultTargetSec : BKN_TARGET_SEC_PER_QUESTION;

  const chronological = sessions
    .slice()
    .sort((a, b) => a.completedAt.localeCompare(b.completedAt));

  let catSessionCount = 0;
  let passedCatCount = 0;
  let projectedSum = 0;
  let bestProjectedTiu: number | null = null;
  const catTrend: CatTrendPoint[] = [];

  let timedItemCount = 0;
  let totalTimedSec = 0;
  let correctSecSum = 0;
  let correctTimedCount = 0;
  let wrongSecSum = 0;
  let wrongTimedCount = 0;

  let totalFlagged = 0;
  let flaggedCorrect = 0;

  const quadrants: Record<SpeedQuadrant, number> = {
    fast_correct: 0,
    slow_correct: 0,
    fast_wrong: 0,
    slow_wrong: 0,
  };

  // Track latest quadrant per unique question so drill buttons target current bottlenecks
  const latestQuadByQuestion = new Map<string, SpeedQuadrant>();

  const batchMap = new Map<
    string,
    { attempts: number; correct: number; secSum: number; overTarget: number }
  >();
  for (const b of ALL_BATCH_KEYS) {
    batchMap.set(b, { attempts: 0, correct: 0, secSum: 0, overTarget: 0 });
  }

  const schemeMap = new Map<
    string,
    { moduleIdx: number; attempts: number; correct: number; secSum: number; overTarget: number }
  >();

  const questionMap = new Map<
    string,
    {
      batch: number;
      scheme: string;
      moduleIdx: number;
      attempts: number;
      correct: number;
      secSum: number;
      maxSec: number;
      lastWrong: boolean;
    }
  >();

  for (const sess of chronological) {
    const sessTarget =
      sess.targetSecPerQuestion && sess.targetSecPerQuestion > 0
        ? sess.targetSecPerQuestion
        : safeDefaultTarget;

    if (sess.mode === 'exam') {
      catSessionCount++;
      const computed = computeBknScores(sess.correctCount, sess.totalQuestions);
      const projected =
        typeof sess.projectedTiuScore === 'number' && Number.isFinite(sess.projectedTiuScore)
          ? sess.projectedTiuScore
          : computed.projectedTiuScore;
      projectedSum += projected;
      if (bestProjectedTiu === null || projected > bestProjectedTiu) {
        bestProjectedTiu = projected;
      }
      const passed = projected >= BKN_TIU_PASSING_GRADE;
      if (passed) passedCatCount++;

      const avgSec =
        sess.totalQuestions > 0 ? Math.round(Math.max(0, sess.durationSec) / sess.totalQuestions) : 0;

      catTrend.push({
        id: sess.id,
        completedAt: sess.completedAt,
        totalQuestions: sess.totalQuestions,
        correctCount: sess.correctCount,
        accuracyPct: sess.accuracyPct,
        projectedTiuScore: projected,
        passedOfficialGrade: passed,
        avgSec,
        timedOut: Boolean(sess.timedOut),
        hasCountdown: Boolean(sess.timeLimitSec && sess.timeLimitSec > 0),
      });
    }

    for (const item of sess.items || []) {
      if (item.wasFlagged) {
        totalFlagged++;
        if (item.isCorrect) flaggedCorrect++;
      }

      if (typeof item.timeSpentSec !== 'number' || !Number.isFinite(item.timeSpentSec)) {
        continue;
      }

      const sec = Math.max(0, Math.round(item.timeSpentSec));
      timedItemCount++;
      totalTimedSec += sec;

      if (item.isCorrect) {
        correctSecSum += sec;
        correctTimedCount++;
      } else {
        wrongSecSum += sec;
        wrongTimedCount++;
      }

      const quad = classifySpeedQuadrant(item.isCorrect, sec, sessTarget);
      quadrants[quad]++;
      latestQuadByQuestion.set(item.questionId, quad);

      const isOver = sec > sessTarget;

      const bKey = getQuestionBatchKey({ questionId: item.questionId, batch: item.batch });
      const bStat = batchMap.get(bKey) ?? {
        attempts: 0,
        correct: 0,
        secSum: 0,
        overTarget: 0,
      };
      bStat.attempts++;
      if (item.isCorrect) bStat.correct++;
      bStat.secSum += sec;
      if (isOver) bStat.overTarget++;
      batchMap.set(bKey, bStat);

      const sKey = item.scheme || 'Umum';
      const sStat = schemeMap.get(sKey) ?? {
        moduleIdx: item.moduleIdx ?? 0,
        attempts: 0,
        correct: 0,
        secSum: 0,
        overTarget: 0,
      };
      sStat.attempts++;
      if (item.isCorrect) sStat.correct++;
      sStat.secSum += sec;
      if (isOver) sStat.overTarget++;
      schemeMap.set(sKey, sStat);

      const qStat = questionMap.get(item.questionId) ?? {
        batch: item.batch,
        scheme: sKey,
        moduleIdx: item.moduleIdx ?? 0,
        attempts: 0,
        correct: 0,
        secSum: 0,
        maxSec: 0,
        lastWrong: false,
      };
      qStat.attempts++;
      if (item.isCorrect) qStat.correct++;
      qStat.secSum += sec;
      if (sec > qStat.maxSec) qStat.maxSec = sec;
      qStat.lastWrong = !item.isCorrect;
      questionMap.set(item.questionId, qStat);
    }
  }

  const questionIdsByQuadrant: Record<SpeedQuadrant, string[]> = {
    fast_correct: [],
    slow_correct: [],
    fast_wrong: [],
    slow_wrong: [],
  };
  for (const [qId, quad] of latestQuadByQuestion.entries()) {
    questionIdsByQuadrant[quad].push(qId);
  }

  const byBatchSpeed: BatchSpeedStat[] = ALL_BATCH_KEYS.map((b) => {
    const stat = batchMap.get(b)!;
    const meta = BATCH_META[b] ?? { label: `Batch ${b}`, shortLabel: `Batch ${b}` };
    return {
      batch: b,
      label: meta.label,
      shortLabel: meta.shortLabel,
      timedAttempts: stat.attempts,
      avgSec: stat.attempts > 0 ? Math.round(stat.secSum / stat.attempts) : 0,
      accuracyPct: stat.attempts > 0 ? Math.round((stat.correct / stat.attempts) * 100) : 0,
      overTargetCount: stat.overTarget,
    };
  });

  const bySchemeSpeed: SchemeSpeedStat[] = Array.from(schemeMap.entries())
    .map(([scheme, stat]) => ({
      scheme,
      moduleIdx: stat.moduleIdx,
      timedAttempts: stat.attempts,
      avgSec: stat.attempts > 0 ? Math.round(stat.secSum / stat.attempts) : 0,
      accuracyPct: stat.attempts > 0 ? Math.round((stat.correct / stat.attempts) * 100) : 0,
      overTargetCount: stat.overTarget,
    }))
    .sort((a, b) => b.avgSec - a.avgSec || b.timedAttempts - a.timedAttempts);

  const slowestQuestions: SlowQuestionStat[] = Array.from(questionMap.entries())
    .map(([questionId, q]) => ({
      questionId,
      batch: q.batch,
      scheme: q.scheme,
      moduleIdx: q.moduleIdx,
      attempts: q.attempts,
      avgSec: Math.round(q.secSum / q.attempts),
      maxSec: q.maxSec,
      accuracyPct: Math.round((q.correct / q.attempts) * 100),
      lastWrong: q.lastWrong,
    }))
    .sort((a, b) => b.avgSec - a.avgSec || b.maxSec - a.maxSec)
    .slice(0, 10);

  return {
    targetSec: safeDefaultTarget,
    catSessionCount,
    passedCatCount,
    avgProjectedTiu: catSessionCount > 0 ? Math.round(projectedSum / catSessionCount) : null,
    bestProjectedTiu,
    timedItemCount,
    avgSecOverall: timedItemCount > 0 ? Math.round(totalTimedSec / timedItemCount) : null,
    avgSecCorrect:
      correctTimedCount > 0 ? Math.round(correctSecSum / correctTimedCount) : null,
    avgSecWrong: wrongTimedCount > 0 ? Math.round(wrongSecSum / wrongTimedCount) : null,
    quadrants,
    questionIdsByQuadrant,
    byBatchSpeed,
    bySchemeSpeed,
    slowestQuestions,
    flaggedStats: {
      totalFlagged,
      flaggedCorrect,
      flaggedWrong: totalFlagged - flaggedCorrect,
      flaggedAccuracyPct:
        totalFlagged > 0 ? Math.round((flaggedCorrect / totalFlagged) * 100) : null,
    },
    catTrend: catTrend.slice(-12),
  };
}

/**
 * Circularly find the next unanswered or flagged question index for quick CAT navigation.
 */
export function findNextAttentionIndex(
  session: readonly Pick<ActiveQuizQuestion, 'id'>[],
  currentIdx: number,
  answers: Readonly<Record<string, number>>,
  flagged: Readonly<Record<string, boolean>>
): number | null {
  const n = session.length;
  if (n === 0) return null;

  for (let offset = 1; offset <= n; offset++) {
    const idx = (currentIdx + offset) % n;
    const id = session[idx].id;
    const isUnanswered = answers[id] === undefined;
    const isFlagged = Boolean(flagged[id]);
    if (isUnanswered || isFlagged) {
      return idx;
    }
  }
  return null;
}
