import type { CalendarEntry, DayOfWeek, TimeOfDay } from '../types';

// Mutable local state — simulates a database
let calendarEntries: CalendarEntry[] = [];

/** Returns the ISO date string for a day offset from today (Monday = offset 0) */
export function getWeekDates(): string[] {
  const today = new Date();
  const dayOfWeek = today.getDay(); // 0 = Sunday
  const monday = new Date(today);
  // Offset to this week's Monday
  monday.setDate(today.getDate() - ((dayOfWeek + 6) % 7));
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d.toISOString().split('T')[0];
  });
}

export const DAY_LABELS: string[] = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

export const DAY_SHORT: string[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

/** Get all entries for the current week */
export function getWeekEntries(): CalendarEntry[] {
  return [...calendarEntries];
}

/** Get entry for a specific day */
export function getEntryForDay(dayOfWeek: DayOfWeek): CalendarEntry | undefined {
  return calendarEntries.find((e) => e.dayOfWeek === dayOfWeek);
}

/** Schedule a lesson on a specific day (replaces any existing entry for that day) */
export function scheduleLesson(
  lessonId: string,
  bookId: string,
  dayOfWeek: DayOfWeek,
  timeOfDay: TimeOfDay = 'morning'
): CalendarEntry {
  const weekDates = getWeekDates();
  const entry: CalendarEntry = {
    id: `cal-${Date.now()}-${dayOfWeek}`,
    lessonId,
    bookId,
    dayOfWeek,
    scheduledDate: weekDates[dayOfWeek],
    completed: false,
    timeOfDay,
  };
  // Replace existing entry for this day
  calendarEntries = calendarEntries.filter((e) => e.dayOfWeek !== dayOfWeek);
  calendarEntries.push(entry);
  return entry;
}

/** Auto-schedule 7 lessons across Monday–Sunday */
export function scheduleAllLessons(
  lessonIds: string[],
  bookId: string,
  timeOfDay: TimeOfDay = 'morning'
): CalendarEntry[] {
  calendarEntries = [];
  const weekDates = getWeekDates();
  const entries = lessonIds.slice(0, 7).map((lessonId, i) => ({
    id: `cal-${Date.now()}-${i}`,
    lessonId,
    bookId,
    dayOfWeek: i as DayOfWeek,
    scheduledDate: weekDates[i],
    completed: false,
    timeOfDay,
  }));
  calendarEntries = entries;
  return entries;
}

/** Mark a lesson as completed */
export function markCompleted(entryId: string): void {
  calendarEntries = calendarEntries.map((e) =>
    e.id === entryId ? { ...e, completed: true } : e
  );
}

/** Clear all entries */
export function clearWeek(): void {
  calendarEntries = [];
}
