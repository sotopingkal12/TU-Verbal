export type AppView = 'modules' | 'labs' | 'quiz' | 'history';

export type LabId = 'lab-venn' | 'lab-truth' | 'lab-bayes' | 'lab-monty' | 'lab-ev';

export type ThemeMode = 'light' | 'warm' | 'dark';

export type FontScale = 'sm' | 'md' | 'lg';

export type AvatarColor = 'indigo' | 'emerald' | 'amber' | 'rose' | 'slate' | 'teal';

export interface UserProfile {
  displayName: string;
  targetFormation: string;
  targetScore: number;
  dailyGoal: number;
  avatarColor: AvatarColor;
}

export type CurriculumSectionId = 'induktif-analitis' | 'deduktif' | 'probabilitas';

export interface ModuleTocItem {
  id: string;
  label: string;
  level?: 2 | 3;
}

export interface ModuleItem {
  id: number;
  shortTitle: string;
  title: string;
  plainTitle: string;
  html: string;
  searchText: string;
  lab: [LabId, string] | null;
  isReference?: boolean;
  section?: CurriculumSectionId;
  subGroup?: string;
  unitCode?: string;
  wordCount?: number;
  toc?: ModuleTocItem[];
}

export interface QuizOption {
  text: string;
  isCorrect: boolean;
  reason: string;
}

export type QuizSubtestKey = 'deduktif' | 'induktif' | 'analitis';

export type QuizSubtestId = 'all' | QuizSubtestKey;

export interface QuizQuestion {
  id: string;
  batch: number;
  subtest?: QuizSubtestKey;
  scheme: string;
  premise: string;
  stem: string;
  proof: string;
  options: QuizOption[];
  moduleIdx: number;
}

export interface ActiveQuizQuestion extends QuizQuestion {
  presentedOptions: QuizOption[];
}

export type QuizMode = 'study' | 'exam';

export type CatPresetId = 'sprint15' | 'standard35' | 'marathon80' | 'custom';

export interface QuizConfig {
  subtest?: QuizSubtestId;
  batch: string; // 'all' | '1'..'9' | 'induktif:10|13..17' | 'analitis:11|12|14..17'
  count: number;
  mode: QuizMode;
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
  prioritizeUnseen: boolean;
  /** Countdown limit in seconds for CAT mode (0 or undefined = unlimited). */
  timeLimitSec?: number;
  /** Target pacing in seconds per question (BKN TIU standard = 54s). */
  targetSecPerQuestion?: number;
  /** Selected CAT preset identifier. */
  catPreset?: CatPresetId;
}

export interface QuizSessionItem {
  questionId: string;
  batch: number;
  scheme: string;
  moduleIdx: number;
  isCorrect: boolean;
  unanswered: boolean;
  chosenText: string;
  chosenReason: string;
  correctText: string;
  /** Accumulated seconds spent viewing/solving this specific question. */
  timeSpentSec?: number;
  /** Whether the learner flagged this question as "Ragu-ragu". */
  wasFlagged?: boolean;
}

export interface QuizSessionRecord {
  id: string;
  mode: QuizMode;
  batch: string;
  startedAt: string;
  completedAt: string;
  durationSec: number;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  accuracyPct: number;
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
  items: QuizSessionItem[];
  /** Countdown limit in seconds if CAT timer was active (0 = unlimited). */
  timeLimitSec?: number;
  /** Target pacing seconds per question used for this session (default 54). */
  targetSecPerQuestion?: number;
  /** True when the CAT countdown hit 00:00 and auto-submitted the session. */
  timedOut?: boolean;
  /** Raw BKN TIU score for this session (correctCount * 5). */
  bknScore?: number;
  /** Projected 35-question TIU BKN score (0..175; official passing grade = 80). */
  projectedTiuScore?: number;
}

export interface InProgressQuizState {
  config: QuizConfig;
  questionIds: string[];
  optionPermutations: Record<string, number[]>;
  currentIdx: number;
  answers: Record<string, number>;
  flagged: Record<string, boolean>;
  elapsedSec: number;
  startedAt: string;
  label?: string;
  /** Accumulated active seconds per questionId for accurate resume. */
  timeSpentByQuestion?: Record<string, number>;
  /** Whether the learner chose to visually hide the ticking countdown timer. */
  hideTimer?: boolean;
}
