import { AlignJustify, BookOpen, Eye, Moon, Sun } from 'lucide-react';
import type { AppView, FontScale, ThemeMode, UserProfile } from '../types';

interface ReadingToolbarProps {
  activeView: AppView;
  onSelectView: (view: AppView) => void;
  theme: ThemeMode;
  onChangeTheme: (theme: ThemeMode) => void;
  dyslexia: boolean;
  onToggleDyslexia: () => void;
  readingGuide: boolean;
  onToggleReadingGuide: () => void;
  fontScale: FontScale;
  onChangeFontScale: (scale: FontScale) => void;
  profile: UserProfile;
  completedCoreCount: number;
  totalCoreCount: number;
  todayAttempts: number;
  sessionCount: number;
}

const MOBILE_NAV_ITEMS: { id: AppView; label: string }[] = [
  { id: 'modules', label: 'Modul' },
  { id: 'labs', label: 'Lab' },
  { id: 'quiz', label: 'Soal' },
  { id: 'history', label: 'Riwayat' },
];

const SCALES: { id: FontScale; label: string; aria: string }[] = [
  { id: 'sm', label: 'A-', aria: 'Ukuran teks ringkas' },
  { id: 'md', label: 'A', aria: 'Ukuran teks standar' },
  { id: 'lg', label: 'A+', aria: 'Ukuran teks besar' },
];

const THEMES: { id: ThemeMode; label: string; aria: string }[] = [
  { id: 'light', label: 'Terang', aria: 'Tema terang standar' },
  { id: 'warm', label: 'Sepia', aria: 'Tema hangat sepia nyaman di mata' },
  { id: 'dark', label: 'Gelap', aria: 'Tema gelap lembut' },
];

export function ReadingToolbar({
  activeView,
  onSelectView,
  theme,
  onChangeTheme,
  dyslexia,
  onToggleDyslexia,
  readingGuide,
  onToggleReadingGuide,
  fontScale,
  onChangeFontScale,
  profile,
  completedCoreCount,
  totalCoreCount,
  todayAttempts,
  sessionCount,
}: ReadingToolbarProps) {
  const firstName = (profile.displayName || 'Peserta').trim().split(/\s+/)[0];

  return (
    <div className="no-print border-b border-[var(--border-hairline)] bg-[var(--canvas)]">
      {/* Mobile-only 4-tab primary navigation bar */}
      <nav
        aria-label="Navigasi Mobile"
        className="grid grid-cols-4 border-b border-[var(--border-hairline)] bg-[var(--surface)] md:hidden"
      >
        {MOBILE_NAV_ITEMS.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectView(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative min-h-[44px] px-1.5 py-2.5 text-center text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                isActive
                  ? 'text-[var(--accent)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {item.label}
              {item.id === 'history' && sessionCount > 0 ? ` (${sessionCount})` : ''}
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-2.5 bottom-0 h-0.5 bg-[var(--accent)]"
                />
              )}
            </button>
          );
        })}
      </nav>

      <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-2.5 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Left: Personal Greeting & Quiet Progress Summary */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[var(--ink-muted)] tabular-nums">
          <span className="font-semibold text-[var(--ink)]">Halo, {firstName}</span>
          <span aria-hidden="true">·</span>
          <span>
            Modul:{' '}
            <strong className="font-semibold text-[var(--ink)]">
              {completedCoreCount}/{totalCoreCount}
            </strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Hari ini:{' '}
            <strong className="font-semibold text-[var(--ink)]">
              {todayAttempts}/{profile.dailyGoal}
            </strong>{' '}
            soal
          </span>
        </div>

        {/* Right: Global Eye-Comfort & Dyslexia Controls */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {/* Global Font Scale */}
          <div
            role="group"
            aria-label="Ukuran teks global"
            className="inline-flex items-center rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] p-0.5"
          >
            {SCALES.map((s) => {
              const active = fontScale === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onChangeFontScale(s.id)}
                  aria-label={s.aria}
                  aria-pressed={active}
                  className={`rounded-md px-2 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--surface-subtle)] text-[var(--accent)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {s.label}
                </button>
              );
            })}
          </div>

          {/* 3-Mode Eye-Comfort Theme Switcher */}
          <div
            role="group"
            aria-label="Mode warna nyaman mata"
            className="inline-flex items-center rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] p-0.5"
          >
            {THEMES.map((t) => {
              const active = theme === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onChangeTheme(t.id)}
                  aria-label={t.aria}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--surface-subtle)] text-[var(--accent)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {t.id === 'light' && <Sun className="h-3.5 w-3.5" aria-hidden="true" />}
                  {t.id === 'warm' && <Eye className="h-3.5 w-3.5" aria-hidden="true" />}
                  {t.id === 'dark' && <Moon className="h-3.5 w-3.5" aria-hidden="true" />}
                  <span className="hidden sm:inline">{t.label}</span>
                </button>
              );
            })}
          </div>

          {/* Global Dyslexia Toggle */}
          <button
            type="button"
            onClick={onToggleDyslexia}
            aria-pressed={dyslexia}
            title="Mode Ramah Disleksia & Fokus (Font Lexend, spasi lega, bebas miring di seluruh halaman)"
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              dyslexia
                ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                : 'border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              Disleksia
              <span className="hidden md:inline">: {dyslexia ? 'Aktif' : 'Mati'}</span>
            </span>
          </button>

          {/* Optional Reading Ruler */}
          <button
            type="button"
            onClick={onToggleReadingGuide}
            aria-pressed={readingGuide}
            title="Penggaris baca horizontal untuk membantu fokus baris"
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              readingGuide
                ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                : 'border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            <AlignJustify className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Penggaris</span>
          </button>
        </div>
      </div>
    </div>
  );
}
