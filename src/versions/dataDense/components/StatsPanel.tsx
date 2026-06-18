import type { Book, CalendarEntry, Lesson } from '../../../types';

interface Props {
  book: Book | null;
  lessons: Lesson[];
  entries: CalendarEntry[];
  completed: number;
}

export default function StatsPanel({ book, lessons, entries, completed }: Props) {
  const totalReadTime = lessons.reduce((s, l) => s + l.estimatedReadTime, 0);
  const diffCounts = { Beginner: 0, Intermediate: 0, Advanced: 0 };
  lessons.forEach((l) => { diffCounts[l.difficulty]++; });

  return (
    <aside className="dd-stats-panel">
      <p className="dd-stats-title">Quick Stats</p>

      <div className="dd-stat-block">
        <p className="dd-stat-label">Lessons Extracted</p>
        <p className="dd-stat-value">{lessons.length}</p>
      </div>

      <div className="dd-stat-block">
        <p className="dd-stat-label">Scheduled</p>
        <p className="dd-stat-value">{entries.length} / 7</p>
      </div>

      <div className="dd-stat-block">
        <p className="dd-stat-label">Completed</p>
        <p className="dd-stat-value dd-stat-green">{completed}</p>
        <div className="dd-mini-progress">
          <div className="dd-mini-progress-fill" style={{ width: entries.length ? `${(completed / entries.length) * 100}%` : '0%' }} />
        </div>
      </div>

      <div className="dd-stat-block">
        <p className="dd-stat-label">Total Read Time</p>
        <p className="dd-stat-value">{totalReadTime} <span className="dd-stat-unit">min</span></p>
      </div>

      {lessons.length > 0 && (
        <div className="dd-stat-block">
          <p className="dd-stat-label">Difficulty Mix</p>
          <div className="dd-diff-bars">
            {Object.entries(diffCounts).map(([d, count]) => (
              <div key={d} className="dd-diff-row">
                <span className="dd-diff-row-label">{d.slice(0, 3)}</span>
                <div className="dd-diff-bar-track">
                  <div
                    className={`dd-diff-bar-fill diff-${d.toLowerCase()}-fill`}
                    style={{ width: lessons.length ? `${(count / lessons.length) * 100}%` : '0%' }}
                  />
                </div>
                <span className="dd-diff-row-count">{count}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {book && (
        <div className="dd-stat-block dd-book-meta-mini">
          <p className="dd-stat-label">Book</p>
          <img
            className="dd-stats-cover"
            src={book.coverUrl}
            alt={book.title}
            onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
          />
          <p className="dd-stat-book-title">{book.title}</p>
          <p className="dd-stat-book-author">{book.author}</p>
        </div>
      )}
    </aside>
  );
}
