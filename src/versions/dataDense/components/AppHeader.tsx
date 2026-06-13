import type { Book } from '../../../types';

interface Props { book: Book | null; onBack: () => void; }

export default function AppHeader({ book, onBack }: Props) {
  return (
    <header className="dd-header">
      <div className="dd-header-left">
        <button className="dd-back-btn" onClick={onBack}>← Versions</button>
        <span className="dd-header-logo">📚 BookLens</span>
        {book && (
          <span className="dd-header-breadcrumb">
            › {book.title}
          </span>
        )}
      </div>
      <div className="dd-header-right">
        <div className="dd-header-badge">BETA</div>
        <div className="dd-avatar">JD</div>
      </div>
    </header>
  );
}
