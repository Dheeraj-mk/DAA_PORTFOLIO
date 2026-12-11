import { useEffect, useState } from 'react';
import './ScreenshotGallery.css';

function ScreenshotGallery({ screenshots }) {
  const [activeShot, setActiveShot] = useState(null);
  const [failedIds, setFailedIds] = useState({});

  useEffect(() => {
    setFailedIds({});
  }, [screenshots]);

  useEffect(() => {
    if (!activeShot) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveShot(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeShot]);

  const markFailed = (id) => {
    setFailedIds((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <>
      <div className="screenshot-gallery">
        {screenshots.map((shot) => {
          const showImage = Boolean(shot.src) && !failedIds[shot.id];
          return (
            <figure key={shot.id} className="screenshot-card">
              <div className="screenshot-frame">
                {showImage ? (
                  <button
                    type="button"
                    className="screenshot-img-btn"
                    onClick={() => setActiveShot(shot)}
                    aria-label={`Open ${shot.title}`}
                  >
                    <img
                      src={shot.src}
                      alt={shot.title}
                      className="screenshot-img"
                      loading="lazy"
                      onError={() => markFailed(shot.id)}
                    />
                  </button>
                ) : (
                  <div className="screenshot-placeholder">
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <polyline points="21 15 16 10 5 21" />
                    </svg>
                    <span style={{ fontSize: 'var(--text-xs)', fontWeight: 600 }}>
                      {failedIds[shot.id]
                        ? 'Image not found at path'
                        : 'Screenshot Placeholder'}
                    </span>
                    {shot.expectedPath && (
                      <span className="screenshot-placeholder-path">
                        {shot.expectedPath}
                      </span>
                    )}
                  </div>
                )}
              </div>

              <figcaption className="screenshot-meta">
                <span className="screenshot-title">{shot.title}</span>
                <span className="screenshot-caption">{shot.caption}</span>
              </figcaption>
            </figure>
          );
        })}
      </div>

      {activeShot && (
        <div
          className="screenshot-modal"
          role="dialog"
          aria-modal="true"
          aria-label={activeShot.title}
          onClick={() => setActiveShot(null)}
        >
          <div
            className="screenshot-modal-dialog"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="screenshot-modal-bar">
              <div>
                <strong style={{ fontSize: 'var(--text-sm)', color: 'var(--color-primary)' }}>
                  {activeShot.title}
                </strong>
                {activeShot.caption && (
                  <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                    {activeShot.caption}
                  </p>
                )}
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setActiveShot(null)}
              >
                Close
              </button>
            </div>
            <img
              src={activeShot.src}
              alt={activeShot.title}
              className="screenshot-modal-img"
            />
          </div>
        </div>
      )}
    </>
  );
}

export default ScreenshotGallery;
