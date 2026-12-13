import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import modulesData from './data/modules.json';
import modulesInduktifData from './data/modulesInduktif.json';
import modulesAnalitisData from './data/modulesAnalitis.json';
import bankSoalData from './data/bankSoal.json';
import bankSoalSilogismeBaruData from './data/bankSoalSilogismeBaru.json';
import bankSoalInduktifData from './data/bankSoalInduktif.json';
import bankSoalAnalitisData from './data/bankSoalAnalitis.json';
import type {
  AppView,
  FontScale,
  InProgressQuizState,
  LabId,
  ModuleItem,
  QuizQuestion,
  QuizSessionRecord,
  ThemeMode,
  UserProfile,
} from './types';
import { countTotalCoreProgress, findModuleById, stripHtmlToSearchText } from './utils/logicEngine';
import {
  DEFAULT_USER_PROFILE,
  buildBackupJson,
  computeMasteryAnalytics,
  mergeSessionLists,
  parseBackupJson,
  triggerTextDownload,
} from './utils/historyAnalytics';
import { loadStore, saveStore } from './utils/storage';
import {
  deleteCloudSession,
  loadCloudSessions,
  loadCloudUserDoc,
  saveCloudSession,
  saveCloudUserDoc,
  signInWithGoogle,
  signOutAccount,
  subscribeAuth,
} from './lib/firebase';
import { TopBar } from './components/TopBar';
import { ReadingToolbar } from './components/ReadingToolbar';
import { ReadingGuide } from './components/ReadingGuide';
import { ModulesView } from './components/ModulesView';
import { LabsView } from './components/LabsView';
import { QuizView, type RetryRequest } from './components/QuizView';
import { HistoryView } from './components/HistoryView';
import { ProfileModal } from './components/ProfileModal';

const BASE_MODULES: ModuleItem[] = (modulesData as unknown as ModuleItem[]).map((m) => ({
  ...m,
  section: m.section ?? (m.id >= 6 ? 'probabilitas' : 'deduktif'),
}));

const INDUKTIF_ANALITIS_MODULES: ModuleItem[] = [
  ...(modulesInduktifData as unknown as Omit<ModuleItem, 'searchText'>[]),
  ...(modulesAnalitisData as unknown as Omit<ModuleItem, 'searchText'>[]),
].map((m) => ({
  ...m,
  section: 'induktif-analitis',
  searchText: `${m.plainTitle} ${stripHtmlToSearchText(m.html)}`,
}));

const MODULES: ModuleItem[] = [...INDUKTIF_ANALITIS_MODULES, ...BASE_MODULES];
const BANK_SOAL_DEDUKTIF: QuizQuestion[] = [
  ...(bankSoalData as unknown as QuizQuestion[]),
  ...(bankSoalSilogismeBaruData as unknown as QuizQuestion[]),
].map((q) => ({ ...q, subtest: 'deduktif' }));

const BANK_SOAL_INDUKTIF: QuizQuestion[] = (
  bankSoalInduktifData as unknown as QuizQuestion[]
).map((q) => ({ ...q, subtest: 'induktif' }));

const BANK_SOAL_ANALITIS: QuizQuestion[] = (
  bankSoalAnalitisData as unknown as QuizQuestion[]
).map((q) => ({ ...q, subtest: 'analitis' }));

const BANK_SOAL: QuizQuestion[] = [
  ...BANK_SOAL_DEDUKTIF,
  ...BANK_SOAL_INDUKTIF,
  ...BANK_SOAL_ANALITIS,
];

export function App() {
  const [activeView, setActiveView] = useState<AppView>('modules');
  const [activeModuleIdx, setActiveModuleIdx] = useState<number>(() => {
    const saved = loadStore<number | null>('cpns_mod_idx', null);
    if (saved === null) return INDUKTIF_ANALITIS_MODULES[0]?.id ?? 8;
    return findModuleById(MODULES, saved).id;
  });
  const [doneModules, setDoneModules] = useState<number[]>(() =>
    loadStore<number[]>('cpns_done_mods', [])
  );
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = loadStore<string>('cpns_theme', 'light');
    return saved === 'dark' || saved === 'warm' ? saved : 'light';
  });
  const [dyslexia, setDyslexia] = useState<boolean>(() => {
    const raw = loadStore<string | boolean>('cpns_dyslexia', 'off');
    return raw === true || raw === 'on';
  });
  const [readingGuide, setReadingGuide] = useState<boolean>(() =>
    loadStore<boolean>('cpns_reading_guide', false)
  );
  const [fontScale, setFontScale] = useState<FontScale>(() =>
    loadStore<FontScale>('cpns_font_scale', 'md')
  );
  const [activeLab, setActiveLab] = useState<LabId>('lab-venn');
  const [seenQuestionIds, setSeenQuestionIds] = useState<string[]>(() =>
    loadStore<string[]>('cpns_seen_questions', [])
  );
  const [profile, setProfile] = useState<UserProfile>(() =>
    loadStore<UserProfile>('cpns_user_profile', DEFAULT_USER_PROFILE)
  );
  const [sessions, setSessions] = useState<QuizSessionRecord[]>(() =>
    loadStore<QuizSessionRecord[]>('cpns_quiz_sessions', [])
  );
  const [inProgressQuiz, setInProgressQuiz] = useState<InProgressQuizState | null>(() =>
    loadStore<InProgressQuizState | null>('cpns_in_progress_quiz', null)
  );

  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [quickRandomTrigger, setQuickRandomTrigger] = useState(0);
  const [retryRequest, setRetryRequest] = useState<RetryRequest | null>(null);

  // Firebase Auth & Cloud Sync State
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'synced' | 'error'>('idle');
  const cloudDocExistsRef = useRef(false);
  const syncTimerRef = useRef<number | null>(null);

  // Sync theme, dyslexia, readingGuide, and font-scale attributes on <html>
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
    saveStore('cpns_reading_guide', readingGuide);
  }, [readingGuide]);

  useEffect(() => {
    document.documentElement.setAttribute('data-font-scale', fontScale);
    saveStore('cpns_font_scale', fontScale);
  }, [fontScale]);

  // Persist local profile, sessions, and in-progress quiz
  useEffect(() => {
    saveStore('cpns_user_profile', profile);
  }, [profile]);

  useEffect(() => {
    saveStore('cpns_quiz_sessions', sessions);
  }, [sessions]);

  const handleSaveInProgress = useCallback((state: InProgressQuizState | null) => {
    setInProgressQuiz(state);
    saveStore('cpns_in_progress_quiz', state);
  }, []);

  // Debounced cloud profile sync when signed in (quota-efficient: >=1.2s debounce)
  const scheduleCloudProfileSync = useCallback(
    (
      uid: string,
      nextProfile: UserProfile,
      nextTheme: ThemeMode,
      nextDyslexia: boolean,
      nextGuide: boolean,
      nextScale: FontScale,
      nextDone: number[],
      nextSeen: string[]
    ) => {
      if (syncTimerRef.current) {
        window.clearTimeout(syncTimerRef.current);
      }
      syncTimerRef.current = window.setTimeout(async () => {
        setSyncStatus('syncing');
        try {
          await saveCloudUserDoc(
            uid,
            {
              profile: nextProfile,
              theme: nextTheme,
              dyslexia: nextDyslexia,
              readingGuide: nextGuide,
              fontScale: nextScale,
              doneModules: nextDone,
              seenQuestionIds: nextSeen,
            },
            cloudDocExistsRef.current
          );
          cloudDocExistsRef.current = true;
          setSyncStatus('synced');
        } catch {
          setSyncStatus('error');
        }
      }, 1200);
    },
    []
  );

  // Subscribe to Firebase Auth & hydrate cloud state cleanly on sign-in
  useEffect(() => {
    const unsubscribe = subscribeAuth(async (user) => {
      setAuthUser(user);
      if (!user) {
        cloudDocExistsRef.current = false;
        setSyncStatus('idle');
        return;
      }

      setSyncStatus('syncing');
      try {
        const [cloudDoc, cloudSessions] = await Promise.all([
          loadCloudUserDoc(user.uid),
          loadCloudSessions(user.uid),
        ]);

        const localProfile = loadStore<UserProfile>('cpns_user_profile', DEFAULT_USER_PROFILE);
        const localDone = loadStore<number[]>('cpns_done_mods', []);
        const localSeen = loadStore<string[]>('cpns_seen_questions', []);
        const localSessions = loadStore<QuizSessionRecord[]>('cpns_quiz_sessions', []);

        if (cloudDoc) {
          cloudDocExistsRef.current = true;
          const mergedDone = Array.from(new Set([...localDone, ...cloudDoc.doneModules]));
          const mergedSeen = Array.from(new Set([...localSeen, ...cloudDoc.seenQuestionIds]));
          setProfile(cloudDoc.profile);
          setTheme(cloudDoc.theme);
          setDyslexia(cloudDoc.dyslexia);
          setReadingGuide(cloudDoc.readingGuide);
          setFontScale(cloudDoc.fontScale);
          setDoneModules(mergedDone);
          saveStore('cpns_done_mods', mergedDone);
          setSeenQuestionIds(mergedSeen);
          saveStore('cpns_seen_questions', mergedSeen);
        } else {
          cloudDocExistsRef.current = false;
          const initialProfile: UserProfile =
            localProfile.displayName === DEFAULT_USER_PROFILE.displayName && user.displayName
              ? { ...localProfile, displayName: user.displayName.slice(0, 80) }
              : localProfile;
          setProfile(initialProfile);
          await saveCloudUserDoc(
            user.uid,
            {
              profile: initialProfile,
              theme,
              dyslexia,
              readingGuide,
              fontScale,
              doneModules: localDone,
              seenQuestionIds: localSeen,
            },
            false
          );
          cloudDocExistsRef.current = true;
        }

        const mergedSessions = mergeSessionLists(localSessions, cloudSessions);
        setSessions(mergedSessions);
        saveStore('cpns_quiz_sessions', mergedSessions);

        // Push any local-only sessions up to cloud cleanly
        const cloudIds = new Set(cloudSessions.map((s) => s.id));
        const missingInCloud = localSessions.filter((s) => !cloudIds.has(s.id)).slice(0, 20);
        for (const sess of missingInCloud) {
          await saveCloudSession(user.uid, sess);
        }

        setSyncStatus('synced');
      } catch {
        setSyncStatus('error');
      }
    });

    return () => {
      unsubscribe();
      if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Trigger debounced cloud sync whenever synced fields change while authenticated
  useEffect(() => {
    if (!authUser || !cloudDocExistsRef.current) return;
    scheduleCloudProfileSync(
      authUser.uid,
      profile,
      theme,
      dyslexia,
      readingGuide,
      fontScale,
      doneModules,
      seenQuestionIds
    );
  }, [
    authUser,
    profile,
    theme,
    dyslexia,
    readingGuide,
    fontScale,
    doneModules,
    seenQuestionIds,
    scheduleCloudProfileSync,
  ]);

  const handleSignInGoogle = async () => {
    setAuthError(null);
    const { errorCode } = await signInWithGoogle();
    if (!errorCode) return;
    if (errorCode === 'auth/popup-closed-by-user') {
      return;
    }
    if (errorCode === 'auth/unauthorized-domain') {
      setAuthError(
        `Domain "${window.location.hostname}" belum terdaftar di Firebase Authorized Domains. Data Anda tetap tersimpan aman di browser ini; untuk mengaktifkan login Google di GitHub Pages, tambahkan "${window.location.hostname}" di Firebase Console → Authentication → Settings → Authorized domains.`
      );
      return;
    }
    setAuthError(
      'Gagal masuk dengan Google saat ini. Mode lokal tetap aktif dan seluruh progres Anda tersimpan aman.'
    );
  };

  const handleSignOut = async () => {
    setAuthError(null);
    await signOutAccount();
  };

  const handleSelectModule = (idx: number) => {
    const resolved = findModuleById(MODULES, idx);
    setActiveModuleIdx(resolved.id);
    saveStore('cpns_mod_idx', resolved.id);
  };

  const handleToggleDone = (idx: number) => {
    setDoneModules((prev) => {
      const next = prev.includes(idx) ? prev.filter((id) => id !== idx) : [...prev, idx];
      saveStore('cpns_done_mods', next);
      return next;
    });
  };

  const handleOpenLabFromModule = (labId: LabId) => {
    setActiveLab(labId);
    setActiveView('labs');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenModuleFromChild = (moduleIdx: number) => {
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

  const handleCompleteSession = (record: QuizSessionRecord) => {
    setSessions((prev) => {
      const next = mergeSessionLists([record], prev);
      saveStore('cpns_quiz_sessions', next);
      return next;
    });

    if (authUser && cloudDocExistsRef.current) {
      void saveCloudSession(authUser.uid, record).catch(() => {
        setSyncStatus('error');
      });
    }
  };

  const handleDeleteSession = (sessionId: string) => {
    setSessions((prev) => {
      const next = prev.filter((s) => s.id !== sessionId);
      saveStore('cpns_quiz_sessions', next);
      return next;
    });

    if (authUser) {
      void deleteCloudSession(authUser.uid, sessionId).catch(() => {
        setSyncStatus('error');
      });
    }
  };

  const handleRetryQuestionsFromHistory = (
    questionIds: string[],
    label: string,
    mode?: 'study' | 'exam'
  ) => {
    if (questionIds.length === 0) return;
    setRetryRequest({ ids: questionIds, label, mode, nonce: Date.now() });
    setActiveView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickRandomQuiz = () => {
    setActiveView('quiz');
    setQuickRandomTrigger((prev) => prev + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExportBackup = () => {
    const json = buildBackupJson(profile, doneModules, seenQuestionIds, sessions);
    const dateTag = new Date().toISOString().slice(0, 10);
    triggerTextDownload(
      `backup-logika-cpns-${dateTag}.json`,
      json,
      'application/json;charset=utf-8'
    );
  };

  const handleImportBackup = (rawJson: string): { ok: boolean; message: string } => {
    const parsed = parseBackupJson(rawJson);
    if (!parsed) {
      return {
        ok: false,
        message: 'File backup tidak valid. Pastikan menggunakan file .json hasil ekspor portal ini.',
      };
    }

    const mergedDone = Array.from(new Set([...doneModules, ...parsed.doneModules]));
    const mergedSeen = Array.from(new Set([...seenQuestionIds, ...parsed.seenQuestionIds]));
    const mergedSessions = mergeSessionLists(sessions, parsed.sessions);

    setProfile(parsed.profile);
    setDoneModules(mergedDone);
    saveStore('cpns_done_mods', mergedDone);
    setSeenQuestionIds(mergedSeen);
    saveStore('cpns_seen_questions', mergedSeen);
    setSessions(mergedSessions);
    saveStore('cpns_quiz_sessions', mergedSessions);

    return {
      ok: true,
      message: `Berhasil mengimpor profil & ${parsed.sessions.length} sesi pengerjaan.`,
    };
  };

  const coreProgress = useMemo(
    () => countTotalCoreProgress(MODULES, doneModules),
    [doneModules]
  );
  const analytics = useMemo(() => computeMasteryAnalytics(sessions), [sessions]);

  return (
    <div id="top" className="flex min-h-screen flex-col bg-[var(--canvas)] text-[var(--ink)]">
      <ReadingGuide active={readingGuide} />

      <TopBar
        activeView={activeView}
        onSelectView={(v) => {
          setActiveView(v);
          setMobileDrawerOpen(false);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onQuickRandomQuiz={handleQuickRandomQuiz}
        onOpenMobileModules={() => setMobileDrawerOpen(true)}
        profile={profile}
        isCloudSignedIn={Boolean(authUser)}
        onOpenProfile={() => setProfileModalOpen(true)}
        sessionCount={sessions.length}
      />

      <ReadingToolbar
        activeView={activeView}
        onSelectView={(v) => {
          setActiveView(v);
          setMobileDrawerOpen(false);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        theme={theme}
        onChangeTheme={setTheme}
        dyslexia={dyslexia}
        onToggleDyslexia={() => setDyslexia((prev) => !prev)}
        readingGuide={readingGuide}
        onToggleReadingGuide={() => setReadingGuide((prev) => !prev)}
        fontScale={fontScale}
        onChangeFontScale={setFontScale}
        profile={profile}
        completedCoreCount={coreProgress.done}
        totalCoreCount={coreProgress.total}
        todayAttempts={analytics.todayAttempts}
        sessionCount={sessions.length}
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
            targetScore={profile.targetScore}
            onRecordSeen={handleRecordSeen}
            onResetSeen={handleResetSeen}
            onOpenModule={handleOpenModuleFromChild}
            quickRandomTrigger={quickRandomTrigger}
            inProgress={inProgressQuiz}
            onSaveInProgress={handleSaveInProgress}
            onCompleteSession={handleCompleteSession}
            onOpenHistory={() => {
              setActiveView('history');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            retryRequest={retryRequest}
          />
        )}

        {activeView === 'history' && (
          <HistoryView
            profile={profile}
            sessions={sessions}
            bank={BANK_SOAL}
            modules={MODULES}
            doneModules={doneModules}
            onRetryQuestions={handleRetryQuestionsFromHistory}
            onDeleteSession={handleDeleteSession}
            onOpenModule={handleOpenModuleFromChild}
            onJumpToQuiz={() => {
              setActiveView('quiz');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onExportBackup={handleExportBackup}
            onImportBackup={handleImportBackup}
          />
        )}
      </main>

      <ProfileModal
        open={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
        profile={profile}
        onSaveProfile={setProfile}
        authUser={authUser}
        authError={authError}
        syncStatus={syncStatus}
        onSignInGoogle={handleSignInGoogle}
        onSignOut={handleSignOut}
        onExportBackup={handleExportBackup}
        onImportBackup={handleImportBackup}
      />

      <footer className="mt-12 border-t border-[var(--border-hairline)] bg-[var(--surface)]">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-3 px-4 py-5 text-xs text-[var(--ink-muted)] sm:px-6 lg:px-8">
          <span>
            Portal Belajar Logika, Induktif &amp; Analitis — Persiapan TIU CPNS 2026
          </span>
          <span>
            3 Kategori Kurikulum (6 Unit Induktif &amp; Analitis · 5 Modul Deduktif · Bayes &amp; Glosarium) · 5 Lab Interaktif · Bank {BANK_SOAL.length} Soal CAT BKN
          </span>
        </div>
      </footer>
    </div>
  );
}

export default App;
