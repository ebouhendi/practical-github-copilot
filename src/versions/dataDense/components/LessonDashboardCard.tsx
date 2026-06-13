import type { Lesson } from '../../../types';

const DIFF_COLOR: Record<string, string> = {
  Beginner: '#10b981',
  Intermediate: '#00d9ff',
  Advanced: '#7c3aed',
};

interface Props { lesson: Lesson; }

export default function LessonDashboardCard({ lesson }: Props) {
  return (
    <div className="dd-lesson-card">
      <div className="dd-lc-top">
        <span className="dd-diff-badge" style={{ background: DIFF_COLOR[lesson.difficulty] + '22', color: DIFF_COLOR[lesson.difficulty] }}>
          {lesson.difficulty}
        </span>
        <span className="dd-lc-number">#{lesson.number}</span>
      </div>

      <h3 className="dd-lc-title">{lesson.title}</h3>
      <p className="dd-lc-desc">{lesson.description}</p>

      <div className="dd-lc-divider" />

      <div className="dd-lc-concepts">
        <p className="dd-lc-concepts-label">Key Takeaway</p>
        <p className="dd-lc-takeaway">{lesson.keyTakeaway}</p>
      </div>

      <div className="dd-lc-footer">
        <span className="dd-lc-time">⏱ {lesson.estimatedReadTime} min</span>
        <div className="dd-lc-tags">
          {lesson.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="dd-lc-tag">{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
