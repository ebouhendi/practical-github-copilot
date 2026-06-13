import { useState } from 'react';
import type { Book } from '../../../types';

const SUGGESTIONS = ['Atomic Habits', 'Deep Work', 'The Lean Startup', 'Think and Grow Rich', "Man's Search for Meaning"];

interface Props {
  onExtract: (title: string) => void;
  loading: boolean;
  error: string;
  book: Book | null;
}

export default function BookInputPanel({ onExtract, loading, error, book }: Props) {
  const [value, setValue] = useState(book?.title ?? '');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (value.trim()) onExtract(value.trim());
  }

  return (
    <div className="dd-input-panel">
      <div className="dd-input-left">
        <h2 className="dd-panel-title">Extract Book Lessons</h2>
        <p className="dd-panel-sub">
          Enter a book title below. We'll simulate extracting 7 key lessons for your weekly learning schedule.
        </p>

        <form className="dd-input-form" onSubmit={handleSubmit}>
          <div className="dd-input-wrapper">
            <span className="dd-input-icon">🔍</span>
            <input
              className="dd-input"
              type="text"
              placeholder="Enter title or author..."
              value={value}
              onChange={(e) => setValue(e.target.value)}
              disabled={loading}
              autoFocus
            />
          </div>
          <button className="dd-extract-btn" type="submit" disabled={loading || !value.trim()}>
            {loading ? (
              <><span className="dd-spinner" /> Analyzing...</>
            ) : (
              '⚡ Extract Lessons'
            )}
          </button>
        </form>

        {error && <p className="dd-error-msg">✗ {error}</p>}

        {loading && <p className="dd-status-msg">⟳ Analyzing book content...</p>}

        <div className="dd-suggestions">
          <p className="dd-suggestions-label">Suggested Books</p>
          <div className="dd-suggestion-list">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                className="dd-suggestion-item"
                onClick={() => setValue(s)}
                disabled={loading}
              >
                📖 {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="dd-input-right">
        {book ? (
          <div className="dd-meta-card">
            {book.coverUrl && (
              <img className="dd-book-cover" src={book.coverUrl} alt={book.title} onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
            )}
            <div className="dd-meta-fields">
              <MetaRow label="Title" value={book.title} />
              <MetaRow label="Author" value={book.author} />
              <MetaRow label="Genre" value={book.genre} />
              <MetaRow label="Pages" value={book.pages > 0 ? String(book.pages) : 'N/A'} />
              <MetaRow label="Published" value={book.publishedYear > 0 ? String(book.publishedYear) : 'N/A'} />
              <MetaRow label="ISBN" value={book.isbn} />
            </div>
            <p className="dd-book-description">{book.description}</p>
          </div>
        ) : (
          <div className="dd-meta-card dd-meta-placeholder">
            <p className="dd-meta-placeholder-text">Book metadata will appear here after extraction.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="dd-meta-row">
      <span className="dd-meta-label">{label}</span>
      <span className="dd-meta-value">{value}</span>
    </div>
  );
}
