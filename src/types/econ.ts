export type ChapterId = 'ch4' | 'ch5' | 'ch6';

export type StepKey = 'concept' | 'lab' | 'quiz' | 'worked';

export interface TermPair {
  en: string;
  zh: string;
  note: string;
}

export interface ConceptCard {
  id: string;
  title: string;
  summary: string;
  bullets: string[];
  formula?: string; // Pure LaTeX without delimiters
  formulaNote?: string;
  examTip?: string;
}

export interface QuizQuestion {
  id: string; // Stable ID e.g. 'ch4-q01'
  source: string; // e.g. 'Ch.4 練習題 #2'
  question: string; // Use \(...\) for inline math, NEVER $...$
  table?: {
    headers: string[];
    rows: string[][];
  };
  options: [string, string, string, string];
  answerIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface WorkedExample {
  id: string;
  source: string;
  title: string;
  prompt: string;
  table?: {
    headers: string[];
    rows: string[][];
  };
  hints: string[];
  solutionSteps: {
    label: string;
    content: string;
    formula?: string;
  }[];
}

export interface ChapterData {
  id: ChapterId;
  code: string;
  title: string;
  enTitle: string;
  mankiwRef: string;
  badge: string;
  overview: string;
  terms: TermPair[];
  concepts: ConceptCard[];
  quizzes: QuizQuestion[];
  workedExamples: WorkedExample[];
}

export interface ProgressState {
  schemaVersion: 1;
  completedSteps: Record<string, boolean>; // key: `${chapterId}:${stepKey}`
  answeredQuizzes: Record<string, { selectedIndex: number; correct: boolean }>;
  mistakeIds: string[]; // Stable quiz question IDs
}
