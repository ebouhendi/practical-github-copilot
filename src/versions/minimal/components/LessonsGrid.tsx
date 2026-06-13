import type { Book, Lesson } from '../../../types';
import LessonCard from './LessonCard';

interface Props {
  book: Book;
  lessons: Lesson[];
  onScheduleAll: () => void;
  onReset: () => void;
}

export default function LessonsGrid({ book, lessons, onScheduleAll, onReset }: Props) {
  return (
    <div className="min-lessons-screen">
      <div className="min-book-banner">
        <div>
          <h2 className="min-book-title">{book.title}</h2>
          <p className="min-book-author">by {book.author} · {book.genre}</p>
        </div>
        <div className="min-banner-actions">
          <button className="min-btn-secondary" onClick={onReset}>← New Book</button>
          <button className="min-btn-primary" onClick={onScheduleAll}>
            Schedule All to Calendar →
          </button>
        </div>
      </div>

      <p className="min-lessons-count">{lessons.length} lessons extracted</p>

      <div className="min-grid">
        {lessons.map((lesson) => (
          <LessonCard key={lesson.id} lesson={lesson} />
        ))}
      </div>
    </div>
  );
}
