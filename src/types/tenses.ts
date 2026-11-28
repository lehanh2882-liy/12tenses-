export type TimeKey = "past" | "present" | "future";

export type AspectKey =
  | "simple"
  | "continuous"
  | "perfect"
  | "perfect_continuous";

export type TenseKey =
  | "ps"
  | "prs"
  | "fs"
  | "pc"
  | "prc"
  | "fc"
  | "pp"
  | "prp"
  | "fp"
  | "ppc"
  | "prpc"
  | "fpc";

export type PolarityKey = "positive" | "negative" | "question";

export type FontScale = "normal" | "large" | "xlarge";

export type ReflexMode = "all" | "weak" | "contrast" | "errors";

export interface KeywordItem {
  en: string;
  vi: string;
}

export interface TenseMeta {
  key: TenseKey;
  time: TimeKey;
  aspect: AspectKey;
  nameVi: string;
  nameEn: string;
  kidMeaningVi: string;
  kidExampleVi: string;
  kidExampleEn: string;
  formula: string;
  keywords: KeywordItem[];
}

export interface QuizQuestion {
  id: string;
  tenseKey: TenseKey;
  type: "situation" | "contrast" | "negative_question";
  prompt: string;
  hintVi?: string;
  options: string[];
  answer: string;
  explainVi: string;
}

export interface ErrorSpotQuestion {
  id: string;
  tenseKey: TenseKey;
  instructionVi: string;
  words: string[];
  wrongIndex: number;
  corrections: string[];
  rightCorrection: string;
  explainVi: string;
}

export interface TransformDrill {
  id: string;
  tenseKey: TenseKey;
  statement: string;
  meaningVi: string;
  hasBuiltInHelper: boolean;
  helperWord: string;
  negativeSentence: string;
  questionSentence: string;
  explainVi: string;
}

export interface FrameDayData {
  day: 1 | 2 | 3 | 4;
  aspect: AspectKey;
  shortTab: string;
  titleVi: string;
  subtitleVi: string;
  kidAnalogyVi: string;
  tenses: TenseKey[];
  commonMistake: {
    wrong: string;
    right: string;
    reasonVi: string;
  };
  extraTip?: {
    titleVi: string;
    bodyVi: string;
    badExample: string;
    goodExample: string;
    words: KeywordItem[];
  };
  miniQuiz: QuizQuestion[];
  writingPrompts: {
    tenseKey: TenseKey;
    labelVi: string;
    questionVi: string;
    placeholder: string;
  }[];
}

export interface StoryBlank {
  id: string;
  before: string;
  after: string;
  tenseKey: TenseKey;
  options: string[];
  answer: string;
  explainVi: string;
}

export interface AiFeedback {
  isCorrect: boolean;
  summaryVi: string;
  detectedTensesVi: string[];
  tipsVi: string[];
  improvedExample: string;
}

export interface TenseStat {
  attempts: number;
  correct: number;
}

export interface MistakeRecord {
  id: string;
  tenseKey: TenseKey;
  questionText: string;
  chosen: string;
  correctAnswer: string;
  explainVi: string;
  timestamp: number;
}

export interface LearnerProgress {
  activeSection: "guide" | "sandbox" | "days" | "reflex" | "weakness";
  activeDay: number;
  fontScale: FontScale;
  dayQuizzes: Record<string, string>;
  dayWriting: Record<number, string[]>;
  dayWritingOk: Record<number, boolean[]>;
  day6Errors: Record<string, string>;
  day6TransformsDone: Record<string, boolean>;
  day7Story: Record<string, string>;
  day7Para: string;
  day7ParaTenses: TenseKey[];
  tenseStats: Record<TenseKey, TenseStat>;
  recentMistakes: MistakeRecord[];
  reflexBestStreak: number;
  reflexUnlockedRound: Record<ReflexMode, number>;
  reflexCompletedRounds: Record<ReflexMode, number[]>;
  reflexAnswers: Record<string, string>;
}
