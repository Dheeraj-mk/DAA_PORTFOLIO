import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import TopicSidebar from '../components/TopicSidebar';
import TopicPagination from '../components/TopicPagination';
import ComplexityGrid from '../components/ComplexityGrid';
import NotFoundCard from '../components/NotFoundCard';
import {
  TOPIC_TEMPLATE_SECTIONS,
  getTheoryTopicBySlug,
  theoryTopics,
} from '../data/theoryTopics';
import './TheoryTopicPage.css';

function TheoryTopicPage() {
  const { slug } = useParams();
  const topicIndex = theoryTopics.findIndex((item) => item.slug === slug);
  const topic = getTheoryTopicBySlug(slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  if (!topic) {
    return (
      <div>
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Theory', to: '/theory' },
            { label: 'Topic Not Found' },
          ]}
        />
        <NotFoundCard
          eyebrow="404 / Theory"
          title="Topic Not Found"
          description="The requested theory topic could not be found. Select one of the seven DAA topics from the Theory index."
          backTo="/theory"
          backLabel="Back to Theory Topics"
        />
      </div>
    );
  }

  const prevTopic = topicIndex > 0 ? theoryTopics[topicIndex - 1] : null;
  const nextTopic =
    topicIndex < theoryTopics.length - 1 ? theoryTopics[topicIndex + 1] : null;

  const {
    introduction,
    description,
    examples,
    algorithm,
    complexity,
    applications,
    references,
  } = topic.sections;

  const hasIntroContent = Boolean(
    introduction.content || introduction.paragraphs?.length
  );
  const hasDescContent = Boolean(
    description.content || description.paragraphs?.length || description.cases?.length
  );
  const hasDetailedExamples = examples.some(
    (ex) => Boolean(ex.steps?.length || ex.content)
  );
  const hasReferences = Array.isArray(references) && references.length > 0;

  const sectionOutline = hasReferences
    ? [
        ...TOPIC_TEMPLATE_SECTIONS,
        { id: 'references', number: '07', label: 'References' },
      ]
    : TOPIC_TEMPLATE_SECTIONS;

  return (
    <div>
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Theory', to: '/theory' },
          { label: `${topic.number}. ${topic.shortTitle}` },
        ]}
      />

      <div className="detail-workspace">
        <TopicSidebar
          topics={theoryTopics}
          basePath="/theory"
          backLabel="All Theory Topics"
          backTo="/theory"
          sectionOutline={sectionOutline}
        />

        <article className="detail-article">
          {/* Topic Hero Header */}
          <header className="card detail-header-card">
            <div className="detail-header-top">
              <span className="eyebrow">
                Topic {topic.number} of {String(theoryTopics.length).padStart(2, '0')}
              </span>
              <span className="badge">{topic.category}</span>
            </div>
            <h1 style={{ fontSize: 'var(--text-3xl)' }}>{topic.title}</h1>
            <p className="text-secondary">{topic.summary}</p>

            {topic.subtopics.length > 0 && (
              <ul className="detail-header-subtopics" aria-label="Included subtopics">
                {topic.subtopics.map((subtopic) => (
                  <li key={subtopic} className="badge badge-neutral">
                    {subtopic}
                  </li>
                ))}
              </ul>
            )}
          </header>

          {/* 1. Introduction */}
          <section id="introduction" className="card detail-section-card">
            <div className="detail-section-header">
              <div className="detail-section-heading">
                <span className="detail-section-index">01</span>
                <h2>Introduction</h2>
              </div>
              {!hasIntroContent && (
                <span className="badge badge-neutral">Section Placeholder</span>
              )}
            </div>

            {hasIntroContent ? (
              <div className="topic-prose">
                {introduction.content && <p>{introduction.content}</p>}
                {introduction.paragraphs?.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
                {introduction.formula && (
                  <div className="topic-formula-box">{introduction.formula}</div>
                )}
                {introduction.highlights?.length > 0 && (
                  <ul className="topic-bullet-list">
                    {introduction.highlights.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                )}
                {introduction.paragraphsAfter?.map((para, idx) => (
                  <p key={`after-${idx}`}>{para}</p>
                ))}
              </div>
            ) : (
              <div className="detail-placeholder-box">{introduction.placeholder}</div>
            )}

            {introduction.subtopics?.length > 0 && (
              <div
                style={{
                  marginTop: 'var(--space-4)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 'var(--space-2)',
                }}
              >
                {introduction.subtopics.map((sub) => (
                  <span key={sub} className="badge">
                    Subtopic: {sub}
                  </span>
                ))}
              </div>
            )}
          </section>

          {/* 2. Description of the Topic */}
          <section id="description" className="card detail-section-card">
            <div className="detail-section-header">
              <div className="detail-section-heading">
                <span className="detail-section-index">02</span>
                <h2>Description of the Topic</h2>
              </div>
              {!hasDescContent && (
                <span className="badge badge-neutral">Section Placeholder</span>
              )}
            </div>

            {hasDescContent ? (
              <div className="topic-prose">
                {description.content && <p>{description.content}</p>}
                {description.paragraphs?.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}

                {description.cases?.length > 0 && (
                  <div className="topic-cases-stack">
                    {description.cases.map((item) => (
                      <div key={item.label} className="topic-case-card">
                        <div className="topic-case-header">
                          <span className="topic-case-title">{item.label}</span>
                          <span className="badge mono">{item.result}</span>
                        </div>
                        <div className="topic-case-meta">
                          <span>Condition: {item.condition}</span>
                        </div>
                        <p className="text-secondary" style={{ fontSize: 'var(--text-sm)' }}>
                          {item.explanation}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {description.limitations?.length > 0 && (
                  <div className="topic-limitations-box">
                    <div className="topic-limitations-title">
                      {description.limitationsTitle || 'Limitations'}
                    </div>
                    <ul className="topic-bullet-list">
                      {description.limitations.map((lim, idx) => (
                        <li key={idx}>{lim}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <div className="detail-placeholder-box">{description.placeholder}</div>
            )}
          </section>

          {/* 3. Minimum Three Examples */}
          <section id="examples" className="card detail-section-card">
            <div className="detail-section-header">
              <div className="detail-section-heading">
                <span className="detail-section-index">03</span>
                <h2>Examples (Minimum Three)</h2>
              </div>
              <span className="badge badge-neutral">
                {examples.length} {hasDetailedExamples ? 'Solved Examples' : 'Examples Prepared'}
              </span>
            </div>

            <div
              className={
                hasDetailedExamples ? 'topic-examples-detailed' : 'topic-examples-grid'
              }
            >
              {examples.map((example, idx) => (
                <div key={example.label || idx} className="topic-example-card">
                  <div className="topic-example-top">
                    <span className="topic-example-label">
                      {example.label || `Example ${idx + 1}`}
                    </span>
                    {example.result && (
                      <span className="badge mono">{example.result}</span>
                    )}
                  </div>

                  {example.title && (
                    <strong style={{ fontSize: 'var(--text-sm)', color: 'var(--color-primary)' }}>
                      {example.title}
                    </strong>
                  )}

                  {example.recurrence && (
                    <div className="topic-example-recurrence">{example.recurrence}</div>
                  )}

                  {example.steps?.length > 0 ? (
                    <ol className="topic-example-steps">
                      {example.steps.map((step, stepIdx) => (
                        <li key={stepIdx}>{step}</li>
                      ))}
                    </ol>
                  ) : (
                    <p className="text-secondary" style={{ fontSize: 'var(--text-sm)' }}>
                      {example.content || example.placeholder}
                    </p>
                  )}

                  {example.result && (
                    <div className="topic-example-result">
                      <span>Final Bound</span>
                      <strong className="mono" style={{ color: 'var(--color-primary)' }}>
                        {example.result}
                      </strong>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* 4. Algorithm and Pseudocode (wherever applicable) */}
          <section id="algorithm" className="card detail-section-card">
            <div className="detail-section-header">
              <div className="detail-section-heading">
                <span className="detail-section-index">04</span>
                <h2>Algorithm &amp; Pseudocode</h2>
              </div>
              <span className="badge badge-neutral">
                {algorithm.content ? 'Decision Procedure' : 'Wherever Applicable'}
              </span>
            </div>

            {algorithm.applicable ? (
              <>
                {algorithm.content ? (
                  <p className="text-secondary" style={{ fontSize: 'var(--text-sm)' }}>
                    {algorithm.content}
                  </p>
                ) : (
                  <div className="detail-placeholder-box">{algorithm.placeholder}</div>
                )}
                <pre className="topic-code-block">
                  <code>{algorithm.pseudocode || algorithm.pseudocodePlaceholder}</code>
                </pre>
              </>
            ) : (
              <div className="detail-placeholder-box">
                Not applicable for this theoretical topic.
              </div>
            )}
          </section>

          {/* 5. Time Complexity Analysis (wherever applicable) */}
          <section id="complexity" className="card detail-section-card">
            <div className="detail-section-header">
              <div className="detail-section-heading">
                <span className="detail-section-index">05</span>
                <h2>Time Complexity Analysis</h2>
              </div>
              <span className="badge badge-neutral">
                {complexity.notes ? 'Complexity Interpretation' : 'Wherever Applicable'}
              </span>
            </div>

            {complexity.applicable ? (
              <>
                <ComplexityGrid
                  best={complexity.best}
                  average={complexity.average}
                  worst={complexity.worst}
                  space={complexity.space}
                />
                {complexity.notes ? (
                  <div className="topic-note-box">{complexity.notes}</div>
                ) : (
                  <div className="detail-placeholder-box">{complexity.placeholder}</div>
                )}
              </>
            ) : (
              <div className="detail-placeholder-box">
                Not applicable for this theoretical topic.
              </div>
            )}
          </section>

          {/* 6. Applications */}
          <section id="applications" className="card detail-section-card">
            <div className="detail-section-header">
              <div className="detail-section-heading">
                <span className="detail-section-index">06</span>
                <h2>Applications</h2>
              </div>
              {!hasIntroContent && (
                <span className="badge badge-neutral">Section Placeholder</span>
              )}
            </div>

            <ul className="topic-applications-list">
              {applications.map((item, idx) => (
                <li key={idx} className="topic-application-item">
                  <span className="topic-application-dot" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 7. References (when provided on topic) */}
          {hasReferences && (
            <section id="references" className="card detail-section-card">
              <div className="detail-section-header">
                <div className="detail-section-heading">
                  <span className="detail-section-index">07</span>
                  <h2>References</h2>
                </div>
                <span className="badge badge-neutral">
                  {references.length} Sources
                </span>
              </div>

              <ul className="topic-ref-list">
                {references.map((ref, idx) => (
                  <li key={idx} className="topic-ref-item">
                    <span className="topic-ref-title">{ref.title}</span>
                    <span className="topic-ref-authors">{ref.authors}</span>
                    {ref.note && (
                      <span className="text-secondary" style={{ fontSize: 'var(--text-xs)' }}>
                        {ref.note}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <TopicPagination
            prevTopic={prevTopic}
            nextTopic={nextTopic}
            basePath="/theory"
            indexPath="/theory"
            indexLabel="All Theory Topics"
          />
        </article>
      </div>
    </div>
  );
}

export default TheoryTopicPage;
