import { BookOpen, Moon, Sun } from 'lucide-react';
import type { AppView, FontScale, ThemeMode } from '../types';

interface ReadingToolbarProps {
  activeView: AppView;
  onSelectView: (view: AppView) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  dyslexia: boolean;
  onToggleDyslexia: () => void;
  fontScale: FontScale;
  onChangeFontScale: (scale: FontScale) => void;
  completedCoreCount: number;
  totalCoreCount: number;
  seenQuestionCount: number;
  totalQuestionCount: number;
}

const MOBILE_NAV_ITEMS: { id: AppView; label: string }[] = [
  { id: 'modules', label: 'Modul' },
  { id: 'labs', label: 'Lab Interaktif' },
  { id: 'quiz', label: 'Bank Soal' },
];

const SCALES: { id: FontScale; label: string; aria: string }[] = [
  { id: 'sm', label: 'A-', aria: 'Ukuran teks ringkas' },
  { id: 'md', label: 'A', aria: 'Ukuran teks standar' },
  { id: 'lg', label: 'A+', aria: 'Ukuran teks besar' },
];

export function ReadingToolbar({
  activeView,
  onSelectView,
  theme,
  onToggleTheme,
  dyslexia,
  onToggleDyslexia,
  fontScale,
  onChangeFontScale,
  completedCoreCount,
  totalCoreCount,
  seenQuestionCount,
  totalQuestionCount,
}: ReadingToolbarProps) {
  return (
    <div className="border-b border-[var(--border-hairline)] bg-[var(--canvas)]">
      {/* Mobile-only clean primary navigation bar (non-sticky to preserve <15% sticky budget) */}
      <nav
        aria-label="Navigasi Mobile"
        className="grid grid-cols-3 border-b border-[var(--border-hairline)] bg-[var(--surface)] md:hidden"
      >
        {MOBILE_NAV_ITEMS.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectView(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative min-h-[44px] px-2 py-2.5 text-center text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                isActive
                  ? 'text-[var(--accent)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {item.label}
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-3 bottom-0 h-0.5 bg-[var(--accent)]"
                />
              )}
            </button>
          );
        })}
      </nav>

      <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-2.5 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Left: Quiet unboxed progress summary */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[var(--ink-muted)] tabular-nums">
          <span className="hidden sm:inline">Kurikulum TIU CPNS 2026</span>
          <span aria-hidden="true" className="hidden sm:inline">·</span>
          <span>
            Modul: <strong className="font-semibold text-[var(--ink)]">{completedCoreCount}/{totalCoreCount}</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Soal terlatih: <strong className="font-semibold text-[var(--ink)]">{seenQuestionCount}/{totalQuestionCount}</strong>
          </span>
        </div>

        {/* Right: Ergonomic Reading & Display Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <div
            role="group"
            aria-label="Ukuran teks bacaan"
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
                  className={`rounded-md px-2 py-1 text-xs font-semibold transition-colors cursor-pointer sm:px-2.5 ${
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

          <button
            type="button"
            onClick={onToggleDyslexia}
            aria-pressed={dyslexia}
            title="Mode Ramah Baca untuk fokus, ASD, ADHD, dan Disleksia"
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:px-3 ${
              dyslexia
                ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                : 'border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              Ramah Baca
              <span className="hidden sm:inline">: {dyslexia ? 'Aktif' : 'Mati'}</span>
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Beralih ke mode terang' : 'Beralih ke mode gelap'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:px-3"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Terang</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Gelap</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
