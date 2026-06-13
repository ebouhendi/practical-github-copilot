import { useState } from 'react';
import type { Book, CalendarEntry, DayOfWeek, Lesson } from '../../types';
import { scheduleAllLessons, getWeekEntries, markCompleted, clearWeek } from '../../data/calendar';
import { extractLessons } from '../../services/lessonExtractor';
import BottomTabBar from './components/BottomTabBar';
import SearchBookScreen from './components/SearchBookScreen';
import LessonCardStack from './components/LessonCardStack';
import WeeklyCalendarHeader from './components/WeeklyCalendarHeader';
import DayDetailView from './components/DayDetailView';
import ToastNotification from './components/ToastNotification';
import './mobileFirst.css';

type MobTab = 'search' | 'lessons' | 'calendar';
interface Props { onBack: () => void; }

export default function MobileFirstApp({ onBack }: Props) {
  const [tab, setTab] = useState<MobTab>('search');
  const [loading, setLoading] = useState(false);
  const [book, setBook] = useState<Book | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [calendarEntries, setCalendarEntries] = useState<CalendarEntry[]>([]);
  const [selectedDay, setSelectedDay] = useState<DayOfWeek>(0);
  const [toast, setToast] = useState('');

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  }

  async function handleExtract(title: string) {
    setLoading(true);
    try {
      const result = await extractLessons(title);
      setBook(result.book);
      setLessons(result.lessons);
      setTab('lessons');
      showToast(`✓ 7 lessons extracted from "${result.book.title}"`);
    } catch (e: unknown) {
      showToast('Could not extract lessons. Try a different title.');
    } finally {
      setLoading(false);
    }
  }

  function handleScheduleAll() {
    if (!book) return;
    const entries = scheduleAllLessons(lessons.map((l) => l.id), book.id);
    setCalendarEntries([...entries]);
    setTab('calendar');
    showToast('✓ All 7 lessons scheduled for this week!');
  }

  function handleToggleComplete(entryId: string) {
    markCompleted(entryId);
    setCalendarEntries(getWeekEntries());
    showToast('✓ Lesson marked complete!');
  }

  function handleReset() {
    clearWeek();
    setBook(null);
    setLessons([]);
    setCalendarEntries([]);
    setTab('search');
  }

  const lessonMap = new Map(lessons.map((l) => [l.id, l]));
  const entryByDay = new Map(calendarEntries.map((e) => [e.dayOfWeek, e]));

  return (
    <div className="mob-root">
      {/* Top bar */}
      <div className="mob-topbar">
        <button className="mob-back-btn" onClick={onBack}>← Back</button>
        <span className="mob-topbar-title">
          {tab === 'search' && 'Find a Book'}
          {tab === 'lessons' && (book ? book.title : 'Lessons')}
          {tab === 'calendar' && 'This Week'}
        </span>
        {tab !== 'search' && (
          <button className="mob-reset-link" onClick={handleReset}>Reset</button>
        )}
        {tab === 'search' && <div style={{ width: 48 }} />}
      </div>

      {/* Screens */}
      <div className="mob-screen">
        {tab === 'search' && (
          <SearchBookScreen onExtract={handleExtract} loading={loading} />
        )}

        {tab === 'lessons' && book && (
          <LessonCardStack
            book={book}
            lessons={lessons}
            onScheduleAll={handleScheduleAll}
          />
        )}

        {tab === 'calendar' && (
          <div className="mob-cal-screen">
            <WeeklyCalendarHeader
              entries={calendarEntries}
              selectedDay={selectedDay}
              onSelectDay={setSelectedDay}
            />
            <DayDetailView
              selectedDay={selectedDay}
              entry={entryByDay.get(selectedDay)}
              lesson={entryByDay.get(selectedDay) ? lessonMap.get(entryByDay.get(selectedDay)!.lessonId) : undefined}
              onToggleComplete={handleToggleComplete}
            />
          </div>
        )}
      </div>

      {/* Bottom tab bar */}
      <BottomTabBar
        tab={tab}
        setTab={setTab}
        hasBook={!!book}
        hasCalendar={calendarEntries.length > 0}
      />

      {/* Toast */}
      {toast && <ToastNotification message={toast} />}

      {/* Schedule FAB (visible only on lessons tab) */}
      {tab === 'lessons' && book && (
        <button className="mob-fab" onClick={handleScheduleAll}>
          📅
        </button>
      )}
    </div>
  );
}
