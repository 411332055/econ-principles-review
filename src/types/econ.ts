export type ChapterId = 'ch4' | 'ch5' | 'ch6';

export type StepKey = 'concept' | 'lab' | 'quiz' | 'worked';

export interface TermPair {
  en: string;
  zh: string;
  note: string;
}

export interface FormulaMapping {
  clue: string; // e.g. '漢堡每個 $4'
  symbol: string; // e.g. 'P_x'
  value: string; // e.g. '4'
}

export interface FormulaWalkthrough {
  source: string; // e.g. 'Ch.4 練習題 #2'
  miniQuestion: string;
  mappings: FormulaMapping[];
  substitutionLatex: string; // Pure LaTeX showing formula -> substitution -> result
  takeaway: string;
}

export interface ConceptCard {
  id: string;
  title: string;
  summary: string;
  analogy?: string; // Plain-language everyday analogy
  bullets: string[];
  formula?: string; // Pure LaTeX without delimiters
  formulaNote?: string;
  walkthrough?: FormulaWalkthrough;
  examTip?: string;
}

export interface ExamTrap {
  id: string;
  myth: string; // "你以為..."
  truth: string; // "其實是..."
  source?: string;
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

export interface InteractiveCheck {
  id: string;
  label: string;
  placeholder?: string;
  unit?: string;
  expected: number;
  tolerance?: number;
  specificMistakes?: { value: number; message: string }[];
  genericHint: string;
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
  interactiveChecks?: InteractiveCheck[];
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
  traps: ExamTrap[];
  quizzes: QuizQuestion[];
  workedExamples: WorkedExample[];
}

export interface KeywordRadarItem {
  id: string;
  chapter: 'Ch.4' | 'Ch.5' | 'Ch.6';
  keyword: string;
  zhKeyword: string;
  firstStep: string;
  formula?: string;
  pitfall: string;
}

export interface ProgressState {
  schemaVersion: 1;
  completedSteps: Record<string, boolean>; // key: `${chapterId}:${stepKey}`
  answeredQuizzes: Record<string, { selectedIndex: number; correct: boolean }>;
  mistakeIds: string[]; // Stable quiz question IDs
}
