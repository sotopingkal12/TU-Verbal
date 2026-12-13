import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  Eye,
  EyeOff,
  Flag,
  Gauge,
  History,
  Play,
  RotateCcw,
  Shuffle,
  Timer,
  Trash2,
  XCircle,
} from 'lucide-react';
import type {
  ActiveQuizQuestion,
  CatPresetId,
  InProgressQuizState,
  ModuleItem,
  QuizConfig,
  QuizMode,
  QuizQuestion,
  QuizSessionItem,
  QuizSessionRecord,
  QuizSubtestId,
} from '../types';
import {
  ANALITIS_BATCH_KEYS,
  BATCH_META,
  DEDUKTIF_BATCH_KEYS,
  INDUKTIF_BATCH_KEYS,
  QUIZ_SUBTESTS,
  buildQuizSession,
  buildRetrySession,
  filterQuestionsBySubtest,
  filterQuestionsBySubtestAndBatch,
  findModuleById,
  formatTimer,
  getQuestionSubtest,
  getSubtestLabel,
} from '../utils/logicEngine';
import {
  BKN_TARGET_SEC_PER_QUESTION,
  BKN_TIU_MAX_SCORE,
  BKN_TIU_PASSING_GRADE,
  CAT_PRESETS,
  PACE_OPTIONS,
  classifySpeedQuadrant,
  computeBknScores,
  computeCountdownState,
  computeSessionSpeedSummary,
  findNextAttentionIndex,
  quadrantLabelId,
} from '../utils/catAnalytics';

export interface RetryRequest {
  ids: string[];
  label: string;
  nonce: number;
  mode?: QuizMode;
  targetSecPerQuestion?: number;
}

interface QuizViewProps {
  bank: readonly QuizQuestion[];
  modules: readonly ModuleItem[];
  seenIds: readonly string[];
  targetScore: number;
  onRecordSeen: (ids: string[]) => void;
  onResetSeen: () => void;
  onOpenModule: (moduleIdx: number) => void;
  quickRandomTrigger: number;
  inProgress: InProgressQuizState | null;
  onSaveInProgress: (state: InProgressQuizState | null) => void;
  onCompleteSession: (record: QuizSessionRecord) => void;
  onOpenHistory: () => void;
  retryRequest: RetryRequest | null;
}

type QuizPhase = 'setup' | 'active' | 'summary';
type ReviewFilter = 'all' | 'wrong' | 'slow' | 'correct';
type NavFilter = 'all' | 'unanswered' | 'flagged';

const LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;
const BASE_COUNT_PRESETS = [5, 10, 15, 20, 35] as const;

/**
 * Renders single-line or multi-line premises/proofs cleanly.
 * Lines prefixed with "- " or "• " become a crisp bullet list for Penalaran Analitis constraints.
 */
function StructuredQuestionText({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  const lines = text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length <= 1) {
    return <p className={`m-0 leading-relaxed ${className}`}>{text}</p>;
  }

  const blocks: Array<
    { type: 'paragraph'; text: string } | { type: 'list'; items: string[] }
  > = [];

  for (const line of lines) {
    const bulletMatch = line.match(/^(?:[-•*])\s+(.+)$/);
    if (bulletMatch) {
      const prev = blocks[blocks.length - 1];
      if (prev && prev.type === 'list') {
        prev.items.push(bulletMatch[1]);
      } else {
        blocks.push({ type: 'list', items: [bulletMatch[1]] });
      }
    } else {
      blocks.push({ type: 'paragraph', text: line });
    }
  }

  return (
    <div className={`space-y-2 leading-relaxed ${className}`}>
      {blocks.map((block, idx) =>
        block.type === 'list' ? (
          <ul key={idx} className="m-0 list-disc pl-5 space-y-1">
            {block.items.map((item, itemIdx) => (
              <li key={itemIdx}>{item}</li>
            ))}
          </ul>
        ) : (
          <p key={idx} className="m-0">
            {block.text}
          </p>
        )
      )}
    </div>
  );
}

export function QuizView({
  bank,
  modules,
  seenIds,
  targetScore,
  onRecordSeen,
  onResetSeen,
  onOpenModule,
  quickRandomTrigger,
  inProgress,
  onSaveInProgress,
  onCompleteSession,
  onOpenHistory,
  retryRequest,
}: QuizViewProps) {
  const [config, setConfig] = useState<QuizConfig>({
    subtest: 'all',
    batch: 'all',
    count: 20,
    mode: 'study',
    shuffleQuestions: true,
    shuffleOptions: true,
    prioritizeUnseen: true,
    timeLimitSec: 0,
    targetSecPerQuestion: BKN_TARGET_SEC_PER_QUESTION,
    catPreset: 'custom',
  });

  const [phase, setPhase] = useState<QuizPhase>('setup');
  const [session, setSession] = useState<ActiveQuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [timeSpentByQuestion, setTimeSpentByQuestion] = useState<Record<string, number>>({});
  const [elapsedSec, setElapsedSec] = useState(0);
  const [hideTimer, setHideTimer] = useState(false);
  const [navFilter, setNavFilter] = useState<NavFilter>('all');
  const [timedOutLastSession, setTimedOutLastSession] = useState(false);
  const [showAllOptionsBreakdown, setShowAllOptionsBreakdown] = useState(false);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');
  const [sessionLabel, setSessionLabel] = useState<string | undefined>(undefined);

  const startedAtRef = useRef<string>(new Date().toISOString());
  const lastTriggerRef = useRef(quickRandomTrigger);
  const lastRetryNonceRef = useRef<number>(retryRequest?.nonce ?? 0);
  const hasFinishedRef = useRef(false);
  const currentQuestionIdRef = useRef<string | null>(null);
  const timeSpentRef = useRef<Record<string, number>>({});
  const elapsedRef = useRef(0);

  timeSpentRef.current = timeSpentByQuestion;
  elapsedRef.current = elapsedSec;
  currentQuestionIdRef.current = session[currentIdx]?.id ?? null;

  const bankById = useMemo(() => new Map(bank.map((q) => [q.id, q])), [bank]);
  const activeSubtest: QuizSubtestId = config.subtest ?? 'all';

  const subtestCounts = useMemo(
    () => ({
      all: bank.length,
      deduktif: filterQuestionsBySubtest(bank, 'deduktif').length,
      induktif: filterQuestionsBySubtest(bank, 'induktif').length,
      analitis: filterQuestionsBySubtest(bank, 'analitis').length,
    }),
    [bank]
  );

  const subtestPool = useMemo(
    () => filterQuestionsBySubtest(bank, activeSubtest),
    [bank, activeSubtest]
  );

  const batchPool = useMemo(
    () => filterQuestionsBySubtestAndBatch(bank, activeSubtest, config.batch),
    [bank, activeSubtest, config.batch]
  );

  const seenSet = useMemo(() => new Set(seenIds), [seenIds]);
  const unseenInBatch = useMemo(
    () => batchPool.filter((q) => !seenSet.has(q.id)).length,
    [batchPool, seenSet]
  );

  const effectiveMax = Math.max(1, batchPool.length);
  const clampedCount = Math.min(config.count, effectiveMax);
  const activeTargetSec = config.targetSecPerQuestion ?? BKN_TARGET_SEC_PER_QUESTION;
  const computedTimeLimitSec =
    config.mode === 'exam' && activeTargetSec > 0 ? clampedCount * activeTargetSec : 0;

  const countPresets = useMemo(() => {
    const set = new Set<number>([...BASE_COUNT_PRESETS, effectiveMax]);
    return Array.from(set).sort((a, b) => a - b);
  }, [effectiveMax]);

  const buildInProgressSnapshot = useCallback(
    (
      activeSession: ActiveQuizQuestion[],
      activeCfg: QuizConfig,
      idx: number,
      ans: Record<string, number>,
      flg: Record<string, boolean>,
      sec: number,
      perQSec: Record<string, number>,
      isTimerHidden: boolean,
      label?: string
    ): InProgressQuizState => {
      const optionPermutations: Record<string, number[]> = {};
      for (const q of activeSession) {
        optionPermutations[q.id] = q.presentedOptions.map((opt) => {
          const origIdx = q.options.findIndex((o) => o.text === opt.text);
          return origIdx >= 0 ? origIdx : 0;
        });
      }
      return {
        config: activeCfg,
        questionIds: activeSession.map((q) => q.id),
        optionPermutations,
        currentIdx: idx,
        answers: ans,
        flagged: flg,
        elapsedSec: sec,
        startedAt: startedAtRef.current,
        label,
        timeSpentByQuestion: perQSec,
        hideTimer: isTimerHidden,
      };
    },
    []
  );

  const finishSession = useCallback(
    (opts?: { timedOut?: boolean }) => {
      if (hasFinishedRef.current) return;
      hasFinishedRef.current = true;

      const isTimedOut = Boolean(opts?.timedOut);
      const answeredIds = session.map((q) => q.id);
      onRecordSeen(answeredIds);

      const finalElapsed = elapsedRef.current;
      const finalPerQ = timeSpentRef.current;
      const sessionTargetSec =
        config.targetSecPerQuestion && config.targetSecPerQuestion > 0
          ? config.targetSecPerQuestion
          : BKN_TARGET_SEC_PER_QUESTION;

      const items: QuizSessionItem[] = session.map((q) => {
        const chosenIdx = answers[q.id];
        const chosenOpt = chosenIdx !== undefined ? q.presentedOptions[chosenIdx] : null;
        const correctOpt = q.presentedOptions.find((o) => o.isCorrect) ?? q.options[0];
        const unanswered = !chosenOpt;
        const isCorrect = Boolean(chosenOpt?.isCorrect);
        const spent = Math.max(0, Math.min(3600, Math.round(finalPerQ[q.id] ?? 0)));
        return {
          questionId: q.id,
          batch: q.batch,
          scheme: q.scheme,
          moduleIdx: q.moduleIdx,
          isCorrect,
          unanswered,
          chosenText: chosenOpt?.text ?? '',
          chosenReason: chosenOpt?.reason ?? '',
          correctText: correctOpt.text,
          timeSpentSec: spent,
          wasFlagged: Boolean(flagged[q.id]),
        };
      });

      const totalQuestions = items.length;
      const correctCount = items.filter((i) => i.isCorrect).length;
      const unansweredCount = items.filter((i) => i.unanswered).length;
      const wrongCount = totalQuestions - correctCount;
      const accuracyPct =
        totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
      const bkn = computeBknScores(correctCount, totalQuestions);

      if (totalQuestions > 0) {
        const sessionBatchKey = sessionLabel
          ? 'perbaikan'
          : config.batch === 'all' && activeSubtest !== 'all'
            ? `all:${activeSubtest}`
            : config.batch;
        const record: QuizSessionRecord = {
          id: `sess_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          mode: config.mode,
          batch: sessionBatchKey,
          startedAt: startedAtRef.current,
          completedAt: new Date().toISOString(),
          durationSec: finalElapsed,
          totalQuestions,
          correctCount,
          wrongCount,
          unansweredCount,
          accuracyPct,
          shuffleQuestions: config.shuffleQuestions,
          shuffleOptions: config.shuffleOptions,
          items,
          timeLimitSec: config.mode === 'exam' ? Math.max(0, config.timeLimitSec ?? 0) : 0,
          targetSecPerQuestion: sessionTargetSec,
          timedOut: isTimedOut,
          bknScore: bkn.bknScore,
          projectedTiuScore: bkn.projectedTiuScore,
        };
        onCompleteSession(record);
      }

      setTimedOutLastSession(isTimedOut);
      onSaveInProgress(null);
      setConfirmSubmit(false);
      setPhase('summary');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [
      activeSubtest,
      answers,
      config,
      flagged,
      onCompleteSession,
      onRecordSeen,
      onSaveInProgress,
      session,
      sessionLabel,
    ]
  );

  // Visibility-aware 1-second session & per-question timer
  useEffect(() => {
    if (phase !== 'active') return;
    const id = window.setInterval(() => {
      if (document.visibilityState === 'hidden') return;
      setElapsedSec((prev) => prev + 1);
      const qId = currentQuestionIdRef.current;
      if (qId) {
        setTimeSpentByQuestion((prev) => ({
          ...prev,
          [qId]: (prev[qId] ?? 0) + 1,
        }));
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  // Auto-submit safely once when CAT countdown reaches 00:00
  useEffect(() => {
    if (phase !== 'active' || config.mode !== 'exam') return;
    const limit = config.timeLimitSec ?? 0;
    if (limit > 0 && elapsedSec >= limit && !hasFinishedRef.current) {
      finishSession({ timedOut: true });
    }
  }, [phase, config.mode, config.timeLimitSec, elapsedSec, finishSession]);

  // Auto-save active session state on key interactions and periodically (every 10s)
  useEffect(() => {
    if (phase !== 'active' || session.length === 0) return;
    onSaveInProgress(
      buildInProgressSnapshot(
        session,
        config,
        currentIdx,
        answers,
        flagged,
        elapsedRef.current,
        timeSpentRef.current,
        hideTimer,
        sessionLabel
      )
    );
  }, [
    phase,
    session,
    config,
    currentIdx,
    answers,
    flagged,
    hideTimer,
    sessionLabel,
    buildInProgressSnapshot,
    onSaveInProgress,
  ]);

  useEffect(() => {
    if (phase !== 'active' || session.length === 0) return;
    if (elapsedSec > 0 && elapsedSec % 10 === 0) {
      onSaveInProgress(
        buildInProgressSnapshot(
          session,
          config,
          currentIdx,
          answers,
          flagged,
          elapsedSec,
          timeSpentRef.current,
          hideTimer,
          sessionLabel
        )
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [elapsedSec]);

  const launchSession = useCallback(
    (customConfig?: QuizConfig) => {
      const baseCfg = customConfig ?? {
        ...config,
        count: clampedCount,
        timeLimitSec: computedTimeLimitSec,
      };
      const nextList = buildQuizSession(bank, baseCfg, seenIds);
      if (nextList.length === 0) return;

      const resolvedLimit =
        baseCfg.mode === 'exam' && (baseCfg.targetSecPerQuestion ?? BKN_TARGET_SEC_PER_QUESTION) > 0
          ? baseCfg.timeLimitSec ??
            nextList.length * (baseCfg.targetSecPerQuestion ?? BKN_TARGET_SEC_PER_QUESTION)
          : 0;
      const finalCfg: QuizConfig = {
        ...baseCfg,
        count: nextList.length,
        timeLimitSec: resolvedLimit,
        targetSecPerQuestion: baseCfg.targetSecPerQuestion ?? BKN_TARGET_SEC_PER_QUESTION,
      };

      hasFinishedRef.current = false;
      startedAtRef.current = new Date().toISOString();
      setConfig(finalCfg);
      setSessionLabel(undefined);
      setSession(nextList);
      setCurrentIdx(0);
      setAnswers({});
      setFlagged({});
      setTimeSpentByQuestion({});
      setElapsedSec(0);
      setHideTimer(false);
      setNavFilter('all');
      setTimedOutLastSession(false);
      setShowAllOptionsBreakdown(false);
      setConfirmSubmit(false);
      setReviewFilter('all');
      setPhase('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [bank, clampedCount, computedTimeLimitSec, config, seenIds]
  );

  const handleChangeSubtest = (nextSubtest: QuizSubtestId) => {
    const nextPoolMax = Math.max(1, filterQuestionsBySubtest(bank, nextSubtest).length);
    setConfig((prev) => {
      const nextCount = Math.min(prev.count, nextPoolMax);
      const target = prev.targetSecPerQuestion ?? BKN_TARGET_SEC_PER_QUESTION;
      return {
        ...prev,
        subtest: nextSubtest,
        batch: 'all',
        count: nextCount,
        catPreset: 'custom',
        timeLimitSec: prev.mode === 'exam' && target > 0 ? nextCount * target : 0,
      };
    });
  };

  const applyCatPreset = (presetId: Exclude<CatPresetId, 'custom'>) => {
    const spec = CAT_PRESETS.find((p) => p.id === presetId);
    if (!spec) return;
    const poolLimit = Math.max(1, subtestPool.length);
    const nextCount = Math.min(spec.count, poolLimit);
    const nextCfg: QuizConfig = {
      ...config,
      subtest: activeSubtest,
      mode: 'exam',
      batch: 'all',
      count: nextCount,
      targetSecPerQuestion: spec.targetSecPerQuestion,
      timeLimitSec: nextCount * spec.targetSecPerQuestion,
      catPreset: presetId,
      shuffleQuestions: true,
      shuffleOptions: true,
      prioritizeUnseen: true,
    };
    setConfig(nextCfg);
  };

  const resumeSavedSession = () => {
    if (!inProgress) return;
    const restored: ActiveQuizQuestion[] = [];
    for (const qId of inProgress.questionIds) {
      const base = bankById.get(qId);
      if (!base) continue;
      const perm = inProgress.optionPermutations[qId];
      const presentedOptions =
        Array.isArray(perm) && perm.length === base.options.length
          ? perm.map((i) => base.options[i] ?? base.options[0])
          : base.options.slice();
      restored.push({ ...base, presentedOptions });
    }
    if (restored.length === 0) {
      onSaveInProgress(null);
      return;
    }

    hasFinishedRef.current = false;
    startedAtRef.current = inProgress.startedAt || new Date().toISOString();
    setConfig({
      ...inProgress.config,
      targetSecPerQuestion:
        inProgress.config.targetSecPerQuestion ?? BKN_TARGET_SEC_PER_QUESTION,
      timeLimitSec: inProgress.config.timeLimitSec ?? 0,
    });
    setSessionLabel(inProgress.label);
    setSession(restored);
    setCurrentIdx(Math.max(0, Math.min(restored.length - 1, inProgress.currentIdx)));
    setAnswers(inProgress.answers ?? {});
    setFlagged(inProgress.flagged ?? {});
    setTimeSpentByQuestion(inProgress.timeSpentByQuestion ?? {});
    setElapsedSec(Math.max(0, inProgress.elapsedSec ?? 0));
    setHideTimer(Boolean(inProgress.hideTimer));
    setNavFilter('all');
    setTimedOutLastSession(false);
    setShowAllOptionsBreakdown(false);
    setConfirmSubmit(false);
    setReviewFilter('all');
    setPhase('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle TopBar "Latihan Acak" quick trigger
  useEffect(() => {
    if (quickRandomTrigger !== lastTriggerRef.current) {
      lastTriggerRef.current = quickRandomTrigger;
      const quickCfg: QuizConfig = {
        ...config,
        subtest: 'all',
        batch: 'all',
        count: 10,
        mode: 'study',
        shuffleQuestions: true,
        shuffleOptions: true,
        prioritizeUnseen: true,
        timeLimitSec: 0,
        targetSecPerQuestion: BKN_TARGET_SEC_PER_QUESTION,
        catPreset: 'custom',
      };
      launchSession(quickCfg);
    }
  }, [quickRandomTrigger, config, launchSession]);

  // Handle external retry trigger from HistoryView (Mistake Bank / Speed Drill / Session Log)
  useEffect(() => {
    if (!retryRequest || retryRequest.nonce === lastRetryNonceRef.current) return;
    lastRetryNonceRef.current = retryRequest.nonce;
    const matched = retryRequest.ids
      .map((id) => bankById.get(id))
      .filter((q): q is QuizQuestion => Boolean(q));
    if (matched.length === 0) return;

    const retryList = buildRetrySession(matched, true);
    const nextMode: QuizMode = retryRequest.mode ?? 'study';
    const nextTarget = retryRequest.targetSecPerQuestion ?? BKN_TARGET_SEC_PER_QUESTION;
    const nextLimit = nextMode === 'exam' && nextTarget > 0 ? retryList.length * nextTarget : 0;

    hasFinishedRef.current = false;
    startedAtRef.current = new Date().toISOString();
    setConfig((prev) => ({
      ...prev,
      mode: nextMode,
      count: retryList.length,
      shuffleQuestions: true,
      shuffleOptions: true,
      targetSecPerQuestion: nextTarget,
      timeLimitSec: nextLimit,
      catPreset: 'custom',
    }));
    setSessionLabel(retryRequest.label);
    setSession(retryList);
    setCurrentIdx(0);
    setAnswers({});
    setFlagged({});
    setTimeSpentByQuestion({});
    setElapsedSec(0);
    setHideTimer(false);
    setNavFilter('all');
    setTimedOutLastSession(false);
    setShowAllOptionsBreakdown(false);
    setConfirmSubmit(false);
    setReviewFilter('all');
    setPhase('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [retryRequest, bankById]);

  const handleSelectOption = useCallback(
    (optionIdx: number) => {
      const q = session[currentIdx];
      if (!q || optionIdx < 0 || optionIdx >= q.presentedOptions.length) return;

      if (config.mode === 'study') {
        if (answers[q.id] !== undefined) return;
        setAnswers((prev) => ({ ...prev, [q.id]: optionIdx }));
        onRecordSeen([q.id]);
      } else {
        setAnswers((prev) => ({ ...prev, [q.id]: optionIdx }));
      }
    },
    [answers, config.mode, currentIdx, onRecordSeen, session]
  );

  const handleToggleFlag = useCallback((questionId: string) => {
    setFlagged((prev) => ({ ...prev, [questionId]: !prev[questionId] }));
  }, []);

  const handleNext = useCallback(() => {
    setShowAllOptionsBreakdown(false);
    if (currentIdx + 1 < session.length) {
      setCurrentIdx((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      finishSession();
    }
  }, [currentIdx, finishSession, session.length]);

  const handlePrev = useCallback(() => {
    setShowAllOptionsBreakdown(false);
    if (currentIdx > 0) {
      setCurrentIdx((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentIdx]);

  // CAT Keyboard Shortcuts (A-E / 1-5 select, Arrows move, R/F toggle flag)
  useEffect(() => {
    if (phase !== 'active') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (document.querySelector('[role="dialog"]')) return;

      const q = session[currentIdx];
      if (!q) return;

      const key = e.key.toLowerCase();
      const letterIdx = ['a', 'b', 'c', 'd', 'e'].indexOf(key);
      const digitIdx = ['1', '2', '3', '4', '5'].indexOf(key);
      if (letterIdx >= 0) {
        e.preventDefault();
        handleSelectOption(letterIdx);
        return;
      }
      if (digitIdx >= 0) {
        e.preventDefault();
        handleSelectOption(digitIdx);
        return;
      }

      if (config.mode === 'exam') {
        if (e.key === 'ArrowRight' && currentIdx + 1 < session.length) {
          e.preventDefault();
          handleNext();
        } else if (e.key === 'ArrowLeft' && currentIdx > 0) {
          e.preventDefault();
          handlePrev();
        } else if (key === 'r' || key === 'f') {
          e.preventDefault();
          handleToggleFlag(q.id);
        }
      } else if (e.key === 'ArrowRight' && answers[q.id] !== undefined) {
        e.preventDefault();
        handleNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    answers,
    config.mode,
    currentIdx,
    handleNext,
    handlePrev,
    handleSelectOption,
    handleToggleFlag,
    phase,
    session,
  ]);

  const handleRetryCustomQuestions = (
    questions: QuizQuestion[],
    label: string,
    mode: QuizMode = config.mode
  ) => {
    const retryList = buildRetrySession(questions, config.shuffleOptions);
    if (retryList.length === 0) return;
    const targetSec = BKN_TARGET_SEC_PER_QUESTION;
    const nextLimit = mode === 'exam' ? retryList.length * targetSec : 0;

    hasFinishedRef.current = false;
    startedAtRef.current = new Date().toISOString();
    setConfig((prev) => ({
      ...prev,
      mode,
      count: retryList.length,
      targetSecPerQuestion: targetSec,
      timeLimitSec: nextLimit,
      catPreset: 'custom',
    }));
    setSessionLabel(label);
    setSession(retryList);
    setCurrentIdx(0);
    setAnswers({});
    setFlagged({});
    setTimeSpentByQuestion({});
    setElapsedSec(0);
    setHideTimer(false);
    setNavFilter('all');
    setTimedOutLastSession(false);
    setShowAllOptionsBreakdown(false);
    setConfirmSubmit(false);
    setReviewFilter('all');
    setPhase('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ==================== SETUP PHASE ====================
  if (phase === 'setup') {
    const resumeCountdown = inProgress
      ? computeCountdownState(inProgress.config.timeLimitSec, inProgress.elapsedSec)
      : null;

    return (
      <div className="mx-auto max-w-[960px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6 sm:p-8 space-y-6">
          <div className="border-b border-[var(--border-hairline)] pb-5">
            <div className="text-xs font-medium text-[var(--ink-muted)] tabular-nums">
              Bank {bank.length} Soal Terverifikasi · 3 Subtes TIU · 21 Batch · {seenIds.length}/{bank.length} pernah dikerjakan
            </div>
            <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-[var(--ink)]">
              Latihan &amp; Simulasi CAT BKN TIU CPNS
            </h1>
            <p className="mt-1.5 text-sm text-[var(--ink-muted)] max-w-2xl">
              Pilih jenis subtes TIU (Logika Deduktif, Penalaran Induktif, Penalaran Analitis, atau gabungan), lalu atur Mode Belajar atau Simulasi CAT BKN 54 detik/soal.
            </p>
          </div>

          {/* Saved In-Progress Session Resume Banner */}
          {inProgress && inProgress.questionIds.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--accent)]/35 bg-[var(--accent-soft)] p-4">
              <div>
                <div className="text-sm font-bold text-[var(--ink)]">
                  Ada sesi pengerjaan yang belum selesai
                </div>
                <div className="mt-0.5 text-xs text-[var(--ink-muted)] tabular-nums">
                  {inProgress.config.mode === 'exam' ? 'Simulasi CAT BKN' : 'Mode Belajar'} ·{' '}
                  {Object.keys(inProgress.answers).length}/{inProgress.questionIds.length} soal terjawab ·{' '}
                  {resumeCountdown?.isCountdown
                    ? `Sisa ${formatTimer(resumeCountdown.remainingSec)}`
                    : `Waktu ${formatTimer(inProgress.elapsedSec)}`}
                  {inProgress.label ? ` · ${inProgress.label}` : ''}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={resumeSavedSession}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-btn)] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-btn-hover)] transition-colors cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Lanjutkan Sesi</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSaveInProgress(null)}
                  aria-label="Hapus sesi tersimpan"
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-3 py-2 text-xs font-semibold text-[var(--ink-muted)] hover:text-[var(--invalid)] cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Buang</span>
                </button>
              </div>
            </div>
          )}

          {/* Minimalist TIU Subtest Category Selector */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-xs font-semibold text-[var(--ink)]">
                Jenis Subtes TIU
              </span>
              <span className="text-xs text-[var(--ink-muted)]">
                {QUIZ_SUBTESTS.find((s) => s.id === activeSubtest)?.description}
              </span>
            </div>
            <div
              role="tablist"
              aria-label="Pilih jenis subtes TIU"
              className="grid grid-cols-2 gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-1 lg:grid-cols-4"
            >
              {QUIZ_SUBTESTS.map((sub) => {
                const isSelected = activeSubtest === sub.id;
                const countForSub = subtestCounts[sub.id];
                return (
                  <button
                    key={sub.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleChangeSubtest(sub.id)}
                    className={`flex items-center justify-between gap-2 rounded-lg px-3.5 py-2.5 text-left text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[var(--surface)] text-[var(--accent)] shadow-xs'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    <span>{sub.label}</span>
                    <span className="font-mono text-xs tabular-nums opacity-80">
                      {countForSub}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mode Selector Cards */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Pilih mode pengerjaan">
            <button
              type="button"
              role="radio"
              aria-checked={config.mode === 'study'}
              onClick={() =>
                setConfig((prev) => ({
                  ...prev,
                  mode: 'study',
                  timeLimitSec: 0,
                  catPreset: 'custom',
                }))
              }
              className={`rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                config.mode === 'study'
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                  : 'border-[var(--border-hairline)] bg-[var(--canvas)] hover:bg-[var(--surface-subtle)]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm font-bold text-[var(--ink)]">
                  Mode Belajar Terbimbing
                </span>
                <span className="text-xs font-semibold text-[var(--accent)]">
                  {config.mode === 'study' ? 'Dipilih' : 'Pilih'}
                </span>
              </div>
              <p className="mt-1 text-xs text-[var(--ink-muted)]">
                Pembahasan formal &amp; analisis jebakan langsung muncul setelah menjawab tiap soal, tetap mencatat durasi per soal.
              </p>
            </button>

            <button
              type="button"
              role="radio"
              aria-checked={config.mode === 'exam'}
              onClick={() =>
                setConfig((prev) => {
                  const target = prev.targetSecPerQuestion ?? BKN_TARGET_SEC_PER_QUESTION;
                  return {
                    ...prev,
                    mode: 'exam',
                    targetSecPerQuestion: target,
                    timeLimitSec: target > 0 ? Math.min(prev.count, effectiveMax) * target : 0,
                  };
                })
              }
              className={`rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                config.mode === 'exam'
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                  : 'border-[var(--border-hairline)] bg-[var(--canvas)] hover:bg-[var(--surface-subtle)]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm font-bold text-[var(--ink)]">
                  Simulasi CAT BKN Resmi
                </span>
                <span className="text-xs font-semibold text-[var(--accent)]">
                  {config.mode === 'exam' ? 'Dipilih' : 'Pilih'}
                </span>
              </div>
              <p className="mt-1 text-xs text-[var(--ink-muted)]">
                Timer mundur realistis, navigator lompat nomor + Ragu-ragu, skor skala TIU 0–175 (ambang batas 80), dan diagnostik waktu.
              </p>
            </button>
          </div>

          {/* 1-Click CAT BKN Presets when in Exam Mode */}
          {config.mode === 'exam' && (
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h2 className="font-display text-sm font-bold text-[var(--ink)]">
                    Paket Preset Simulasi CAT BKN
                  </h2>
                  <p className="text-xs text-[var(--ink-muted)]">
                    Skor +5 benar · 0 salah/kosong · Ambang batas TIU 80/175 · Auto-kumpul saat 00:00 · Pintasan A–E, ←/→, R
                  </p>
                </div>
                <span className="font-mono text-xs font-semibold text-[var(--accent)] tabular-nums">
                  {computedTimeLimitSec > 0
                    ? `Batas: ${formatTimer(computedTimeLimitSec)}`
                    : 'Tanpa Batas Waktu'}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {CAT_PRESETS.map((preset) => {
                  const presetEffectiveCount = Math.min(preset.count, subtestPool.length);
                  const presetEffectiveLimit =
                    presetEffectiveCount * preset.targetSecPerQuestion;
                  const isActive =
                    config.catPreset === preset.id &&
                    config.batch === 'all' &&
                    clampedCount === presetEffectiveCount &&
                    activeTargetSec === preset.targetSecPerQuestion;
                  const title =
                    presetEffectiveCount < preset.count
                      ? `Maraton ${presetEffectiveCount} Soal`
                      : preset.title;
                  const subtitle =
                    presetEffectiveCount < preset.count
                      ? `${formatTimer(presetEffectiveLimit)} · Seluruh soal ${
                          activeSubtest === 'analitis'
                            ? 'Analitis'
                            : activeSubtest === 'induktif'
                              ? 'Induktif'
                              : activeSubtest === 'deduktif'
                                ? 'Deduktif'
                                : 'subtes aktif'
                        }`
                      : preset.subtitle;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => applyCatPreset(preset.id)}
                      className={`rounded-lg border p-3.5 text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                          : 'border-[var(--border-hairline)] bg-[var(--surface)] hover:bg-[var(--surface-subtle)]'
                      }`}
                    >
                      <div className="text-sm font-bold text-[var(--ink)]">{title}</div>
                      <div className="mt-0.5 text-xs text-[var(--ink-muted)] tabular-nums">
                        {subtitle}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Pace / Time Budget Selector */}
              <div className="pt-1">
                <div className="mb-2 text-xs font-semibold text-[var(--ink)]">
                  Target Tempo &amp; Hitung Mundur
                </div>
                <div
                  role="group"
                  aria-label="Target tempo per soal"
                  className="grid grid-cols-2 gap-2 sm:grid-cols-4"
                >
                  {PACE_OPTIONS.map((opt) => {
                    const selected = activeTargetSec === opt.sec;
                    return (
                      <button
                        key={opt.sec}
                        type="button"
                        onClick={() =>
                          setConfig((prev) => ({
                            ...prev,
                            targetSecPerQuestion: opt.sec,
                            timeLimitSec: opt.sec > 0 ? clampedCount * opt.sec : 0,
                            catPreset: 'custom',
                          }))
                        }
                        aria-pressed={selected}
                        className={`rounded-lg border px-3 py-2 text-left transition-colors cursor-pointer ${
                          selected
                            ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                            : 'border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-subtle)]'
                        }`}
                      >
                        <div className="font-mono text-xs font-bold tabular-nums">{opt.label}</div>
                        <div className="mt-0.5 text-[11px] text-[var(--ink-muted)] leading-snug">
                          {opt.desc}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Batch & Question Count Controls */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="quiz-batch"
                className="block text-xs font-semibold text-[var(--ink)]"
              >
                Pilih Batch Materi
              </label>
              <select
                id="quiz-batch"
                value={config.batch}
                onChange={(e) => {
                  const nextBatch = e.target.value;
                  const nextMax = Math.max(
                    1,
                    filterQuestionsBySubtestAndBatch(bank, activeSubtest, nextBatch).length
                  );
                  setConfig((prev) => {
                    const nextCount = Math.min(prev.count, nextMax);
                    const target = prev.targetSecPerQuestion ?? BKN_TARGET_SEC_PER_QUESTION;
                    return {
                      ...prev,
                      batch: nextBatch,
                      count: nextCount,
                      catPreset: 'custom',
                      timeLimitSec: prev.mode === 'exam' && target > 0 ? nextCount * target : 0,
                    };
                  });
                }}
                className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3.5 py-2.5 text-sm text-[var(--ink)]"
              >
                {activeSubtest === 'all' && (
                  <>
                    <option value="all">
                      Semua Batch TIU ({subtestCounts.all} Soal)
                    </option>
                    <optgroup label={`Logika Deduktif & Silogisme (${subtestCounts.deduktif} Soal)`}>
                      {DEDUKTIF_BATCH_KEYS.map((key) => (
                        <option key={key} value={key}>
                          {BATCH_META[key]?.label ?? `Batch ${key}`}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label={`Penalaran Induktif (${subtestCounts.induktif} Soal)`}>
                      {INDUKTIF_BATCH_KEYS.map((key) => (
                        <option key={key} value={key}>
                          {BATCH_META[key]?.label ?? `Batch ${key}`}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label={`Penalaran Analitis (${subtestCounts.analitis} Soal)`}>
                      {ANALITIS_BATCH_KEYS.map((key) => (
                        <option key={key} value={key}>
                          {BATCH_META[key]?.label ?? `Batch ${key}`}
                        </option>
                      ))}
                    </optgroup>
                  </>
                )}
                {activeSubtest === 'deduktif' && (
                  <>
                    <option value="all">
                      Semua Batch Logika Deduktif ({subtestCounts.deduktif} Soal)
                    </option>
                    {DEDUKTIF_BATCH_KEYS.map((key) => (
                      <option key={key} value={key}>
                        {BATCH_META[key]?.label ?? `Batch ${key}`}
                      </option>
                    ))}
                  </>
                )}
                {activeSubtest === 'induktif' && (
                  <>
                    <option value="all">
                      Semua Batch Penalaran Induktif ({subtestCounts.induktif} Soal)
                    </option>
                    {INDUKTIF_BATCH_KEYS.map((key) => (
                      <option key={key} value={key}>
                        {BATCH_META[key]?.label ?? `Batch ${key}`}
                      </option>
                    ))}
                  </>
                )}
                {activeSubtest === 'analitis' && (
                  <>
                    <option value="all">
                      Semua Batch Penalaran Analitis ({subtestCounts.analitis} Soal)
                    </option>
                    {ANALITIS_BATCH_KEYS.map((key) => (
                      <option key={key} value={key}>
                        {BATCH_META[key]?.label ?? `Batch ${key}`}
                      </option>
                    ))}
                  </>
                )}
              </select>
              <p className="text-xs text-[var(--ink-muted)] tabular-nums">
                Tersedia {batchPool.length} soal ({unseenInBatch} belum pernah dikerjakan).
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="quiz-count"
                  className="text-xs font-semibold text-[var(--ink)]"
                >
                  Jumlah Soal (1–{effectiveMax})
                </label>
                <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                  {clampedCount} soal
                  {config.mode === 'exam' && computedTimeLimitSec > 0
                    ? ` · ${formatTimer(computedTimeLimitSec)}`
                    : ''}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <input
                  id="quiz-count"
                  type="number"
                  min={1}
                  max={effectiveMax}
                  step={1}
                  value={clampedCount}
                  onChange={(e) => {
                    const parsed = parseInt(e.target.value, 10);
                    const next = Number.isNaN(parsed)
                      ? 1
                      : Math.max(1, Math.min(effectiveMax, parsed));
                    setConfig((prev) => {
                      const target = prev.targetSecPerQuestion ?? BKN_TARGET_SEC_PER_QUESTION;
                      return {
                        ...prev,
                        count: next,
                        catPreset: 'custom',
                        timeLimitSec: prev.mode === 'exam' && target > 0 ? next * target : 0,
                      };
                    });
                  }}
                  className="w-20 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 font-mono text-sm font-semibold text-[var(--ink)] tabular-nums"
                />

                <div className="flex flex-wrap gap-1.5" role="group" aria-label="Preset jumlah soal">
                  {countPresets.map((preset) => {
                    const disabled = preset > effectiveMax;
                    const isSelected = clampedCount === preset && !disabled;
                    return (
                      <button
                        key={preset}
                        type="button"
                        disabled={disabled}
                        onClick={() =>
                          setConfig((prev) => {
                            const target = prev.targetSecPerQuestion ?? BKN_TARGET_SEC_PER_QUESTION;
                            return {
                              ...prev,
                              count: preset,
                              catPreset: 'custom',
                              timeLimitSec: prev.mode === 'exam' && target > 0 ? preset * target : 0,
                            };
                          })
                        }
                        className={`rounded-lg border px-2.5 py-2 font-mono text-xs font-semibold transition-colors tabular-nums ${
                          disabled
                            ? 'cursor-not-allowed border-[var(--border-hairline)] bg-[var(--surface-subtle)]/50 text-[var(--ink-muted)] opacity-40'
                            : isSelected
                              ? 'cursor-pointer border-[var(--accent)] bg-[var(--accent)] text-white'
                              : 'cursor-pointer border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-subtle)]'
                        }`}
                      >
                        {preset}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Randomization Panel */}
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4 sm:p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--ink)]">
                <Shuffle className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>Pengaturan Pengacakan Soal</span>
              </div>
              {seenIds.length > 0 && (
                <button
                  type="button"
                  onClick={onResetSeen}
                  className="text-xs font-semibold text-[var(--accent)] hover:underline cursor-pointer"
                >
                  Reset riwayat ({seenIds.length} soal)
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <label className="flex items-start gap-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] p-3 text-xs cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.shuffleQuestions}
                  onChange={(e) =>
                    setConfig((prev) => ({ ...prev, shuffleQuestions: e.target.checked }))
                  }
                  className="mt-0.5 h-4 w-4 accent-[var(--accent)] cursor-pointer"
                />
                <span>
                  <strong className="block text-[var(--ink)]">Acak urutan soal</strong>
                  <span className="text-[var(--ink-muted)]">
                    Urutan acak baru setiap sesi.
                  </span>
                </span>
              </label>

              <label className="flex items-start gap-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] p-3 text-xs cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.shuffleOptions}
                  onChange={(e) =>
                    setConfig((prev) => ({ ...prev, shuffleOptions: e.target.checked }))
                  }
                  className="mt-0.5 h-4 w-4 accent-[var(--accent)] cursor-pointer"
                />
                <span>
                  <strong className="block text-[var(--ink)]">Acak pilihan A–E</strong>
                  <span className="text-[var(--ink-muted)]">
                    Mencegah hafalan posisi huruf.
                  </span>
                </span>
              </label>

              <label className="flex items-start gap-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] p-3 text-xs cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.prioritizeUnseen}
                  onChange={(e) =>
                    setConfig((prev) => ({ ...prev, prioritizeUnseen: e.target.checked }))
                  }
                  className="mt-0.5 h-4 w-4 accent-[var(--accent)] cursor-pointer"
                />
                <span>
                  <strong className="block text-[var(--ink)]">Utamakan soal baru</strong>
                  <span className="text-[var(--ink-muted)]">
                    Prioritaskan soal yang belum diuji.
                  </span>
                </span>
              </label>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => launchSession()}
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-btn)] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-btn-hover)] transition-colors cursor-pointer"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>
                {config.mode === 'exam'
                  ? `Mulai Simulasi CAT (${clampedCount} Soal${computedTimeLimitSec > 0 ? ` · ${formatTimer(computedTimeLimitSec)}` : ''})`
                  : `Mulai Latihan (${clampedCount} Soal${config.shuffleQuestions ? ' Acak' : ''})`}
              </span>
            </button>

            <span className="text-xs text-[var(--ink-muted)]">
              {config.mode === 'exam'
                ? 'Durasi per soal & tanda Ragu-ragu direkam otomatis'
                : 'Soal & pilihan A–E diacak otomatis'}
            </span>
          </div>
        </div>
      </div>
    );
  }

  // ==================== ACTIVE PHASE ====================
  if (phase === 'active') {
    const q = session[currentIdx];
    if (!q) return null;

    const total = session.length;
    const selectedIdx = answers[q.id];
    const hasAnswered = selectedIdx !== undefined;
    const chosenOption = hasAnswered ? q.presentedOptions[selectedIdx] : null;
    const answeredCount = Object.keys(answers).length;
    const unansweredCount = total - answeredCount;
    const flaggedCount = session.filter((item) => flagged[item.id]).length;
    const isStudy = config.mode === 'study';
    const progressPct = isStudy
      ? Math.round(((currentIdx + (hasAnswered ? 1 : 0)) / total) * 100)
      : Math.round((answeredCount / total) * 100);
    const modTarget = findModuleById(modules, q.moduleIdx);

    const countdown = computeCountdownState(
      isStudy ? 0 : config.timeLimitSec,
      elapsedSec
    );
    const currentQuestionSec = timeSpentByQuestion[q.id] ?? 0;
    const paceTarget =
      config.targetSecPerQuestion && config.targetSecPerQuestion > 0
        ? config.targetSecPerQuestion
        : BKN_TARGET_SEC_PER_QUESTION;
    const isOverPaceOnCurrent = !isStudy && currentQuestionSec > paceTarget;
    const nextAttentionIdx = findNextAttentionIndex(session, currentIdx, answers, flagged);

    const timerToneClass =
      countdown.urgency === 'critical' || countdown.urgency === 'expired'
        ? 'text-[var(--invalid)]'
        : countdown.urgency === 'warn'
          ? 'text-[var(--warn)]'
          : 'text-[var(--accent)]';

    const navIndices = session
      .map((item, idx) => ({ item, idx }))
      .filter(({ item }) => {
        if (navFilter === 'unanswered') return answers[item.id] === undefined;
        if (navFilter === 'flagged') return Boolean(flagged[item.id]);
        return true;
      });

    return (
      <div className="mx-auto max-w-[1240px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div
          className={`grid grid-cols-1 gap-6 items-start ${
            !isStudy ? 'lg:grid-cols-[minmax(0,1fr)_300px]' : 'max-w-[840px] mx-auto'
          }`}
        >
          {/* Main Question Stage */}
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-8">
            {/* Session Meta & Timer Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border-hairline)]">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[var(--ink-muted)] tabular-nums">
                <strong className="font-display text-sm font-bold text-[var(--ink)]">
                  Soal {currentIdx + 1} / {total}
                </strong>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[var(--ink)]">
                  {getSubtestLabel(getQuestionSubtest(q))}
                </span>
                <span aria-hidden="true">·</span>
                <span>Batch {q.batch}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{q.id}</span>
                {!hideTimer && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span
                      className={`font-mono ${isOverPaceOnCurrent ? 'font-semibold text-[var(--warn)]' : ''}`}
                    >
                      Soal ini: {currentQuestionSec} dtk
                    </span>
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Countdown / Elapsed Display */}
                <span
                  data-testid="cat-timer-display"
                  className={`inline-flex items-center gap-1.5 font-mono text-xs font-semibold tabular-nums ${timerToneClass}`}
                >
                  {countdown.isCountdown ? (
                    <Timer className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {hideTimer
                      ? countdown.urgency === 'critical'
                        ? 'Waktu menipis'
                        : countdown.urgency === 'warn'
                          ? 'Sisa <=25%'
                          : 'Timer disembunyikan'
                      : countdown.isCountdown
                        ? `Sisa ${formatTimer(countdown.remainingSec)}`
                        : formatTimer(elapsedSec)}
                  </span>
                </span>

                {!isStudy && (
                  <button
                    type="button"
                    onClick={() => setHideTimer((prev) => !prev)}
                    aria-pressed={hideTimer}
                    title={hideTimer ? 'Tampilkan kembali angka timer' : 'Sembunyikan angka timer agar lebih tenang (tetap berjalan)'}
                    className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-2.5 py-1.5 text-xs font-semibold text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer"
                  >
                    {hideTimer ? (
                      <>
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Tampilkan Timer</span>
                      </>
                    ) : (
                      <>
                        <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Sembunyikan</span>
                      </>
                    )}
                  </button>
                )}

                {isStudy && (
                  <button
                    type="button"
                    onClick={() => launchSession()}
                    title="Buat paket soal baru yang diacak ulang"
                    className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-2.5 py-1.5 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer"
                  >
                    <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Acak Ulang</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setPhase('setup')}
                  className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-semibold text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer"
                >
                  Keluar
                </button>
              </div>
            </div>

            {/* Calm Urgency / Pace Advisory Banner (Dual-Coded, Non-Flashing) */}
            {!isStudy && (countdown.urgency === 'critical' || isOverPaceOnCurrent) && (
              <div
                role="status"
                className={`mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3.5 py-2 text-xs ${
                  countdown.urgency === 'critical'
                    ? 'border-[var(--invalid)]/35 bg-[var(--invalid-soft)] text-[var(--invalid)]'
                    : 'border-[var(--warn)]/35 bg-[var(--warn-soft)] text-[var(--warn)]'
                }`}
              >
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {countdown.urgency === 'critical'
                      ? `Perhatian: sisa waktu tinggal ${formatTimer(countdown.remainingSec)}. Pastikan semua soal terisi.`
                      : `Sudah ${currentQuestionSec} dtk di soal ini (target ${paceTarget} dtk). Pertimbangkan tandai Ragu & lanjut dulu.`}
                  </span>
                </span>
              </div>
            )}

            {/* Progress Bar */}
            <div className="mt-4 mb-6 h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]">
              <div
                className="h-full rounded-full bg-[var(--accent)] transition-[width] duration-200"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            {/* Premise Box */}
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4 sm:p-5 text-[0.98rem] text-[var(--ink)]">
              <div className="mb-1.5 text-xs font-semibold text-[var(--ink-muted)]">
                {getQuestionSubtest(q) === 'analitis'
                  ? 'Kondisi & Aturan Soal'
                  : getQuestionSubtest(q) === 'induktif'
                    ? 'Bacaan & Argumen'
                    : 'Premis'}
              </div>
              <StructuredQuestionText text={q.premise} />
            </div>

            {/* Stem */}
            <h2 className="mt-5 mb-4 font-display text-base font-bold text-[var(--ink)] sm:text-[1.05rem]">
              {q.stem}
            </h2>

            {/* Options A–E */}
            <div className="space-y-2.5" role="radiogroup" aria-label="Pilihan jawaban">
              {q.presentedOptions.map((opt, oIdx) => {
                const isSelected = selectedIdx === oIdx;
                let stateClass =
                  'border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]/50';
                let letterClass = 'bg-[var(--surface-subtle)] text-[var(--ink)]';

                if (isStudy && hasAnswered) {
                  if (opt.isCorrect) {
                    stateClass =
                      'border-[var(--valid)] bg-[var(--valid-soft)] text-[var(--ink)]';
                    letterClass = 'bg-[var(--valid)] text-white';
                  } else if (isSelected) {
                    stateClass =
                      'border-[var(--invalid)] bg-[var(--invalid-soft)] text-[var(--ink)]';
                    letterClass = 'bg-[var(--invalid)] text-white';
                  } else {
                    stateClass =
                      'border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--ink-muted)] opacity-75';
                  }
                } else if (isSelected) {
                  stateClass =
                    'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--ink)]';
                  letterClass = 'bg-[var(--accent)] text-white';
                }

                return (
                  <button
                    key={oIdx}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    disabled={isStudy && hasAnswered}
                    onClick={() => handleSelectOption(oIdx)}
                    className={`flex min-h-[48px] w-full items-start gap-3.5 rounded-xl border p-3.5 sm:p-4 text-left text-sm leading-relaxed transition-colors ${
                      isStudy && hasAnswered ? 'cursor-default' : 'cursor-pointer'
                    } ${stateClass}`}
                  >
                    <span
                      className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold ${letterClass}`}
                    >
                      {LETTERS[oIdx]}
                    </span>
                    <span className="flex-1">{opt.text}</span>
                    {isStudy && hasAnswered && opt.isCorrect && (
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[var(--valid)]"
                        aria-label="Jawaban benar"
                      />
                    )}
                    {isStudy && hasAnswered && isSelected && !opt.isCorrect && (
                      <XCircle
                        className="mt-0.5 h-5 w-5 shrink-0 text-[var(--invalid)]"
                        aria-label="Pilihan salah"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Study Mode Instant Explanation */}
            {isStudy && hasAnswered && chosenOption && (
              <div className="mt-6 rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-5 space-y-3.5 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
                  <span
                    className={`inline-flex items-center gap-1.5 font-semibold ${
                      chosenOption.isCorrect
                        ? 'text-[var(--valid)]'
                        : 'text-[var(--invalid)]'
                    }`}
                  >
                    {chosenOption.isCorrect ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        <span>Jawaban Tepat</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Belum Tepat</span>
                      </>
                    )}
                  </span>
                  <span className="text-xs text-[var(--ink-muted)] tabular-nums">
                    Pola: <strong className="text-[var(--ink)]">{q.scheme}</strong> · {currentQuestionSec} dtk
                  </span>
                </div>

                <div>
                  <div className="text-xs font-semibold text-[var(--ink-muted)] mb-1">
                    {getQuestionSubtest(q) === 'analitis'
                      ? 'Langkah Analisis'
                      : getQuestionSubtest(q) === 'induktif'
                        ? 'Analisis Penalaran'
                        : 'Bukti Formal'}
                  </div>
                  <StructuredQuestionText text={q.proof} className="text-[var(--ink)]" />
                </div>

                {!chosenOption.isCorrect && chosenOption.reason && (
                  <div className="rounded-lg border border-[var(--invalid)]/25 bg-[var(--invalid-soft)] p-3 text-xs sm:text-sm text-[var(--ink)]">
                    <strong className="text-[var(--invalid)]">
                      Alasan pilihanmu ({LETTERS[selectedIdx]}) gugur:{' '}
                    </strong>
                    {chosenOption.reason}
                  </div>
                )}

                <div>
                  <button
                    type="button"
                    onClick={() => setShowAllOptionsBreakdown((prev) => !prev)}
                    className="text-xs font-semibold text-[var(--accent)] hover:underline cursor-pointer"
                  >
                    {showAllOptionsBreakdown
                      ? 'Sembunyikan analisis semua opsi (A–E)'
                      : 'Lihat analisis semua opsi (A–E)'}
                  </button>

                  {showAllOptionsBreakdown && (
                    <ul className="mt-2.5 space-y-1.5 border-t border-[var(--border-hairline)] pt-2.5 text-xs text-[var(--ink-muted)]">
                      {q.presentedOptions.map((opt, idx) => (
                        <li key={idx} className="leading-relaxed">
                          <strong
                            className={`font-mono mr-1.5 ${
                              opt.isCorrect ? 'text-[var(--valid)]' : 'text-[var(--ink)]'
                            }`}
                          >
                            {LETTERS[idx]} ({opt.isCorrect ? 'Sah' : 'Gugur'}):
                          </strong>
                          <span>{opt.reason}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => onOpenModule(q.moduleIdx)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-3.5 py-2 text-xs font-semibold text-[var(--accent)] hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Pelajari Materi Terkait ({modTarget.shortTitle})</span>
                  </button>
                </div>
              </div>
            )}

            {/* Footer Controls */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-5">
              {!isStudy ? (
                <>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={currentIdx === 0}
                      onClick={handlePrev}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-3.5 py-2 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--surface-subtle)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      <span>Sebelumnya</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleToggleFlag(q.id)}
                      aria-pressed={Boolean(flagged[q.id])}
                      className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                        flagged[q.id]
                          ? 'border-[var(--warn)] bg-[var(--warn-soft)] text-[var(--warn)]'
                          : 'border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <Flag className="h-4 w-4" aria-hidden="true" />
                      <span>{flagged[q.id] ? 'Ditandai Ragu' : 'Ragu-ragu'}</span>
                    </button>
                  </div>

                  {currentIdx + 1 < total ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[var(--accent-btn)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--accent-btn-hover)] transition-colors cursor-pointer"
                    >
                      <span>Simpan &amp; Lanjut</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        unansweredCount > 0 || flaggedCount > 0
                          ? setConfirmSubmit(true)
                          : finishSession()
                      }
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[var(--valid)] px-4 py-2 text-sm font-semibold text-white hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>Selesai &amp; Nilai</span>
                    </button>
                  )}
                </>
              ) : (
                <div className="flex w-full justify-end">
                  {hasAnswered && (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-btn)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-btn-hover)] transition-colors cursor-pointer"
                    >
                      <span>
                        {currentIdx + 1 < total ? 'Soal Berikutnya' : 'Lihat Skor Akhir'}
                      </span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              )}
            </div>

            {!isStudy && (
              <div className="mt-3 text-[11px] text-[var(--ink-muted)]">
                Pintasan keyboard: A–E pilih jawaban · ← / → pindah nomor · R tandai Ragu-ragu
              </div>
            )}

            {/* Inline Exam Submission Confirmation */}
            {!isStudy && confirmSubmit && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--warn)]/40 bg-[var(--warn-soft)] p-4 text-sm">
                <span className="text-[var(--ink)]">
                  Masih ada <strong>{unansweredCount}</strong> soal belum dijawab
                  {flaggedCount > 0 ? ` dan ${flaggedCount} soal ditandai ragu-ragu` : ''}. Tetap kumpulkan sekarang?
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmSubmit(false)}
                    className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--ink)] cursor-pointer"
                  >
                    Periksa Lagi
                  </button>
                  <button
                    type="button"
                    onClick={() => finishSession()}
                    className="rounded-lg bg-[var(--accent-btn)] px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
                  >
                    Ya, Selesaikan Ujian
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Exam CAT Question Navigator Deck */}
          {!isStudy && (
            <aside className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 lg:sticky lg:top-20 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-sm font-bold text-[var(--ink)]">
                  Navigator CAT BKN
                </h3>
                <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                  Target {paceTarget} dtk
                </span>
              </div>

              {/* 3-Metric Compact Status Strip */}
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] py-2 px-1">
                  <div className="font-mono text-base font-bold text-[var(--valid)] tabular-nums">
                    {answeredCount}
                  </div>
                  <div className="text-[11px] text-[var(--ink-muted)]">Terjawab</div>
                </div>
                <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] py-2 px-1">
                  <div className="font-mono text-base font-bold text-[var(--warn)] tabular-nums">
                    {flaggedCount}
                  </div>
                  <div className="text-[11px] text-[var(--ink-muted)]">Ragu</div>
                </div>
                <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] py-2 px-1">
                  <div className="font-mono text-base font-bold text-[var(--ink)] tabular-nums">
                    {unansweredCount}
                  </div>
                  <div className="text-[11px] text-[var(--ink-muted)]">Kosong</div>
                </div>
              </div>

              {/* Quick Filter Tabs */}
              <div
                role="group"
                aria-label="Filter nomor navigator CAT"
                className="grid grid-cols-3 gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-0.5"
              >
                {(
                  [
                    { id: 'all', label: 'Semua' },
                    { id: 'unanswered', label: 'Kosong' },
                    { id: 'flagged', label: 'Ragu' },
                  ] as { id: NavFilter; label: string }[]
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setNavFilter(f.id)}
                    aria-pressed={navFilter === f.id}
                    className={`rounded-md py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      navFilter === f.id
                        ? 'bg-[var(--surface)] text-[var(--accent)] shadow-xs'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* Number Grid */}
              {navIndices.length === 0 ? (
                <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] p-3 text-center text-xs text-[var(--ink-muted)]">
                  Tidak ada soal pada filter ini.
                </div>
              ) : (
                <div className="grid grid-cols-5 gap-1.5 max-h-[260px] overflow-y-auto p-1">
                  {navIndices.map(({ item, idx }) => {
                    const isCurrent = idx === currentIdx;
                    const isAnswered = answers[item.id] !== undefined;
                    const isFlagged = Boolean(flagged[item.id]);
                    const spent = timeSpentByQuestion[item.id] ?? 0;

                    let btnTone =
                      'border-[var(--border-hairline)] bg-[var(--canvas)] text-[var(--ink-muted)]';
                    if (isFlagged) {
                      btnTone =
                        'border-[var(--warn)] bg-[var(--warn-soft)] text-[var(--warn)]';
                    } else if (isAnswered) {
                      btnTone =
                        'border-[var(--valid)]/50 bg-[var(--valid-soft)] text-[var(--valid)]';
                    }

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setCurrentIdx(idx);
                          setConfirmSubmit(false);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        aria-label={`Nomor ${idx + 1}${isAnswered ? ', terjawab' : ', belum dijawab'}${isFlagged ? ', ragu-ragu' : ''}${spent > 0 ? `, ${spent} detik` : ''}`}
                        className={`relative h-9 rounded-lg border font-mono text-xs font-semibold transition-all cursor-pointer tabular-nums ${btnTone} ${
                          isCurrent ? 'ring-2 ring-[var(--accent)] ring-offset-1' : ''
                        }`}
                      >
                        {idx + 1}
                        {isFlagged && (
                          <span
                            aria-hidden="true"
                            className="absolute right-0.5 top-0.5 text-[9px] leading-none"
                          >
                            ⚑
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Jump to Next Unanswered / Flagged */}
              {nextAttentionIdx !== null && (
                <button
                  type="button"
                  onClick={() => {
                    setCurrentIdx(nextAttentionIdx);
                    setConfirmSubmit(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer"
                >
                  <Compass className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>Lompat ke Kosong / Ragu (#{nextAttentionIdx + 1})</span>
                </button>
              )}

              <button
                type="button"
                onClick={() =>
                  unansweredCount > 0 || flaggedCount > 0
                    ? setConfirmSubmit(true)
                    : finishSession()
                }
                className="w-full rounded-lg bg-[var(--valid)] px-4 py-2.5 text-xs font-semibold text-white hover:opacity-90 transition-opacity cursor-pointer"
              >
                Selesai &amp; Lihat Nilai CAT
              </button>
            </aside>
          )}
        </div>
      </div>
    );
  }

  // ==================== SUMMARY PHASE ====================
  const sessionTargetSec =
    config.targetSecPerQuestion && config.targetSecPerQuestion > 0
      ? config.targetSecPerQuestion
      : BKN_TARGET_SEC_PER_QUESTION;

  const evaluated = session.map((q) => {
    const chosenIdx = answers[q.id];
    const chosenOpt = chosenIdx !== undefined ? q.presentedOptions[chosenIdx] : null;
    const correctOpt = q.presentedOptions.find((o) => o.isCorrect) ?? q.options[0];
    const isCorrect = Boolean(chosenOpt?.isCorrect);
    const timeSpentSec = Math.max(0, Math.round(timeSpentByQuestion[q.id] ?? 0));
    const wasFlagged = Boolean(flagged[q.id]);
    const quadrant = classifySpeedQuadrant(isCorrect, timeSpentSec, sessionTargetSec);
    return { q, chosenIdx, chosenOpt, correctOpt, isCorrect, timeSpentSec, wasFlagged, quadrant };
  });

  const summaryItems: QuizSessionItem[] = evaluated.map((e) => ({
    questionId: e.q.id,
    batch: e.q.batch,
    scheme: e.q.scheme,
    moduleIdx: e.q.moduleIdx,
    isCorrect: e.isCorrect,
    unanswered: !e.chosenOpt,
    chosenText: e.chosenOpt?.text ?? '',
    chosenReason: e.chosenOpt?.reason ?? '',
    correctText: e.correctOpt.text,
    timeSpentSec: e.timeSpentSec,
    wasFlagged: e.wasFlagged,
  }));

  const totalCount = evaluated.length;
  const correctCount = evaluated.filter((e) => e.isCorrect).length;
  const wrongItems = evaluated.filter((e) => !e.isCorrect);
  const slowItems = evaluated.filter((e) => e.timeSpentSec > sessionTargetSec);
  const accuracyPct = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
  const bkn = computeBknScores(correctCount, totalCount);
  const speedSummary = computeSessionSpeedSummary(summaryItems, elapsedSec, sessionTargetSec);
  const metPersonalTarget = bkn.projectedTiuScore >= targetScore;

  const filteredReview =
    reviewFilter === 'wrong'
      ? wrongItems
      : reviewFilter === 'slow'
        ? slowItems
        : reviewFilter === 'correct'
          ? evaluated.filter((e) => e.isCorrect)
          : evaluated;

  const slowestQuestionsForDrill = speedSummary.slowestItems
    .filter((s) => s.timeSpentSec > sessionTargetSec || !s.isCorrect)
    .map((s) => bankById.get(s.questionId))
    .filter((q): q is QuizQuestion => Boolean(q));

  return (
    <div className="mx-auto max-w-[960px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6 sm:p-8 space-y-6">
        <div className="border-b border-[var(--border-hairline)] pb-5">
          <div className="text-xs font-medium text-[var(--ink-muted)] tabular-nums">
            Hasil Evaluasi Sesi · {config.mode === 'exam' ? 'Simulasi CAT BKN' : 'Mode Belajar'} · Target {sessionTargetSec} dtk/soal
          </div>
          <h1 className="mt-1 font-display text-2xl font-bold text-[var(--ink)]">
            Ringkasan Performa &amp; Analisis Waktu CAT
          </h1>
        </div>

        {timedOutLastSession && (
          <div
            role="status"
            className="flex items-center gap-2 rounded-xl border border-[var(--warn)]/40 bg-[var(--warn-soft)] px-4 py-3 text-xs sm:text-sm font-semibold text-[var(--warn)]"
          >
            <Timer className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              Waktu Simulasi CAT Habis (00:00) — Seluruh jawaban Anda telah dikumpulkan dan dinilai secara otomatis.
            </span>
          </div>
        )}

        {/* KPI Strip with Official BKN TIU Projection */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4">
            <div className="text-xs text-[var(--ink-muted)]">Proyeksi Skor TIU BKN</div>
            <div
              className={`mt-1 font-mono text-2xl font-bold tabular-nums ${
                bkn.passedOfficialGrade ? 'text-[var(--valid)]' : 'text-[var(--invalid)]'
              }`}
            >
              {bkn.projectedTiuScore}/{BKN_TIU_MAX_SCORE}
            </div>
            <div className="mt-0.5 text-xs text-[var(--ink-muted)] tabular-nums">
              {bkn.passedOfficialGrade
                ? `Lulus PG ${BKN_TIU_PASSING_GRADE}`
                : `Di bawah PG ${BKN_TIU_PASSING_GRADE}`}{' '}
              · {metPersonalTarget ? `Capai target ${targetScore}` : `Target ${targetScore}`}
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4">
            <div className="text-xs text-[var(--ink-muted)]">Skor Sesi &amp; Akurasi</div>
            <div className="mt-1 font-mono text-2xl font-bold text-[var(--accent)] tabular-nums">
              {accuracyPct}%
            </div>
            <div className="mt-0.5 text-xs text-[var(--ink-muted)] tabular-nums">
              {correctCount}/{totalCount} benar · +{bkn.bknScore} poin
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4">
            <div className="text-xs text-[var(--ink-muted)]">Rata-rata / Soal</div>
            <div
              className={`mt-1 font-mono text-2xl font-bold tabular-nums ${
                speedSummary.avgSecPerQuestion <= sessionTargetSec
                  ? 'text-[var(--valid)]'
                  : 'text-[var(--warn)]'
              }`}
            >
              {speedSummary.avgSecPerQuestion} dtk
            </div>
            <div className="mt-0.5 text-xs text-[var(--ink-muted)] tabular-nums">
              Total {formatTimer(elapsedSec)} · Target {sessionTargetSec} dtk
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4">
            <div className="text-xs text-[var(--ink-muted)]">Soal Ragu-ragu</div>
            <div className="mt-1 font-mono text-2xl font-bold text-[var(--ink)] tabular-nums">
              {speedSummary.flaggedTotal}
            </div>
            <div className="mt-0.5 text-xs text-[var(--ink-muted)] tabular-nums">
              {speedSummary.flaggedTotal > 0
                ? `${speedSummary.flaggedCorrect} benar (${speedSummary.flaggedAccuracyPct}%)`
                : 'Tidak ada soal ragu'}
            </div>
          </div>
        </div>

        {/* 4-Quadrant Speed vs Accuracy Diagnostics */}
        <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Gauge className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              <h2 className="font-display text-sm font-bold text-[var(--ink)]">
                Kuadran Kecepatan vs Akurasi (Patokan {sessionTargetSec} dtk/soal)
              </h2>
            </div>
            {speedSummary.avgSecCorrect !== null && speedSummary.avgSecWrong !== null && (
              <span className="text-xs text-[var(--ink-muted)] tabular-nums">
                Benar: {speedSummary.avgSecCorrect} dtk · Salah: {speedSummary.avgSecWrong} dtk
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-lg border border-[var(--valid)]/35 bg-[var(--valid-soft)] p-3">
              <div className="text-xs font-semibold text-[var(--valid)]">Cepat &amp; Tepat</div>
              <div className="mt-1 font-mono text-xl font-bold text-[var(--ink)] tabular-nums">
                {speedSummary.quadrants.fast_correct}
              </div>
              <div className="text-[11px] text-[var(--ink-muted)]">Ideal ritme CAT</div>
            </div>

            <div className="rounded-lg border border-[var(--warn)]/35 bg-[var(--warn-soft)] p-3">
              <div className="text-xs font-semibold text-[var(--warn)]">Tepat tapi Lambat</div>
              <div className="mt-1 font-mono text-xl font-bold text-[var(--ink)] tabular-nums">
                {speedSummary.quadrants.slow_correct}
              </div>
              <div className="text-[11px] text-[var(--ink-muted)]">Perlu latih refleks</div>
            </div>

            <div className="rounded-lg border border-[var(--accent)]/35 bg-[var(--accent-soft)] p-3">
              <div className="text-xs font-semibold text-[var(--accent)]">Cepat tapi Salah</div>
              <div className="mt-1 font-mono text-xl font-bold text-[var(--ink)] tabular-nums">
                {speedSummary.quadrants.fast_wrong}
              </div>
              <div className="text-[11px] text-[var(--ink-muted)]">Terburu-buru / jebakan</div>
            </div>

            <div className="rounded-lg border border-[var(--invalid)]/35 bg-[var(--invalid-soft)] p-3">
              <div className="text-xs font-semibold text-[var(--invalid)]">Lambat &amp; Salah</div>
              <div className="mt-1 font-mono text-xl font-bold text-[var(--ink)] tabular-nums">
                {speedSummary.quadrants.slow_wrong}
              </div>
              <div className="text-[11px] text-[var(--ink-muted)]">Kebocoran waktu ganda</div>
            </div>
          </div>

          {/* Top Time-Sink Questions in This Session */}
          {speedSummary.slowestItems.length > 0 && (
            <div className="border-t border-[var(--border-hairline)] pt-3.5">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[var(--ink)]">
                  Soal Penyita Waktu Terlama di Sesi Ini
                </span>
                {slowestQuestionsForDrill.length > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      handleRetryCustomQuestions(
                        slowestQuestionsForDrill,
                        `Latih Kecepatan ${slowestQuestionsForDrill.length} Soal Terlambat`,
                        'exam'
                      )
                    }
                    className="text-xs font-semibold text-[var(--accent)] hover:underline cursor-pointer"
                  >
                    Latih kecepatan {slowestQuestionsForDrill.length} soal ini (54 dtk/soal) →
                  </button>
                )}
              </div>
              <div className="divide-y divide-[var(--border-hairline)]">
                {speedSummary.slowestItems.map((item) => (
                  <div
                    key={item.questionId}
                    className="flex flex-wrap items-center justify-between gap-2 py-2 text-xs tabular-nums"
                  >
                    <span className="text-[var(--ink)]">
                      <strong className="font-mono">{item.questionId}</strong> · Batch {item.batch} · {item.scheme}
                      {item.wasFlagged ? ' · Ragu' : ''}
                    </span>
                    <span className="font-mono font-semibold">
                      <span
                        className={
                          item.timeSpentSec > sessionTargetSec
                            ? 'text-[var(--warn)]'
                            : 'text-[var(--ink)]'
                        }
                      >
                        {item.timeSpentSec} dtk
                      </span>{' '}
                      ·{' '}
                      <span
                        className={
                          item.isCorrect ? 'text-[var(--valid)]' : 'text-[var(--invalid)]'
                        }
                      >
                        {quadrantLabelId(item.quadrant)}
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Action Row */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => launchSession()}
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-btn)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-btn-hover)] transition-colors cursor-pointer"
          >
            <Shuffle className="h-4 w-4" aria-hidden="true" />
            <span>Mulai Paket Acak Baru</span>
          </button>

          {wrongItems.length > 0 && (
            <button
              type="button"
              onClick={() =>
                handleRetryCustomQuestions(
                  wrongItems.map((w) => w.q),
                  `Ulang ${wrongItems.length} Soal Salah`,
                  'study'
                )
              }
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-4 py-2.5 text-sm font-semibold text-[var(--accent)] hover:opacity-90 transition-opacity cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Latih Ulang {wrongItems.length} Soal Salah</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenHistory}
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-4 py-2.5 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer"
          >
            <History className="h-4 w-4" aria-hidden="true" />
            <span>Analisis Kecepatan &amp; Ekspor</span>
          </button>

          <button
            type="button"
            onClick={() => setPhase('setup')}
            className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer"
          >
            Atur Ulang Paket
          </button>
        </div>

        {/* Review Filter Tabs */}
        <div className="border-t border-[var(--border-hairline)] pt-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-base font-bold text-[var(--ink)]">
              Pembahasan &amp; Durasi per Soal
            </h2>
            <div
              role="group"
              aria-label="Filter pembahasan soal"
              className="inline-flex flex-wrap rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-0.5"
            >
              {(
                [
                  { id: 'all', label: `Semua (${totalCount})` },
                  { id: 'wrong', label: `Salah (${wrongItems.length})` },
                  { id: 'slow', label: `Lambat >${sessionTargetSec}d (${slowItems.length})` },
                  { id: 'correct', label: `Benar (${correctCount})` },
                ] as { id: ReviewFilter; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setReviewFilter(tab.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer tabular-nums ${
                    reviewFilter === tab.id
                      ? 'bg-[var(--surface)] text-[var(--accent)] shadow-xs'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {filteredReview.length === 0 ? (
            <div className="rounded-xl border border-[var(--valid)]/30 bg-[var(--valid-soft)] p-5 text-sm text-[var(--ink)]">
              Tidak ada soal pada kategori filter ini.
            </div>
          ) : (
            <div className="space-y-4">
              {filteredReview.map(
                ({ q, chosenOpt, correctOpt, isCorrect, timeSpentSec, wasFlagged, quadrant }) => {
                  const modTarget = findModuleById(modules, q.moduleIdx);
                  return (
                    <article
                      key={q.id}
                      className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4 sm:p-5 space-y-3 text-sm"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs tabular-nums">
                        <span className="text-[var(--ink-muted)]">
                          <strong className="font-mono text-[var(--ink)]">{q.id}</strong> ·{' '}
                          {getSubtestLabel(getQuestionSubtest(q))} · Batch {q.batch} · {q.scheme} ·{' '}
                          <span
                            className={`font-mono font-semibold ${
                              timeSpentSec > sessionTargetSec
                                ? 'text-[var(--warn)]'
                                : 'text-[var(--ink)]'
                            }`}
                          >
                            {timeSpentSec} dtk
                          </span>{' '}
                          ({quadrantLabelId(quadrant)})
                          {wasFlagged ? ' · Ditandai Ragu' : ''}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 font-semibold ${
                            isCorrect ? 'text-[var(--valid)]' : 'text-[var(--invalid)]'
                          }`}
                        >
                          {isCorrect ? (
                            <>
                              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Benar</span>
                            </>
                          ) : (
                            <>
                              <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{chosenOpt ? 'Salah' : 'Tidak Dijawab'}</span>
                            </>
                          )}
                        </span>
                      </div>

                      <StructuredQuestionText text={q.premise} className="text-[var(--ink)]" />

                      {!isCorrect && chosenOpt && (
                        <div className="rounded-lg border border-[var(--invalid)]/25 bg-[var(--invalid-soft)] p-3 text-xs leading-relaxed text-[var(--ink)]">
                          <strong className="text-[var(--invalid)]">Jawabanmu: </strong>
                          {chosenOpt.text}
                          {chosenOpt.reason && (
                            <div className="mt-1 text-[var(--ink-muted)]">
                              Alasan gugur: {chosenOpt.reason}
                            </div>
                          )}
                        </div>
                      )}

                      <div className="rounded-lg border border-[var(--valid)]/25 bg-[var(--valid-soft)] p-3 text-xs leading-relaxed text-[var(--ink)]">
                        <strong className="text-[var(--valid)]">Jawaban Sah: </strong>
                        {correctOpt.text}
                      </div>

                      <div className="text-xs text-[var(--ink-muted)] space-y-1">
                        <strong className="block text-[var(--ink)]">Pembahasan:</strong>
                        <StructuredQuestionText text={q.proof} />
                      </div>

                      <div>
                        <button
                          type="button"
                          onClick={() => onOpenModule(q.moduleIdx)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] hover:underline cursor-pointer"
                        >
                          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Buka {modTarget.shortTitle}</span>
                        </button>
                      </div>
                    </article>
                  );
                }
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
