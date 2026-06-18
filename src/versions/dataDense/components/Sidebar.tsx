import type { Book } from '../../../types';

type Tab = 'input' | 'lessons' | 'calendar';
interface Props { tab: Tab; setTab: (t: Tab) => void; book: Book | null; onReset: () => void; }

const NAV = [
  { id: 'input', icon: '🏠', label: 'Dashboard' },
  { id: 'lessons', icon: '🎓', label: 'Lessons' },
  { id: 'calendar', icon: '📅', label: 'Calendar' },
] as const;

export default function Sidebar({ tab, setTab, book, onReset }: Props) {
  return (
    <aside className="dd-sidebar">
      <div className="dd-sidebar-nav">
        {NAV.map((n) => (
          <button
            key={n.id}
            className={`dd-sidebar-item ${tab === n.id ? 'active' : ''}`}
            onClick={() => setTab(n.id)}
          >
            <span className="dd-sidebar-icon">{n.icon}</span>
            <span className="dd-sidebar-label">{n.label}</span>
          </button>
        ))}
      </div>

      {book && (
        <div className="dd-sidebar-book">
          <p className="dd-sidebar-section-label">Current Book</p>
          <img
            className="dd-sidebar-cover"
            src={book.coverUrl}
            alt={book.title}
            onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
          />
          <p className="dd-sidebar-book-title">{book.title}</p>
          <p className="dd-sidebar-book-author">{book.author}</p>
          <button className="dd-sidebar-new-btn" onClick={onReset}>+ New Book</button>
        </div>
      )}
    </aside>
  );
}
