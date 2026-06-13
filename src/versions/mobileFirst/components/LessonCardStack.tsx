import { useState } from 'react';
import type { Book, Lesson } from '../../../types';

const DIFF_COLORS: Record<string, string> = {
  Beginner: '#10b981',
  Intermediate: '#6366f1',
  Advanced: '#ec4899',
};

interface Props {
  book: Book;
  lessons: Lesson[];
  onScheduleAll: () => void;
}

export default function LessonCardStack({ book, lessons, onScheduleAll }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const lesson = lessons[currentIndex];

  return (
    <div className="mob-lessons-screen">
      {/* Book info strip */}
      <div className="mob-book-strip">
        <div>
          <p className="mob-strip-title">{book.title}</p>
          <p className="mob-strip-author">by {book.author}</p>
        </div>
        <div className="mob-strip-counter">{currentIndex + 1} / {lessons.length}</div>
      </div>

      {/* Progress dots */}
      <div className="mob-progress-dots">
        {lessons.map((_, i) => (
          <button
            key={i}
            className={`mob-dot ${i === currentIndex ? 'active' : i < currentIndex ? 'done' : ''}`}
            onClick={() => setCurrentIndex(i)}
          />
        ))}
      </div>

      {/* Main lesson card */}
      {lesson && (
        <div className="mob-lesson-card">
          <div className="mob-lc-top">
            <span
              className="mob-diff-badge"
              style={{ background: DIFF_COLORS[lesson.difficulty] + '22', color: DIFF_COLORS[lesson.difficulty] }}
            >
              {lesson.difficulty}
            </span>
            <span className="mob-lc-time">⏱ {lesson.estimatedReadTime} min</span>
          </div>

          <p className="mob-lc-number">Lesson {lesson.number} of 7</p>
          <h2 className="mob-lc-title">{lesson.title}</h2>
          <p className="mob-lc-desc">{lesson.description}</p>

          <div className="mob-lc-takeaway-box">
            <p className="mob-lc-takeaway-label">Key Takeaway</p>
            <p className="mob-lc-takeaway">{lesson.keyTakeaway}</p>
          </div>

          <div className="mob-lc-tags">
            {lesson.tags.map((tag) => (
              <span key={tag} className="mob-lc-tag">#{tag}</span>
            ))}
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="mob-lesson-nav">
        <button
          className="mob-nav-btn"
          onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
          disabled={currentIndex === 0}
        >
          ← Prev
        </button>
        {currentIndex < lessons.length - 1 ? (
          <button
            className="mob-nav-btn mob-nav-next"
            onClick={() => setCurrentIndex((i) => Math.min(lessons.length - 1, i + 1))}
          >
            Next →
          </button>
        ) : (
          <button className="mob-nav-btn mob-nav-schedule" onClick={onScheduleAll}>
            📅 Schedule Week →
          </button>
        )}
      </div>
    </div>
  );
}
