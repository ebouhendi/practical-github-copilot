import type { CalendarEntry, DayOfWeek, Lesson } from '../../../types';
import { DAY_LABELS } from '../../../data/calendar';

interface Props {
  selectedDay: DayOfWeek;
  entry: CalendarEntry | undefined;
  lesson: Lesson | undefined;
  onToggleComplete: (entryId: string) => void;
}

const DIFF_COLORS: Record<string, string> = {
  Beginner: '#10b981',
  Intermediate: '#6366f1',
  Advanced: '#ec4899',
};

export default function DayDetailView({ selectedDay, entry, lesson, onToggleComplete }: Props) {
  if (!entry || !lesson) {
    return (
      <div className="mob-day-detail mob-day-empty-state">
        <div className="mob-empty-icon">📭</div>
        <p className="mob-empty-title">{DAY_LABELS[selectedDay]}</p>
        <p className="mob-empty-sub">No lesson scheduled for this day.</p>
      </div>
    );
  }

  return (
    <div className="mob-day-detail">
      <div className="mob-day-detail-header">
        <h3 className="mob-day-detail-day">{DAY_LABELS[selectedDay]}</h3>
        {entry.completed && <span className="mob-done-badge">✓ Completed</span>}
      </div>

      <div className="mob-detail-card">
        <div className="mob-detail-card-top">
          <span
            className="mob-diff-badge"
            style={{ background: DIFF_COLORS[lesson.difficulty] + '22', color: DIFF_COLORS[lesson.difficulty] }}
          >
            {lesson.difficulty}
          </span>
          <span className="mob-detail-time">⏱ {lesson.estimatedReadTime} min</span>
        </div>

        <p className="mob-detail-lesson-num">Lesson {lesson.number}</p>
        <h2 className="mob-detail-lesson-title">{lesson.title}</h2>
        <p className="mob-detail-lesson-desc">{lesson.description}</p>

        <div className="mob-detail-takeaway">
          <p className="mob-detail-takeaway-label">Key Takeaway</p>
          <p className="mob-detail-takeaway-text">{lesson.keyTakeaway}</p>
        </div>

        <div className="mob-detail-tags">
          {lesson.tags.map((tag) => (
            <span key={tag} className="mob-detail-tag">#{tag}</span>
          ))}
        </div>
      </div>

      {!entry.completed && (
        <button className="mob-complete-btn" onClick={() => onToggleComplete(entry.id)}>
          ✓ Mark as Complete
        </button>
      )}
    </div>
  );
}
