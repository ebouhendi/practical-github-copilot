import { useState } from 'react';

const SUGGESTIONS = [
  'Atomic Habits',
  'Deep Work',
  'The Lean Startup',
  'Think and Grow Rich',
  "Man's Search for Meaning",
];

interface Props {
  onExtract: (title: string) => void;
  loading: boolean;
}

export default function SearchBookScreen({ onExtract, loading }: Props) {
  const [value, setValue] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (value.trim() && !loading) onExtract(value.trim());
  }

  return (
    <div className="mob-search-screen">
      {/* Hero */}
      <div className="mob-search-hero">
        <h1 className="mob-hero-title">What book are you reading?</h1>
        <p className="mob-hero-sub">Extract key lessons in seconds</p>
      </div>

      {/* Search bar */}
      <div className="mob-search-bar-wrap">
        <form className="mob-search-form" onSubmit={handleSubmit}>
          <div className="mob-search-input-wrap">
            <span className="mob-search-icon">🔍</span>
            <input
              className="mob-search-input"
              type="text"
              placeholder="Enter title or author..."
              value={value}
              onChange={(e) => setValue(e.target.value)}
              disabled={loading}
              autoFocus
            />
          </div>
          <button className="mob-search-btn" type="submit" disabled={loading || !value.trim()}>
            {loading ? <span className="mob-spinner" /> : '→'}
          </button>
        </form>
      </div>

      {/* Popular suggestions */}
      <div className="mob-suggestions-section">
        <p className="mob-suggestions-heading">Popular this week</p>
        <div className="mob-suggestions-carousel">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              className="mob-suggestion-chip"
              onClick={() => { setValue(s); onExtract(s); }}
              disabled={loading}
            >
              <span className="mob-chip-icon">📚</span>
              <span className="mob-chip-text">{s}</span>
            </button>
          ))}
        </div>
      </div>

      {loading && (
        <div className="mob-loading-overlay">
          <div className="mob-loading-card">
            <div className="mob-big-spinner" />
            <p className="mob-loading-text">Extracting lessons...</p>
            <p className="mob-loading-sub">Analyzing book content</p>
          </div>
        </div>
      )}
    </div>
  );
}
