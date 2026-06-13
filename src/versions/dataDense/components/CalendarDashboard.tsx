import type { Book, CalendarEntry, DayOfWeek, Lesson } from '../../../types';
import { DAY_LABELS, DAY_SHORT, getWeekDates } from '../../../data/calendar';

const TIME_SLOTS = ['morning', 'afternoon', 'evening'] as const;
const TIME_ICONS: Record<string, string> = { morning: '🌅', afternoon: '☀️', evening: '🌙' };

interface Props {
  book: Book;
  lessons: Lesson[];
  entries: CalendarEntry[];
  onToggleComplete: (entryId: string) => void;
  onReset: () => void;
}

export default function CalendarDashboard({ book, lessons, entries, onToggleComplete, onReset }: Props) {
  const weekDates = getWeekDates();
  const lessonMap = new Map(lessons.map((l) => [l.id, l]));
  const entryByDay = new Map(entries.map((e) => [e.dayOfWeek, e]));
  const completed = entries.filter((e) => e.completed).length;
  const pct = entries.length ? Math.round((completed / entries.length) * 100) : 0;

  return (
    <div className="dd-calendar">
      <div className="dd-cal-header">
        <div>
          <h2 className="dd-cal-title">Weekly Learning Schedule</h2>
          <p className="dd-cal-sub">{book.title} · {completed}/{entries.length} lessons complete ({pct}%)</p>
        </div>
        <button className="dd-reset-btn" onClick={onReset}>+ New Book</button>
      </div>

      <div className="dd-cal-progress-row">
        <div className="dd-cal-progress-track">
          <div className="dd-cal-progress-fill" style={{ width: `${pct}%` }} />
        </div>
        <span className="dd-cal-pct">{pct}%</span>
      </div>

      {/* Time-block grid */}
      <div className="dd-cal-grid">
        {/* Column headers */}
        <div className="dd-cal-time-col" />
        {(Array.from({ length: 7 }, (_, i) => i) as DayOfWeek[]).map((day) => (
          <div key={day} className="dd-cal-day-header">
            <span className="dd-cal-day-short">{DAY_SHORT[day]}</span>
            <span className="dd-cal-day-date">
              {new Date(weekDates[day] + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </span>
          </div>
        ))}

        {/* Time slot rows */}
        {TIME_SLOTS.map((slot) => (
          <>
            <div key={`label-${slot}`} className="dd-cal-time-label">
              {TIME_ICONS[slot]} {slot}
            </div>
            {(Array.from({ length: 7 }, (_, i) => i) as DayOfWeek[]).map((day) => {
              const entry = entryByDay.get(day);
              const isThisSlot = entry?.timeOfDay === slot;
              const lesson = isThisSlot && entry ? lessonMap.get(entry.lessonId) : undefined;
              return (
                <div key={`${slot}-${day}`} className={`dd-cal-cell ${lesson ? 'has-lesson' : ''} ${entry?.completed && isThisSlot ? 'completed' : ''}`}>
                  {lesson && entry && isThisSlot ? (
                    <div className="dd-cal-lesson-block" onClick={() => !entry.completed && onToggleComplete(entry.id)}>
                      <p className="dd-cal-lesson-num">L{lesson.number}</p>
                      <p className="dd-cal-lesson-title">{lesson.title}</p>
                      {entry.completed && <span className="dd-cal-done-badge">✓</span>}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </>
        ))}
      </div>

      {/* Legend */}
      <div className="dd-cal-legend">
        <span className="dd-legend-item"><span className="dd-legend-dot active-dot" /> Scheduled</span>
        <span className="dd-legend-item"><span className="dd-legend-dot done-dot" /> Completed</span>
        <span className="dd-legend-item has-text">Click a lesson to mark it complete</span>
      </div>
    </div>
  );
}
