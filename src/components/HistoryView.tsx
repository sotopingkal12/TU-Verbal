import { useMemo, useRef, useState, type ChangeEvent } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Download,
  FileSpreadsheet,
  FileText,
  Flag,
  Gauge,
  History,
  Printer,
  RotateCcw,
  Timer,
  Trash2,
  Upload,
  XCircle,
} from 'lucide-react';
import type {
  ModuleItem,
  QuizMode,
  QuizQuestion,
  QuizSessionRecord,
  UserProfile,
} from '../types';
import { BATCH_META, findModuleById, formatTimer } from '../utils/logicEngine';
import {
  buildAssessmentCsv,
  buildAssessmentMarkdown,
  computeMasteryAnalytics,
  formatDateId,
  triggerTextDownload,
  type MasteryLevel,
} from '../utils/historyAnalytics';
import {
  BKN_TARGET_SEC_PER_QUESTION,
  BKN_TIU_MAX_SCORE,
  BKN_TIU_PASSING_GRADE,
  computeBknScores,
  computeGlobalSpeedAnalytics,
} from '../utils/catAnalytics';

interface HistoryViewProps {
  profile: UserProfile;
  sessions: readonly QuizSessionRecord[];
  bank: readonly QuizQuestion[];
  modules: readonly ModuleItem[];
  doneModules: readonly number[];
  onRetryQuestions: (questionIds: string[], label: string, mode?: QuizMode) => void;
  onDeleteSession: (sessionId: string) => void;
  onOpenModule: (moduleIdx: number) => void;
  onJumpToQuiz: () => void;
  onExportBackup: () => void;
  onImportBackup: (rawJson: string) => { ok: boolean; message: string };
}

type HistoryTab = 'overview' | 'speed' | 'mistakes' | 'sessions';
type MistakeFilter = 'unresolved' | 'all' | 'resolved';

function masteryTone(level: MasteryLevel): { label: string; textClass: string; barClass: string } {
  switch (level) {
    case 'mastered':
      return {
        label: 'Dikuasai',
        textClass: 'text-[var(--valid)]',
        barClass: 'bg-[var(--valid)]',
      };
    case 'developing':
      return {
        label: 'Pemantapan',
        textClass: 'text-[var(--warn)]',
        barClass: 'bg-[var(--warn)]',
      };
    case 'priority':
      return {
        label: 'Prioritas Perbaikan',
        textClass: 'text-[var(--invalid)]',
        barClass: 'bg-[var(--invalid)]',
      };
    default:
      return {
        label: 'Belum Diuji',
        textClass: 'text-[var(--ink-muted)]',
        barClass: 'bg-[var(--border-hairline)]',
      };
  }
}

export function HistoryView({
  profile,
  sessions,
  bank,
  modules,
  doneModules,
  onRetryQuestions,
  onDeleteSession,
  onOpenModule,
  onJumpToQuiz,
  onExportBackup,
  onImportBackup,
}: HistoryViewProps) {
  const [activeTab, setActiveTab] = useState<HistoryTab>('overview');
  const [mistakeFilter, setMistakeFilter] = useState<MistakeFilter>('unresolved');
  const [expandedSessionId, setExpandedSessionId] = useState<string | null>(
    sessions[0]?.id ?? null
  );
  const [exportNotice, setExportNotice] = useState<string | null>(null);
  const importInputRef = useRef<HTMLInputElement>(null);

  const analytics = useMemo(() => computeMasteryAnalytics(sessions), [sessions]);
  const speedAnalytics = useMemo(
    () => computeGlobalSpeedAnalytics(sessions, BKN_TARGET_SEC_PER_QUESTION),
    [sessions]
  );
  const bankById = useMemo(() => new Map(bank.map((q) => [q.id, q])), [bank]);

  const filteredMistakes = useMemo(() => {
    if (mistakeFilter === 'unresolved') {
      return analytics.mistakeBank.filter((m) => !m.resolvedLater);
    }
    if (mistakeFilter === 'resolved') {
      return analytics.mistakeBank.filter((m) => m.resolvedLater);
    }
    return analytics.mistakeBank;
  }, [analytics.mistakeBank, mistakeFilter]);

  const unresolvedIds = useMemo(
    () => analytics.mistakeBank.filter((m) => !m.resolvedLater).map((m) => m.questionId),
    [analytics.mistakeBank]
  );

  const slowestFiveIds = useMemo(
    () => speedAnalytics.slowestQuestions.slice(0, 5).map((q) => q.questionId),
    [speedAnalytics.slowestQuestions]
  );

  const showToast = (msg: string) => {
    setExportNotice(msg);
    window.setTimeout(() => setExportNotice(null), 3200);
  };

  const handleExportMarkdown = () => {
    const md = buildAssessmentMarkdown(
      profile,
      analytics,
      sessions,
      bank,
      modules,
      doneModules
    );
    const slug = (profile.displayName || 'peserta').toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const dateTag = new Date().toISOString().slice(0, 10);
    triggerTextDownload(
      `laporan-penilaian-tiu-${slug}-${dateTag}.md`,
      md,
      'text/markdown;charset=utf-8'
    );
    showToast('Laporan Penilaian & Kecepatan CAT (.md) berhasil diunduh.');
  };

  const handleExportCsv = () => {
    const csv = buildAssessmentCsv(sessions);
    const dateTag = new Date().toISOString().slice(0, 10);
    triggerTextDownload(
      `riwayat-pengerjaan-tiu-${dateTag}.csv`,
      csv,
      'text/csv;charset=utf-8'
    );
    showToast('Tabel Riwayat & Waktu CAT Excel (.csv) berhasil diunduh.');
  };

  const handleImportFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = onImportBackup(String(reader.result ?? ''));
      showToast(res.message);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const dailyPct = Math.min(
    100,
    Math.round((analytics.todayAttempts / Math.max(1, profile.dailyGoal)) * 100)
  );

  // Max scale for horizontal speed bar chart (at least 90s so 54s target sits cleanly at ~60%)
  const maxBatchSec = Math.max(
    90,
    ...speedAnalytics.byBatchSpeed.map((b) => b.avgSec)
  );
  const targetMarkerPct = Math.round((speedAnalytics.targetSec / maxBatchSec) * 100);

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8 space-y-6">
      {/* Header & Export Bar */}
      <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-7">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="text-xs font-medium text-[var(--ink-muted)] tabular-nums">
              {profile.displayName}
              {profile.targetFormation ? ` · ${profile.targetFormation}` : ''} · Target TIU{' '}
              {profile.targetScore}
            </div>
            <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-[var(--ink)]">
              Riwayat Sesi, Kecepatan CAT &amp; Pola Kesalahan
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-[var(--ink-muted)]">
              Pantau kesiapan skor TIU BKN, deteksi soal penyita waktu (&gt;54 detik), lacak kesalahan berulang, dan ekspor laporan penilaian lengkap.
            </p>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={sessions.length === 0}
              onClick={handleExportMarkdown}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-btn)] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-btn-hover)] disabled:cursor-not-allowed disabled:opacity-45 transition-colors cursor-pointer sm:text-sm"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Ekspor Laporan (.md)</span>
            </button>

            <button
              type="button"
              disabled={sessions.length === 0}
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-3 py-2 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--surface-subtle)] disabled:cursor-not-allowed disabled:opacity-45 transition-colors cursor-pointer"
            >
              <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
              <span>CSV (Excel)</span>
            </button>

            <button
              type="button"
              disabled={sessions.length === 0}
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-3 py-2 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--surface-subtle)] disabled:cursor-not-allowed disabled:opacity-45 transition-colors cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Cetak / PDF</span>
            </button>

            <button
              type="button"
              onClick={onExportBackup}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Backup JSON</span>
            </button>

            <button
              type="button"
              onClick={() => importInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Impor</span>
            </button>
            <input
              ref={importInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImportFile}
              className="hidden"
            />
          </div>
        </div>

        {exportNotice && (
          <div
            role="status"
            className="mt-4 rounded-lg border border-[var(--valid)]/35 bg-[var(--valid-soft)] px-3.5 py-2 text-xs font-semibold text-[var(--valid)]"
          >
            {exportNotice}
          </div>
        )}

        {/* KPI Overview Grid */}
        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4">
            <div className="text-xs text-[var(--ink-muted)]">Total Sesi Tersimpan</div>
            <div className="mt-1 font-mono text-2xl font-bold text-[var(--ink)] tabular-nums">
              {analytics.totalSessions}
            </div>
            <div className="mt-0.5 text-xs text-[var(--ink-muted)] tabular-nums">
              {analytics.totalAttempts} jawaban · {speedAnalytics.catSessionCount} CAT
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4">
            <div className="text-xs text-[var(--ink-muted)]">Akurasi &amp; Tempo</div>
            <div className="mt-1 font-mono text-2xl font-bold text-[var(--accent)] tabular-nums">
              {analytics.totalAttempts > 0 ? `${analytics.overallAccuracyPct}%` : '—'}
            </div>
            <div className="mt-0.5 text-xs text-[var(--ink-muted)] tabular-nums">
              Rata-rata {speedAnalytics.avgSecOverall ?? analytics.avgSecPerQuestion} dtk/soal
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4">
            <div className="text-xs text-[var(--ink-muted)]">Target Harian Hari Ini</div>
            <div className="mt-1 font-mono text-2xl font-bold text-[var(--valid)] tabular-nums">
              {analytics.todayAttempts}/{profile.dailyGoal}
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]">
              <div
                className="h-full rounded-full bg-[var(--valid)] transition-[width] duration-200"
                style={{ width: `${dailyPct}%` }}
              />
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4">
            <div className="text-xs text-[var(--ink-muted)]">Proyeksi CAT Terbaik</div>
            <div
              className={`mt-1 font-mono text-2xl font-bold tabular-nums ${
                speedAnalytics.bestProjectedTiu !== null &&
                speedAnalytics.bestProjectedTiu >= BKN_TIU_PASSING_GRADE
                  ? 'text-[var(--valid)]'
                  : 'text-[var(--ink)]'
              }`}
            >
              {speedAnalytics.bestProjectedTiu !== null
                ? `${speedAnalytics.bestProjectedTiu}/${BKN_TIU_MAX_SCORE}`
                : '—'}
            </div>
            <div className="mt-0.5 text-xs text-[var(--ink-muted)] tabular-nums">
              {analytics.unresolvedMistakeCount} soal belum tuntas · PG {BKN_TIU_PASSING_GRADE}
            </div>
          </div>
        </div>
      </section>

      {/* Empty State */}
      {sessions.length === 0 ? (
        <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-8 text-center">
          <History className="mx-auto h-9 w-9 text-[var(--ink-muted)] opacity-60" aria-hidden="true" />
          <h2 className="mt-3 font-display text-lg font-bold text-[var(--ink)]">
            Belum Ada Riwayat Pengerjaan
          </h2>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-[var(--ink-muted)]">
            Selesaikan minimal satu sesi di Bank Soal (Mode Belajar atau Simulasi CAT BKN) agar sistem dapat memetakan skor TIU, kecepatan per soal, dan pola kesalahan Anda.
          </p>
          <button
            type="button"
            onClick={onJumpToQuiz}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[var(--accent-btn)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-btn-hover)] transition-colors cursor-pointer"
          >
            <span>Mulai Latihan Pertama</span>
          </button>
        </section>
      ) : (
        <>
          {/* Sub-tab Navigation */}
          <div className="no-print flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Bagian Riwayat dan Analisis"
              className="inline-flex flex-wrap gap-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-1"
            >
              {(
                [
                  { id: 'overview', label: 'Pola & Penguasaan' },
                  { id: 'speed', label: 'Kecepatan & CAT' },
                  { id: 'mistakes', label: `Bank Kesalahan (${analytics.mistakeBank.length})` },
                  { id: 'sessions', label: `Log Sesi (${sessions.length})` },
                ] as { id: HistoryTab; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                    activeTab === tab.id
                      ? 'bg-[var(--surface)] text-[var(--accent)] shadow-xs'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {unresolvedIds.length > 0 && (
              <button
                type="button"
                onClick={() =>
                  onRetryQuestions(
                    unresolvedIds,
                    `Perbaikan ${unresolvedIds.length} Soal Belum Tuntas`,
                    'study'
                  )
                }
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--accent)]/35 bg-[var(--accent-soft)] px-3.5 py-2 text-xs font-semibold text-[var(--accent)] hover:opacity-90 transition-opacity cursor-pointer sm:text-sm"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Latih Ulang {unresolvedIds.length} Soal Belum Tuntas</span>
              </button>
            )}
          </div>

          {/* TAB 1: OVERVIEW & ERROR PATTERNS */}
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-6">
                <h2 className="font-display text-base font-bold text-[var(--ink)]">
                  Penguasaan per Batch Kurikulum
                </h2>
                <p className="mt-1 text-xs text-[var(--ink-muted)]">
                  Ambang penilaian: Dikuasai &ge;80% · Pemantapan 60–79% · Prioritas &lt;60%.
                </p>

                <div className="mt-5 space-y-4">
                  {analytics.byBatch.map((b) => {
                    const tone = masteryTone(b.level);
                    return (
                      <div key={b.batch} className="space-y-1.5">
                        <div className="flex items-baseline justify-between gap-2 text-xs sm:text-sm">
                          <span className="font-semibold text-[var(--ink)]">{b.label}</span>
                          <span className={`font-mono font-semibold shrink-0 tabular-nums ${tone.textClass}`}>
                            {b.attempts > 0 ? `${b.accuracyPct}%` : '—'} · {tone.label}
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]">
                          <div
                            className={`h-full rounded-full transition-[width] duration-200 ${tone.barClass}`}
                            style={{ width: `${b.attempts > 0 ? b.accuracyPct : 0}%` }}
                          />
                        </div>
                        <div className="text-xs text-[var(--ink-muted)] tabular-nums">
                          {b.attempts > 0
                            ? `${b.correct} benar, ${b.wrong} salah dari ${b.attempts} percobaan`
                            : 'Belum ada soal yang dikerjakan pada batch ini.'}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              <section className="space-y-6">
                <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-6">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-[var(--invalid)]" aria-hidden="true" />
                    <h2 className="font-display text-base font-bold text-[var(--ink)]">
                      Pola Kesalahan &amp; Prioritas Perbaikan
                    </h2>
                  </div>

                  {analytics.weakSchemes.length === 0 ? (
                    <p className="mt-3 text-sm text-[var(--valid)]">
                      Belum ada pola kesalahan berulang di bawah 80%. Bagus!
                    </p>
                  ) : (
                    <div className="mt-4 space-y-3">
                      {analytics.weakSchemes.slice(0, 8).map((s) => {
                        const mod = findModuleById(modules, s.moduleIdx);
                        return (
                          <div
                            key={s.scheme}
                            className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] p-3"
                          >
                            <div className="min-w-0">
                              <div className="text-sm font-semibold text-[var(--ink)]">
                                {s.scheme}
                              </div>
                              <div className="text-xs text-[var(--ink-muted)] tabular-nums">
                                Salah {s.wrong}x dari {s.attempts} percobaan ({s.accuracyPct}% benar) · {mod.shortTitle}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => onOpenModule(s.moduleIdx)}
                              className="no-print inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-semibold text-[var(--accent)] hover:bg-[var(--surface-subtle)] cursor-pointer"
                            >
                              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Pelajari</span>
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-6">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[var(--valid)]" aria-hidden="true" />
                    <h2 className="font-display text-base font-bold text-[var(--ink)]">
                      Pola yang Sudah Dikuasai (&ge;80%)
                    </h2>
                  </div>

                  {analytics.masteredSchemes.length === 0 ? (
                    <p className="mt-3 text-sm text-[var(--ink-muted)]">
                      Belum ada pola yang mencapai akurasi &ge;80%.
                    </p>
                  ) : (
                    <div className="mt-4 divide-y divide-[var(--border-hairline)]">
                      {analytics.masteredSchemes.slice(0, 8).map((s) => (
                        <div
                          key={s.scheme}
                          className="flex items-center justify-between gap-2 py-2.5 text-sm"
                        >
                          <span className="font-medium text-[var(--ink)]">{s.scheme}</span>
                          <span className="font-mono text-xs font-semibold text-[var(--valid)] tabular-nums">
                            {s.accuracyPct}% ({s.correct}/{s.attempts})
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            </div>
          )}

          {/* TAB 2: SPEED & CAT ANALYTICS */}
          {activeTab === 'speed' && (
            <div className="space-y-6">
              {speedAnalytics.timedItemCount === 0 && speedAnalytics.catSessionCount === 0 ? (
                <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-8 text-center">
                  <Timer className="mx-auto h-9 w-9 text-[var(--ink-muted)] opacity-60" aria-hidden="true" />
                  <h2 className="mt-3 font-display text-lg font-bold text-[var(--ink)]">
                    Belum Ada Data Waktu per Soal
                  </h2>
                  <p className="mx-auto mt-1.5 max-w-md text-sm text-[var(--ink-muted)]">
                    Mulai satu sesi baru (khususnya Simulasi CAT BKN) untuk merekam detik pengerjaan tiap nomor soal, kuadran kecepatan, dan proyeksi skor TIU 0–175.
                  </p>
                  <button
                    type="button"
                    onClick={onJumpToQuiz}
                    className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[var(--accent-btn)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-btn-hover)] transition-colors cursor-pointer"
                  >
                    <span>Mulai Simulasi CAT BKN</span>
                  </button>
                </section>
              ) : (
                <>
                  {/* CAT Readiness & Speed KPI Strip */}
                  <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-4">
                      <div className="text-xs text-[var(--ink-muted)]">Rata-rata Proyeksi TIU</div>
                      <div
                        className={`mt-1 font-mono text-2xl font-bold tabular-nums ${
                          speedAnalytics.avgProjectedTiu !== null &&
                          speedAnalytics.avgProjectedTiu >= BKN_TIU_PASSING_GRADE
                            ? 'text-[var(--valid)]'
                            : 'text-[var(--ink)]'
                        }`}
                      >
                        {speedAnalytics.avgProjectedTiu !== null
                          ? `${speedAnalytics.avgProjectedTiu}/${BKN_TIU_MAX_SCORE}`
                          : '—'}
                      </div>
                      <div className="mt-0.5 text-xs text-[var(--ink-muted)] tabular-nums">
                        {speedAnalytics.passedCatCount}/{speedAnalytics.catSessionCount} sesi CAT lulus PG {BKN_TIU_PASSING_GRADE}
                      </div>
                    </div>

                    <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-4">
                      <div className="text-xs text-[var(--ink-muted)]">Rata-rata Waktu / Soal</div>
                      <div
                        className={`mt-1 font-mono text-2xl font-bold tabular-nums ${
                          speedAnalytics.avgSecOverall !== null &&
                          speedAnalytics.avgSecOverall <= speedAnalytics.targetSec
                            ? 'text-[var(--valid)]'
                            : 'text-[var(--warn)]'
                        }`}
                      >
                        {speedAnalytics.avgSecOverall !== null
                          ? `${speedAnalytics.avgSecOverall} dtk`
                          : '—'}
                      </div>
                      <div className="mt-0.5 text-xs text-[var(--ink-muted)] tabular-nums">
                        Patokan BKN: &le;{speedAnalytics.targetSec} dtk/soal
                      </div>
                    </div>

                    <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-4">
                      <div className="text-xs text-[var(--ink-muted)]">Waktu Benar vs Salah</div>
                      <div className="mt-1 font-mono text-xl font-bold text-[var(--ink)] tabular-nums">
                        {speedAnalytics.avgSecCorrect ?? '—'}d / {speedAnalytics.avgSecWrong ?? '—'}d
                      </div>
                      <div className="mt-0.5 text-xs text-[var(--ink-muted)]">
                        Rata-rata saat benar vs salah
                      </div>
                    </div>

                    <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-4">
                      <div className="text-xs text-[var(--ink-muted)]">Efektivitas Ragu-ragu</div>
                      <div className="mt-1 font-mono text-2xl font-bold text-[var(--ink)] tabular-nums">
                        {speedAnalytics.flaggedStats.flaggedAccuracyPct !== null
                          ? `${speedAnalytics.flaggedStats.flaggedAccuracyPct}%`
                          : '—'}
                      </div>
                      <div className="mt-0.5 text-xs text-[var(--ink-muted)] tabular-nums">
                        {speedAnalytics.flaggedStats.totalFlagged > 0
                          ? `${speedAnalytics.flaggedStats.flaggedCorrect}/${speedAnalytics.flaggedStats.totalFlagged} soal ragu benar`
                          : 'Belum ada soal ditandai ragu'}
                      </div>
                    </div>
                  </section>

                  {/* 4-Quadrant Interactive Drill Matrix */}
                  <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Gauge className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                        <h2 className="font-display text-base font-bold text-[var(--ink)]">
                          Matriks 4 Kuadran Kecepatan vs Akurasi (Patokan {speedAnalytics.targetSec} dtk)
                        </h2>
                      </div>
                      <span className="text-xs text-[var(--ink-muted)] tabular-nums">
                        {speedAnalytics.timedItemCount} jawaban terekam waktunya
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      {(
                        [
                          {
                            id: 'fast_correct',
                            title: 'Cepat & Tepat',
                            subtitle: 'Ideal standar CAT BKN',
                            count: speedAnalytics.quadrants.fast_correct,
                            ids: speedAnalytics.questionIdsByQuadrant.fast_correct,
                            tone: 'border-[var(--valid)]/35 bg-[var(--valid-soft)]',
                            titleColor: 'text-[var(--valid)]',
                            cta: null,
                          },
                          {
                            id: 'slow_correct',
                            title: 'Tepat tapi Lambat',
                            subtitle: 'Paham konsep, latih refleks <54 dtk',
                            count: speedAnalytics.quadrants.slow_correct,
                            ids: speedAnalytics.questionIdsByQuadrant.slow_correct,
                            tone: 'border-[var(--warn)]/35 bg-[var(--warn-soft)]',
                            titleColor: 'text-[var(--warn)]',
                            cta: 'Latih Kecepatan',
                          },
                          {
                            id: 'fast_wrong',
                            title: 'Cepat tapi Salah',
                            subtitle: 'Terburu-buru / terjebak distraktor',
                            count: speedAnalytics.quadrants.fast_wrong,
                            ids: speedAnalytics.questionIdsByQuadrant.fast_wrong,
                            tone: 'border-[var(--accent)]/35 bg-[var(--accent-soft)]',
                            titleColor: 'text-[var(--accent)]',
                            cta: 'Latih Ketelitian',
                          },
                          {
                            id: 'slow_wrong',
                            title: 'Lambat & Salah',
                            subtitle: 'Prioritas utama: boros waktu + salah',
                            count: speedAnalytics.quadrants.slow_wrong,
                            ids: speedAnalytics.questionIdsByQuadrant.slow_wrong,
                            tone: 'border-[var(--invalid)]/35 bg-[var(--invalid-soft)]',
                            titleColor: 'text-[var(--invalid)]',
                            cta: 'Perbaiki Sekarang',
                          },
                        ] as const
                      ).map((q) => (
                        <div
                          key={q.id}
                          className={`flex flex-col justify-between rounded-xl border p-4 ${q.tone}`}
                        >
                          <div>
                            <div className={`text-xs font-bold ${q.titleColor}`}>{q.title}</div>
                            <div className="mt-1 font-mono text-2xl font-bold text-[var(--ink)] tabular-nums">
                              {q.count}
                            </div>
                            <p className="mt-1 text-xs text-[var(--ink-muted)]">{q.subtitle}</p>
                          </div>

                          {q.cta && q.ids.length > 0 && (
                            <button
                              type="button"
                              onClick={() =>
                                onRetryQuestions(
                                  q.ids.slice(0, 15),
                                  `${q.title} (${Math.min(15, q.ids.length)} Soal)`,
                                  q.id === 'slow_correct' ? 'exam' : 'study'
                                )
                              }
                              className="no-print mt-3 inline-flex items-center justify-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--surface-subtle)] cursor-pointer"
                            >
                              <RotateCcw className="h-3 w-3" aria-hidden="true" />
                              <span>
                                {q.cta} ({q.ids.length})
                              </span>
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>

                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    {/* Per-Batch Speed Chart vs 54s Target Line */}
                    <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-6">
                      <h2 className="font-display text-base font-bold text-[var(--ink)]">
                        Rata-rata Detik/Soal per Batch vs Target {speedAnalytics.targetSec} dtk
                      </h2>
                      <p className="mt-1 text-xs text-[var(--ink-muted)]">
                        Garis vertikal menandai batas ritme resmi SKD BKN ({speedAnalytics.targetSec} detik/soal).
                      </p>

                      <div className="mt-5 space-y-4">
                        {speedAnalytics.byBatchSpeed.map((b) => {
                          const barPct =
                            b.timedAttempts > 0
                              ? Math.min(100, Math.round((b.avgSec / maxBatchSec) * 100))
                              : 0;
                          const isOver = b.timedAttempts > 0 && b.avgSec > speedAnalytics.targetSec;
                          return (
                            <div key={b.batch} className="space-y-1.5">
                              <div className="flex items-baseline justify-between gap-2 text-xs sm:text-sm">
                                <span className="font-semibold text-[var(--ink)]">{b.label}</span>
                                <span
                                  className={`font-mono font-semibold shrink-0 tabular-nums ${
                                    b.timedAttempts === 0
                                      ? 'text-[var(--ink-muted)]'
                                      : isOver
                                        ? 'text-[var(--warn)]'
                                        : 'text-[var(--valid)]'
                                  }`}
                                >
                                  {b.timedAttempts > 0
                                    ? `${b.avgSec} dtk · ${isOver ? 'Melewati Target' : 'Sesuai Ritme'}`
                                    : 'Belum ada data'}
                                </span>
                              </div>
                              <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]">
                                <div
                                  className={`h-full rounded-full transition-[width] duration-200 ${
                                    isOver ? 'bg-[var(--warn)]' : 'bg-[var(--valid)]'
                                  }`}
                                  style={{ width: `${barPct}%` }}
                                />
                                <div
                                  aria-hidden="true"
                                  title={`Target ${speedAnalytics.targetSec} dtk`}
                                  className="absolute inset-y-0 w-0.5 bg-[var(--ink)]/55"
                                  style={{ left: `${targetMarkerPct}%` }}
                                />
                              </div>
                              {b.timedAttempts > 0 && (
                                <div className="text-xs text-[var(--ink-muted)] tabular-nums">
                                  {b.timedAttempts} percobaan terekam · Akurasi {b.accuracyPct}% ·{' '}
                                  {b.overTargetCount}x melewati {speedAnalytics.targetSec} dtk
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </section>

                    {/* Top Time-Sink Questions & Schemes */}
                    <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-6 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h2 className="font-display text-base font-bold text-[var(--ink)]">
                            Soal Penyita Waktu Terlama
                          </h2>
                          <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                            Urutan soal dengan rata-rata waktu terpanjang lintas sesi.
                          </p>
                        </div>

                        {slowestFiveIds.length > 0 && (
                          <button
                            type="button"
                            onClick={() =>
                              onRetryQuestions(
                                slowestFiveIds,
                                `Latih Kecepatan ${slowestFiveIds.length} Soal Terlambat`,
                                'exam'
                              )
                            }
                            className="no-print inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent)]/35 bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--accent)] hover:opacity-90 cursor-pointer"
                          >
                            <Timer className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Latih Kecepatan ({slowestFiveIds.length})</span>
                          </button>
                        )}
                      </div>

                      {speedAnalytics.slowestQuestions.length === 0 ? (
                        <p className="text-sm text-[var(--ink-muted)]">
                          Belum ada rekaman waktu per soal.
                        </p>
                      ) : (
                        <div className="divide-y divide-[var(--border-hairline)]">
                          {speedAnalytics.slowestQuestions.slice(0, 7).map((sq) => (
                            <div
                              key={sq.questionId}
                              className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs sm:text-sm"
                            >
                              <div className="min-w-0">
                                <div className="font-semibold text-[var(--ink)]">
                                  <span className="font-mono">{sq.questionId}</span> · {sq.scheme}
                                </div>
                                <div className="text-xs text-[var(--ink-muted)] tabular-nums">
                                  Batch {sq.batch} · {sq.attempts}x diuji · Akurasi {sq.accuracyPct}% · Maks {sq.maxSec} dtk
                                </div>
                              </div>
                              <div className="flex items-center gap-2 shrink-0">
                                <span
                                  className={`font-mono text-xs font-bold tabular-nums ${
                                    sq.avgSec > speedAnalytics.targetSec
                                      ? 'text-[var(--warn)]'
                                      : 'text-[var(--valid)]'
                                  }`}
                                >
                                  {sq.avgSec} dtk
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    onRetryQuestions(
                                      [sq.questionId],
                                      `Latih Kecepatan ${sq.questionId}`,
                                      'exam'
                                    )
                                  }
                                  className="no-print rounded-md border border-[var(--border-hairline)] bg-[var(--canvas)] px-2 py-1 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--surface-subtle)] cursor-pointer"
                                >
                                  Uji
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </section>
                  </div>

                  {/* CAT Simulation Score Trend */}
                  {speedAnalytics.catTrend.length > 0 && (
                    <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-6">
                      <h2 className="font-display text-base font-bold text-[var(--ink)]">
                        Tren Skor Proyeksi Simulasi CAT BKN (Skala 0–175)
                      </h2>
                      <p className="mt-1 text-xs text-[var(--ink-muted)]">
                        Ambang batas resmi TIU Umum = {BKN_TIU_PASSING_GRADE}/175 · Target pribadi Anda = {profile.targetScore}/175.
                      </p>

                      <div className="mt-4 space-y-3">
                        {speedAnalytics.catTrend.map((pt) => {
                          const widthPct = Math.min(
                            100,
                            Math.round((pt.projectedTiuScore / BKN_TIU_MAX_SCORE) * 100)
                          );
                          const pgPct = Math.round(
                            (BKN_TIU_PASSING_GRADE / BKN_TIU_MAX_SCORE) * 100
                          );
                          return (
                            <div key={pt.id} className="space-y-1">
                              <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs tabular-nums">
                                <span className="font-medium text-[var(--ink)]">
                                  {formatDateId(pt.completedAt)} · {pt.totalQuestions} soal · {pt.avgSec} dtk/soal
                                  {pt.timedOut ? ' · Waktu Habis' : ''}
                                </span>
                                <span
                                  className={`font-mono font-bold ${
                                    pt.passedOfficialGrade
                                      ? 'text-[var(--valid)]'
                                      : 'text-[var(--invalid)]'
                                  }`}
                                >
                                  {pt.projectedTiuScore}/{BKN_TIU_MAX_SCORE} ({pt.passedOfficialGrade ? 'Lulus PG' : 'Belum PG'})
                                </span>
                              </div>
                              <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]">
                                <div
                                  className={`h-full rounded-full ${
                                    pt.passedOfficialGrade
                                      ? 'bg-[var(--valid)]'
                                      : 'bg-[var(--invalid)]'
                                  }`}
                                  style={{ width: `${widthPct}%` }}
                                />
                                <div
                                  aria-hidden="true"
                                  title={`Ambang Batas Resmi ${BKN_TIU_PASSING_GRADE}`}
                                  className="absolute inset-y-0 w-0.5 bg-[var(--ink)]/55"
                                  style={{ left: `${pgPct}%` }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </section>
                  )}
                </>
              )}
            </div>
          )}

          {/* TAB 3: MISTAKE BANK */}
          {activeTab === 'mistakes' && (
            <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
                <div>
                  <h2 className="font-display text-base font-bold text-[var(--ink)]">
                    Bank Soal yang Pernah Salah
                  </h2>
                  <p className="text-xs text-[var(--ink-muted)]">
                    Pelajari alasan gugur jawaban Anda agar tidak terjebak di pola serupa.
                  </p>
                </div>

                <div
                  role="group"
                  aria-label="Filter bank kesalahan"
                  className="inline-flex rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-0.5"
                >
                  {(
                    [
                      {
                        id: 'unresolved',
                        label: `Belum Tuntas (${analytics.unresolvedMistakeCount})`,
                      },
                      { id: 'all', label: `Semua (${analytics.mistakeBank.length})` },
                      {
                        id: 'resolved',
                        label: `Sudah Diperbaiki (${
                          analytics.mistakeBank.length - analytics.unresolvedMistakeCount
                        })`,
                      },
                    ] as { id: MistakeFilter; label: string }[]
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setMistakeFilter(f.id)}
                      className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer tabular-nums ${
                        mistakeFilter === f.id
                          ? 'bg-[var(--surface)] text-[var(--accent)] shadow-xs'
                          : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {filteredMistakes.length === 0 ? (
                <div className="rounded-xl border border-[var(--valid)]/30 bg-[var(--valid-soft)] p-5 text-sm text-[var(--ink)]">
                  Tidak ada catatan kesalahan pada filter ini.
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredMistakes.map((m) => {
                    const q = bankById.get(m.questionId);
                    const mod = findModuleById(modules, m.moduleIdx);
                    return (
                      <article
                        key={m.questionId}
                        className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4 sm:p-5 space-y-3 text-sm"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="text-[var(--ink-muted)] tabular-nums">
                            <strong className="font-mono text-[var(--ink)]">{m.questionId}</strong> · Batch {m.batch} · {m.scheme} · Salah {m.wrongCount}x / {m.attemptCount}x
                          </span>
                          <span
                            className={`font-semibold ${
                              m.resolvedLater ? 'text-[var(--valid)]' : 'text-[var(--invalid)]'
                            }`}
                          >
                            {m.resolvedLater ? 'Sudah Diperbaiki' : 'Perlu Dilatih Ulang'}
                          </span>
                        </div>

                        {q && <p className="m-0 text-[var(--ink)] leading-relaxed">{q.premise}</p>}

                        <div className="rounded-lg border border-[var(--invalid)]/25 bg-[var(--invalid-soft)] p-3 text-xs sm:text-sm text-[var(--ink)] space-y-1">
                          <div>
                            <strong className="text-[var(--invalid)]">Jawaban salah terakhir: </strong>
                            {m.lastChosenText}
                          </div>
                          {m.lastChosenReason && (
                            <div className="text-[var(--ink-muted)]">
                              Alasan gugur: {m.lastChosenReason}
                            </div>
                          )}
                        </div>

                        <div className="rounded-lg border border-[var(--valid)]/25 bg-[var(--valid-soft)] p-3 text-xs sm:text-sm text-[var(--ink)] space-y-1">
                          <div>
                            <strong className="text-[var(--valid)]">Kesimpulan sah: </strong>
                            {m.correctText}
                          </div>
                          {q?.proof && (
                            <div className="text-[var(--ink-muted)]">Bukti: {q.proof}</div>
                          )}
                        </div>

                        <div className="no-print flex flex-wrap items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => onOpenModule(m.moduleIdx)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--accent)] hover:bg-[var(--surface-subtle)] cursor-pointer"
                          >
                            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Buka {mod.shortTitle}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onRetryQuestions([m.questionId], `Latih Ulang Soal ${m.questionId}`, 'study')
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--surface-subtle)] cursor-pointer"
                          >
                            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Uji Soal Ini</span>
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {/* TAB 4: SESSION LOG */}
          {activeTab === 'sessions' && (
            <section className="space-y-3">
              {sessions.map((sess) => {
                const isExpanded = expandedSessionId === sess.id;
                const batchLabel = BATCH_META[sess.batch]?.shortLabel ?? sess.batch;
                const wrongIdsInSession = sess.items
                  .filter((i) => !i.isCorrect)
                  .map((i) => i.questionId);
                const projTiu =
                  typeof sess.projectedTiuScore === 'number'
                    ? sess.projectedTiuScore
                    : computeBknScores(sess.correctCount, sess.totalQuestions).projectedTiuScore;
                const avgSec =
                  sess.totalQuestions > 0
                    ? Math.round(sess.durationSec / sess.totalQuestions)
                    : 0;

                return (
                  <article
                    key={sess.id}
                    className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] overflow-hidden"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5">
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() =>
                          setExpandedSessionId(isExpanded ? null : sess.id)
                        }
                        className="flex flex-1 flex-wrap items-center justify-between gap-3 text-left cursor-pointer"
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-sm font-bold text-[var(--ink)]">
                            <span>
                              {sess.mode === 'exam' ? 'Simulasi CAT BKN' : 'Mode Belajar'} · {batchLabel}
                            </span>
                            <span
                              className={`font-mono text-xs font-semibold tabular-nums ${
                                sess.accuracyPct >= 80
                                  ? 'text-[var(--valid)]'
                                  : sess.accuracyPct >= 60
                                    ? 'text-[var(--warn)]'
                                    : 'text-[var(--invalid)]'
                              }`}
                            >
                              {sess.accuracyPct}% ({sess.correctCount}/{sess.totalQuestions})
                            </span>
                            {sess.mode === 'exam' && (
                              <span className="font-mono text-xs font-semibold text-[var(--accent)] tabular-nums">
                                · TIU {projTiu}/{BKN_TIU_MAX_SCORE}
                              </span>
                            )}
                          </div>
                          <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[var(--ink-muted)] tabular-nums">
                            <span>{formatDateId(sess.completedAt)}</span>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3 w-3" aria-hidden="true" />
                              {formatTimer(sess.durationSec)} ({avgSec} dtk/soal)
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{sess.wrongCount} salah</span>
                            {sess.timedOut && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-semibold text-[var(--warn)]">Waktu Habis</span>
                              </>
                            )}
                          </div>
                        </div>

                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)]">
                          <span>{isExpanded ? 'Tutup rincian' : 'Lihat rincian'}</span>
                          {isExpanded ? (
                            <ChevronUp className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="h-4 w-4" aria-hidden="true" />
                          )}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onDeleteSession(sess.id)}
                        aria-label={`Hapus sesi ${formatDateId(sess.completedAt)}`}
                        className="no-print inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--ink-muted)] hover:border-[var(--invalid)] hover:text-[var(--invalid)] cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="border-t border-[var(--border-hairline)] bg-[var(--canvas)] p-4 sm:p-5 space-y-3">
                        {wrongIdsInSession.length > 0 && (
                          <div className="no-print flex justify-end">
                            <button
                              type="button"
                              onClick={() =>
                                onRetryQuestions(
                                  wrongIdsInSession,
                                  `Ulang ${wrongIdsInSession.length} Soal Salah`,
                                  'study'
                                )
                              }
                              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent)]/35 bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--accent)] cursor-pointer"
                            >
                              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Latih Ulang {wrongIdsInSession.length} Soal Salah Sesi Ini</span>
                            </button>
                          </div>
                        )}

                        <div className="space-y-2.5">
                          {sess.items.map((item, idx) => (
                            <div
                              key={`${sess.id}-${item.questionId}-${idx}`}
                              className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] p-3.5 text-xs sm:text-sm space-y-1.5"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2 tabular-nums">
                                <span className="font-mono font-semibold text-[var(--ink)]">
                                  {idx + 1}. {item.questionId} · Batch {item.batch} · {item.scheme}
                                  {typeof item.timeSpentSec === 'number'
                                    ? ` · ${item.timeSpentSec} dtk`
                                    : ''}
                                  {item.wasFlagged ? ' · Ragu' : ''}
                                </span>
                                <span
                                  className={`inline-flex items-center gap-1 font-semibold ${
                                    item.isCorrect
                                      ? 'text-[var(--valid)]'
                                      : 'text-[var(--invalid)]'
                                  }`}
                                >
                                  {item.wasFlagged && (
                                    <Flag className="h-3 w-3 text-[var(--warn)]" aria-label="Ditandai ragu" />
                                  )}
                                  {item.isCorrect ? (
                                    <>
                                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                      <span>Benar</span>
                                    </>
                                  ) : (
                                    <>
                                      <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                      <span>{item.unanswered ? 'Kosong' : 'Salah'}</span>
                                    </>
                                  )}
                                </span>
                              </div>

                              {!item.isCorrect && (
                                <div className="text-[var(--ink-muted)] space-y-1">
                                  <div>
                                    <strong className="text-[var(--invalid)]">Jawabanmu: </strong>
                                    {item.unanswered ? '(Tidak dijawab)' : item.chosenText}
                                  </div>
                                  {item.chosenReason && (
                                    <div>
                                      <strong>Alasan gugur: </strong>
                                      {item.chosenReason}
                                    </div>
                                  )}
                                  <div>
                                    <strong className="text-[var(--valid)]">Kunci sah: </strong>
                                    {item.correctText}
                                  </div>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </section>
          )}
        </>
      )}
    </div>
  );
}
