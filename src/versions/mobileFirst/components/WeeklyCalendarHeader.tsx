import type { CalendarEntry, DayOfWeek } from '../../../types';
import { DAY_SHORT, getWeekDates } from '../../../data/calendar';

interface Props {
  entries: CalendarEntry[];
  selectedDay: DayOfWeek;
  onSelectDay: (d: DayOfWeek) => void;
}

export default function WeeklyCalendarHeader({ entries, selectedDay, onSelectDay }: Props) {
  const weekDates = getWeekDates();
  const entryDays = new Set(entries.map((e) => e.dayOfWeek));
  const completedDays = new Set(entries.filter((e) => e.completed).map((e) => e.dayOfWeek));

  return (
    <div className="mob-week-header">
      <div className="mob-week-strip">
        {(Array.from({ length: 7 }, (_, i) => i) as DayOfWeek[]).map((day) => {
          const date = new Date(weekDates[day] + 'T12:00:00');
          const dayNum = date.getDate();
          const hasLesson = entryDays.has(day);
          const done = completedDays.has(day);
          return (
            <button
              key={day}
              className={`mob-day-pill ${selectedDay === day ? 'selected' : ''} ${done ? 'done' : hasLesson ? 'has-lesson' : ''}`}
              onClick={() => onSelectDay(day)}
            >
              <span className="mob-day-short">{DAY_SHORT[day]}</span>
              <span className="mob-day-num">{dayNum}</span>
              {done && <span className="mob-day-done-dot" />}
              {hasLesson && !done && <span className="mob-day-lesson-dot" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
