import { Link } from 'react-router-dom';
import { studentInfo } from '../data/studentInfo';
import { theoryTopics } from '../data/theoryTopics';
import { labTopics } from '../data/labTopics';
import './HomePage.css';

const PORTFOLIO_SECTIONS = [
  {
    title: 'Theory',
    badge: `${theoryTopics.length} Topics`,
    description:
      'Seven dedicated theory modules covering Master Theorem, Strassen’s Multiplication, Combinatorial Objects, DFS Topological Sort, Skip Lists, Boyer–Moore, and TSP.',
    to: '/theory',
    cta: 'Open Theory',
  },
  {
    title: 'Laboratory',
    badge: `${labTopics.length} Experiments`,
    description:
      'Six C++ laboratory implementations with dry-run traces, Normal/Boundary/Special test cases, screenshot galleries, and performance graphs.',
    to: '/laboratory',
    cta: 'Open Laboratory',
  },
  {
    title: 'About & References',
    badge: 'Academic Info',
    description:
      'Student academic metadata, portfolio structure overview, and standard DAA textbook citations.',
    to: '/about',
    cta: 'View Profile',
  },
];

function HomePage() {
  return (
    <div>
      <section className="card home-hero">
        <span className="eyebrow">{studentInfo.subject}</span>
        <h1>Self-Learning Assignment Portfolio</h1>
        <p className="home-subtitle">
          Academic portfolio for {studentInfo.subjectTitle} ({studentInfo.semesterLabel}),
          organizing {theoryTopics.length} theoretical study modules and{' '}
          {labTopics.length} C++ laboratory experiments in a clean, modular React
          application.
        </p>
        <div className="home-hero-actions">
          <Link to="/theory" className="btn btn-primary">
            Explore Theory ({theoryTopics.length})
          </Link>
          <Link to="/laboratory" className="btn btn-secondary">
            View Laboratory ({labTopics.length})
          </Link>
          <Link to="/references" className="btn btn-ghost">
            References
          </Link>
        </div>
      </section>

      <section aria-label="Student academic details" className="student-meta-grid">
        <div className="student-meta-item">
          <div className="student-meta-label">Student Name</div>
          <div className="student-meta-value">{studentInfo.name}</div>
        </div>
        <div className="student-meta-item">
          <div className="student-meta-label">Roll Number</div>
          <div className="student-meta-value mono">{studentInfo.rollNumber}</div>
        </div>
        <div className="student-meta-item">
          <div className="student-meta-label">USN</div>
          <div className="student-meta-value mono">{studentInfo.usn}</div>
        </div>
        <div className="student-meta-item">
          <div className="student-meta-label">Semester</div>
          <div className="student-meta-value">
            {studentInfo.semester} ({studentInfo.semesterLabel})
          </div>
        </div>
      </section>

      <div className="section-heading">
        <span className="eyebrow">Portfolio Sections</span>
        <h2>Explore Coursework</h2>
      </div>

      <section className="grid grid-3" aria-label="Portfolio sections">
        {PORTFOLIO_SECTIONS.map((item) => (
          <article key={item.to} className="card card-interactive index-card">
            <div className="card-header">
              <span className="badge">{item.badge}</span>
            </div>
            <h3 className="section-card-title">{item.title}</h3>
            <p className="section-card-desc">{item.description}</p>
            <div className="index-card-footer">
              <Link to={item.to} className="btn btn-secondary btn-sm">
                {item.cta} &rarr;
              </Link>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

export default HomePage;
