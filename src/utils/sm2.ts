import { SM2CardState, SM2Quality, UserProgress } from '../types/learning';

const STORAGE_KEY = 'thi_lernapp_progress_v2';
export const CURRENT_SCHEDULE_VERSION = 3;

export function getTodayISO(): string {
  const now = new Date();
  return now.toISOString().slice(0, 10);
}

export function addDaysISO(dateISO: string, days: number): string {
  const d = new Date(dateISO + 'T00:00:00');
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export function calculateSM2(
  prev: SM2CardState | undefined,
  quality: SM2Quality,
  todayISO: string = getTodayISO()
): SM2CardState {
  let repetition = prev?.repetition ?? 0;
  let interval = prev?.interval ?? 0;
  let easeFactor = prev?.easeFactor ?? 2.5;

  if (quality < 3) {
    repetition = 0;
    interval = 1;
  } else {
    if (repetition === 0) {
      interval = 1;
    } else if (repetition === 1) {
      interval = 6;
    } else {
      interval = Math.round(interval * easeFactor);
    }
    repetition += 1;
  }

  easeFactor = easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
  if (easeFactor < 1.3) easeFactor = 1.3;

  return {
    interval,
    repetition,
    easeFactor: Number(easeFactor.toFixed(2)),
    nextReview: addDaysISO(todayISO, interval),
    lastQuality: quality,
  };
}

export function loadProgress(): UserProgress {
  const defaultProgress: UserProgress = {
    scheduleVersion: CURRENT_SCHEDULE_VERSION,
    streak: 1,
    lastActiveDate: getTodayISO(),
    completedTopics: {},
    completedDays: {},
    lockedDays: {},
    topicMastery: {},
    sm2Cards: {},
    blurtingNotes: {},
    examHistory: [],
  };

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    if (parsed.scheduleVersion !== CURRENT_SCHEDULE_VERSION) {
      // Automatically upgrade to the complete 34-chapter schedule while keeping mastery, flashcards & streak
      return {
        ...defaultProgress,
        ...parsed,
        scheduleVersion: CURRENT_SCHEDULE_VERSION,
        scheduleItems: undefined,
        completedPlanItems: {},
        dailyStepChecks: {},
      };
    }
    return {
      ...defaultProgress,
      ...parsed,
    };
  } catch {
    return defaultProgress;
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore storage quota errors
  }
}

export function updateStreak(progress: UserProgress): UserProgress {
  const today = getTodayISO();
  if (progress.lastActiveDate === today) return progress;
  const yesterday = addDaysISO(today, -1);
  const nextStreak = progress.lastActiveDate === yesterday ? progress.streak + 1 : 1;
  return {
    ...progress,
    streak: nextStreak,
    lastActiveDate: today,
  };
}
