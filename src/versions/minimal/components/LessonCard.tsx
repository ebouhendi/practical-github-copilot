import type { Lesson } from '../../../types';

const DIFF_COLORS: Record<string, string> = {
  Beginner: '#d1fae5',
  Intermediate: '#dbeafe',
  Advanced: '#ede9fe',
};
const DIFF_TEXT: Record<string, string> = {
  Beginner: '#065f46',
  Intermediate: '#1e40af',
  Advanced: '#5b21b6',
};

interface Props { lesson: Lesson; }

export default function LessonCard({ lesson }: Props) {
  return (
    <div className="min-lesson-card">
      <div className="min-lesson-card-top">
        <span className="min-lesson-number">Lesson {lesson.number}</span>
        <span
          className="min-difficulty-badge"
          style={{ background: DIFF_COLORS[lesson.difficulty], color: DIFF_TEXT[lesson.difficulty] }}
        >
          {lesson.difficulty}
        </span>
      </div>
      <h3 className="min-lesson-title">{lesson.title}</h3>
      <p className="min-lesson-desc">{lesson.description}</p>
      <div className="min-lesson-takeaway">
        <span className="min-takeaway-label">Key Takeaway</span>
        <p className="min-takeaway-text">{lesson.keyTakeaway}</p>
      </div>
      <div className="min-lesson-footer">
        <span className="min-read-time">⏱ {lesson.estimatedReadTime} min read</span>
        <div className="min-tags">
          {lesson.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="min-tag">#{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
