export type OptionLetter = 'A' | 'B' | 'C' | 'D';

export type QuestionLevel = 'NB' | 'TH';

export type DiagramType = 'snail_pathway' | 'karyotype_xo';

export interface TopicInfo {
  id: string;
  order: number;
  title: string;
  shortTitle: string;
}

export interface Question {
  id: string;
  topicId: string;
  originalNumber: number;
  level?: QuestionLevel;
  question: string;
  options: Record<OptionLetter, string>;
  correctAnswer: OptionLetter;
  explanation: string;
  diagram?: DiagramType;
}

export type AppView = 'overview' | 'exam' | 'practice' | 'history';

export interface ExamAttempt {
  id: string;
  createdAt: string;
  title: string;
  topicIds: string[]; // empty means all topics
  questionIds: string[];
  answers: Record<string, OptionLetter>;
  flaggedIds: string[];
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  totalQuestions: number;
  durationSeconds: number; // actual elapsed time
  timeLimitSeconds: number | null; // null = unlimited
}

export interface ActiveExamDraft {
  id: string;
  title: string;
  topicIds: string[];
  questionIds: string[];
  answers: Record<string, OptionLetter>;
  flaggedIds: string[];
  startedAt: string;
  timeLimitSeconds: number | null;
}

export interface WrongPracticeRecord {
  questionId: string;
  wrongCount: number;
  lastWrongAnswer: OptionLetter;
  lastWrongAt: string;
}

export function shuffleArray<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
