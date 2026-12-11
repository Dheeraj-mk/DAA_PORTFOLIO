import { Link } from 'react-router-dom';
import './TopicPagination.css';

function TopicPagination({ prevTopic, nextTopic, basePath, indexPath, indexLabel }) {
  return (
    <nav className="topic-pagination" aria-label="Topic pagination">
      {prevTopic ? (
        <Link
          to={`${basePath}/${prevTopic.slug}`}
          className="topic-pagination-card"
        >
          <span className="topic-pagination-dir">&larr; Previous Topic</span>
          <span className="topic-pagination-title">
            {prevTopic.number}. {prevTopic.title}
          </span>
        </Link>
      ) : (
        <Link to={indexPath} className="topic-pagination-card">
          <span className="topic-pagination-dir">&larr; Overview</span>
          <span className="topic-pagination-title">{indexLabel}</span>
        </Link>
      )}

      {nextTopic ? (
        <Link
          to={`${basePath}/${nextTopic.slug}`}
          className="topic-pagination-card topic-pagination-card--next"
        >
          <span className="topic-pagination-dir">Next Topic &rarr;</span>
          <span className="topic-pagination-title">
            {nextTopic.number}. {nextTopic.title}
          </span>
        </Link>
      ) : (
        <Link
          to={indexPath}
          className="topic-pagination-card topic-pagination-card--next"
        >
          <span className="topic-pagination-dir">Completed &rarr;</span>
          <span className="topic-pagination-title">{indexLabel}</span>
        </Link>
      )}
    </nav>
  );
}

export default TopicPagination;
