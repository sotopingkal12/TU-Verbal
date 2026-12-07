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
  History,
  Printer,
  RotateCcw,
  Trash2,
  Upload,
  XCircle,
} from 'lucide-react';
import type {
  ModuleItem,
  QuizQuestion,
  QuizSessionRecord,
  UserProfile,
} from '../types';
import { BATCH_META, formatTimer } from '../utils/logicEngine';
import {
  buildAssessmentCsv,
  buildAssessmentMarkdown,
  computeMasteryAnalytics,
  formatDateId,
  triggerTextDownload,
  type MasteryLevel,
} from '../utils/historyAnalytics';

interface HistoryViewProps {
  profile: UserProfile;
  sessions: readonly QuizSessionRecord[];
  bank: readonly QuizQuestion[];
  modules: readonly ModuleItem[];
  doneModules: readonly number[];
  onRetryQuestions: (questionIds: string[], label: string) => void;
  onDeleteSession: (sessionId: string) => void;
  onOpenModule: (moduleIdx: number) => void;
  onJumpToQuiz: () => void;
  onExportBackup: () => void;
  onImportBackup: (rawJson: string) => { ok: boolean; message: string };
}

type HistoryTab = 'overview' | 'mistakes' | 'sessions';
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
    showToast('Laporan Penilaian (.md) berhasil diunduh.');
  };

  const handleExportCsv = () => {
    const csv = buildAssessmentCsv(sessions);
    const dateTag = new Date().toISOString().slice(0, 10);
    triggerTextDownload(
      `riwayat-pengerjaan-tiu-${dateTag}.csv`,
      csv,
      'text/csv;charset=utf-8'
    );
    showToast('Tabel Riwayat Excel (.csv) berhasil diunduh.');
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
              Riwayat Sesi &amp; Analisis Pola Kesalahan
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-[var(--ink-muted)]">
              Pantau materi yang sudah dikuasai, lacak soal yang sering salah, dan ekspor laporan penilaian lengkap untuk evaluasi mandiri maupun bimbingan.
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
              {analytics.totalAttempts} total jawaban · {formatTimer(analytics.totalDurationSec)}
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4">
            <div className="text-xs text-[var(--ink-muted)]">Akurasi Keseluruhan</div>
            <div className="mt-1 font-mono text-2xl font-bold text-[var(--accent)] tabular-nums">
              {analytics.totalAttempts > 0 ? `${analytics.overallAccuracyPct}%` : '—'}
            </div>
            <div className="mt-0.5 text-xs text-[var(--ink-muted)] tabular-nums">
              {analytics.totalCorrect} benar · {analytics.totalWrong} salah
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
            <div className="text-xs text-[var(--ink-muted)]">Soal Belum Tuntas</div>
            <div className="mt-1 font-mono text-2xl font-bold text-[var(--invalid)] tabular-nums">
              {analytics.unresolvedMistakeCount}
            </div>
            <div className="mt-0.5 text-xs text-[var(--ink-muted)] tabular-nums">
              {analytics.masteredQuestionCount}/{bank.length} soal dikuasai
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
            Selesaikan minimal satu sesi di Bank Soal (Mode Belajar atau Simulasi CAT) agar sistem dapat memetakan materi yang dikuasai, pola kesalahan, dan laporan penilaian Anda.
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
                    `Perbaikan ${unresolvedIds.length} Soal Belum Tuntas`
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
              {/* Batch Mastery */}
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

              {/* Scheme Error Patterns vs Mastered */}
              <section className="space-y-6">
                {/* Weak / Priority Patterns */}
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
                        const mod = modules[s.moduleIdx] ?? modules[0];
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

                {/* Mastered Patterns */}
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

          {/* TAB 2: MISTAKE BANK */}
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
                    const mod = modules[m.moduleIdx] ?? modules[0];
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
                              onRetryQuestions([m.questionId], `Latih Ulang Soal ${m.questionId}`)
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

          {/* TAB 3: SESSION LOG */}
          {activeTab === 'sessions' && (
            <section className="space-y-3">
              {sessions.map((sess) => {
                const isExpanded = expandedSessionId === sess.id;
                const batchLabel = BATCH_META[sess.batch]?.shortLabel ?? sess.batch;
                const wrongIdsInSession = sess.items
                  .filter((i) => !i.isCorrect)
                  .map((i) => i.questionId);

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
                              {sess.mode === 'exam' ? 'Simulasi CAT' : 'Mode Belajar'} · {batchLabel}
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
                          </div>
                          <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[var(--ink-muted)] tabular-nums">
                            <span>{formatDateId(sess.completedAt)}</span>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3 w-3" aria-hidden="true" />
                              {formatTimer(sess.durationSec)}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{sess.wrongCount} salah</span>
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
                                  `Ulang ${wrongIdsInSession.length} Soal Salah`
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
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="font-mono font-semibold text-[var(--ink)]">
                                  {idx + 1}. {item.questionId} · Batch {item.batch} · {item.scheme}
                                </span>
                                <span
                                  className={`inline-flex items-center gap-1 font-semibold ${
                                    item.isCorrect
                                      ? 'text-[var(--valid)]'
                                      : 'text-[var(--invalid)]'
                                  }`}
                                >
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
