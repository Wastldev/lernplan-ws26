import { PlanItem, ScheduleDay } from '../types/learning';

export const EXAM_DEADLINES: Record<'GP1' | 'MG1' | 'INF1', string> = {
  GP1: '2027-01-16',
  MG1: '2027-01-18',
  INF1: '2027-01-28',
};

export function parseDateToISO(dateStr: string): string {
  // "15.12.2026 (Di)" -> "2026-12-15"
  const m = dateStr.match(/(\d{2})\.(\d{2})\.(\d{4})/);
  if (!m) return '2026-12-15';
  return `${m[3]}-${m[2]}-${m[1]}`;
}

function detectSubject(text: string, fallbackSubject: string): 'GP1' | 'MG1' | 'INF1' {
  const titleUpper = text.toUpperCase();
  if (titleUpper.startsWith('GP1') || titleUpper.includes('GP1:')) return 'GP1';
  if (titleUpper.startsWith('INF1') || titleUpper.includes('INF1:')) return 'INF1';
  if (titleUpper.startsWith('MG1') || titleUpper.includes('MG1 ')) return 'MG1';

  const t = titleUpper;
  if (t.includes('POINTER') || t.includes('C-') || t.includes('ARRAY') || t.includes('REKURSION')) {
    return 'GP1';
  }
  if (t.includes('IEEE') || t.includes('DIGITAL') || t.includes('KV') || t.includes('AUTOMAT') || t.includes('RECHNER')) {
    return 'INF1';
  }
  const fb = fallbackSubject.toUpperCase();
  if (fb.includes('INF1') && !fb.includes('GP1')) return 'INF1';
  if (fb.includes('GP1') && !fb.includes('MG1')) return 'GP1';
  return 'MG1';
}

function parseMinutes(duration: string, count: number): number {
  const stdMatch = duration.match(/(\d+)\s*Std\.?\s*(\d+)?/i);
  if (stdMatch) {
    const hrs = parseInt(stdMatch[1], 10) || 0;
    const mins = parseInt(stdMatch[2] || '0', 10) || 0;
    const total = hrs * 60 + mins;
    return Math.max(30, Math.round(total / Math.max(1, count)));
  }
  const m = duration.match(/(\d+(?:[.,]\d+)?)\s*h/i);
  const totalMins = m ? Math.round(parseFloat(m[1].replace(',', '.')) * 60) : 90;
  return Math.max(30, Math.round(totalMins / Math.max(1, count)));
}

export function buildInitialSchedule(days: ScheduleDay[]): Record<string, PlanItem[]> {
  const map: Record<string, PlanItem[]> = {};
  days.forEach((d, dayIdx) => {
    const topics = d.topics && d.topics.length > 0 ? d.topics : [];
    if (topics.length === 0) {
      map[d.date] = [];
      return;
    }
    const minsPerItem = parseMinutes(d.duration, topics.length);
    map[d.date] = topics.map((t, tIdx) => ({
      id: `item-${dayIdx}-${tIdx}`,
      title: t.title,
      topicId: t.topicId,
      subject: t.subject || detectSubject(t.title, d.subject),
      minutes: t.minutes || minsPerItem,
    }));
  });
  return map;
}

export function getDayMinutes(items: PlanItem[] | undefined): number {
  if (!items || items.length === 0) return 0;
  return items.reduce((sum, it) => sum + it.minutes, 0);
}

export function canMoveItemToDate(
  item: PlanItem,
  targetDateStr: string,
  lockedDays: Record<string, boolean>
): boolean {
  if (lockedDays[targetDateStr]) return false;
  const iso = parseDateToISO(targetDateStr);
  const deadline = EXAM_DEADLINES[item.subject];
  return iso < deadline;
}

export interface RedistributionEntry {
  item: PlanItem;
  toDate: string;
}

export function lockAndRedistribute(
  days: ScheduleDay[],
  currentSchedule: Record<string, PlanItem[]>,
  currentLocked: Record<string, boolean>,
  targetDate: string
): {
  nextSchedule: Record<string, PlanItem[]>;
  nextLocked: Record<string, boolean>;
  unplaceableCount: number;
  redistributed: RedistributionEntry[];
} {
  const nextLocked = { ...currentLocked, [targetDate]: true };
  const nextSchedule: Record<string, PlanItem[]> = {};
  Object.keys(currentSchedule).forEach((k) => {
    nextSchedule[k] = [...(currentSchedule[k] || [])];
  });

  const itemsToMove = nextSchedule[targetDate] || [];
  nextSchedule[targetDate] = [];

  let unplaceableCount = 0;
  const redistributed: RedistributionEntry[] = [];

  itemsToMove.forEach((item) => {
    const candidates = days.filter((d) =>
      d.date !== targetDate && canMoveItemToDate(item, d.date, nextLocked)
    );
    if (candidates.length === 0) {
      unplaceableCount++;
      return;
    }
    // Bevorzuge Tage mit geringster aktueller Auslastung (Minuten)
    candidates.sort(
      (a, b) => getDayMinutes(nextSchedule[a.date]) - getDayMinutes(nextSchedule[b.date])
    );
    const bestDay = candidates[0].date;
    nextSchedule[bestDay] = [...(nextSchedule[bestDay] || []), item];
    redistributed.push({ item, toDate: bestDay });
  });

  return { nextSchedule, nextLocked, unplaceableCount, redistributed };
}

export function unlockAndRestore(
  days: ScheduleDay[],
  currentSchedule: Record<string, PlanItem[]>,
  currentLocked: Record<string, boolean>,
  targetDate: string
): {
  nextSchedule: Record<string, PlanItem[]>;
  nextLocked: Record<string, boolean>;
} {
  const nextLocked = { ...currentLocked, [targetDate]: false };
  const dayIdx = days.findIndex((d) => d.date === targetDate);
  const prefix = `item-${dayIdx}-`;

  const nextSchedule: Record<string, PlanItem[]> = {};
  const restoredItems: PlanItem[] = [];

  Object.keys(currentSchedule).forEach((dateKey) => {
    const list = currentSchedule[dateKey] || [];
    const keep: PlanItem[] = [];
    list.forEach((item) => {
      if (dayIdx !== -1 && item.id.startsWith(prefix)) {
        restoredItems.push(item);
      } else {
        keep.push(item);
      }
    });
    nextSchedule[dateKey] = keep;
  });

  nextSchedule[targetDate] = [...(nextSchedule[targetDate] || []), ...restoredItems];

  return { nextSchedule, nextLocked };
}

export function rebalanceAll(
  days: ScheduleDay[],
  currentSchedule: Record<string, PlanItem[]>,
  lockedDays: Record<string, boolean>,
  completedDays: Record<string, boolean>
): Record<string, PlanItem[]> {
  const nextSchedule: Record<string, PlanItem[]> = {};
  const openItems: PlanItem[] = [];

  days.forEach((d) => {
    if (completedDays[d.date]) {
      nextSchedule[d.date] = [...(currentSchedule[d.date] || [])];
    } else {
      nextSchedule[d.date] = [];
      openItems.push(...(currentSchedule[d.date] || []));
    }
  });

  openItems.forEach((item) => {
    const candidates = days.filter(
      (d) => !completedDays[d.date] && canMoveItemToDate(item, d.date, lockedDays)
    );
    if (candidates.length === 0) return;
    candidates.sort(
      (a, b) => getDayMinutes(nextSchedule[a.date]) - getDayMinutes(nextSchedule[b.date])
    );
    const bestDay = candidates[0].date;
    nextSchedule[bestDay].push(item);
  });

  return nextSchedule;
}

export function movePlanItem(
  currentSchedule: Record<string, PlanItem[]>,
  itemId: string,
  fromDate: string,
  toDate: string
): Record<string, PlanItem[]> {
  if (fromDate === toDate) return currentSchedule;
  const sourceList = [...(currentSchedule[fromDate] || [])];
  const idx = sourceList.findIndex((i) => i.id === itemId);
  if (idx === -1) return currentSchedule;

  const [item] = sourceList.splice(idx, 1);
  const targetList = [...(currentSchedule[toDate] || []), item];

  return {
    ...currentSchedule,
    [fromDate]: sourceList,
    [toDate]: targetList,
  };
}

export function findOverloadedDays(
  schedule: Record<string, PlanItem[]>,
  thresholdMinutes = 330
): { date: string; minutes: number }[] {
  return Object.entries(schedule)
    .map(([date, items]) => ({ date, minutes: getDayMinutes(items) }))
    .filter((x) => x.minutes > thresholdMinutes);
}
