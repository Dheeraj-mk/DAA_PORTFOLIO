import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';

const TEXTBOOK_REFERENCES = [
  {
    code: 'REF-01',
    title: 'Introduction to Algorithms',
    authors: 'Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, Clifford Stein',
    scope: 'Master Theorem, Strassen’s Algorithm, Topological Sort (DFS), Asymptotic Analysis',
  },
  {
    code: 'REF-02',
    title: 'Introduction to the Design and Analysis of Algorithms',
    authors: 'Anany Levitin',
    scope: 'Generating Combinatorial Objects, Decrease-and-Conquer, Boyer–Moore Pattern Matching, Branch and Bound',
  },
  {
    code: 'REF-03',
    title: 'Fundamentals of Computer Algorithms',
    authors: 'Ellis Horowitz, Sartaj Sahni, Sanguthevar Rajasekaran',
    scope: 'State-Space Search, Branch and Bound for Travelling Salesperson Problem',
  },
];

function ReferencesPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'References' },
        ]}
      />

      <section className="card section-hero">
        <span className="eyebrow">Academic Citations</span>
        <h1>References &amp; Study Resources</h1>
        <p className="section-hero-desc">
          Core textbooks and placeholder slots for lecture notes, lab manuals,
          and additional resources consulted during the third-semester DAA
          self-learning assignment.
        </p>
      </section>

      <section className="grid grid-3" aria-label="Textbook references">
        {TEXTBOOK_REFERENCES.map((ref) => (
          <article key={ref.code} className="card index-card">
            <div className="card-header">
              <span className="index-card-number">{ref.code}</span>
              <span className="badge badge-neutral">Textbook</span>
            </div>
            <h2 className="index-card-title">{ref.title}</h2>
            <p className="text-secondary" style={{ fontSize: 'var(--text-sm)', marginBottom: 'var(--space-3)' }}>
              {ref.authors}
            </p>
            <p className="text-muted" style={{ fontSize: 'var(--text-xs)', marginTop: 'auto' }}>
              Relevant to: {ref.scope}
            </p>
          </article>
        ))}
      </section>

      <section className="card" style={{ marginTop: 'var(--space-6)' }}>
        <div className="detail-section-header">
          <div className="detail-section-heading">
            <span className="detail-section-index">+</span>
            <h2 style={{ fontSize: 'var(--text-xl)' }}>Additional Course Notes</h2>
          </div>
          <span className="badge badge-neutral">Placeholder</span>
        </div>
        <div className="detail-placeholder-box">
          [Placeholder] Add instructor handouts, online documentation links, or
          benchmark tool references in <span className="mono">src/pages/ReferencesPage.jsx</span>.
        </div>
        <div style={{ marginTop: 'var(--space-5)' }}>
          <Link to="/" className="btn btn-secondary btn-sm">
            &larr; Back to Home
          </Link>
        </div>
      </section>
    </div>
  );
}

export default ReferencesPage;
