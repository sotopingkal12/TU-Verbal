import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  Check,
  Cloud,
  CloudOff,
  Download,
  LogIn,
  LogOut,
  Upload,
  User as UserIcon,
  X,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import type { AvatarColor, UserProfile } from '../types';

interface ProfileModalProps {
  open: boolean;
  onClose: () => void;
  profile: UserProfile;
  onSaveProfile: (next: UserProfile) => void;
  authUser: User | null;
  authError: string | null;
  syncStatus: 'idle' | 'syncing' | 'synced' | 'error';
  onSignInGoogle: () => void;
  onSignOut: () => void;
  onExportBackup: () => void;
  onImportBackup: (rawJson: string) => { ok: boolean; message: string };
}

export const AVATAR_BG: Record<AvatarColor, string> = {
  indigo: 'bg-[#3730a3] text-white',
  emerald: 'bg-[#047857] text-white',
  amber: 'bg-[#b45309] text-white',
  rose: 'bg-[#be123c] text-white',
  teal: 'bg-[#0f766e] text-white',
  slate: 'bg-[#334155] text-white',
};

const COLOR_OPTIONS: { id: AvatarColor; label: string; swatch: string }[] = [
  { id: 'indigo', label: 'Indigo', swatch: '#3730a3' },
  { id: 'emerald', label: 'Hijau', swatch: '#047857' },
  { id: 'teal', label: 'Teal', swatch: '#0f766e' },
  { id: 'amber', label: 'Amber', swatch: '#b45309' },
  { id: 'rose', label: 'Rose', swatch: '#be123c' },
  { id: 'slate', label: 'Slate', swatch: '#334155' },
];

export function getInitials(name: string): string {
  const parts = (name || 'P').trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'P';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function ProfileModal({
  open,
  onClose,
  profile,
  onSaveProfile,
  authUser,
  authError,
  syncStatus,
  onSignInGoogle,
  onSignOut,
  onExportBackup,
  onImportBackup,
}: ProfileModalProps) {
  const [displayName, setDisplayName] = useState(profile.displayName);
  const [targetFormation, setTargetFormation] = useState(profile.targetFormation);
  const [targetScore, setTargetScore] = useState(String(profile.targetScore));
  const [dailyGoal, setDailyGoal] = useState(String(profile.dailyGoal));
  const [avatarColor, setAvatarColor] = useState<AvatarColor>(profile.avatarColor);
  const [formError, setFormError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);
  const [importFeedback, setImportFeedback] = useState<{ ok: boolean; message: string } | null>(
    null
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setDisplayName(profile.displayName);
    setTargetFormation(profile.targetFormation);
    setTargetScore(String(profile.targetScore));
    setDailyGoal(String(profile.dailyGoal));
    setAvatarColor(profile.avatarColor);
    setFormError(null);
    setSavedNotice(false);
    setImportFeedback(null);
    // Only reset modal fields & notices when opening the modal
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = displayName.trim();
    if (!cleanName) {
      setFormError('Nama panggilan wajib diisi (minimal 1 karakter).');
      return;
    }
    const parsedScore = Number(targetScore);
    const parsedDaily = Number(dailyGoal);
    if (!Number.isFinite(parsedScore) || parsedScore < 50 || parsedScore > 175) {
      setFormError('Target skor TIU harus antara 50 sampai 175.');
      return;
    }
    if (!Number.isFinite(parsedDaily) || parsedDaily < 1 || parsedDaily > 80) {
      setFormError('Target harian soal harus antara 1 sampai 80.');
      return;
    }

    setFormError(null);
    onSaveProfile({
      displayName: cleanName.slice(0, 80),
      targetFormation: targetFormation.trim().slice(0, 100),
      targetScore: Math.round(parsedScore),
      dailyGoal: Math.round(parsedDaily),
      avatarColor,
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2200);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = onImportBackup(String(reader.result ?? ''));
      setImportFeedback(result);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
    >
      <div
        className="fixed inset-0 bg-slate-950/55 backdrop-blur-[1px]"
        onClick={onClose}
      />

      <div className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 shadow-xl sm:p-6">
        <div className="flex items-start justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-display text-sm font-bold ${AVATAR_BG[avatarColor]}`}
              aria-hidden="true"
            >
              {getInitials(displayName)}
            </div>
            <div>
              <h2
                id="profile-modal-title"
                className="font-display text-lg font-bold text-[var(--ink)]"
              >
                Akun &amp; Personalisasi Belajar
              </h2>
              <p className="text-xs text-[var(--ink-muted)]">
                Simpan target CPNS, progres modul, dan riwayat sesi Anda.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pengaturan profil"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--ink-muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Cloud Account Section */}
        <section className="mt-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              {authUser ? (
                <Cloud className="h-4 w-4 text-[var(--valid)]" aria-hidden="true" />
              ) : (
                <CloudOff className="h-4 w-4 text-[var(--ink-muted)]" aria-hidden="true" />
              )}
              <div>
                <div className="text-sm font-semibold text-[var(--ink)]">
                  {authUser ? 'Akun Google Terhubung' : 'Mode Lokal (Browser Ini)'}
                </div>
                <div className="text-xs text-[var(--ink-muted)]">
                  {authUser
                    ? `${authUser.email ?? authUser.displayName ?? 'Pengguna'} · ${
                        syncStatus === 'syncing'
                          ? 'Menyinkronkan...'
                          : syncStatus === 'error'
                            ? 'Sinkronisasi tertunda (tersimpan lokal)'
                            : 'Tersinkron ke cloud'
                      }`
                    : 'Masuk dengan Google agar riwayat sesi & profil tersinkron lintas perangkat.'}
                </div>
              </div>
            </div>

            {authUser ? (
              <button
                type="button"
                onClick={onSignOut}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--surface-subtle)] cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Keluar</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onSignInGoogle}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-btn)] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-btn-hover)] transition-colors cursor-pointer"
              >
                <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Masuk dengan Google</span>
              </button>
            )}
          </div>

          {authError && (
            <div className="mt-3 rounded-lg border border-[var(--warn)]/35 bg-[var(--warn-soft)] p-3 text-xs text-[var(--ink)] leading-relaxed">
              {authError}
            </div>
          )}
        </section>

        {/* Personalization Form */}
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="profile-name"
              className="mb-1 block text-xs font-semibold text-[var(--ink)]"
            >
              Nama Panggilan
            </label>
            <div className="relative">
              <UserIcon
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]"
                aria-hidden="true"
              />
              <input
                id="profile-name"
                type="text"
                maxLength={80}
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Contoh: Rina Pratama"
                className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] py-2 pl-9 pr-3 text-sm text-[var(--ink)]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="profile-formation"
              className="mb-1 block text-xs font-semibold text-[var(--ink)]"
            >
              Target Formasi / Instansi CPNS (Opsional)
            </label>
            <input
              id="profile-formation"
              type="text"
              maxLength={100}
              value={targetFormation}
              onChange={(e) => setTargetFormation(e.target.value)}
              placeholder="Contoh: Analis Kebijakan / Auditor / Pranata Komputer"
              className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 text-sm text-[var(--ink)]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="profile-target-score"
                className="mb-1 block text-xs font-semibold text-[var(--ink)]"
              >
                Target Skor TIU (50–175)
              </label>
              <input
                id="profile-target-score"
                type="number"
                min={50}
                max={175}
                value={targetScore}
                onChange={(e) => setTargetScore(e.target.value)}
                className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 font-mono text-sm font-semibold text-[var(--ink)] tabular-nums"
              />
            </div>

            <div>
              <label
                htmlFor="profile-daily-goal"
                className="mb-1 block text-xs font-semibold text-[var(--ink)]"
              >
                Target Harian (Soal/Hari)
              </label>
              <input
                id="profile-daily-goal"
                type="number"
                min={1}
                max={80}
                value={dailyGoal}
                onChange={(e) => setDailyGoal(e.target.value)}
                className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 font-mono text-sm font-semibold text-[var(--ink)] tabular-nums"
              />
            </div>
          </div>

          <div>
            <span className="mb-2 block text-xs font-semibold text-[var(--ink)]">
              Warna Avatar Profil
            </span>
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Pilih warna avatar">
              {COLOR_OPTIONS.map((c) => {
                const selected = avatarColor === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    aria-label={c.label}
                    onClick={() => setAvatarColor(c.id)}
                    className={`flex h-8 w-8 items-center justify-center rounded-lg border-2 transition-transform cursor-pointer ${
                      selected
                        ? 'scale-105 border-[var(--ink)]'
                        : 'border-transparent opacity-80 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: c.swatch }}
                  >
                    {selected && <Check className="h-4 w-4 text-white" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          </div>

          {formError && (
            <p className="text-xs font-semibold text-[var(--invalid)]" role="alert">
              {formError}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-btn)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--accent-btn-hover)] transition-colors cursor-pointer"
            >
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>Simpan Profil</span>
            </button>

            {savedNotice && (
              <span className="text-xs font-semibold text-[var(--valid)]">
                Profil tersimpan.
              </span>
            )}
          </div>
        </form>

        {/* Local Backup Export / Import */}
        <section className="mt-6 border-t border-[var(--border-hairline)] pt-4">
          <div className="mb-2.5 text-xs font-semibold text-[var(--ink)]">
            Cadangan &amp; Pemulihan Data (Offline / Pindah Browser)
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onExportBackup}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--surface-subtle)] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ekspor Backup (.json)</span>
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--surface-subtle)] cursor-pointer"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Impor Backup (.json)</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>
          {importFeedback && (
            <p
              className={`mt-2 text-xs font-medium ${
                importFeedback.ok ? 'text-[var(--valid)]' : 'text-[var(--invalid)]'
              }`}
            >
              {importFeedback.message}
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
