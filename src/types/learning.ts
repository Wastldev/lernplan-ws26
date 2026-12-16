export type ModuleId = 'gp1' | 'mg1_algebra' | 'mg1_analysis' | 'mg1_mue' | 'inf1';

export type ExerciseType = 'calculation' | 'code_tracing' | 'code_fill' | 'theory';

export interface Exercise {
  id: string;
  type: ExerciseType;
  prompt: string;
  codeSnippet?: string;
  hint1: string;
  hint2: string;
  solutionSteps: string[];
  answer: string;
}

export interface Flashcard {
  id: string;
  topicId: string;
  module: ModuleId;
  front: string;
  back: string;
}

export interface TopicLesson {
  id: string;
  module: ModuleId;
  chapter: number;
  prerequisite?: string;
  title: string;
  subtitle: string;
  learningGoal: string;
  estimatedMinutes: number;
  definition: string;
  intuition: string;
  formulaLatex?: string;
  codeExample?: string;
  pitfalls: string[];
  checklist: string[];
  exercises: Exercise[];
  flashcards: Flashcard[];
}

export interface TutorContext {
  moduleName: string;
  topicTitle: string;
  chapter: number;
  stepLabel: string;
  definition?: string;
  intuition?: string;
  formulaLatex?: string;
  codeExample?: string;
  exercise?: Exercise;
  userAttempt?: string;
}

export interface ScheduleDay {
  id?: number;
  date: string;
  duration: string;
  subject: string;
  package?: string;
  task?: string;
  method?: string;
  topics: {
    title: string;
    topicId?: string;
    subject?: 'GP1' | 'MG1' | 'INF1';
    minutes?: number;
  }[];
}

export type SM2Quality = 0 | 2 | 4 | 5; // 0: Gar nicht, 2: Unsicher, 4: Sicher, 5: Perfekt

export interface SM2CardState {
  interval: number; // in days
  repetition: number;
  easeFactor: number;
  nextReview: string; // YYYY-MM-DD
  lastQuality: SM2Quality;
}

export type MasteryLevel = 'red' | 'yellow' | 'green';

export interface PlanItem {
  id: string;
  title: string;
  topicId?: string;
  subject: 'GP1' | 'MG1' | 'INF1';
  minutes: number;
}

export interface UserProgress {
  scheduleVersion?: number;
  streak: number;
  lastActiveDate: string;
  completedTopics: Record<string, boolean>;
  completedDays: Record<string, boolean>;
  completedPlanItems?: Record<string, boolean>;
  dailyStepChecks?: Record<string, boolean>;
  lockedDays: Record<string, boolean>;
  scheduleItems?: Record<string, PlanItem[]>;
  topicMastery: Record<string, MasteryLevel>;
  sm2Cards: Record<string, SM2CardState>;
  blurtingNotes: Record<string, string>;
  examHistory: {
    date: string;
    module: string;
    score: number;
    total: number;
    weakTopics: string[];
  }[];
}
