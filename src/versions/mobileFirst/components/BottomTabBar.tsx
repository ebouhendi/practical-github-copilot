type MobTab = 'search' | 'lessons' | 'calendar';

interface Props {
  tab: MobTab;
  setTab: (t: MobTab) => void;
  hasBook: boolean;
  hasCalendar: boolean;
}

const TABS = [
  { id: 'search', icon: '🔍', label: 'Search' },
  { id: 'lessons', icon: '📖', label: 'Lessons' },
  { id: 'calendar', icon: '📅', label: 'Week' },
] as const;

export default function BottomTabBar({ tab, setTab, hasBook, hasCalendar }: Props) {
  function canAccess(id: string) {
    if (id === 'lessons') return hasBook;
    if (id === 'calendar') return hasCalendar;
    return true;
  }

  return (
    <nav className="mob-bottom-nav">
      {TABS.map((t) => {
        const accessible = canAccess(t.id);
        return (
          <button
            key={t.id}
            className={`mob-tab-btn ${tab === t.id ? 'active' : ''} ${!accessible ? 'locked' : ''}`}
            onClick={() => accessible && setTab(t.id)}
            disabled={!accessible}
          >
            <span className="mob-tab-icon">{t.icon}</span>
            <span className="mob-tab-label">{t.label}</span>
            {tab === t.id && <span className="mob-tab-indicator" />}
          </button>
        );
      })}
    </nav>
  );
}
