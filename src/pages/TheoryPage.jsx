import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import { theoryTopics } from '../data/theoryTopics';
import { studentInfo } from '../data/studentInfo';

function TheoryPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Theory' },
        ]}
      />

      <section className="card section-hero">
        <span className="eyebrow">DAA / Theory Portfolio</span>
        <h1>Self-Learning Theory Topics</h1>
        <p className="section-hero-desc">
          Structured academic compilation of seven core topics for{' '}
          {studentInfo.subjectTitle} ({studentInfo.semesterLabel}). Each topic
          opens a dedicated study page following the standardized six-section
          submission template.
        </p>
        <div className="section-hero-meta">
          <span className="badge">{theoryTopics.length} Topics</span>
          <span className="badge badge-neutral">6-Section Template</span>
          <span className="badge badge-neutral">Minimum 3 Examples Each</span>
        </div>
      </section>

      <section className="grid grid-3" aria-label="Theory topics list">
        {theoryTopics.map((topic) => (
          <article key={topic.slug} className="card card-interactive index-card">
            <div className="card-header">
              <span className="index-card-number">Topic {topic.number}</span>
              <span className="badge">{topic.category}</span>
            </div>

            <h2 className="index-card-title">{topic.title}</h2>
            <p className="index-card-summary">{topic.summary}</p>

            {topic.subtopics.length > 0 && (
              <ul className="index-subtopics" aria-label="Subtopics">
                {topic.subtopics.map((sub) => (
                  <li key={sub} className="index-subtopic-chip">
                    {sub}
                  </li>
                ))}
              </ul>
            )}

            <div className="index-card-footer">
              <span className="text-muted" style={{ fontSize: 'var(--text-xs)' }}>
                6 Sections
              </span>
              <Link
                to={`/theory/${topic.slug}`}
                className="btn btn-primary btn-sm"
              >
                Open Topic &rarr;
              </Link>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

export default TheoryPage;
