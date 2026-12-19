export type Importance = "high" | "medium" | "low";
export type Difficulty = "easy" | "moderate" | "hard";
export type SectionId = "pk" | "reasoning" | "quant" | "english" | "descriptive";
export type TopicStatus = "todo" | "doing" | "done";

export interface Topic {
  id: string;
  slug: string;
  name: string;
  subtopics: string[];
  importance: Importance;
  difficulty: Difficulty;
  /** Asked in recent papers according to candidate-recalled analyses. */
  asked?: boolean;
  tip?: string;
}

export interface Subject {
  id: string;
  section: SectionId;
  name: string;
  short: string;
  icon: string;
  color: string;
  importance: Importance;
  difficulty: Difficulty;
  /** Expected number of questions in a 50-question Mains Professional Knowledge paper (or per section paper). */
  expectedQs: string;
  summary: string;
  why: string;
  topics: Topic[];
}

export interface Section {
  id: SectionId;
  name: string;
  short: string;
  color: string;
  icon: string;
  prelims?: { questions: number; marks: number; minutes: number };
  mains?: { questions: number; marks: number; minutes: number };
  difficulty2026: string;
  summary: string;
}

export interface Question {
  id: string;
  subject: string;
  topic?: string;
  q: string;
  options: string[];
  answer: number;
  explanation: string;
  difficulty: Difficulty;
  /** Modelled on a topic reported from a recent IBPS SO IT paper. */
  pyq?: boolean;
}

export type QTuple = [
  q: string,
  options: string[],
  answer: number,
  explanation: string,
  difficulty: "e" | "m" | "h",
  topic?: string,
  pyq?: boolean,
];

export interface TopicProgress {
  status: TopicStatus;
  confidence: number;
  revisions: number;
  updatedAt: string;
}

export interface MockEntry {
  id: string;
  date: string;
  name: string;
  stage: "prelims" | "mains";
  scores: Record<string, number>;
  total: number;
  max: number;
  note?: string;
}

export interface QuizRecord {
  id: string;
  date: string;
  mode: string;
  label: string;
  total: number;
  correct: number;
  wrong: number;
  skipped: number;
  score: number;
  maxScore: number;
  seconds: number;
  bySubject: Record<string, { correct: number; total: number }>;
}

export interface AppState {
  version: number;
  name: string;
  examDate: string;
  dailyGoal: number;
  topics: Record<string, TopicProgress>;
  mocks: MockEntry[];
  quizzes: QuizRecord[];
  mistakes: string[];
  bookmarks: string[];
  activity: Record<string, number>;
  plan: Record<string, boolean>;
  notes: Record<string, string>;
  flashKnown: string[];
}
