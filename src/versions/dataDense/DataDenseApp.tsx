import { useState } from 'react';
import type { Book, CalendarEntry, Lesson } from '../../types';
import { scheduleAllLessons, getWeekEntries, markCompleted, clearWeek } from '../../data/calendar';
import { extractLessons } from '../../services/lessonExtractor';
import AppHeader from './components/AppHeader';
import Sidebar from './components/Sidebar';
import BookInputPanel from './components/BookInputPanel';
import LessonDashboardCard from './components/LessonDashboardCard';
import StatsPanel from './components/StatsPanel';
import CalendarDashboard from './components/CalendarDashboard';
import './dataDense.css';

type Tab = 'input' | 'lessons' | 'calendar';
interface Props { onBack?: () => void; }

export default function DataDenseApp({ onBack }: Props) {
  const [tab, setTab] = useState<Tab>('input');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [book, setBook] = useState<Book | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [calendarEntries, setCalendarEntries] = useState<CalendarEntry[]>([]);
  const [filterDiff, setFilterDiff] = useState<string[]>(['Beginner', 'Intermediate', 'Advanced']);

  async function handleExtract(title: string) {
    setLoading(true);
    setError('');
    try {
      const result = await extractLessons(title);
      setBook(result.book);
      setLessons(result.lessons);
      setTab('lessons');
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Extraction failed.');
    } finally {
      setLoading(false);
    }
  }

  function handleScheduleAll() {
    if (!book) return;
    const entries = scheduleAllLessons(lessons.map((l) => l.id), book.id);
    setCalendarEntries([...entries]);
    setTab('calendar');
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
    setFilterDiff(['Beginner', 'Intermediate', 'Advanced']);
    setTab('input');
  }

  const filteredLessons = lessons.filter((l) => filterDiff.includes(l.difficulty));
  const completed = calendarEntries.filter((e) => e.completed).length;

  return (
    <div className="dd-root">
      <AppHeader book={book} onBack={onBack} />
      <div className="dd-body">
        <Sidebar tab={tab} setTab={setTab} book={book} onReset={handleReset} />
        <main className="dd-main">
          {/* Tab bar */}
          <div className="dd-tab-bar">
            {(['input', 'lessons', 'calendar'] as Tab[]).map((t) => (
              <button
                key={t}
                className={`dd-tab ${tab === t ? 'active' : ''}`}
                onClick={() => (t === 'lessons' && !book ? null : t === 'calendar' && calendarEntries.length === 0 ? null : setTab(t))}
                disabled={(t === 'lessons' && !book) || (t === 'calendar' && calendarEntries.length === 0)}
              >
                {t === 'input' && '📖 Book Input'}
                {t === 'lessons' && '🎓 Lessons'}
                {t === 'calendar' && '📅 Calendar'}
                {t === 'lessons' && lessons.length > 0 && (
                  <span className="dd-tab-badge">{filteredLessons.length}</span>
                )}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="dd-content">
            {tab === 'input' && (
              <BookInputPanel onExtract={handleExtract} loading={loading} error={error} book={book} />
            )}

            {tab === 'lessons' && book && (
              <div className="dd-lessons-layout">
                {/* Filter sidebar */}
                <div className="dd-filter-sidebar">
                  <p className="dd-filter-label">Difficulty</p>
                  {['Beginner', 'Intermediate', 'Advanced'].map((d) => (
                    <label key={d} className="dd-filter-check">
                      <input
                        type="checkbox"
                        checked={filterDiff.includes(d)}
                        onChange={() =>
                          setFilterDiff((prev) =>
                            prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]
                          )
                        }
                      />
                      <span className={`dd-diff-dot diff-${d.toLowerCase()}`} />
                      {d}
                    </label>
                  ))}
                  <div className="dd-filter-divider" />
                  <button className="dd-schedule-btn" onClick={handleScheduleAll}>
                    📅 Schedule All 7
                  </button>
                </div>

                {/* Lessons grid */}
                <div className="dd-lessons-grid">
                  {filteredLessons.length === 0 ? (
                    <p className="dd-empty-msg">No lessons match the selected filters.</p>
                  ) : (
                    filteredLessons.map((lesson) => (
                      <LessonDashboardCard key={lesson.id} lesson={lesson} />
                    ))
                  )}
                </div>
              </div>
            )}

            {tab === 'calendar' && book && (
              <CalendarDashboard
                book={book}
                lessons={lessons}
                entries={calendarEntries}
                onToggleComplete={handleToggleComplete}
                onReset={handleReset}
              />
            )}
          </div>
        </main>

        {/* Stats panel */}
        <StatsPanel
          book={book}
          lessons={lessons}
          entries={calendarEntries}
          completed={completed}
        />
      </div>
    </div>
  );
}
