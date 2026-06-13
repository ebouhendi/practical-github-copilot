import { useState } from 'react';
import type { Book, CalendarEntry, Lesson } from '../../types';
import { scheduleAllLessons, getWeekEntries, markCompleted, clearWeek } from '../../data/calendar';
import { extractLessons } from '../../services/lessonExtractor';
import BookInputForm from './components/BookInputForm';
import LessonsGrid from './components/LessonsGrid';
import CalendarGrid from './components/CalendarGrid';
import './minimal.css';

type Screen = 'input' | 'lessons' | 'calendar';

interface Props { onBack: () => void; }

export default function MinimalApp({ onBack }: Props) {
  const [screen, setScreen] = useState<Screen>('input');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [book, setBook] = useState<Book | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [calendarEntries, setCalendarEntries] = useState<CalendarEntry[]>([]);

  async function handleExtract(title: string) {
    setLoading(true);
    setError('');
    try {
      const result = await extractLessons(title);
      setBook(result.book);
      setLessons(result.lessons);
      setScreen('lessons');
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  }

  function handleScheduleAll() {
    if (!book) return;
    const entries = scheduleAllLessons(lessons.map((l) => l.id), book.id);
    setCalendarEntries([...entries]);
    setScreen('calendar');
  }

  function handleToggleComplete(entryId: string) {
    markCompleted(entryId);
    setCalendarEntries(getWeekEntries());
  }

  function handleReset() {
    clearWeek();
    setBook(null);
    setLessons([]);
    setCalendarEntries([]);
    setScreen('input');
  }

  return (
    <div className="min-root">
      <header className="min-header">
        <button className="min-back-btn" onClick={onBack} title="Back to version selector">
          ← Back
        </button>
        <span className="min-logo">📚 Book Lesson Extractor</span>
        <nav className="min-nav">
          <button
            className={`min-nav-btn ${screen === 'input' ? 'active' : ''}`}
            onClick={() => setScreen('input')}
          >
            Book
          </button>
          <button
            className={`min-nav-btn ${screen === 'lessons' ? 'active' : ''} ${!book ? 'disabled' : ''}`}
            onClick={() => book && setScreen('lessons')}
            disabled={!book}
          >
            Lessons
          </button>
          <button
            className={`min-nav-btn ${screen === 'calendar' ? 'active' : ''} ${calendarEntries.length === 0 ? 'disabled' : ''}`}
            onClick={() => calendarEntries.length > 0 && setScreen('calendar')}
            disabled={calendarEntries.length === 0}
          >
            Calendar
          </button>
        </nav>
      </header>

      <main className="min-main">
        {screen === 'input' && (
          <BookInputForm onExtract={handleExtract} loading={loading} error={error} />
        )}
        {screen === 'lessons' && book && (
          <LessonsGrid
            book={book}
            lessons={lessons}
            onScheduleAll={handleScheduleAll}
            onReset={handleReset}
          />
        )}
        {screen === 'calendar' && book && (
          <CalendarGrid
            book={book}
            lessons={lessons}
            entries={calendarEntries}
            onToggleComplete={handleToggleComplete}
            onReset={handleReset}
          />
        )}
      </main>
    </div>
  );
}
