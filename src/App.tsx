import { useEffect, useState } from 'react';
import modulesData from './data/modules.json';
import bankSoalData from './data/bankSoal.json';
import type { AppView, FontScale, LabId, ModuleItem, QuizQuestion, ThemeMode } from './types';
import { CORE_MODULE_COUNT } from './utils/logicEngine';
import { loadStore, saveStore } from './utils/storage';
import { TopBar } from './components/TopBar';
import { ReadingToolbar } from './components/ReadingToolbar';
import { ModulesView } from './components/ModulesView';
import { LabsView } from './components/LabsView';
import { QuizView } from './components/QuizView';

const MODULES = modulesData as unknown as ModuleItem[];
const BANK_SOAL = bankSoalData as unknown as QuizQuestion[];

export function App() {
  const [activeView, setActiveView] = useState<AppView>('modules');
  const [activeModuleIdx, setActiveModuleIdx] = useState<number>(() => {
    const saved = loadStore<number>('cpns_mod_idx', 0);
    return Math.max(0, Math.min(MODULES.length - 1, saved));
  });
  const [doneModules, setDoneModules] = useState<number[]>(() =>
    loadStore<number[]>('cpns_done_mods', [])
  );
  const [theme, setTheme] = useState<ThemeMode>(() =>
    loadStore<ThemeMode>('cpns_theme', 'light')
  );
  const [dyslexia, setDyslexia] = useState<boolean>(() => {
    const raw = loadStore<string | boolean>('cpns_dyslexia', 'off');
    return raw === true || raw === 'on';
  });
  const [fontScale, setFontScale] = useState<FontScale>(() =>
    loadStore<FontScale>('cpns_font_scale', 'md')
  );
  const [activeLab, setActiveLab] = useState<LabId>('lab-venn');
  const [seenQuestionIds, setSeenQuestionIds] = useState<string[]>(() =>
    loadStore<string[]>('cpns_seen_questions', [])
  );
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [quickRandomTrigger, setQuickRandomTrigger] = useState(0);

  // Sync theme, dyslexia, and font-scale attributes on <html>
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.setAttribute('data-theme', theme);
    saveStore('cpns_theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-dyslexia', dyslexia ? 'on' : 'off');
    saveStore('cpns_dyslexia', dyslexia ? 'on' : 'off');
  }, [dyslexia]);

  useEffect(() => {
    document.documentElement.setAttribute('data-font-scale', fontScale);
    saveStore('cpns_font_scale', fontScale);
  }, [fontScale]);

  const handleSelectModule = (idx: number) => {
    const clamped = Math.max(0, Math.min(MODULES.length - 1, idx));
    setActiveModuleIdx(clamped);
    saveStore('cpns_mod_idx', clamped);
  };

  const handleToggleDone = (idx: number) => {
    setDoneModules((prev) => {
      const next = prev.includes(idx)
        ? prev.filter((id) => id !== idx)
        : [...prev, idx];
      saveStore('cpns_done_mods', next);
      return next;
    });
  };

  const handleOpenLabFromModule = (labId: LabId) => {
    setActiveLab(labId);
    setActiveView('labs');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenModuleFromQuiz = (moduleIdx: number) => {
    handleSelectModule(moduleIdx);
    setActiveView('modules');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRecordSeen = (ids: string[]) => {
    setSeenQuestionIds((prev) => {
      const merged = Array.from(new Set([...prev, ...ids]));
      saveStore('cpns_seen_questions', merged);
      return merged;
    });
  };

  const handleResetSeen = () => {
    setSeenQuestionIds([]);
    saveStore('cpns_seen_questions', []);
  };

  const handleQuickRandomQuiz = () => {
    setActiveView('quiz');
    setQuickRandomTrigger((prev) => prev + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const completedCoreCount = doneModules.filter((id) => id < CORE_MODULE_COUNT).length;

  return (
    <div id="top" className="flex min-h-screen flex-col bg-[var(--canvas)] text-[var(--ink)]">
      <TopBar
        activeView={activeView}
        onSelectView={(v) => {
          setActiveView(v);
          setMobileDrawerOpen(false);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onQuickRandomQuiz={handleQuickRandomQuiz}
        onOpenMobileModules={() => setMobileDrawerOpen(true)}
      />

      <ReadingToolbar
        activeView={activeView}
        onSelectView={(v) => {
          setActiveView(v);
          setMobileDrawerOpen(false);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        dyslexia={dyslexia}
        onToggleDyslexia={() => setDyslexia((prev) => !prev)}
        fontScale={fontScale}
        onChangeFontScale={setFontScale}
        completedCoreCount={completedCoreCount}
        totalCoreCount={CORE_MODULE_COUNT}
        seenQuestionCount={seenQuestionIds.length}
        totalQuestionCount={BANK_SOAL.length}
      />

      <main className="flex-1">
        {activeView === 'modules' && (
          <ModulesView
            modules={MODULES}
            activeModuleIdx={activeModuleIdx}
            doneModules={doneModules}
            mobileDrawerOpen={mobileDrawerOpen}
            onCloseMobileDrawer={() => setMobileDrawerOpen(false)}
            onSelectModule={handleSelectModule}
            onToggleDone={handleToggleDone}
            onOpenLab={handleOpenLabFromModule}
            onJumpToQuiz={() => {
              setActiveView('quiz');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeView === 'labs' && (
          <LabsView activeLab={activeLab} onSelectLab={setActiveLab} />
        )}

        {activeView === 'quiz' && (
          <QuizView
            bank={BANK_SOAL}
            modules={MODULES}
            seenIds={seenQuestionIds}
            onRecordSeen={handleRecordSeen}
            onResetSeen={handleResetSeen}
            onOpenModule={handleOpenModuleFromQuiz}
            quickRandomTrigger={quickRandomTrigger}
          />
        )}
      </main>

      <footer className="mt-12 border-t border-[var(--border-hairline)] bg-[var(--surface)]">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-3 px-4 py-5 text-xs text-[var(--ink-muted)] sm:px-6 lg:px-8">
          <span>
            Portal Belajar Logika, Silogisme &amp; Bayes — Persiapan TIU CPNS 2026
          </span>
          <span>
            7 Modul Kurikulum · 5 Lab Interaktif · Bank 80 Soal Terverifikasi
          </span>
        </div>
      </footer>
    </div>
  );
}

export default App;
