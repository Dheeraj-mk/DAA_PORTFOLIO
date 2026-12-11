import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import { labTopics } from '../data/labTopics';
import { studentInfo } from '../data/studentInfo';

function LabPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Laboratory' },
        ]}
      />

      <section className="card section-hero">
        <span className="eyebrow">DAA / Laboratory Portfolio</span>
        <h1>Laboratory Experiments &amp; Analysis</h1>
        <p className="section-hero-desc">
          Practical C++ implementations, dry-run execution traces, test-case
          verification tables, and empirical performance studies for{' '}
          {studentInfo.subjectTitle} ({studentInfo.semesterLabel}).
        </p>
        <div className="section-hero-meta">
          <span className="badge">{labTopics.length} Lab Programs</span>
          <span className="badge badge-neutral">C++ Implementations</span>
          <span className="badge badge-neutral">10-Section Lab Structure</span>
        </div>
      </section>

      <section className="grid grid-3" aria-label="Laboratory topics list">
        {labTopics.map((topic) => (
          <article key={topic.slug} className="card card-interactive index-card">
            <div className="card-header">
              <span className="index-card-number">Lab {topic.number}</span>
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
                10 Sections
              </span>
              <Link
                to={`/laboratory/${topic.slug}`}
                className="btn btn-primary btn-sm"
              >
                Open Lab &rarr;
              </Link>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

export default LabPage;
