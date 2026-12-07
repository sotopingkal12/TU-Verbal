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

export interface ModuleItem {
  id: number;
  shortTitle: string;
  title: string;
  plainTitle: string;
  html: string;
  searchText: string;
  lab: [LabId, string] | null;
  isReference?: boolean;
}

export interface QuizOption {
  text: string;
  isCorrect: boolean;
  reason: string;
}

export interface QuizQuestion {
  id: string;
  batch: number;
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

export interface QuizConfig {
  batch: string; // 'all' | '1' | '2' | '3' | '4' | '5' | '6'
  count: number;
  mode: QuizMode;
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
  prioritizeUnseen: boolean;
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
}
