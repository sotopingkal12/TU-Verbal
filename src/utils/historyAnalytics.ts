import type {
  ModuleItem,
  QuizQuestion,
  QuizSessionRecord,
  UserProfile,
} from '../types';
import {
  ALL_BATCH_KEYS,
  BATCH_META,
  formatTimer,
  getQuestionBatchKey,
} from './logicEngine';
import {
  BKN_TARGET_SEC_PER_QUESTION,
  BKN_TIU_MAX_SCORE,
  BKN_TIU_PASSING_GRADE,
  classifySpeedQuadrant,
  computeBknScores,
  computeGlobalSpeedAnalytics,
  quadrantLabelId,
} from './catAnalytics';

export type MasteryLevel = 'mastered' | 'developing' | 'priority' | 'untested';

export interface BatchMasteryStat {
  batch: string;
  label: string;
  shortLabel: string;
  attempts: number;
  correct: number;
  wrong: number;
  accuracyPct: number;
  level: MasteryLevel;
}

export interface SchemeMasteryStat {
  scheme: string;
  moduleIdx: number;
  attempts: number;
  correct: number;
  wrong: number;
  accuracyPct: number;
  level: MasteryLevel;
}

export interface MistakeEntry {
  questionId: string;
  batch: number;
  scheme: string;
  moduleIdx: number;
  wrongCount: number;
  correctCount: number;
  attemptCount: number;
  lastWrongAt: string;
  lastChosenText: string;
  lastChosenReason: string;
  correctText: string;
  resolvedLater: boolean;
}

export interface MasteryAnalytics {
  totalSessions: number;
  totalAttempts: number;
  totalCorrect: number;
  totalWrong: number;
  totalUnanswered: number;
  overallAccuracyPct: number;
  totalDurationSec: number;
  avgSecPerQuestion: number;
  todayAttempts: number;
  uniqueAttemptedCount: number;
  masteredQuestionCount: number;
  unresolvedMistakeCount: number;
  byBatch: BatchMasteryStat[];
  byScheme: SchemeMasteryStat[];
  masteredSchemes: SchemeMasteryStat[];
  weakSchemes: SchemeMasteryStat[];
  mistakeBank: MistakeEntry[];
}

export const DEFAULT_USER_PROFILE: UserProfile = {
  displayName: 'Peserta CPNS',
  targetFormation: 'Formasi CPNS 2026',
  targetScore: 130,
  dailyGoal: 20,
  avatarColor: 'indigo',
};

export function classifyMastery(attempts: number, accuracyPct: number): MasteryLevel {
  if (attempts === 0) return 'untested';
  if (accuracyPct >= 80) return 'mastered';
  if (accuracyPct >= 60) return 'developing';
  return 'priority';
}

export function mergeSessionLists(
  localSessions: readonly QuizSessionRecord[],
  cloudSessions: readonly QuizSessionRecord[]
): QuizSessionRecord[] {
  const byId = new Map<string, QuizSessionRecord>();
  for (const s of [...localSessions, ...cloudSessions]) {
    if (!s || !s.id) continue;
    const prev = byId.get(s.id);
    if (!prev || s.completedAt > prev.completedAt) {
      byId.set(s.id, s);
    }
  }
  return Array.from(byId.values()).sort((a, b) =>
    b.completedAt.localeCompare(a.completedAt)
  );
}

/**
 * Pure analytics engine computing mastery per batch, error patterns per scheme,
 * mistake bank (with resolution tracking), and daily progress.
 */
export function computeMasteryAnalytics(
  sessions: readonly QuizSessionRecord[],
  todayIsoPrefix?: string
): MasteryAnalytics {
  const todayKey = todayIsoPrefix ?? new Date().toISOString().slice(0, 10);

  let totalAttempts = 0;
  let totalCorrect = 0;
  let totalWrong = 0;
  let totalUnanswered = 0;
  let totalDurationSec = 0;
  let todayAttempts = 0;

  const batchMap = new Map<string, { attempts: number; correct: number; wrong: number }>();
  for (const b of ALL_BATCH_KEYS) {
    batchMap.set(b, { attempts: 0, correct: 0, wrong: 0 });
  }

  const schemeMap = new Map<
    string,
    { moduleIdx: number; attempts: number; correct: number; wrong: number }
  >();

  // Track chronological per-question outcomes (oldest -> newest for resolution check)
  const chronological = sessions
    .slice()
    .sort((a, b) => a.completedAt.localeCompare(b.completedAt));

  const questionState = new Map<
    string,
    {
      batch: number;
      scheme: string;
      moduleIdx: number;
      wrongCount: number;
      correctCount: number;
      lastOutcomeCorrect: boolean;
      lastWrongAt: string;
      lastChosenText: string;
      lastChosenReason: string;
      correctText: string;
    }
  >();

  for (const sess of chronological) {
    totalDurationSec += Math.max(0, sess.durationSec || 0);
    const isToday = (sess.completedAt || '').startsWith(todayKey);

    for (const item of sess.items || []) {
      totalAttempts++;
      if (isToday) todayAttempts++;

      if (item.isCorrect) {
        totalCorrect++;
      } else {
        totalWrong++;
        if (item.unanswered) totalUnanswered++;
      }

      const bKey = getQuestionBatchKey({ questionId: item.questionId, batch: item.batch });
      const bStat = batchMap.get(bKey) ?? { attempts: 0, correct: 0, wrong: 0 };
      bStat.attempts++;
      if (item.isCorrect) bStat.correct++;
      else bStat.wrong++;
      batchMap.set(bKey, bStat);

      const sKey = item.scheme || 'Umum';
      const sStat = schemeMap.get(sKey) ?? {
        moduleIdx: item.moduleIdx ?? 0,
        attempts: 0,
        correct: 0,
        wrong: 0,
      };
      sStat.attempts++;
      if (item.isCorrect) sStat.correct++;
      else sStat.wrong++;
      schemeMap.set(sKey, sStat);

      const prevQ = questionState.get(item.questionId) ?? {
        batch: item.batch,
        scheme: sKey,
        moduleIdx: item.moduleIdx ?? 0,
        wrongCount: 0,
        correctCount: 0,
        lastOutcomeCorrect: false,
        lastWrongAt: '',
        lastChosenText: '',
        lastChosenReason: '',
        correctText: item.correctText || '',
      };

      if (item.isCorrect) {
        prevQ.correctCount++;
        prevQ.lastOutcomeCorrect = true;
      } else {
        prevQ.wrongCount++;
        prevQ.lastOutcomeCorrect = false;
        prevQ.lastWrongAt = sess.completedAt;
        prevQ.lastChosenText = item.unanswered
          ? '(Tidak dijawab)'
          : item.chosenText || '';
        prevQ.lastChosenReason = item.chosenReason || '';
      }
      if (item.correctText) prevQ.correctText = item.correctText;
      questionState.set(item.questionId, prevQ);
    }
  }

  const byBatch: BatchMasteryStat[] = ALL_BATCH_KEYS.map((b) => {
    const stat = batchMap.get(b)!;
    const acc = stat.attempts > 0 ? Math.round((stat.correct / stat.attempts) * 100) : 0;
    const meta = BATCH_META[b] ?? { label: `Batch ${b}`, shortLabel: `Batch ${b}` };
    return {
      batch: b,
      label: meta.label,
      shortLabel: meta.shortLabel,
      attempts: stat.attempts,
      correct: stat.correct,
      wrong: stat.wrong,
      accuracyPct: acc,
      level: classifyMastery(stat.attempts, acc),
    };
  });

  const byScheme: SchemeMasteryStat[] = Array.from(schemeMap.entries())
    .map(([scheme, stat]) => {
      const acc = stat.attempts > 0 ? Math.round((stat.correct / stat.attempts) * 100) : 0;
      return {
        scheme,
        moduleIdx: stat.moduleIdx,
        attempts: stat.attempts,
        correct: stat.correct,
        wrong: stat.wrong,
        accuracyPct: acc,
        level: classifyMastery(stat.attempts, acc),
      };
    })
    .sort((a, b) => {
      // Rank weakest / most errors first
      if (a.accuracyPct !== b.accuracyPct) return a.accuracyPct - b.accuracyPct;
      return b.wrong - a.wrong;
    });

  const masteredSchemes = byScheme
    .filter((s) => s.level === 'mastered')
    .sort((a, b) => b.accuracyPct - a.accuracyPct || b.attempts - a.attempts);

  const weakSchemes = byScheme
    .filter((s) => s.wrong > 0 && s.level !== 'mastered')
    .sort((a, b) => b.wrong - a.wrong || a.accuracyPct - b.accuracyPct);

  const mistakeBank: MistakeEntry[] = Array.from(questionState.entries())
    .filter(([, q]) => q.wrongCount > 0)
    .map(([questionId, q]) => ({
      questionId,
      batch: q.batch,
      scheme: q.scheme,
      moduleIdx: q.moduleIdx,
      wrongCount: q.wrongCount,
      correctCount: q.correctCount,
      attemptCount: q.wrongCount + q.correctCount,
      lastWrongAt: q.lastWrongAt,
      lastChosenText: q.lastChosenText,
      lastChosenReason: q.lastChosenReason,
      correctText: q.correctText,
      resolvedLater: q.lastOutcomeCorrect,
    }))
    .sort((a, b) => {
      // Unresolved mistakes first, then highest wrongCount, then newest
      if (a.resolvedLater !== b.resolvedLater) return a.resolvedLater ? 1 : -1;
      if (a.wrongCount !== b.wrongCount) return b.wrongCount - a.wrongCount;
      return b.lastWrongAt.localeCompare(a.lastWrongAt);
    });

  let masteredQuestionCount = 0;
  for (const q of questionState.values()) {
    if (q.lastOutcomeCorrect && q.correctCount > 0) masteredQuestionCount++;
  }

  const overallAccuracyPct =
    totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;
  const avgSecPerQuestion =
    totalAttempts > 0 ? Math.round(totalDurationSec / totalAttempts) : 0;

  return {
    totalSessions: sessions.length,
    totalAttempts,
    totalCorrect,
    totalWrong,
    totalUnanswered,
    overallAccuracyPct,
    totalDurationSec,
    avgSecPerQuestion,
    todayAttempts,
    uniqueAttemptedCount: questionState.size,
    masteredQuestionCount,
    unresolvedMistakeCount: mistakeBank.filter((m) => !m.resolvedLater).length,
    byBatch,
    byScheme,
    masteredSchemes,
    weakSchemes,
    mistakeBank,
  };
}

export function formatDateId(iso: string): string {
  if (!iso) return '-';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function levelLabelId(level: MasteryLevel): string {
  switch (level) {
    case 'mastered':
      return 'Dikuasai (>=80%)';
    case 'developing':
      return 'Cukup / Perlu Pemantapan (60-79%)';
    case 'priority':
      return 'Prioritas Perbaikan (<60%)';
    default:
      return 'Belum Diuji';
  }
}

/**
 * Generate a structured Markdown diagnostic assessment report highlighting
 * mastered topics, error patterns, priority questions, and session logs.
 */
export function buildAssessmentMarkdown(
  profile: UserProfile,
  analytics: MasteryAnalytics,
  sessions: readonly QuizSessionRecord[],
  bank: readonly QuizQuestion[],
  modules: readonly ModuleItem[],
  doneModules: readonly number[],
  exportedAtIso: string = new Date().toISOString()
): string {
  const bankById = new Map(bank.map((q) => [q.id, q]));
  const coreModuleIds = new Set(modules.filter((m) => !m.isReference).map((m) => m.id));
  const totalCore = coreModuleIds.size || 7;
  const coreDone = doneModules.filter((id) => coreModuleIds.has(id)).length;

  const lines: string[] = [
    '# Laporan Penilaian & Pola Kesalahan — Logika TIU CPNS 2026',
    '',
    `- **Nama Peserta**: ${profile.displayName}`,
    `- **Target Formasi**: ${profile.targetFormation || '-'}`,
    `- **Target Skor TIU**: ${profile.targetScore} (Target harian: ${profile.dailyGoal} soal/hari)`,
    `- **Tanggal Ekspor**: ${formatDateId(exportedAtIso)}`,
    `- **Progres Modul Inti**: ${coreDone}/${totalCore} modul selesai`,
    '',
    '## 1. Ringkasan Performa Keseluruhan',
    '',
    '| Metrik | Nilai |',
    '| --- | --- |',
    `| Total Sesi Tersimpan | ${analytics.totalSessions} sesi |`,
    `| Total Pengerjaan Soal | ${analytics.totalAttempts} kali (${analytics.uniqueAttemptedCount}/${bank.length} soal unik) |`,
    `| Jawaban Benar / Salah | ${analytics.totalCorrect} benar · ${analytics.totalWrong} salah (${analytics.totalUnanswered} kosong) |`,
    `| Akurasi Keseluruhan | **${analytics.overallAccuracyPct}%** |`,
    `| Total Waktu Latihan | ${formatTimer(analytics.totalDurationSec)} (rata-rata ${analytics.avgSecPerQuestion} dtk/soal) |`,
    `| Soal Belum Tuntas (Perlu Ulang) | ${analytics.unresolvedMistakeCount} soal |`,
    '',
    '## 2. Penguasaan per Batch Materi',
    '',
    '| Batch | Percobaan | Benar | Salah | Akurasi | Status Penilaian |',
    '| --- | ---: | ---: | ---: | ---: | --- |',
  ];

  for (const b of analytics.byBatch) {
    lines.push(
      `| ${b.label} | ${b.attempts} | ${b.correct} | ${b.wrong} | ${b.attempts > 0 ? `${b.accuracyPct}%` : '-'} | ${levelLabelId(b.level)} |`
    );
  }

  lines.push('', '## 3. Materi & Pola Logika yang Sudah Dikuasai (>= 80%)', '');
  if (analytics.masteredSchemes.length === 0) {
    lines.push('- Belum ada pola logika yang mencapai ambang penguasaan >= 80%.');
  } else {
    for (const s of analytics.masteredSchemes) {
      const modTitle =
        modules.find((m) => m.id === s.moduleIdx)?.shortTitle ?? `Modul ${s.moduleIdx + 1}`;
      lines.push(
        `- **${s.scheme}** (${modTitle}): ${s.accuracyPct}% (${s.correct}/${s.attempts} benar)`
      );
    }
  }

  lines.push('', '## 4. Pola Kesalahan Utama & Area Prioritas Perbaikan', '');
  if (analytics.weakSchemes.length === 0) {
    lines.push('- Tidak ditemukan pola kesalahan berulang (< 80%). Pertahankan konsistensi latihan acak.');
  } else {
    for (const s of analytics.weakSchemes) {
      const modTitle =
        modules.find((m) => m.id === s.moduleIdx)?.shortTitle ?? `Modul ${s.moduleIdx + 1}`;
      lines.push(
        `- **${s.scheme}** (${modTitle}) — Akurasi **${s.accuracyPct}%** (${s.wrong} salah dari ${s.attempts} percobaan) → *${levelLabelId(s.level)}*`
      );
    }
  }

  lines.push('', '## 5. Daftar Soal yang Pernah Salah (Bank Perbaikan)', '');
  if (analytics.mistakeBank.length === 0) {
    lines.push('- Belum ada catatan kesalahan soal.');
  } else {
    for (const m of analytics.mistakeBank) {
      const q = bankById.get(m.questionId);
      const status = m.resolvedLater ? 'Sudah pernah diperbaiki di sesi berikutnya' : 'BELUM TUNTAS';
      lines.push(`### ${m.questionId} · Batch ${m.batch} · ${m.scheme} [${status}]`);
      lines.push(`- **Frekuensi**: Salah ${m.wrongCount}x dari ${m.attemptCount}x percobaan`);
      if (q) {
        lines.push(`- **Premis**: ${q.premise}`);
      }
      if (m.lastChosenText) {
        lines.push(`- **Jawaban Salah Terakhir**: ${m.lastChosenText}`);
      }
      if (m.lastChosenReason) {
        lines.push(`- **Pola Jebakan / Alasan Gugur**: ${m.lastChosenReason}`);
      }
      if (m.correctText) {
        lines.push(`- **Kesimpulan Sah**: ${m.correctText}`);
      }
      if (q?.proof) {
        lines.push(`- **Bukti Formal**: ${q.proof}`);
      }
      lines.push('');
    }
  }

  const speed = computeGlobalSpeedAnalytics(sessions, BKN_TARGET_SEC_PER_QUESTION);

  lines.push('## 6. Analisis Kecepatan CAT BKN & Pola Penyita Waktu', '');
  if (speed.timedItemCount === 0 && speed.catSessionCount === 0) {
    lines.push('- Belum ada sesi dengan rekaman waktu per soal.');
  } else {
    lines.push(
      `- **Sesi Simulasi CAT**: ${speed.catSessionCount} sesi (${speed.passedCatCount} lulus ambang batas TIU ${BKN_TIU_PASSING_GRADE}/${BKN_TIU_MAX_SCORE})`
    );
    if (speed.avgProjectedTiu !== null) {
      lines.push(
        `- **Proyeksi Skor TIU (Skala 175)**: Rata-rata **${speed.avgProjectedTiu}/175** · Terbaik **${speed.bestProjectedTiu}/175**`
      );
    }
    if (speed.avgSecOverall !== null) {
      lines.push(
        `- **Kecepatan Pengerjaan**: Rata-rata **${speed.avgSecOverall} dtk/soal** (Patokan BKN: ${speed.targetSec} dtk/soal · Benar: ${speed.avgSecCorrect ?? '-'} dtk · Salah: ${speed.avgSecWrong ?? '-'} dtk)`
      );
      lines.push(
        `- **Kuadran Kecepatan vs Akurasi**: Cepat & Tepat (${speed.quadrants.fast_correct}) · Tepat tapi Lambat (${speed.quadrants.slow_correct}) · Cepat tapi Salah (${speed.quadrants.fast_wrong}) · Lambat & Salah (${speed.quadrants.slow_wrong})`
      );
    }
    if (speed.flaggedStats.totalFlagged > 0) {
      lines.push(
        `- **Efektivitas Tanda Ragu-ragu**: ${speed.flaggedStats.flaggedCorrect}/${speed.flaggedStats.totalFlagged} soal ragu berakhir benar (${speed.flaggedStats.flaggedAccuracyPct}%)`
      );
    }
    if (speed.slowestQuestions.length > 0) {
      lines.push('', '### Daftar Soal Penyita Waktu Terlama', '');
      lines.push('| ID Soal | Batch | Pola Logika | Rata-rata Detik | Akurasi |');
      lines.push('| --- | ---: | --- | ---: | ---: |');
      for (const sq of speed.slowestQuestions.slice(0, 8)) {
        lines.push(
          `| ${sq.questionId} | ${sq.batch} | ${sq.scheme} | ${sq.avgSec} dtk | ${sq.accuracyPct}% |`
        );
      }
    }
  }

  lines.push('', '## 7. Log Riwayat Sesi Pengerjaan', '');
  if (sessions.length === 0) {
    lines.push('- Belum ada riwayat sesi.');
  } else {
    lines.push('| Tanggal | Mode | Batch | Skor | Proyeksi TIU | Akurasi | Durasi |');
    lines.push('| --- | --- | --- | ---: | ---: | ---: | ---: |');
    for (const sess of sessions) {
      const batchLabel = BATCH_META[sess.batch]?.shortLabel ?? sess.batch;
      const proj =
        typeof sess.projectedTiuScore === 'number'
          ? sess.projectedTiuScore
          : computeBknScores(sess.correctCount, sess.totalQuestions).projectedTiuScore;
      lines.push(
        `| ${formatDateId(sess.completedAt)} | ${sess.mode === 'exam' ? 'Ujian CAT' : 'Belajar'}${sess.timedOut ? ' (Waktu Habis)' : ''} | ${batchLabel} | ${sess.correctCount}/${sess.totalQuestions} | ${proj}/${BKN_TIU_MAX_SCORE} | ${sess.accuracyPct}% | ${formatTimer(sess.durationSec)} |`
      );
    }
  }

  return lines.join('\n');
}

function escapeCsvCell(value: string | number | boolean): string {
  const str = String(value ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Generate UTF-8 BOM CSV file suitable for Excel / Google Sheets evaluation.
 */
export function buildAssessmentCsv(sessions: readonly QuizSessionRecord[]): string {
  const header = [
    'Session_ID',
    'Tanggal_Selesai',
    'Mode',
    'Batch_Sesi',
    'Proyeksi_Skor_TIU',
    'ID_Soal',
    'Batch_Soal',
    'Pola_Logika',
    'Status',
    'Durasi_Detik',
    'Target_Detik',
    'Kuadran_Kecepatan',
    'Ditandai_Ragu',
    'Jawaban_Peserta',
    'Kunci_Benar',
    'Alasan_Jebakan',
  ];

  const rows: string[] = [header.map(escapeCsvCell).join(',')];

  for (const sess of sessions) {
    const sessTarget =
      sess.targetSecPerQuestion && sess.targetSecPerQuestion > 0
        ? sess.targetSecPerQuestion
        : BKN_TARGET_SEC_PER_QUESTION;
    const projTiu =
      typeof sess.projectedTiuScore === 'number'
        ? sess.projectedTiuScore
        : computeBknScores(sess.correctCount, sess.totalQuestions).projectedTiuScore;

    for (const item of sess.items) {
      const status = item.isCorrect
        ? 'Benar'
        : item.unanswered
          ? 'Tidak Dijawab'
          : 'Salah';
      const hasTime = typeof item.timeSpentSec === 'number' && Number.isFinite(item.timeSpentSec);
      const quadLabel = hasTime
        ? quadrantLabelId(classifySpeedQuadrant(item.isCorrect, item.timeSpentSec!, sessTarget))
        : '';

      rows.push(
        [
          sess.id,
          sess.completedAt,
          sess.mode === 'exam' ? 'Ujian CAT' : 'Belajar',
          sess.batch,
          projTiu,
          item.questionId,
          item.batch,
          item.scheme,
          status,
          hasTime ? Math.round(item.timeSpentSec!) : '',
          sessTarget,
          quadLabel,
          item.wasFlagged ? 'Ya' : 'Tidak',
          item.unanswered ? '(Kosong)' : item.chosenText,
          item.correctText,
          item.isCorrect ? '' : item.chosenReason,
        ]
          .map(escapeCsvCell)
          .join(',')
      );
    }
  }

  return `\uFEFF${rows.join('\r\n')}`;
}

export interface PortableBackupData {
  version: 1;
  exportedAt: string;
  profile: UserProfile;
  doneModules: number[];
  seenQuestionIds: string[];
  sessions: QuizSessionRecord[];
}

export function buildBackupJson(
  profile: UserProfile,
  doneModules: readonly number[],
  seenQuestionIds: readonly string[],
  sessions: readonly QuizSessionRecord[]
): string {
  const payload: PortableBackupData = {
    version: 1,
    exportedAt: new Date().toISOString(),
    profile,
    doneModules: Array.from(new Set(doneModules)),
    seenQuestionIds: Array.from(new Set(seenQuestionIds)),
    sessions: sessions.slice(),
  };
  return JSON.stringify(payload, null, 2);
}

export function parseBackupJson(rawText: string): PortableBackupData | null {
  try {
    const parsed = JSON.parse(rawText) as Partial<PortableBackupData>;
    if (!parsed || typeof parsed !== 'object') return null;
    if (!Array.isArray(parsed.sessions)) return null;

    const validSessions = parsed.sessions.filter(
      (s): s is QuizSessionRecord =>
        Boolean(s && typeof s.id === 'string' && Array.isArray(s.items))
    );

    const p = parsed.profile ?? DEFAULT_USER_PROFILE;
    return {
      version: 1,
      exportedAt: typeof parsed.exportedAt === 'string' ? parsed.exportedAt : new Date().toISOString(),
      profile: {
        displayName:
          typeof p.displayName === 'string' && p.displayName.trim()
            ? p.displayName.trim().slice(0, 80)
            : DEFAULT_USER_PROFILE.displayName,
        targetFormation:
          typeof p.targetFormation === 'string'
            ? p.targetFormation.trim().slice(0, 100)
            : DEFAULT_USER_PROFILE.targetFormation,
        targetScore:
          typeof p.targetScore === 'number' && Number.isFinite(p.targetScore)
            ? Math.max(50, Math.min(175, Math.round(p.targetScore)))
            : DEFAULT_USER_PROFILE.targetScore,
        dailyGoal:
          typeof p.dailyGoal === 'number' && Number.isFinite(p.dailyGoal)
            ? Math.max(1, Math.min(239, Math.round(p.dailyGoal)))
            : DEFAULT_USER_PROFILE.dailyGoal,
        avatarColor: p.avatarColor ?? 'indigo',
      },
      doneModules: Array.isArray(parsed.doneModules)
        ? parsed.doneModules.filter((n): n is number => typeof n === 'number')
        : [],
      seenQuestionIds: Array.isArray(parsed.seenQuestionIds)
        ? parsed.seenQuestionIds.filter((s): s is string => typeof s === 'string')
        : [],
      sessions: validSessions,
    };
  } catch {
    return null;
  }
}

export function triggerTextDownload(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
