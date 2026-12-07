import { Menu, Shuffle } from 'lucide-react';
import type { AppView, UserProfile } from '../types';
import { AVATAR_BG, getInitials } from './ProfileModal';

interface TopBarProps {
  activeView: AppView;
  onSelectView: (view: AppView) => void;
  onQuickRandomQuiz: () => void;
  onOpenMobileModules?: () => void;
  profile: UserProfile;
  isCloudSignedIn: boolean;
  onOpenProfile: () => void;
  sessionCount: number;
}

const NAV_ITEMS: { id: AppView; label: string }[] = [
  { id: 'modules', label: 'Modul' },
  { id: 'labs', label: 'Lab Interaktif' },
  { id: 'quiz', label: 'Bank Soal' },
  { id: 'history', label: 'Riwayat' },
];

export function TopBar({
  activeView,
  onSelectView,
  onQuickRandomQuiz,
  onOpenMobileModules,
  profile,
  isCloudSignedIn,
  onOpenProfile,
  sessionCount,
}: TopBarProps) {
  const firstName = (profile.displayName || 'Profil').trim().split(/\s+/)[0].slice(0, 14);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--surface)]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[1360px] items-center justify-between gap-3 px-4 sm:gap-6 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <div className="flex items-center gap-2 shrink-0">
          {activeView === 'modules' && onOpenMobileModules && (
            <button
              type="button"
              onClick={onOpenMobileModules}
              aria-label="Buka daftar modul"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--ink)] hover:bg-[var(--surface-subtle)] lg:hidden cursor-pointer"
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
            className="font-display text-sm font-bold tracking-tight text-[var(--ink)] whitespace-nowrap shrink-0 hover:opacity-85 transition-opacity sm:text-[1.04rem]"
          >
            Logika CPNS 2026
          </a>
        </div>

        {/* Zone 2: Clean single-line text navigation (md+) */}
        <nav aria-label="Navigasi Utama" className="hidden md:flex items-center gap-6">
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
                <span>{item.label}</span>
                {item.id === 'history' && sessionCount > 0 && (
                  <span className="ml-1 font-mono text-[0.72rem] opacity-75 tabular-nums">
                    ({sessionCount})
                  </span>
                )}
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

        {/* Zone 3: Personal Profile Button + Single Primary CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenProfile}
            aria-label={`Akun dan profil ${profile.displayName}`}
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-2 py-1.5 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:px-2.5"
          >
            <span
              className={`relative inline-flex h-6 w-6 items-center justify-center rounded-md font-display text-[0.68rem] font-bold ${AVATAR_BG[profile.avatarColor]}`}
              aria-hidden="true"
            >
              {getInitials(profile.displayName)}
              {isCloudSignedIn && (
                <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[#34d399] ring-2 ring-[var(--surface)]" />
              )}
            </span>
            <span className="hidden sm:inline">{firstName}</span>
          </button>

          <button
            type="button"
            onClick={onQuickRandomQuiz}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-btn)] px-3 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-btn-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:px-3.5 sm:text-sm"
          >
            <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Latihan Acak</span>
          </button>
        </div>
      </div>
    </header>
  );
}
