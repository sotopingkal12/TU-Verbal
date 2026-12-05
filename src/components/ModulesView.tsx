import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  Check,
  CheckCircle2,
  Circle,
  FlaskConical,
  Search,
  Shuffle,
  X,
} from 'lucide-react';
import type { LabId, ModuleItem } from '../types';
import {
  CORE_MODULE_COUNT,
  estimateReadMinutes,
  searchModules,
} from '../utils/logicEngine';

interface ModulesViewProps {
  modules: readonly ModuleItem[];
  activeModuleIdx: number;
  doneModules: readonly number[];
  mobileDrawerOpen: boolean;
  onCloseMobileDrawer: () => void;
  onSelectModule: (idx: number) => void;
  onToggleDone: (idx: number) => void;
  onOpenLab: (labId: LabId) => void;
  onJumpToQuiz: () => void;
}

export function ModulesView({
  modules,
  activeModuleIdx,
  doneModules,
  mobileDrawerOpen,
  onCloseMobileDrawer,
  onSelectModule,
  onToggleDone,
  onOpenLab,
  onJumpToQuiz,
}: ModulesViewProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const activeModule = modules[activeModuleIdx] ?? modules[0];
  const isDone = doneModules.includes(activeModule.id);
  const doneCoreCount = useMemo(
    () => doneModules.filter((id) => id < CORE_MODULE_COUNT).length,
    [doneModules]
  );
  const progressPct = Math.round((doneCoreCount / CORE_MODULE_COUNT) * 100);
  const readMinutes = useMemo(
    () => estimateReadMinutes(activeModule.searchText),
    [activeModule.searchText]
  );

  const searchHits = useMemo(
    () => searchModules(modules, searchQuery),
    [modules, searchQuery]
  );

  const coreHits = searchHits.filter((h) => !h.module.isReference);
  const refHits = searchHits.filter((h) => h.module.isReference);

  const handleSelect = (idx: number) => {
    onSelectModule(idx);
    onCloseMobileDrawer();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const sidebarContent = (
    <div className="flex flex-col gap-4">
      {/* Progress Summary */}
      <div className="pb-4 border-b border-[var(--border-hairline)]">
        <div className="flex items-baseline justify-between text-xs font-medium text-[var(--ink-muted)] mb-2">
          <span>Progres Kurikulum Inti</span>
          <span className="font-mono font-semibold text-[var(--ink)] tabular-nums">
            {doneCoreCount}/{CORE_MODULE_COUNT} ({progressPct}%)
          </span>
        </div>
        <div
          className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]"
          role="progressbar"
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Progres penyelesaian 7 modul inti"
        >
          <div
            className="h-full rounded-full bg-[var(--valid)] transition-[width] duration-200"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Search Input */}
      <div>
        <label htmlFor="module-search" className="sr-only">
          Cari istilah di seluruh modul
        </label>
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]"
            aria-hidden="true"
          />
          <input
            id="module-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari istilah (Bayes, Venn, De Morgan)..."
            className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] py-2 pl-9 pr-8 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Hapus pencarian"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
        {searchQuery.trim() && (
          <p className="mt-2 text-xs text-[var(--ink-muted)] tabular-nums">
            {searchHits.length > 0
              ? `Ditemukan di ${searchHits.length} bagian materi`
              : 'Tidak ada istilah yang cocok.'}
          </p>
        )}
      </div>

      {/* Core Modules List */}
      <nav aria-label="Daftar Modul Kurikulum" className="flex flex-col gap-1">
        <div className="px-2 pb-1 text-xs font-semibold text-[var(--ink-muted)]">
          7 Modul Pembelajaran
        </div>
        {coreHits.length === 0 && (
          <p className="px-2 py-2 text-xs text-[var(--ink-muted)]">
            Tidak ada modul inti yang cocok.
          </p>
        )}
        {coreHits.map(({ module: mod, snippet }) => {
          const isActive = mod.id === activeModule.id;
          const modDone = doneModules.includes(mod.id);
          return (
            <div
              key={mod.id}
              className={`group flex items-start gap-2 rounded-lg px-2 py-2 transition-colors ${
                isActive
                  ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'text-[var(--ink-muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]'
              }`}
            >
              <button
                type="button"
                onClick={() => onToggleDone(mod.id)}
                aria-label={
                  modDone
                    ? `Batalkan tanda selesai untuk ${mod.shortTitle}`
                    : `Tandai selesai ${mod.shortTitle}`
                }
                aria-pressed={modDone}
                className="mt-0.5 shrink-0 rounded text-[var(--ink-muted)] hover:text-[var(--valid)] cursor-pointer"
              >
                {modDone ? (
                  <CheckCircle2 className="h-4 w-4 text-[var(--valid)]" aria-hidden="true" />
                ) : (
                  <Circle className="h-4 w-4 opacity-60" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={() => handleSelect(mod.id)}
                className="flex-1 text-left cursor-pointer"
              >
                <div
                  className={`text-sm leading-snug ${
                    isActive ? 'font-semibold text-[var(--accent)]' : 'font-medium text-[var(--ink)]'
                  }`}
                >
                  {mod.shortTitle}
                </div>
                {snippet && (
                  <p className="mt-1 line-clamp-2 text-xs text-[var(--ink-muted)] leading-relaxed">
                    {snippet}
                  </p>
                )}
              </button>
            </div>
          );
        })}

        {/* Reference Section (Glosarium) */}
        {refHits.length > 0 && (
          <div className="mt-3 pt-3 border-t border-[var(--border-hairline)]">
            <div className="px-2 pb-1 text-xs font-semibold text-[var(--ink-muted)]">
              Referensi Cepat
            </div>
            {refHits.map(({ module: mod, snippet }) => {
              const isActive = mod.id === activeModule.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => handleSelect(mod.id)}
                  className={`flex w-full items-start gap-2.5 rounded-lg px-2 py-2 text-left transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                      : 'text-[var(--ink)] hover:bg-[var(--surface-subtle)]'
                  }`}
                >
                  <BookMarked className="mt-0.5 h-4 w-4 shrink-0 opacity-80" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium leading-snug">
                      {mod.shortTitle}
                    </div>
                    {snippet && (
                      <p className="mt-1 line-clamp-2 text-xs text-[var(--ink-muted)]">
                        {snippet}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </nav>
    </div>
  );

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      {/* Mobile Slide-Over Drawer */}
      {mobileDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigasi Modul"
        >
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-[1px]"
            onClick={onCloseMobileDrawer}
          />
          <div className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col overflow-y-auto border-r border-[var(--border-hairline)] bg-[var(--surface)] p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-display text-sm font-bold text-[var(--ink)]">
                Daftar Materi
              </span>
              <button
                type="button"
                onClick={onCloseMobileDrawer}
                aria-label="Tutup daftar modul"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--ink)] hover:bg-[var(--surface-subtle)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            {sidebarContent}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[296px_minmax(0,1fr)]">
        {/* Desktop Sticky Sidebar */}
        <aside className="hidden lg:sticky lg:top-20 lg:block rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5">
          {sidebarContent}
        </aside>

        {/* Main Editorial Article Reader */}
        <article className="min-w-0 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-8 lg:p-10">
          <header className="border-b border-[var(--border-hairline)] pb-6 mb-7">
            {/* Quiet Unboxed Kicker Metadata */}
            <div className="mb-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[var(--ink-muted)] tabular-nums">
              <span>
                {activeModule.isReference
                  ? 'Referensi Istilah'
                  : `Modul ${activeModule.id + 1} dari ${CORE_MODULE_COUNT}`}
              </span>
              <span aria-hidden="true">·</span>
              <span>Estimasi baca {readMinutes} menit</span>
              {!activeModule.isReference && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className={isDone ? 'text-[var(--valid)] font-semibold' : ''}>
                    {isDone ? 'Selesai dipelajari' : 'Belum ditandai selesai'}
                  </span>
                </>
              )}
            </div>

            <h1 className="font-display text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-[1.75rem] leading-tight">
              {activeModule.plainTitle}
            </h1>

            {/* Focused Action Row */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {!activeModule.isReference && (
                <button
                  type="button"
                  onClick={() => onToggleDone(activeModule.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    isDone
                      ? 'bg-[var(--valid)] text-white hover:opacity-90'
                      : 'border border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-subtle)]'
                  }`}
                >
                  {isDone ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Sudah Selesai</span>
                    </>
                  ) : (
                    <>
                      <Circle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Tandai Selesai</span>
                    </>
                  )}
                </button>
              )}

              {activeModule.lab && (
                <button
                  type="button"
                  onClick={() => onOpenLab(activeModule.lab![0])}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-3.5 py-2 text-xs sm:text-sm font-semibold text-[var(--accent)] hover:opacity-90 transition-opacity cursor-pointer"
                >
                  <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{activeModule.lab[1]}</span>
                </button>
              )}

              <button
                type="button"
                onClick={onJumpToQuiz}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-3.5 py-2 text-xs sm:text-sm font-semibold text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors whitespace-nowrap cursor-pointer"
              >
                <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Latihan Soal Acak</span>
              </button>
            </div>
          </header>

          {/* Module HTML Prose (Trusted bundled curriculum) */}
          <div
            className="mod-body"
            dangerouslySetInnerHTML={{ __html: activeModule.html }}
          />

          {/* Sequential Module Footer Navigation */}
          <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-6">
            <button
              type="button"
              disabled={activeModuleIdx === 0}
              onClick={() => handleSelect(activeModuleIdx - 1)}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--surface-subtle)] disabled:cursor-not-allowed disabled:opacity-40 transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>
                {activeModuleIdx > 0
                  ? modules[activeModuleIdx - 1].shortTitle
                  : 'Modul Sebelumnya'}
              </span>
            </button>

            <button
              type="button"
              disabled={activeModuleIdx === modules.length - 1}
              onClick={() => handleSelect(activeModuleIdx + 1)}
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-btn)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-btn-hover)] disabled:cursor-not-allowed disabled:opacity-40 transition-colors cursor-pointer"
            >
              <span>
                {activeModuleIdx < modules.length - 1
                  ? modules[activeModuleIdx + 1].shortTitle
                  : 'Akhir Kurikulum'}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </footer>
        </article>
      </div>
    </div>
  );
}
