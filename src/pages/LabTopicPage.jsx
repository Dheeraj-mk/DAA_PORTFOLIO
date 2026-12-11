import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import TopicSidebar from '../components/TopicSidebar';
import TopicPagination from '../components/TopicPagination';
import ComplexityGrid from '../components/ComplexityGrid';
import NotFoundCard from '../components/NotFoundCard';
import CodeBlock from '../components/CodeBlock';
import DataTable from '../components/DataTable';
import TestCaseTable from '../components/TestCaseTable';
import ScreenshotGallery from '../components/ScreenshotGallery';
import PerformanceGraph from '../components/PerformanceGraph';
import {
  LAB_TEMPLATE_SECTIONS,
  getLabTopicBySlug,
  labTopics,
} from '../data/labTopics';
import './LabTopicPage.css';

function LabTopicPage() {
  const { slug } = useParams();
  const topicIndex = labTopics.findIndex((item) => item.slug === slug);
  const topic = getLabTopicBySlug(slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  if (!topic) {
    return (
      <div>
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Laboratory', to: '/laboratory' },
            { label: 'Lab Not Found' },
          ]}
        />
        <NotFoundCard
          eyebrow="404 / Laboratory"
          title="Lab Topic Not Found"
          description="The requested laboratory topic could not be found. Select one of the six lab programs from the Laboratory index."
          backTo="/laboratory"
          backLabel="Back to Laboratory"
        />
      </div>
    );
  }

  const prevTopic = topicIndex > 0 ? labTopics[topicIndex - 1] : null;
  const nextTopic =
    topicIndex < labTopics.length - 1 ? labTopics[topicIndex + 1] : null;

  const {
    introduction,
    problemDefinition,
    cppCode,
    dryRun,
    testCases,
    sampleIO,
    screenshots,
    complexity,
    performance,
    comparison,
    conclusion,
  } = topic.sections;

  return (
    <div>
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Laboratory', to: '/laboratory' },
          { label: `${topic.number}. ${topic.shortTitle}` },
        ]}
      />

      <div className="detail-workspace">
        <TopicSidebar
          topics={labTopics}
          basePath="/laboratory"
          backLabel="All Lab Programs"
          backTo="/laboratory"
          sectionOutline={LAB_TEMPLATE_SECTIONS}
        />

        <article className="detail-article">
          {/* Lab Topic Header */}
          <header className="card detail-header-card">
            <div className="detail-header-top">
              <span className="eyebrow">
                Lab {topic.number} of {String(labTopics.length).padStart(2, '0')}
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
              <span className="badge badge-neutral">Placeholder</span>
            </div>
            <div className="detail-placeholder-box">
              {introduction.content || introduction.placeholder}
            </div>
          </section>

          {/* 2. Problem Definition */}
          <section id="problem-definition" className="card detail-section-card">
            <div className="detail-section-header">
              <div className="detail-section-heading">
                <span className="detail-section-index">02</span>
                <h2>Problem Definition</h2>
              </div>
              <span className="badge badge-neutral">Placeholder</span>
            </div>
            <div className="detail-placeholder-box">
              {problemDefinition.statement}
            </div>
            <div className="lab-spec-grid">
              <div className="lab-spec-box">
                <div className="lab-spec-title">Input Specification</div>
                <p className="text-secondary" style={{ fontSize: 'var(--text-sm)' }}>
                  {problemDefinition.inputSpec}
                </p>
              </div>
              <div className="lab-spec-box">
                <div className="lab-spec-title">Output Specification</div>
                <p className="text-secondary" style={{ fontSize: 'var(--text-sm)' }}>
                  {problemDefinition.outputSpec}
                </p>
              </div>
            </div>
          </section>

          {/* 3. C++ Source Code */}
          <section id="source-code" className="card detail-section-card">
            <div className="detail-section-header">
              <div className="detail-section-heading">
                <span className="detail-section-index">03</span>
                <h2>C++ Source Code</h2>
              </div>
              <span className="badge">Copyable Code Block</span>
            </div>
            <CodeBlock
              code={cppCode.code}
              filename={cppCode.filename}
              isPlaceholder={cppCode.isPlaceholder}
            />
            <div
              style={{
                marginTop: 'var(--space-4)',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 'var(--space-3)',
              }}
            >
              {cppCode.externalUrl ? (
                <a
                  href={cppCode.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  {cppCode.externalLabel || 'Open External Source'} &rarr;
                </a>
              ) : (
                <span className="text-muted" style={{ fontSize: 'var(--text-xs)' }}>
                  External link slot: add <span className="mono">cppCode.externalUrl</span>{' '}
                  (GitHub or Google Drive) in{' '}
                  <span className="mono">src/data/labTopics.js</span>.
                </span>
              )}
            </div>
          </section>

          {/* 4. Dry Run / Execution Trace */}
          <section id="dry-run" className="card detail-section-card">
            <div className="detail-section-header">
              <div className="detail-section-heading">
                <span className="detail-section-index">04</span>
                <h2>Dry Run / Execution Trace</h2>
              </div>
              <span className="badge badge-neutral">Trace Table</span>
            </div>
            <p
              className="text-secondary"
              style={{ fontSize: 'var(--text-sm)', marginBottom: 'var(--space-4)' }}
            >
              {dryRun.note}
            </p>
            <DataTable
              columns={dryRun.columns}
              rows={dryRun.rows}
              monoColumnIndices={[0]}
              ariaLabel="Dry run execution trace table"
            />
          </section>

          {/* 5. Test Cases */}
          <section id="test-cases" className="card detail-section-card">
            <div className="detail-section-header">
              <div className="detail-section-heading">
                <span className="detail-section-index">05</span>
                <h2>Test Cases</h2>
              </div>
              <span className="badge badge-neutral">
                Normal &middot; Boundary &middot; Special
              </span>
            </div>
            <TestCaseTable testCases={testCases} />
          </section>

          {/* 6. Sample Input and Output */}
          <section id="sample-io" className="card detail-section-card">
            <div className="detail-section-header">
              <div className="detail-section-heading">
                <span className="detail-section-index">06</span>
                <h2>Sample Input &amp; Output</h2>
              </div>
              <span className="badge badge-neutral">
                {sampleIO.length} Test Cases &amp; Gallery
              </span>
            </div>

            <div className="lab-io-grid">
              {sampleIO.map((sample) => (
                <div key={sample.caseLabel} className="lab-io-card">
                  <span className="lab-io-label">{sample.caseLabel}</span>
                  <div className="lab-io-columns">
                    <div>
                      <span className="lab-io-terminal-title">Sample Input</span>
                      <pre className="lab-io-terminal">{sample.input}</pre>
                    </div>
                    <div>
                      <span className="lab-io-terminal-title">Sample Output</span>
                      <pre className="lab-io-terminal">{sample.output}</pre>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="lab-subsection-title">Output Screenshots Gallery</h3>
            <ScreenshotGallery screenshots={screenshots} />
          </section>

          {/* 7. Time Complexity Analysis */}
          <section id="complexity" className="card detail-section-card">
            <div className="detail-section-header">
              <div className="detail-section-heading">
                <span className="detail-section-index">07</span>
                <h2>Time Complexity Analysis</h2>
              </div>
              <span className="badge badge-neutral">Asymptotic Bounds</span>
            </div>

            <ComplexityGrid
              best={complexity.best}
              average={complexity.average}
              worst={complexity.worst}
              space={complexity.space}
            />

            <div className="detail-placeholder-box">{complexity.notes}</div>
          </section>

          {/* 8. Performance Observation */}
          <section id="performance" className="card detail-section-card">
            <div className="detail-section-header">
              <div className="detail-section-heading">
                <span className="detail-section-index">08</span>
                <h2>Performance Observation</h2>
              </div>
              <span className="badge badge-neutral">Table &amp; Graph</span>
            </div>

            <div className="lab-performance-stack">
              <p className="text-secondary" style={{ fontSize: 'var(--text-sm)' }}>
                {performance.note}
              </p>

              <DataTable
                columns={performance.columns}
                rows={performance.rows}
                monoColumnIndices={[0, 1, 2]}
                ariaLabel="Experimental performance measurements"
              />

              <PerformanceGraph
                points={performance.graphPoints}
                unit={performance.unit}
                title={`${topic.shortTitle} — Running Time vs Input Size`}
              />
            </div>
          </section>

          {/* 9. Comparison with Alternative Approach */}
          <section id="comparison" className="card detail-section-card">
            <div className="detail-section-header">
              <div className="detail-section-heading">
                <span className="detail-section-index">09</span>
                <h2>Comparison with Alternative Approach</h2>
              </div>
              <span className="badge badge-neutral">Trade-off Matrix</span>
            </div>

            <p
              className="text-secondary"
              style={{ fontSize: 'var(--text-sm)', marginBottom: 'var(--space-4)' }}
            >
              {comparison.note}
            </p>

            <DataTable
              columns={comparison.columns}
              rows={comparison.rows}
              ariaLabel="Comparison with alternative approach"
            />
          </section>

          {/* 10. Brief Conclusion */}
          <section id="conclusion" className="card detail-section-card">
            <div className="detail-section-header">
              <div className="detail-section-heading">
                <span className="detail-section-index">10</span>
                <h2>Brief Conclusion</h2>
              </div>
              <span className="badge badge-neutral">Placeholder</span>
            </div>
            <div className="detail-placeholder-box">
              {conclusion.content || conclusion.placeholder}
            </div>
          </section>

          <TopicPagination
            prevTopic={prevTopic}
            nextTopic={nextTopic}
            basePath="/laboratory"
            indexPath="/laboratory"
            indexLabel="All Lab Programs"
          />
        </article>
      </div>
    </div>
  );
}

export default LabTopicPage;
