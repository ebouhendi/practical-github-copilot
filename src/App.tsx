import { useState } from 'react';
import MinimalApp from './versions/minimal/MinimalApp';
import DataDenseApp from './versions/dataDense/DataDenseApp';
import MobileFirstApp from './versions/mobileFirst/MobileFirstApp';
import './app.css';

type Version = 'minimal' | 'dataDense' | 'mobileFirst' | null;

export default function App() {
  const [version, setVersion] = useState<Version>(null);

  if (version === 'minimal') return <MinimalApp onBack={() => setVersion(null)} />;
  if (version === 'dataDense') return <DataDenseApp onBack={() => setVersion(null)} />;
  if (version === 'mobileFirst') return <MobileFirstApp onBack={() => setVersion(null)} />;

  return (
    <div className="selector-root">
      <div className="selector-header">
        <h1 className="selector-title">Book Lesson Extractor</h1>
        <p className="selector-subtitle">
          Enter any book title and extract 7 actionable lessons — scheduled across your week.
          <br />
          Choose a visual style to get started.
        </p>
      </div>

      <div className="selector-grid">
        <button className="version-card minimal-card" onClick={() => setVersion('minimal')}>
          <div className="version-card-preview minimal-preview">
            <div className="mp-bar mp-bar-short" />
            <div className="mp-bar mp-bar-long" />
            <div className="mp-bar mp-bar-medium" />
            <div className="mp-grid">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="mp-card-stub" />
              ))}
            </div>
          </div>
          <div className="version-card-info">
            <h2>Minimal</h2>
            <p>Clean, focused, distraction-free. Pure white with blue accents.</p>
          </div>
        </button>

        <button className="version-card dense-card" onClick={() => setVersion('dataDense')}>
          <div className="version-card-preview dense-preview">
            <div className="dp-sidebar">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="dp-nav-item" />
              ))}
            </div>
            <div className="dp-main">
              <div className="dp-header-bar" />
              <div className="dp-content">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="dp-card-stub" />
                ))}
              </div>
            </div>
            <div className="dp-stats">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="dp-stat-stub" />
              ))}
            </div>
          </div>
          <div className="version-card-info">
            <h2>Data Dense</h2>
            <p>Dashboard layout with dark theme, stats panel, and rich metadata.</p>
          </div>
        </button>

        <button className="version-card mobile-card" onClick={() => setVersion('mobileFirst')}>
          <div className="version-card-preview mobile-preview">
            <div className="mob-screen">
              <div className="mob-header" />
              <div className="mob-card-stub" />
              <div className="mob-card-stub mob-card-small" />
              <div className="mob-tabs">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="mob-tab-dot" />
                ))}
              </div>
            </div>
          </div>
          <div className="version-card-info">
            <h2>Mobile First</h2>
            <p>Swipeable cards, bottom nav, vibrant gradients. Touch-optimized.</p>
          </div>
        </button>
      </div>
    </div>
  );
}

