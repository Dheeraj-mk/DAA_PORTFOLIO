import { Link } from 'react-router-dom';

function NotFoundCard({ eyebrow, title, description, backTo, backLabel }) {
  return (
    <section className="card" style={{ maxWidth: '680px', marginInline: 'auto' }}>
      <span className="eyebrow">{eyebrow}</span>
      <h1 style={{ fontSize: 'var(--text-3xl)', marginBlock: 'var(--space-3)' }}>
        {title}
      </h1>
      <p className="text-secondary" style={{ marginBottom: 'var(--space-6)' }}>
        {description}
      </p>
      <Link to={backTo} className="btn btn-primary btn-sm">
        &larr; {backLabel}
      </Link>
    </section>
  );
}

export default NotFoundCard;
