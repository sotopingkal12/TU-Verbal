import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BookMarked,
  Check,
  CheckCircle2,
  ChevronDown,
  Circle,
  FlaskConical,
  ListTree,
  Maximize2,
  Minimize2,
  Search,
  Shuffle,
  X,
} from 'lucide-react';
import type { CurriculumSectionId, LabId, ModuleItem } from '../types';
import {
  CURRICULUM_SECTIONS,
  countModuleWords,
  countSectionProgress,
  countTotalCoreProgress,
  estimateReadMinutes,
  formatWordCountCompact,
  getModuleSection,
  getSectionModules,
  searchModules,
} from '../utils/logicEngine';

type CategoryFilter = 'all' | CurriculumSectionId;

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
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [collapsedCategories, setCollapsedCategories] = useState<
    Partial<Record<CurriculumSectionId, boolean>>
  >({});
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [activeTocId, setActiveTocId] = useState<string>('');
  const [scrollPct, setScrollPct] = useState<number>(0);

  const articleRef = useRef<HTMLElement | null>(null);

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

  const sectionProgressMap = useMemo(
    () => ({
      'induktif-analitis': countSectionProgress(modules, doneModules, 'induktif-analitis'),
      deduktif: countSectionProgress(modules, doneModules, 'deduktif'),
      probabilitas: countSectionProgress(modules, doneModules, 'probabilitas'),
    }),
    [modules, doneModules]
  );

  const totalProgress = useMemo(
    () => countTotalCoreProgress(modules, doneModules),
    [modules, doneModules]
  );

  const isDone = doneModules.includes(activeModule.id);
  const wordCount = useMemo(() => countModuleWords(activeModule), [activeModule]);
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

  const nextCategoryMeta = useMemo(() => {
    const curIdx = CURRICULUM_SECTIONS.findIndex((s) => s.id === activeSection);
    return CURRICULUM_SECTIONS[(curIdx + 1) % CURRICULUM_SECTIONS.length];
  }, [activeSection]);

  const isSearching = searchQuery.trim().length > 0;

  const searchHits = useMemo(
    () => (isSearching ? searchModules(modules, searchQuery) : []),
    [modules, searchQuery, isSearching]
  );

  const visibleSections = useMemo(() => {
    if (categoryFilter === 'all') return CURRICULUM_SECTIONS;
    return CURRICULUM_SECTIONS.filter((s) => s.id === categoryFilter);
  }, [categoryFilter]);

  const tocItems = activeModule.toc ?? [];

  // Track reading scroll progress and active heading inside long-form units
  useEffect(() => {
    setActiveTocId(tocItems[0]?.id ?? '');
    setScrollPct(0);

    const handleScroll = () => {
      const el = articleRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = Math.max(1, el.offsetHeight - window.innerHeight * 0.7);
      const passed = Math.max(0, -rect.top + 80);
      setScrollPct(Math.min(100, Math.round((passed / totalScrollable) * 100)));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    if (tocItems.length === 0 || typeof IntersectionObserver === 'undefined') {
      return () => window.removeEventListener('scroll', handleScroll);
    }

    const headingEls = tocItems
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => Boolean(node));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveTocId(visible[0].target.id);
        }
      },
      { rootMargin: '-96px 0px -70% 0px', threshold: 0 }
    );

    headingEls.forEach((node) => observer.observe(node));
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, [activeModule.id, tocItems]);

  const handleSelect = (modId: number) => {
    onSelectModule(modId);
    setMobileTocOpen(false);
    onCloseMobileDrawer();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryTabClick = (target: CategoryFilter) => {
    setCategoryFilter(target);
    if (target !== 'all') {
      setCollapsedCategories((prev) => ({ ...prev, [target]: false }));
      if (activeSection !== target) {
        const list = getSectionModules(modules, target);
        if (list.length > 0) {
          onSelectModule(list[0].id);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    }
  };

  const toggleCategoryCollapse = (secId: CurriculumSectionId) => {
    setCollapsedCategories((prev) => ({ ...prev, [secId]: !prev[secId] }));
  };

  const renderModuleRow = (mod: ModuleItem, snippet: string | null = null) => {
    const isActive = mod.id === activeModule.id;
    const modDone = doneModules.includes(mod.id);
    const words = countModuleWords(mod);

    if (mod.isReference) {
      return (
        <button
          key={mod.id}
          type="button"
          onClick={() => handleSelect(mod.id)}
          className={`flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors cursor-pointer ${
            isActive
              ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
              : 'text-[var(--ink)] hover:bg-[var(--surface-subtle)]'
          }`}
        >
          <BookMarked className="mt-0.5 h-4 w-4 shrink-0 opacity-75" aria-hidden="true" />
          <div className="min-w-0 flex-1">
            <div className="text-[13px] font-medium leading-snug">{mod.shortTitle}</div>
            <div className="mt-0.5 text-[11px] text-[var(--ink-muted)] tabular-nums">
              Referensi · {formatWordCountCompact(words)}
            </div>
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
        className={`group flex items-start gap-2 rounded-lg px-2.5 py-2 transition-colors ${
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
            <Circle className="h-4 w-4 opacity-50" aria-hidden="true" />
          )}
        </button>
        <button
          type="button"
          onClick={() => handleSelect(mod.id)}
          aria-current={isActive ? 'page' : undefined}
          className="min-w-0 flex-1 text-left cursor-pointer"
        >
          {mod.unitCode && (
            <div className="flex items-center gap-1.5 text-[11px] text-[var(--ink-muted)] tabular-nums">
              <span className={isActive ? 'font-semibold text-[var(--accent)]' : 'font-medium'}>
                {mod.unitCode}
              </span>
              <span aria-hidden="true">·</span>
              <span>{formatWordCountCompact(words)}</span>
            </div>
          )}
          <div
            className={`text-[13px] leading-snug ${
              isActive ? 'font-semibold text-[var(--accent)]' : 'font-medium text-[var(--ink)]'
            }`}
          >
            {mod.shortTitle}
          </div>
          {!mod.unitCode && (
            <div className="mt-0.5 text-[11px] text-[var(--ink-muted)] tabular-nums">
              {formatWordCountCompact(words)}
            </div>
          )}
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
      {/* Compact Global Search */}
      <div>
        <label htmlFor="module-search" className="sr-only">
          Cari istilah di seluruh materi kurikulum
        </label>
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--ink-muted)]"
            aria-hidden="true"
          />
          <input
            id="module-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari istilah materi..."
            className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] py-1.5 pl-8 pr-7 text-[13px] text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Hapus pencarian"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded p-1 text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
        {isSearching && (
          <p className="mt-1.5 text-xs text-[var(--ink-muted)] tabular-nums">
            {searchHits.length > 0
              ? `Ditemukan di ${searchHits.length} materi`
              : 'Tidak ada istilah yang cocok.'}
          </p>
        )}
      </div>

      {/* Categorized Curriculum Navigation Tree */}
      <nav aria-label="Daftar Materi per Kategori" className="flex flex-col gap-3">
        {isSearching ? (
          searchHits.length === 0 ? (
            <p className="px-2 py-2 text-xs text-[var(--ink-muted)]">
              Coba kata kunci lain seperti variabel perancu, kontraposisi, analogi, atau silogisme.
            </p>
          ) : (
            CURRICULUM_SECTIONS.map((sec) => {
              const hits = searchHits.filter((h) => getModuleSection(h.module) === sec.id);
              if (hits.length === 0) return null;
              return (
                <div key={sec.id} className="flex flex-col gap-1">
                  <div className="px-2 pb-1 text-xs font-semibold text-[var(--ink-muted)]">
                    {sec.shortLabel} ({hits.length})
                  </div>
                  {hits.map(({ module: mod, snippet }) => renderModuleRow(mod, snippet))}
                </div>
              );
            })
          )
        ) : (
          visibleSections.map((sec, secIndex) => {
            const list = getSectionModules(modules, sec.id);
            const prog = sectionProgressMap[sec.id];
            const isCollapsed = categoryFilter === 'all' && Boolean(collapsedCategories[sec.id]);
            const secTotalWords = list.reduce((sum, m) => sum + countModuleWords(m), 0);

            return (
              <div
                key={sec.id}
                className={
                  secIndex > 0 ? 'border-t border-[var(--border-hairline)] pt-3.5' : ''
                }
              >
                <button
                  type="button"
                  onClick={() =>
                    categoryFilter === 'all' ? toggleCategoryCollapse(sec.id) : undefined
                  }
                  aria-expanded={!isCollapsed}
                  className={`mb-1.5 flex w-full items-start justify-between gap-2 rounded-md px-2 py-1 text-left ${
                    categoryFilter === 'all'
                      ? 'hover:bg-[var(--surface-subtle)] cursor-pointer'
                      : 'cursor-default'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="font-display text-xs font-bold text-[var(--ink)]">
                      {sec.title}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[var(--ink-muted)] tabular-nums">
                      {formatWordCountCompact(secTotalWords)} · {prog.done}/{prog.total} selesai
                    </div>
                  </div>
                  {categoryFilter === 'all' && (
                    <ChevronDown
                      className={`mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)] transition-transform duration-150 ${
                        isCollapsed ? '-rotate-90' : ''
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </button>

                {!isCollapsed && (
                  <div className="flex flex-col gap-0.5">
                    {list.map((mod) => renderModuleRow(mod))}
                  </div>
                )}
              </div>
            );
          })
        )}
      </nav>
    </div>
  );

  return (
    <div className="relative">
      {/* Subtle 2px Reading Progress Indicator for Long-Form Units */}
      <div
        aria-hidden="true"
        className="sticky top-14 z-30 h-[2px] w-full bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-[var(--accent)] transition-[width] duration-150"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      <div className="mx-auto max-w-[1400px] px-4 py-5 sm:px-6 lg:px-8 lg:py-6">
        {/* Mobile Slide-Over Curriculum Drawer */}
        {mobileDrawerOpen && (
          <div
            className="fixed inset-0 z-50 flex lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Daftar Materi Kurikulum"
          >
            <div
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-[1px]"
              onClick={onCloseMobileDrawer}
            />
            <div className="relative z-10 flex h-full w-80 max-w-[88vw] flex-col overflow-y-auto border-r border-[var(--border-hairline)] bg-[var(--surface)] p-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-display text-sm font-bold text-[var(--ink)]">
                  Daftar Materi
                </span>
                <button
                  type="button"
                  onClick={onCloseMobileDrawer}
                  aria-label="Tutup daftar materi"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--ink)] hover:bg-[var(--surface-subtle)] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              {sidebarContent}
            </div>
          </div>
        )}

        {/* Minimalist Single-Row Category Strip (Zero Bloated Hero Cards) */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-3">
          <div
            role="tablist"
            aria-label="Filter Kategori Materi"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-[var(--surface-subtle)] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={categoryFilter === 'all'}
              onClick={() => handleCategoryTabClick('all')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                categoryFilter === 'all'
                  ? 'bg-[var(--surface)] text-[var(--ink)] shadow-xs'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              Semua ({modules.length})
            </button>
            {CURRICULUM_SECTIONS.map((sec) => {
              const selected = categoryFilter === sec.id;
              const count = getSectionModules(modules, sec.id).length;
              return (
                <button
                  key={sec.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleCategoryTabClick(sec.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-[var(--surface)] text-[var(--accent)] shadow-xs'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {sec.shortLabel} ({count})
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 text-xs text-[var(--ink-muted)] tabular-nums">
            <span>
              Progres:{' '}
              <strong className="font-semibold text-[var(--ink)]">
                {totalProgress.done}/{totalProgress.total}
              </strong>{' '}
              materi
            </span>
            <button
              type="button"
              onClick={() => setFocusMode((prev) => !prev)}
              aria-pressed={focusMode}
              className={`hidden lg:inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                focusMode
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {focusMode ? (
                <>
                  <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tampilkan Panel</span>
                </>
              ) : (
                <>
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Fokus Baca</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Clean 3-Column Documentation & Long-Form Reader Layout */}
        <div
          className={
            focusMode
              ? 'mx-auto max-w-[820px]'
              : 'grid grid-cols-1 items-start gap-6 lg:grid-cols-[276px_minmax(0,1fr)] xl:grid-cols-[276px_minmax(0,1fr)_232px]'
          }
        >
          {/* Left Rail: Sticky Categorized Curriculum Tree */}
          {!focusMode && (
            <aside
              aria-label="Navigasi Kurikulum"
              className="hidden lg:sticky lg:top-20 lg:block max-h-[calc(100vh-6rem)] overflow-y-auto pr-2"
            >
              {sidebarContent}
            </aside>
          )}

          {/* Center Column: Calm Minimalist Reading Surface */}
          <article
            ref={articleRef}
            className="min-w-0 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] px-5 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-9"
          >
            <header className="mb-7 border-b border-[var(--border-hairline)] pb-6">
              {/* Quiet Unboxed Breadcrumb Metadata (Zero Pills) */}
              <div className="mb-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[var(--ink-muted)] tabular-nums">
                <span className="font-semibold text-[var(--accent)]">
                  {activeSectionMeta.shortLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {activeModule.isReference
                    ? 'Referensi Istilah'
                    : activeModule.unitCode
                      ? `${activeModule.unitCode} (${positionInSection.index + 1} dari ${positionInSection.total})`
                      : `Modul ${positionInSection.index + 1} dari ${positionInSection.total}`}
                </span>
                {activeModule.subGroup && activeModule.unitCode && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{activeModule.subGroup}</span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <span>{wordCount.toLocaleString('id-ID')} kata</span>
                <span aria-hidden="true">·</span>
                <span>~{readMinutes} mnt baca</span>
                {!activeModule.isReference && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className={isDone ? 'font-semibold text-[var(--valid)]' : ''}>
                      {isDone ? 'Selesai' : 'Belum selesai'}
                    </span>
                  </>
                )}
              </div>

              <h1 className="font-display text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-[1.72rem] leading-tight">
                {activeModule.plainTitle}
              </h1>

              {/* Minimalist Utility Action Row */}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                {!activeModule.isReference && (
                  <button
                    type="button"
                    onClick={() => onToggleDone(activeModule.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-3.5 py-2 text-xs sm:text-sm font-semibold text-[var(--accent)] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{activeModule.lab[1]}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={onJumpToQuiz}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-3.5 py-2 text-xs sm:text-sm font-semibold text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Latihan Soal</span>
                </button>
              </div>
            </header>

            {/* Inline Collapsible Sub-Bab TOC (visible below xl or in Focus Mode) */}
            {tocItems.length > 0 && (
              <nav
                aria-label="Daftar Sub-Bab Unit"
                className={`${focusMode ? 'block' : 'xl:hidden'} mb-7 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] p-3.5`}
              >
                <button
                  type="button"
                  onClick={() => setMobileTocOpen((prev) => !prev)}
                  aria-expanded={mobileTocOpen}
                  className="flex w-full items-center justify-between gap-2 text-left text-xs font-semibold text-[var(--ink)] cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <ListTree className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                    <span>Daftar Sub-Bab ({tocItems.length} bagian)</span>
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-[var(--ink-muted)] transition-transform duration-150 ${
                      mobileTocOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {mobileTocOpen && (
                  <ul className="mt-3 space-y-1 border-t border-[var(--border-hairline)] pt-2.5">
                    {tocItems.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          onClick={() => setMobileTocOpen(false)}
                          className={`block rounded px-2 py-1 text-xs leading-snug transition-colors hover:bg-[var(--surface)] hover:text-[var(--accent)] ${
                            item.level === 3
                              ? 'pl-5 text-[var(--ink-muted)]'
                              : 'font-medium text-[var(--ink)]'
                          }`}
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </nav>
            )}

            {/* Full Verbatim Module Prose (Zero Truncation) */}
            <div
              className="mod-body"
              dangerouslySetInnerHTML={{ __html: activeModule.html }}
            />

            {/* Clean Sequential Unit Footer Navigation */}
            <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-6">
              <button
                type="button"
                disabled={!prevInSection}
                onClick={() => prevInSection && handleSelect(prevInSection.id)}
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--surface-subtle)] disabled:cursor-not-allowed disabled:opacity-40 transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate max-w-[200px] sm:max-w-xs">
                  {prevInSection
                    ? prevInSection.unitCode
                      ? `${prevInSection.unitCode}: ${prevInSection.shortTitle}`
                      : prevInSection.shortTitle
                    : 'Awal Kategori'}
                </span>
              </button>

              {nextInSection ? (
                <button
                  type="button"
                  onClick={() => handleSelect(nextInSection.id)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-btn)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-btn-hover)] transition-colors cursor-pointer"
                >
                  <span className="truncate max-w-[200px] sm:max-w-xs">
                    {nextInSection.unitCode
                      ? `${nextInSection.unitCode}: ${nextInSection.shortTitle}`
                      : nextInSection.shortTitle}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    const nextList = getSectionModules(modules, nextCategoryMeta.id);
                    if (nextList.length > 0) {
                      setCategoryFilter('all');
                      setCollapsedCategories((prev) => ({
                        ...prev,
                        [nextCategoryMeta.id]: false,
                      }));
                      handleSelect(nextList[0].id);
                    }
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-btn)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-btn-hover)] transition-colors cursor-pointer"
                >
                  <span className="truncate max-w-[220px] sm:max-w-sm">
                    Lanjut ke {nextCategoryMeta.shortLabel}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              )}
            </footer>
          </article>

          {/* Right Rail: Sticky Untruncated On-This-Page Sub-Bab Outline (xl+) */}
          {!focusMode && (
            <aside
              aria-label="Daftar Isi Unit Aktif"
              className="hidden xl:sticky xl:top-20 xl:block max-h-[calc(100vh-6rem)] overflow-y-auto border-l border-[var(--border-hairline)] pl-4"
            >
              <div className="mb-3 flex items-center justify-between gap-2 text-xs text-[var(--ink-muted)] tabular-nums">
                <span className="font-display font-semibold text-[var(--ink)]">
                  Daftar Sub-Bab
                </span>
                <span>{scrollPct}%</span>
              </div>

              {tocItems.length > 0 ? (
                <nav aria-label="Navigasi Sub-Bab">
                  <ul className="space-y-1">
                    {tocItems.map((item) => {
                      const isCurrent = item.id === activeTocId;
                      return (
                        <li key={item.id}>
                          <a
                            href={`#${item.id}`}
                            className={`block rounded py-1 text-xs leading-snug transition-colors ${
                              item.level === 3 ? 'pl-3' : 'pl-0'
                            } ${
                              isCurrent
                                ? 'font-semibold text-[var(--accent)]'
                                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                            }`}
                          >
                            {item.label}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </nav>
              ) : (
                <p className="text-xs text-[var(--ink-muted)]">
                  Tidak ada sub-bab terpisah pada materi ini.
                </p>
              )}

              {scrollPct > 12 && (
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                >
                  <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Kembali ke atas</span>
                </button>
              )}
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}
