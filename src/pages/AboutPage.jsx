import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import { studentInfo } from '../data/studentInfo';
import { theoryTopics } from '../data/theoryTopics';
import { labTopics } from '../data/labTopics';

function AboutPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'About' },
        ]}
      />

      <section className="card section-hero">
        <span className="eyebrow">Academic Profile</span>
        <h1>About This Portfolio</h1>
        <p className="section-hero-desc">
          Self-learning academic submission portfolio for{' '}
          {studentInfo.subjectTitle} ({studentInfo.semesterLabel}), structured to
          document algorithmic theory alongside C++ laboratory implementations
          and empirical analysis.
        </p>
      </section>

      <section className="grid grid-2" aria-label="Student and course details">
        <article className="card">
          <div className="card-header">
            <h2 style={{ fontSize: 'var(--text-xl)' }}>Student Details</h2>
            <span className="badge">{studentInfo.semesterLabel}</span>
          </div>
          <dl
            style={{
              display: 'grid',
              gap: 'var(--space-3)',
              fontSize: 'var(--text-sm)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 'var(--space-4)', borderBottom: '1px solid var(--color-border)', paddingBottom: 'var(--space-2)' }}>
              <dt className="text-muted">Name</dt>
              <dd style={{ fontWeight: 600, color: 'var(--color-primary)' }}>{studentInfo.name}</dd>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 'var(--space-4)', borderBottom: '1px solid var(--color-border)', paddingBottom: 'var(--space-2)' }}>
              <dt className="text-muted">USN</dt>
              <dd className="mono" style={{ fontWeight: 600, color: 'var(--color-primary)' }}>{studentInfo.usn}</dd>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 'var(--space-4)', borderBottom: '1px solid var(--color-border)', paddingBottom: 'var(--space-2)' }}>
              <dt className="text-muted">Roll Number</dt>
              <dd className="mono" style={{ fontWeight: 600, color: 'var(--color-primary)' }}>{studentInfo.rollNumber}</dd>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 'var(--space-4)' }}>
              <dt className="text-muted">Course</dt>
              <dd style={{ fontWeight: 600, color: 'var(--color-primary)', textAlign: 'right' }}>{studentInfo.subject}</dd>
            </div>
          </dl>
        </article>

        <article className="card">
          <div className="card-header">
            <h2 style={{ fontSize: 'var(--text-xl)' }}>Portfolio Structure</h2>
            <span className="badge badge-neutral">Self-Learning</span>
          </div>
          <p className="text-secondary" style={{ fontSize: 'var(--text-sm)', marginBottom: 'var(--space-4)' }}>
            Theory and Laboratory modules are separated into dedicated tracks so
            conceptual derivations and empirical C++ experiments remain easy to
            navigate and maintain.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
            <Link to="/theory" className="btn btn-primary btn-sm">
              Theory ({theoryTopics.length} Topics)
            </Link>
            <Link to="/laboratory" className="btn btn-secondary btn-sm">
              Laboratory ({labTopics.length} Labs)
            </Link>
            <Link to="/references" className="btn btn-ghost btn-sm">
              References
            </Link>
          </div>
        </article>
      </section>
    </div>
  );
}

export default AboutPage;
