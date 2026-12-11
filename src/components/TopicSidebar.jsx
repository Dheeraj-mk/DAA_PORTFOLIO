import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import './TopicSidebar.css';

function TopicSidebar({ topics, basePath, backLabel, backTo, sectionOutline = [] }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(
    sectionOutline[0]?.id || ''
  );

  useEffect(() => {
    if (sectionOutline.length === 0) return;

    setActiveSection(sectionOutline[0].id);

    const elements = sectionOutline
      .map((sec) => document.getElementById(sec.id))
      .filter(Boolean);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          );
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-96px 0px -65% 0px',
        threshold: 0.05,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sectionOutline, basePath]);

  return (
    <aside className="topic-sidebar" aria-label="Topic navigation">
      <div className="topic-sidebar-panel">
        <div className="topic-sidebar-header">
          <span className="topic-sidebar-title">Topics ({topics.length})</span>
          <button
            type="button"
            className="topic-sidebar-toggle"
            aria-expanded={mobileOpen}
            aria-controls="topic-sidebar-list"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? 'Hide List' : 'Switch Topic'}
          </button>
        </div>

        <div
          id="topic-sidebar-list"
          className={`topic-sidebar-body ${mobileOpen ? 'topic-sidebar-body--open' : ''}`}
        >
          <nav aria-label="Section topics">
            <ul className="topic-sidebar-list">
              {topics.map((topic) => (
                <li key={topic.slug}>
                  <NavLink
                    to={`${basePath}/${topic.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `topic-sidebar-link ${isActive ? 'topic-sidebar-link--active' : ''}`
                    }
                  >
                    <span className="topic-sidebar-num">{topic.number}</span>
                    <span>{topic.shortTitle}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {backTo && (
            <Link to={backTo} className="topic-sidebar-back">
              &larr; {backLabel}
            </Link>
          )}
        </div>
      </div>

      {sectionOutline.length > 0 && (
        <div className="topic-sidebar-panel topic-outline-panel">
          <div className="topic-sidebar-header">
            <span className="topic-sidebar-title">On This Page</span>
          </div>
          <nav aria-label="Topic sections">
            <ul className="topic-sidebar-list">
              {sectionOutline.map((sec) => {
                const isActive = activeSection === sec.id;
                return (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      onClick={() => setActiveSection(sec.id)}
                      className={`topic-outline-link ${
                        isActive ? 'topic-outline-link--active' : ''
                      }`}
                    >
                      <span className="mono">{sec.number}</span>
                      <span>{sec.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      )}
    </aside>
  );
}

export default TopicSidebar;
