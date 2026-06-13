import { useState } from 'react';

interface Props {
  onExtract: (title: string) => void;
  loading: boolean;
  error: string;
}

const SUGGESTIONS = ['Atomic Habits', 'Deep Work', 'The Lean Startup', 'Think and Grow Rich', "Man's Search for Meaning"];

export default function BookInputForm({ onExtract, loading, error }: Props) {
  const [value, setValue] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (value.trim()) onExtract(value.trim());
  }

  return (
    <div className="min-input-screen">
      <h1 className="min-input-title">What book do you want to learn from?</h1>
      <p className="min-input-subtitle">Enter a title and we'll extract 7 actionable lessons for your week.</p>

      <form className="min-form" onSubmit={handleSubmit}>
        <input
          className="min-input"
          type="text"
          placeholder="e.g. Atomic Habits, Deep Work..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          disabled={loading}
          autoFocus
        />
        <button className="min-btn-primary" type="submit" disabled={loading || !value.trim()}>
          {loading ? (
            <span className="min-spinner-row">
              <span className="min-spinner" /> Extracting lessons...
            </span>
          ) : (
            'Extract 7 Lessons →'
          )}
        </button>
      </form>

      {error && <p className="min-error">{error}</p>}

      <div className="min-suggestions">
        <p className="min-suggestions-label">Try one of these:</p>
        <div className="min-chips">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              className="min-chip"
              onClick={() => { setValue(s); }}
              disabled={loading}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
