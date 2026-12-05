import { Menu, Shuffle } from 'lucide-react';
import type { AppView } from '../types';

interface TopBarProps {
  activeView: AppView;
  onSelectView: (view: AppView) => void;
  onQuickRandomQuiz: () => void;
  onOpenMobileModules?: () => void;
}

const NAV_ITEMS: { id: AppView; label: string }[] = [
  { id: 'modules', label: 'Modul' },
  { id: 'labs', label: 'Lab Interaktif' },
  { id: 'quiz', label: 'Bank Soal' },
];

export function TopBar({
  activeView,
  onSelectView,
  onQuickRandomQuiz,
  onOpenMobileModules,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--surface)]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[1360px] items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <div className="flex items-center gap-2.5 shrink-0">
          {activeView === 'modules' && onOpenMobileModules && (
            <button
              type="button"
              onClick={onOpenMobileModules}
              aria-label="Buka daftar modul"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--ink)] hover:bg-[var(--surface-subtle)] lg:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onSelectView('modules');
            }}
            className="font-display text-base font-bold tracking-tight text-[var(--ink)] whitespace-nowrap shrink-0 hover:opacity-85 transition-opacity sm:text-[1.06rem]"
          >
            Logika CPNS 2026
          </a>
        </div>

        {/* Zone 2: Clean single-line text navigation (md+) */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectView(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-4 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[var(--accent)] font-semibold'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-[var(--accent)]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary CTA */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onQuickRandomQuiz}
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-btn)] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-btn-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:px-4 sm:text-sm"
          >
            <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Latihan Acak</span>
          </button>
        </div>
      </div>
    </header>
  );
}
