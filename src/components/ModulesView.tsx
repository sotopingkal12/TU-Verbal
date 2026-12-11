import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  FlaskConical,
  Layers,
  ListTree,
  Search,
  Shuffle,
  X,
} from 'lucide-react';
import type { CurriculumSectionId, LabId, ModuleItem } from '../types';
import {
  CURRICULUM_SECTIONS,
  countSectionProgress,
  estimateReadMinutes,
  getModuleSection,
  getSectionModules,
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
  const [tocOpen, setTocOpen] = useState(true);
  const [lastBySection, setLastBySection] = useState<Partial<Record<CurriculumSectionId, number>>>(
    {}
  );

  const activeModule = useMemo(
    () => modules.find((m) => m.id === activeModuleIdx) ?? modules[0],
    [modules, activeModuleIdx]
  );

  const activeSection: CurriculumSectionId = getModuleSection(activeModule);
  const activeSectionMeta = useMemo(
    () => CURRICULUM_SECTIONS.find((s) => s.id === activeSection) ?? CURRICULUM_SECTIONS[0],
    [activeSection]
  );

  const sectionModules = useMemo(
    () => getSectionModules(modules, activeSection),
    [modules, activeSection]
  );

  const sectionProgressMap = useMemo(() => {
    return {
      deduktif: countSectionProgress(modules, doneModules, 'deduktif'),
      'induktif-analitis': countSectionProgress(modules, doneModules, 'induktif-analitis'),
    };
  }, [modules, doneModules]);

  const activeProgress = sectionProgressMap[activeSection];
  const isDone = doneModules.includes(activeModule.id);

  const readMinutes = useMemo(
    () => estimateReadMinutes(activeModule.searchText),
    [activeModule.searchText]
  );

  const positionInSection = useMemo(() => {
    const coreOnly = sectionModules.filter((m) => !m.isReference);
    const idx = coreOnly.findIndex((m) => m.id === activeModule.id);
    return { index: idx, total: coreOnly.length };
  }, [sectionModules, activeModule.id]);

  const activePosInSectionList = useMemo(
    () => sectionModules.findIndex((m) => m.id === activeModule.id),
    [sectionModules, activeModule.id]
  );

  const prevInSection =
    activePosInSectionList > 0 ? sectionModules[activePosInSectionList - 1] : null;
  const nextInSection =
    activePosInSectionList >= 0 && activePosInSectionList < sectionModules.length - 1
      ? sectionModules[activePosInSectionList + 1]
      : null;

  const isSearching = searchQuery.trim().length > 0;

  const searchHits = useMemo(
    () => (isSearching ? searchModules(modules, searchQuery) : []),
    [modules, searchQuery, isSearching]
  );

  const searchHitsBySection = useMemo(() => {
    return {
      deduktif: searchHits.filter((h) => getModuleSection(h.module) === 'deduktif'),
      'induktif-analitis': searchHits.filter(
        (h) => getModuleSection(h.module) === 'induktif-analitis'
      ),
    };
  }, [searchHits]);

  // Group active sub-section's core modules by subGroup (for Sub-Bagian 2) or flat list (Sub-Bagian 1)
  const groupedSectionCore = useMemo(() => {
    const core = sectionModules.filter((m) => !m.isReference);
    const groups: { label: string; items: ModuleItem[] }[] = [];
    for (const mod of core) {
      const grp = mod.subGroup ?? '7 Modul Pembelajaran';
      const existing = groups.find((g) => g.label === grp);
      if (existing) existing.items.push(mod);
      else groups.push({ label: grp, items: [mod] });
    }
    return groups;
  }, [sectionModules]);

  const sectionRefs = useMemo(
    () => sectionModules.filter((m) => m.isReference),
    [sectionModules]
  );

  const handleSelect = (modId: number) => {
    const targetMod = modules.find((m) => m.id === modId);
    if (targetMod) {
      const sec = getModuleSection(targetMod);
      setLastBySection((prev) => ({ ...prev, [sec]: modId }));
    }
    onSelectModule(modId);
    onCloseMobileDrawer();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSwitchSection = (targetSection: CurriculumSectionId) => {
    if (targetSection === activeSection) return;
    setLastBySection((prev) => ({ ...prev, [activeSection]: activeModule.id }));
    const targetList = getSectionModules(modules, targetSection);
    if (targetList.length === 0) return;
    const remembered = lastBySection[targetSection];
    const targetMod =
      (remembered !== undefined ? targetList.find((m) => m.id === remembered) : undefined) ??
      targetList[0];
    onSelectModule(targetMod.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderModuleRow = (mod: ModuleItem, snippet: string | null = null) => {
    const isActive = mod.id === activeModule.id;
    const modDone = doneModules.includes(mod.id);
    if (mod.isReference) {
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
            <div className="text-sm font-medium leading-snug">{mod.shortTitle}</div>
            {snippet && (
              <p className="mt-1 line-clamp-2 text-xs text-[var(--ink-muted)]">{snippet}</p>
            )}
          </div>
        </button>
      );
    }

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
          className="flex-1 min-w-0 text-left cursor-pointer"
        >
          {mod.unitCode && (
            <div className="text-[11px] font-medium text-[var(--ink-muted)] tabular-nums">
              {mod.unitCode}
            </div>
          )}
          <div
            className={`text-sm leading-snug ${
              isActive ? 'font-semibold text-[var(--accent)]' : 'font-medium text-[var(--ink)]'
            }`}
          >
            {mod.unitCode ? mod.shortTitle.replace(/^Unit \d+\s*·\s*/, '') : mod.shortTitle}
          </div>
          {snippet && (
            <p className="mt-1 line-clamp-2 text-xs text-[var(--ink-muted)] leading-relaxed">
              {snippet}
            </p>
          )}
        </button>
      </div>
    );
  };

  const sidebarContent = (
    <div className="flex flex-col gap-4">
      {/* Active Sub-Section Progress Summary */}
      <div className="pb-4 border-b border-[var(--border-hairline)]">
        <div className="text-[11px] font-semibold text-[var(--accent)] mb-0.5">
          {activeSectionMeta.code}
        </div>
        <div className="flex items-baseline justify-between gap-2 text-xs font-medium text-[var(--ink-muted)] mb-2">
          <span className="truncate">{activeSectionMeta.shortLabel}</span>
          <span className="font-mono font-semibold text-[var(--ink)] tabular-nums shrink-0">
            {activeProgress.done}/{activeProgress.total} ({activeProgress.pct}%)
          </span>
        </div>
        <div
          className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]"
          role="progressbar"
          aria-valuenow={activeProgress.pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Progres penyelesaian ${activeSectionMeta.title}`}
        >
          <div
            className="h-full rounded-full bg-[var(--valid)] transition-[width] duration-200"
            style={{ width: `${activeProgress.pct}%` }}
          />
        </div>
      </div>

      {/* Global Search Input Across Both Sub-Sections */}
      <div>
        <label htmlFor="module-search" className="sr-only">
          Cari istilah di seluruh sub-bagian kurikulum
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
            placeholder="Cari istilah materi..."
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
        {isSearching && (
          <p className="mt-2 text-xs text-[var(--ink-muted)] tabular-nums">
            {searchHits.length > 0
              ? `Ditemukan di ${searchHits.length} materi lintas sub-bagian`
              : 'Tidak ada istilah yang cocok.'}
          </p>
        )}
      </div>

      {/* Sidebar Navigation Tree: Strictly Isolated to Active Sub-Section (or Grouped Search Hits) */}
      <nav aria-label="Daftar Modul Kurikulum" className="flex flex-col gap-3">
        {isSearching ? (
          searchHits.length === 0 ? (
            <p className="px-2 py-2 text-xs text-[var(--ink-muted)]">
              Coba kata kunci lain seperti silogisme, generalisasi, analogi, atau kontraposisi.
            </p>
          ) : (
            CURRICULUM_SECTIONS.map((sec) => {
              const hits = searchHitsBySection[sec.id];
              if (hits.length === 0) return null;
              return (
                <div key={sec.id} className="flex flex-col gap-1">
                  <div className="px-2 pb-1 text-xs font-semibold text-[var(--ink-muted)]">
                    {sec.code} · {sec.shortLabel} ({hits.length})
                  </div>
                  {hits.map(({ module: mod, snippet }) => renderModuleRow(mod, snippet))}
                </div>
              );
            })
          )
        ) : (
          <>
            {groupedSectionCore.map((group, grpIdx) => (
              <div
                key={group.label}
                className={`flex flex-col gap-1 ${
                  grpIdx > 0 ? 'pt-3 border-t border-[var(--border-hairline)]' : ''
                }`}
              >
                <div className="px-2 pb-1 text-xs font-semibold text-[var(--ink-muted)]">
                  {group.label}
                </div>
                {group.items.map((mod) => renderModuleRow(mod))}
              </div>
            ))}

            {sectionRefs.length > 0 && (
              <div className="pt-3 border-t border-[var(--border-hairline)] flex flex-col gap-1">
                <div className="px-2 pb-1 text-xs font-semibold text-[var(--ink-muted)]">
                  Referensi Cepat
                </div>
                {sectionRefs.map((mod) => renderModuleRow(mod))}
              </div>
            )}
          </>
        )}
      </nav>
    </div>
  );

  const otherSection =
    activeSection === 'deduktif' ? CURRICULUM_SECTIONS[1] : CURRICULUM_SECTIONS[0];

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

            {/* Mobile Sub-Section Switcher Inside Drawer */}
            <div
              role="tablist"
              aria-label="Pilih Sub-Bagian Kurikulum"
              className="mb-4 grid grid-cols-2 gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] p-1"
            >
              {CURRICULUM_SECTIONS.map((sec) => {
                const selected = sec.id === activeSection;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => handleSwitchSection(sec.id)}
                    className={`rounded-md px-2 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[var(--surface)] text-[var(--accent)] border border-[var(--border-hairline)]'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {sec.code}
                  </button>
                );
              })}
            </div>

            {sidebarContent}
          </div>
        </div>
      )}

      {/* Curriculum Sub-Section Switcher Hub (Strictly Separated Tracks — Never Merged) */}
      <section aria-label="Pilih Sub-Bagian Kurikulum" className="mb-6">
        <div className="mb-2.5 flex flex-wrap items-baseline justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--ink-muted)]">
            <Layers className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>Kurikulum Terpisah per Sub-Bagian</span>
          </div>
          <span className="text-xs text-[var(--ink-muted)] tabular-nums">
            2 Sub-Bagian · 13 Modul Inti &amp; Glosarium
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Sub-Bagian Kurikulum TIU CPNS 2026"
          className="grid grid-cols-1 gap-3.5 md:grid-cols-2"
        >
          {CURRICULUM_SECTIONS.map((sec) => {
            const selected = sec.id === activeSection;
            const prog = sectionProgressMap[sec.id];
            return (
              <button
                key={sec.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => handleSwitchSection(sec.id)}
                className={`group flex flex-col justify-between rounded-xl border p-4 sm:p-5 text-left transition-colors cursor-pointer ${
                  selected
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                    : 'border-[var(--border-hairline)] bg-[var(--surface)] hover:bg-[var(--surface-subtle)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold tabular-nums">
                    <span className={selected ? 'text-[var(--accent)]' : 'text-[var(--ink-muted)]'}>
                      {sec.code}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 ${
                        selected
                          ? 'text-[var(--accent)]'
                          : 'text-[var(--ink-muted)] group-hover:text-[var(--ink)]'
                      }`}
                    >
                      {selected ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Sedang Dibuka</span>
                        </>
                      ) : (
                        <>
                          <span>Buka Sub-Bagian</span>
                          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </>
                      )}
                    </span>
                  </div>

                  <h2 className="mt-1.5 font-display text-base sm:text-lg font-bold leading-snug text-[var(--ink)]">
                    {sec.title}
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                    {sec.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[var(--border-hairline)]/80">
                  <div className="flex items-center justify-between gap-2 text-xs text-[var(--ink-muted)] tabular-nums mb-1.5">
                    <span>{sec.referenceNote}</span>
                    <span className="font-mono font-semibold text-[var(--ink)]">
                      {prog.done}/{prog.total} selesai
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]">
                    <div
                      className="h-full rounded-full bg-[var(--valid)] transition-[width] duration-200"
                      style={{ width: `${prog.pct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[308px_minmax(0,1fr)]">
        {/* Desktop Sticky Sidebar */}
        <aside className="hidden lg:sticky lg:top-20 lg:block max-h-[calc(100vh-6rem)] overflow-y-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5">
          {sidebarContent}
        </aside>

        {/* Main Editorial Article Reader */}
        <article className="min-w-0 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-8 lg:p-10">
          <header className="border-b border-[var(--border-hairline)] pb-6 mb-7">
            {/* Quiet Unboxed Kicker Metadata */}
            <div className="mb-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[var(--ink-muted)] tabular-nums">
              <span className="font-semibold text-[var(--accent)]">{activeSectionMeta.code}</span>
              <span aria-hidden="true">·</span>
              <span>
                {activeModule.isReference
                  ? 'Referensi Istilah'
                  : activeModule.unitCode
                    ? `${activeModule.unitCode} (${positionInSection.index + 1} dari ${positionInSection.total})`
                    : `Modul ${positionInSection.index + 1} dari ${positionInSection.total}`}
              </span>
              {activeModule.subGroup && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{activeModule.subGroup}</span>
                </>
              )}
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

          {/* In-Unit Sub-Section Jump Index (for structured Master Units) */}
          {activeModule.toc && activeModule.toc.length > 0 && (
            <nav
              aria-label="Daftar Bagian di Dalam Unit"
              className="mb-7 rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4"
            >
              <button
                type="button"
                onClick={() => setTocOpen((prev) => !prev)}
                aria-expanded={tocOpen}
                className="flex w-full items-center justify-between gap-2 text-left text-xs font-semibold text-[var(--ink)] cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <ListTree className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>Peta Bagian Unit ({activeModule.toc.length} tahapan belajar)</span>
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-[var(--ink-muted)] transition-transform duration-150 ${
                    tocOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {tocOpen && (
                <ol className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2 border-t border-[var(--border-hairline)] pt-3">
                  {activeModule.toc.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="block rounded-md px-2 py-1.5 text-xs sm:text-[13px] font-medium text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--accent)] transition-colors"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ol>
              )}
            </nav>
          )}

          {/* Module HTML Prose (Trusted bundled curriculum) */}
          <div
            className="mod-body"
            dangerouslySetInnerHTML={{ __html: activeModule.html }}
          />

          {/* Section-Scoped Sequential Footer Navigation */}
          <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-6">
            <button
              type="button"
              disabled={!prevInSection}
              onClick={() => prevInSection && handleSelect(prevInSection.id)}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--surface-subtle)] disabled:cursor-not-allowed disabled:opacity-40 transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate max-w-[220px] sm:max-w-xs">
                {prevInSection ? prevInSection.shortTitle : 'Awal Sub-Bagian'}
              </span>
            </button>

            {nextInSection ? (
              <button
                type="button"
                onClick={() => handleSelect(nextInSection.id)}
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-btn)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-btn-hover)] transition-colors cursor-pointer"
              >
                <span className="truncate max-w-[220px] sm:max-w-xs">
                  {nextInSection.shortTitle}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleSwitchSection(otherSection.id)}
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-btn)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-btn-hover)] transition-colors cursor-pointer"
              >
                <span className="truncate max-w-[240px] sm:max-w-sm">
                  Lanjut ke {otherSection.code}: {otherSection.shortLabel}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            )}
          </footer>
        </article>
      </div>
    </div>
  );
}
