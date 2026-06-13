import type { Book, CalendarEntry, DayOfWeek, Lesson } from '../../../types';
import { DAY_LABELS, DAY_SHORT, getWeekDates } from '../../../data/calendar';

interface Props {
  book: Book;
  lessons: Lesson[];
  entries: CalendarEntry[];
  onToggleComplete: (entryId: string) => void;
  onReset: () => void;
}

export default function CalendarGrid({ book, lessons, entries, onToggleComplete, onReset }: Props) {
  const weekDates = getWeekDates();
  const lessonMap = new Map(lessons.map((l) => [l.id, l]));
  const entryByDay = new Map(entries.map((e) => [e.dayOfWeek, e]));
  const completed = entries.filter((e) => e.completed).length;

  return (
    <div className="min-calendar-screen">
      <div className="min-book-banner">
        <div>
          <h2 className="min-book-title">Weekly Schedule</h2>
          <p className="min-book-author">{book.title} · {completed}/{entries.length} completed</p>
        </div>
        <button className="min-btn-secondary" onClick={onReset}>← Start Over</button>
      </div>

      <div className="min-progress-bar-wrap">
        <div
          className="min-progress-bar-fill"
          style={{ width: entries.length ? `${(completed / entries.length) * 100}%` : '0%' }}
        />
      </div>

      <div className="min-cal-grid">
        {(Array.from({ length: 7 }, (_, i) => i) as DayOfWeek[]).map((day) => {
          const entry = entryByDay.get(day);
          const lesson = entry ? lessonMap.get(entry.lessonId) : undefined;
          const dateStr = weekDates[day];
          const dateLabel = new Date(dateStr + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

          return (
            <div key={day} className={`min-day-slot ${entry?.completed ? 'completed' : ''} ${!entry ? 'empty' : ''}`}>
              <div className="min-day-header">
                <span className="min-day-name">{DAY_SHORT[day]}</span>
                <span className="min-day-date">{dateLabel}</span>
              </div>
              {lesson && entry ? (
                <div className="min-day-lesson">
                  <p className="min-day-lesson-num">Lesson {lesson.number}</p>
                  <p className="min-day-lesson-title">{lesson.title}</p>
                  <p className="min-day-lesson-time">⏱ {lesson.estimatedReadTime} min</p>
                  <button
                    className={`min-complete-btn ${entry.completed ? 'done' : ''}`}
                    onClick={() => !entry.completed && onToggleComplete(entry.id)}
                  >
                    {entry.completed ? '✓ Done' : 'Mark done'}
                  </button>
                </div>
              ) : (
                <p className="min-day-empty">No lesson</p>
              )}
            </div>
          );
        })}
      </div>

      <p className="min-cal-tip">
        💡 One lesson per day, all week. Keep the streak going!
      </p>
    </div>
  );
}
