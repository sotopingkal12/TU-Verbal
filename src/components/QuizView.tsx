import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Flag,
  History,
  Play,
  RotateCcw,
  Shuffle,
  Trash2,
  XCircle,
} from 'lucide-react';
import type {
  ActiveQuizQuestion,
  InProgressQuizState,
  ModuleItem,
  QuizConfig,
  QuizMode,
  QuizQuestion,
  QuizSessionItem,
  QuizSessionRecord,
} from '../types';
import {
  BATCH_META,
  buildQuizSession,
  buildRetrySession,
  filterQuestionsByBatch,
  formatTimer,
} from '../utils/logicEngine';

export interface RetryRequest {
  ids: string[];
  label: string;
  nonce: number;
}

interface QuizViewProps {
  bank: readonly QuizQuestion[];
  modules: readonly ModuleItem[];
  seenIds: readonly string[];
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
type ReviewFilter = 'all' | 'wrong' | 'correct';

const LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;
const COUNT_PRESETS = [5, 10, 15, 20, 40, 80] as const;

export function QuizView({
  bank,
  modules,
  seenIds,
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
    batch: 'all',
    count: 20,
    mode: 'study',
    shuffleQuestions: true,
    shuffleOptions: true,
    prioritizeUnseen: true,
  });

  const [phase, setPhase] = useState<QuizPhase>('setup');
  const [session, setSession] = useState<ActiveQuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [elapsedSec, setElapsedSec] = useState(0);
  const [showAllOptionsBreakdown, setShowAllOptionsBreakdown] = useState(false);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');
  const [sessionLabel, setSessionLabel] = useState<string | undefined>(undefined);

  const startedAtRef = useRef<string>(new Date().toISOString());
  const lastTriggerRef = useRef(quickRandomTrigger);
  const lastRetryNonceRef = useRef<number>(retryRequest?.nonce ?? 0);

  const bankById = useMemo(() => new Map(bank.map((q) => [q.id, q])), [bank]);

  const batchPool = useMemo(
    () => filterQuestionsByBatch(bank, config.batch),
    [bank, config.batch]
  );

  const seenSet = useMemo(() => new Set(seenIds), [seenIds]);
  const unseenInBatch = useMemo(
    () => batchPool.filter((q) => !seenSet.has(q.id)).length,
    [batchPool, seenSet]
  );

  // Keep count safely clamped when switching batches
  const effectiveMax = Math.max(1, batchPool.length);
  const clampedCount = Math.min(config.count, effectiveMax);

  const buildInProgressSnapshot = (
    activeSession: ActiveQuizQuestion[],
    activeCfg: QuizConfig,
    idx: number,
    ans: Record<string, number>,
    flg: Record<string, boolean>,
    sec: number,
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
    };
  };

  // Live timer while quiz is active
  useEffect(() => {
    if (phase !== 'active') return;
    const id = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  // Auto-save active session state on key state changes
  useEffect(() => {
    if (phase !== 'active' || session.length === 0) return;
    onSaveInProgress(
      buildInProgressSnapshot(
        session,
        config,
        currentIdx,
        answers,
        flagged,
        elapsedSec,
        sessionLabel
      )
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, session, currentIdx, answers, flagged, sessionLabel]);

  const launchSession = (customConfig?: QuizConfig) => {
    const activeCfg = customConfig ?? { ...config, count: clampedCount };
    const nextList = buildQuizSession(bank, activeCfg, seenIds);
    if (nextList.length === 0) return;

    startedAtRef.current = new Date().toISOString();
    setSessionLabel(undefined);
    setSession(nextList);
    setCurrentIdx(0);
    setAnswers({});
    setFlagged({});
    setElapsedSec(0);
    setShowAllOptionsBreakdown(false);
    setConfirmSubmit(false);
    setReviewFilter('all');
    setPhase('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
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

    startedAtRef.current = inProgress.startedAt || new Date().toISOString();
    setConfig(inProgress.config);
    setSessionLabel(inProgress.label);
    setSession(restored);
    setCurrentIdx(Math.max(0, Math.min(restored.length - 1, inProgress.currentIdx)));
    setAnswers(inProgress.answers ?? {});
    setFlagged(inProgress.flagged ?? {});
    setElapsedSec(Math.max(0, inProgress.elapsedSec ?? 0));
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
        batch: 'all',
        count: 10,
        mode: 'study',
        shuffleQuestions: true,
        shuffleOptions: true,
        prioritizeUnseen: true,
      };
      setConfig(quickCfg);
      launchSession(quickCfg);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quickRandomTrigger]);

  // Handle external retry trigger from HistoryView (Mistake Bank / Session Log)
  useEffect(() => {
    if (!retryRequest || retryRequest.nonce === lastRetryNonceRef.current) return;
    lastRetryNonceRef.current = retryRequest.nonce;
    const matched = retryRequest.ids
      .map((id) => bankById.get(id))
      .filter((q): q is QuizQuestion => Boolean(q));
    if (matched.length === 0) return;

    const retryList = buildRetrySession(matched, true);
    startedAtRef.current = new Date().toISOString();
    setConfig((prev) => ({
      ...prev,
      mode: 'study',
      shuffleQuestions: true,
      shuffleOptions: true,
    }));
    setSessionLabel(retryRequest.label);
    setSession(retryList);
    setCurrentIdx(0);
    setAnswers({});
    setFlagged({});
    setElapsedSec(0);
    setShowAllOptionsBreakdown(false);
    setConfirmSubmit(false);
    setReviewFilter('all');
    setPhase('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [retryRequest, bankById]);

  const finishSession = () => {
    const answeredIds = session.map((q) => q.id);
    onRecordSeen(answeredIds);

    const items: QuizSessionItem[] = session.map((q) => {
      const chosenIdx = answers[q.id];
      const chosenOpt = chosenIdx !== undefined ? q.presentedOptions[chosenIdx] : null;
      const correctOpt = q.presentedOptions.find((o) => o.isCorrect) ?? q.options[0];
      const unanswered = !chosenOpt;
      const isCorrect = Boolean(chosenOpt?.isCorrect);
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
      };
    });

    const totalQuestions = items.length;
    const correctCount = items.filter((i) => i.isCorrect).length;
    const unansweredCount = items.filter((i) => i.unanswered).length;
    const wrongCount = totalQuestions - correctCount;
    const accuracyPct =
      totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

    if (totalQuestions > 0) {
      const record: QuizSessionRecord = {
        id: `sess_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        mode: config.mode,
        batch: sessionLabel ? 'perbaikan' : config.batch,
        startedAt: startedAtRef.current,
        completedAt: new Date().toISOString(),
        durationSec: elapsedSec,
        totalQuestions,
        correctCount,
        wrongCount,
        unansweredCount,
        accuracyPct,
        shuffleQuestions: config.shuffleQuestions,
        shuffleOptions: config.shuffleOptions,
        items,
      };
      onCompleteSession(record);
    }

    onSaveInProgress(null);
    setConfirmSubmit(false);
    setPhase('summary');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectOption = (optionIdx: number) => {
    const q = session[currentIdx];
    if (!q) return;

    if (config.mode === 'study') {
      if (answers[q.id] !== undefined) return; // locked after answering in study mode
      setAnswers((prev) => ({ ...prev, [q.id]: optionIdx }));
      onRecordSeen([q.id]);
    } else {
      // Exam CAT mode allows changing answers before submitting
      setAnswers((prev) => ({ ...prev, [q.id]: optionIdx }));
    }
  };

  const handleToggleFlag = (questionId: string) => {
    setFlagged((prev) => ({ ...prev, [questionId]: !prev[questionId] }));
  };

  const handleNext = () => {
    setShowAllOptionsBreakdown(false);
    if (currentIdx + 1 < session.length) {
      setCurrentIdx((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      finishSession();
    }
  };

  const handlePrev = () => {
    setShowAllOptionsBreakdown(false);
    if (currentIdx > 0) {
      setCurrentIdx((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleRetryMissed = (missedQuestions: QuizQuestion[]) => {
    const retryList = buildRetrySession(missedQuestions, config.shuffleOptions);
    if (retryList.length === 0) return;
    startedAtRef.current = new Date().toISOString();
    setSessionLabel(`Ulang ${retryList.length} Soal Salah`);
    setSession(retryList);
    setCurrentIdx(0);
    setAnswers({});
    setFlagged({});
    setElapsedSec(0);
    setShowAllOptionsBreakdown(false);
    setConfirmSubmit(false);
    setReviewFilter('all');
    setPhase('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ==================== SETUP PHASE ====================
  if (phase === 'setup') {
    return (
      <div className="mx-auto max-w-[920px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6 sm:p-8">
          <div className="border-b border-[var(--border-hairline)] pb-5 mb-6">
            <div className="text-xs font-medium text-[var(--ink-muted)] tabular-nums">
              Bank 80 Soal Terverifikasi · 6 Batch Kurikulum · {seenIds.length}/80 pernah dikerjakan
            </div>
            <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-[var(--ink)]">
              Latihan &amp; Simulasi CAT Silogisme TIU CPNS
            </h1>
            <p className="mt-1.5 text-sm text-[var(--ink-muted)] max-w-2xl">
              Seluruh 80 soal telah diaudit secara formal. Urutan soal dan posisi pilihan jawaban (A–E) diacak otomatis setiap sesi agar kamu melatih penalaran murni, bukan hafalan posisi huruf.
            </p>
          </div>

          {/* Saved In-Progress Session Resume Banner */}
          {inProgress && inProgress.questionIds.length > 0 && (
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--accent)]/35 bg-[var(--accent-soft)] p-4">
              <div>
                <div className="text-sm font-bold text-[var(--ink)]">
                  Ada sesi pengerjaan yang belum selesai
                </div>
                <div className="mt-0.5 text-xs text-[var(--ink-muted)] tabular-nums">
                  {inProgress.config.mode === 'exam' ? 'Simulasi CAT' : 'Mode Belajar'} ·{' '}
                  {Object.keys(inProgress.answers).length}/{inProgress.questionIds.length} soal terjawab ·{' '}
                  Waktu {formatTimer(inProgress.elapsedSec)}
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

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Batch Selection */}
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
                  const nextMax = filterQuestionsByBatch(bank, nextBatch).length;
                  setConfig((prev) => ({
                    ...prev,
                    batch: nextBatch,
                    count: Math.min(prev.count, nextMax),
                  }));
                }}
                className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3.5 py-2.5 text-sm text-[var(--ink)]"
              >
                {Object.entries(BATCH_META).map(([key, meta]) => (
                  <option key={key} value={key}>
                    {meta.label}
                  </option>
                ))}
              </select>
              <p className="text-xs text-[var(--ink-muted)] tabular-nums">
                Tersedia {batchPool.length} soal ({unseenInBatch} belum pernah dikerjakan).
              </p>
            </div>

            {/* Mode Selection */}
            <div className="space-y-1.5">
              <label
                htmlFor="quiz-mode"
                className="block text-xs font-semibold text-[var(--ink)]"
              >
                Mode Pengerjaan
              </label>
              <select
                id="quiz-mode"
                value={config.mode}
                onChange={(e) =>
                  setConfig((prev) => ({ ...prev, mode: e.target.value as QuizMode }))
                }
                className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3.5 py-2.5 text-sm text-[var(--ink)]"
              >
                <option value="study">Mode Belajar (Pembahasan Langsung per Soal)</option>
                <option value="exam">Mode Ujian CAT (Navigator Soal + Timer + Skor Akhir)</option>
              </select>
              <p className="text-xs text-[var(--ink-muted)]">
                {config.mode === 'study'
                  ? 'Langsung tampilkan bukti formal dan analisis jebakan setelah menjawab.'
                  : 'Navigasi bebas antar nomor soal, tandai ragu-ragu, lalu evaluasi di akhir.'}
              </p>
            </div>

            {/* Question Count */}
            <div className="space-y-2 md:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="quiz-count"
                  className="text-xs font-semibold text-[var(--ink)]"
                >
                  Jumlah Soal (1–{effectiveMax})
                </label>
                <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                  Terpilih: {clampedCount} soal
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
                    setConfig((prev) => ({ ...prev, count: next }));
                  }}
                  className="w-24 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 font-mono text-sm font-semibold text-[var(--ink)] tabular-nums"
                />

                <div className="flex flex-wrap gap-1.5" role="group" aria-label="Preset jumlah soal">
                  {COUNT_PRESETS.map((preset) => {
                    const disabled = preset > effectiveMax;
                    const isSelected = clampedCount === preset && !disabled;
                    return (
                      <button
                        key={preset}
                        type="button"
                        disabled={disabled}
                        onClick={() => setConfig((prev) => ({ ...prev, count: preset }))}
                        className={`rounded-lg border px-3 py-2 font-mono text-xs font-semibold transition-colors tabular-nums ${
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
                  {!COUNT_PRESETS.includes(effectiveMax as (typeof COUNT_PRESETS)[number]) && (
                    <button
                      type="button"
                      onClick={() => setConfig((prev) => ({ ...prev, count: effectiveMax }))}
                      className={`rounded-lg border px-3 py-2 font-mono text-xs font-semibold transition-colors cursor-pointer tabular-nums ${
                        clampedCount === effectiveMax
                          ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                          : 'border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-subtle)]'
                      }`}
                    >
                      Semua ({effectiveMax})
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Randomization Panel */}
          <div className="mt-6 rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4 sm:p-5">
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
                    Soal muncul dalam urutan acak baru setiap sesi.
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
                    Posisi jawaban benar diacak agar tidak menghafal huruf.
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
                    Prioritaskan soal yang belum pernah dikerjakan dahulu.
                  </span>
                </span>
              </label>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => launchSession()}
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-btn)] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-btn-hover)] transition-colors cursor-pointer"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>
                Mulai Latihan ({clampedCount} Soal{config.shuffleQuestions ? ' Acak' : ''})
              </span>
            </button>

            <span className="text-xs text-[var(--ink-muted)]">
              {config.shuffleQuestions && config.shuffleOptions
                ? 'Soal & pilihan A–E akan diacak secara otomatis'
                : config.shuffleQuestions
                  ? 'Urutan soal diacak · pilihan tetap'
                  : 'Urutan soal berurutan sesuai batch'}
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
    const isStudy = config.mode === 'study';
    const progressPct = isStudy
      ? Math.round(((currentIdx + (hasAnswered ? 1 : 0)) / total) * 100)
      : Math.round((answeredCount / total) * 100);
    const modTarget = modules[q.moduleIdx] ?? modules[0];

    return (
      <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div
          className={`grid grid-cols-1 gap-6 items-start ${
            !isStudy ? 'lg:grid-cols-[minmax(0,1fr)_272px]' : 'max-w-[840px] mx-auto'
          }`}
        >
          {/* Main Question Card */}
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-8">
            {/* Session Meta Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border-hairline)]">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[var(--ink-muted)] tabular-nums">
                <strong className="font-display text-sm font-bold text-[var(--ink)]">
                  Soal {currentIdx + 1} / {total}
                </strong>
                <span aria-hidden="true">·</span>
                <span>Batch {q.batch}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{q.id}</span>
                {config.shuffleQuestions && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>Diacak</span>
                  </>
                )}
              </div>

              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent)] tabular-nums">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{formatTimer(elapsedSec)}</span>
                </span>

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

            {/* Progress Bar */}
            <div className="mt-4 mb-6 h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]">
              <div
                className="h-full rounded-full bg-[var(--accent)] transition-[width] duration-200"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            {/* Premise Box (Refined Hairline Surface — No Thick Left Border) */}
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4 sm:p-5 text-[0.98rem] leading-relaxed text-[var(--ink)]">
              <div className="mb-1.5 text-xs font-semibold text-[var(--ink-muted)]">
                Premis
              </div>
              <p className="m-0">{q.premise}</p>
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
                let letterClass =
                  'bg-[var(--surface-subtle)] text-[var(--ink)]';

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
                    className={`flex w-full items-start gap-3.5 rounded-xl border p-3.5 sm:p-4 text-left text-sm leading-relaxed transition-colors ${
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
                  <span className="text-xs text-[var(--ink-muted)]">
                    Pola: <strong className="text-[var(--ink)]">{q.scheme}</strong>
                  </span>
                </div>

                <div>
                  <div className="text-xs font-semibold text-[var(--ink-muted)] mb-1">
                    Bukti Formal
                  </div>
                  <p className="m-0 text-[var(--ink)] leading-relaxed">{q.proof}</p>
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
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={currentIdx === 0}
                      onClick={handlePrev}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-3.5 py-2 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--surface-subtle)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      <span>Sebelumnya</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleToggleFlag(q.id)}
                      aria-pressed={Boolean(flagged[q.id])}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-semibold transition-colors cursor-pointer ${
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
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-btn)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--accent-btn-hover)] transition-colors cursor-pointer"
                    >
                      <span>Soal Berikutnya</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        unansweredCount > 0 ? setConfirmSubmit(true) : finishSession()
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--valid)] px-4 py-2 text-sm font-semibold text-white hover:opacity-90 transition-opacity cursor-pointer"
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

            {/* Inline Exam Submission Confirmation */}
            {!isStudy && confirmSubmit && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--warn)]/40 bg-[var(--warn-soft)] p-4 text-sm">
                <span className="text-[var(--ink)]">
                  Masih ada <strong>{unansweredCount}</strong> soal belum dijawab. Tetap kumpulkan sekarang?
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
                    onClick={finishSession}
                    className="rounded-lg bg-[var(--accent)] px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
                  >
                    Ya, Selesaikan Ujian
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Exam CAT Question Navigator Sidebar */}
          {!isStudy && (
            <aside className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 lg:sticky lg:top-20">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-display text-sm font-bold text-[var(--ink)]">
                  Navigator CAT
                </h3>
                <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                  {answeredCount}/{total} terjawab
                </span>
              </div>

              <div className="grid grid-cols-5 gap-1.5">
                {session.map((item, idx) => {
                  const isCurrent = idx === currentIdx;
                  const isAnswered = answers[item.id] !== undefined;
                  const isFlagged = Boolean(flagged[item.id]);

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
                      aria-label={`Nomor ${idx + 1}${isAnswered ? ', terjawab' : ', belum dijawab'}${isFlagged ? ', ragu-ragu' : ''}`}
                      className={`h-9 rounded-lg border font-mono text-xs font-semibold transition-all cursor-pointer tabular-nums ${btnTone} ${
                        isCurrent ? 'ring-2 ring-[var(--accent)] ring-offset-1' : ''
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 space-y-1.5 border-t border-[var(--border-hairline)] pt-3 text-xs text-[var(--ink-muted)]">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-xs border border-[var(--valid)]/60 bg-[var(--valid-soft)]" />
                  <span>Sudah dijawab</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-xs border border-[var(--warn)] bg-[var(--warn-soft)]" />
                  <span>Ditandai ragu-ragu</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-xs border border-[var(--border-hairline)] bg-[var(--canvas)]" />
                  <span>Belum dijawab</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  unansweredCount > 0 ? setConfirmSubmit(true) : finishSession()
                }
                className="mt-4 w-full rounded-lg bg-[var(--valid)] px-4 py-2 text-xs font-semibold text-white hover:opacity-90 transition-opacity cursor-pointer"
              >
                Selesai &amp; Lihat Nilai
              </button>
            </aside>
          )}
        </div>
      </div>
    );
  }

  // ==================== SUMMARY PHASE ====================
  const evaluated = session.map((q) => {
    const chosenIdx = answers[q.id];
    const chosenOpt = chosenIdx !== undefined ? q.presentedOptions[chosenIdx] : null;
    const correctOpt = q.presentedOptions.find((o) => o.isCorrect) ?? q.options[0];
    const isCorrect = Boolean(chosenOpt?.isCorrect);
    return { q, chosenIdx, chosenOpt, correctOpt, isCorrect };
  });

  const totalCount = evaluated.length;
  const correctCount = evaluated.filter((e) => e.isCorrect).length;
  const wrongItems = evaluated.filter((e) => !e.isCorrect);
  const accuracyPct = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
  const avgSec = totalCount > 0 ? Math.round(elapsedSec / totalCount) : 0;

  const filteredReview =
    reviewFilter === 'wrong'
      ? wrongItems
      : reviewFilter === 'correct'
        ? evaluated.filter((e) => e.isCorrect)
        : evaluated;

  return (
    <div className="mx-auto max-w-[920px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6 sm:p-8 space-y-6">
        <div className="border-b border-[var(--border-hairline)] pb-5">
          <div className="text-xs font-medium text-[var(--ink-muted)]">
            Hasil Evaluasi Sesi · {config.mode === 'exam' ? 'Mode Ujian CAT' : 'Mode Belajar'}
          </div>
          <h1 className="mt-1 font-display text-2xl font-bold text-[var(--ink)]">
            Ringkasan Performa Penalaran
          </h1>
        </div>

        {/* KPI Strip */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4">
            <div className="text-xs text-[var(--ink-muted)]">Jawaban Benar</div>
            <div className="mt-1 font-mono text-2xl font-bold text-[var(--valid)] tabular-nums">
              {correctCount}/{totalCount}
            </div>
          </div>
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4">
            <div className="text-xs text-[var(--ink-muted)]">Akurasi</div>
            <div className="mt-1 font-mono text-2xl font-bold text-[var(--accent)] tabular-nums">
              {accuracyPct}%
            </div>
          </div>
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4">
            <div className="text-xs text-[var(--ink-muted)]">Waktu Tempuh</div>
            <div className="mt-1 font-mono text-2xl font-bold text-[var(--ink)] tabular-nums">
              {formatTimer(elapsedSec)}
            </div>
          </div>
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4">
            <div className="text-xs text-[var(--ink-muted)]">Rata-rata / Soal</div>
            <div className="mt-1 font-mono text-2xl font-bold text-[var(--ink)] tabular-nums">
              {avgSec} dtk
            </div>
          </div>
        </div>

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
              onClick={() => handleRetryMissed(wrongItems.map((w) => w.q))}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-4 py-2.5 text-sm font-semibold text-[var(--accent)] hover:opacity-90 transition-opacity cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Latih Ulang {wrongItems.length} Soal Salah (Acak)</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenHistory}
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-4 py-2.5 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer"
          >
            <History className="h-4 w-4" aria-hidden="true" />
            <span>Lihat Riwayat &amp; Ekspor Laporan</span>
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
              Pembahasan Soal
            </h2>
            <div
              role="group"
              aria-label="Filter pembahasan soal"
              className="inline-flex rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-0.5"
            >
              {(
                [
                  { id: 'all', label: `Semua (${totalCount})` },
                  { id: 'wrong', label: `Salah (${wrongItems.length})` },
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
              {filteredReview.map(({ q, chosenOpt, correctOpt, isCorrect }) => {
                const modTarget = modules[q.moduleIdx] ?? modules[0];
                return (
                  <article
                    key={q.id}
                    className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4 sm:p-5 space-y-3 text-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="text-[var(--ink-muted)]">
                        <strong className="font-mono text-[var(--ink)]">{q.id}</strong> · Batch {q.batch} · {q.scheme}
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

                    <p className="m-0 text-[var(--ink)] leading-relaxed">{q.premise}</p>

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

                    <p className="m-0 text-xs text-[var(--ink-muted)] leading-relaxed">
                      <strong className="text-[var(--ink)]">Pembahasan: </strong>
                      {q.proof}
                    </p>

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
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
