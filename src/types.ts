export type AppView = 'modules' | 'labs' | 'quiz';

export type LabId = 'lab-venn' | 'lab-truth' | 'lab-bayes' | 'lab-monty' | 'lab-ev';

export type ThemeMode = 'light' | 'dark';

export type FontScale = 'sm' | 'md' | 'lg';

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

export interface QuizAnswerRecord {
  questionId: string;
  selectedIndex: number;
  isCorrect: boolean;
}
