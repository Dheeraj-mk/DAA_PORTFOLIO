import './PerformanceGraph.css';

const SVG_WIDTH = 640;
const SVG_HEIGHT = 280;
const PAD = { top: 24, right: 28, bottom: 48, left: 60 };

function formatTick(value, maxY) {
  if (maxY < 1) return value.toFixed(3);
  if (maxY < 10) return value.toFixed(2);
  return value.toFixed(1);
}

function PerformanceGraph({
  points = [],
  unit = 'ms',
  title = 'Running Time vs Input Size',
}) {
  const validPoints = points
    .filter(
      (pt) =>
        typeof pt?.inputSize === 'number' &&
        typeof pt?.timeMs === 'number' &&
        Number.isFinite(pt.inputSize) &&
        Number.isFinite(pt.timeMs) &&
        pt.timeMs >= 0
    )
    .sort((a, b) => a.inputSize - b.inputSize);

  const plotWidth = SVG_WIDTH - PAD.left - PAD.right;
  const plotHeight = SVG_HEIGHT - PAD.top - PAD.bottom;
  const hasMeasurements = validPoints.length >= 2;

  const minX = hasMeasurements ? validPoints[0].inputSize : 0;
  const maxX = hasMeasurements
    ? Math.max(validPoints[validPoints.length - 1].inputSize, minX + 1)
    : 100;
  const rawMaxY = hasMeasurements
    ? Math.max(...validPoints.map((pt) => pt.timeMs))
    : 100;
  const maxY = rawMaxY > 0 ? rawMaxY : 1;

  const mapX = (val) =>
    PAD.left + ((val - minX) / (maxX - minX || 1)) * plotWidth;
  const mapY = (val) =>
    PAD.top + plotHeight - (val / maxY) * plotHeight;

  const polylinePoints = hasMeasurements
    ? validPoints.map((pt) => `${mapX(pt.inputSize)},${mapY(pt.timeMs)}`).join(' ')
    : '';

  const areaPoints = hasMeasurements
    ? `${mapX(validPoints[0].inputSize)},${PAD.top + plotHeight} ${polylinePoints} ${mapX(validPoints[validPoints.length - 1].inputSize)},${PAD.top + plotHeight}`
    : '';

  const yGridSteps = [0, 0.25, 0.5, 0.75, 1];
  const labelStride = validPoints.length > 8 ? Math.ceil(validPoints.length / 8) : 1;

  return (
    <div className="perf-graph-card">
      <div className="perf-graph-header">
        <span className="perf-graph-title">{title}</span>
        <span className="badge badge-neutral">
          {hasMeasurements ? `${validPoints.length} Data Points` : 'Awaiting Experimental Data'}
        </span>
      </div>

      <svg
        viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
        className="perf-graph-svg"
        role="img"
        aria-label={title}
      >
        {/* Horizontal Gridlines */}
        {yGridSteps.map((ratio) => {
          const y = PAD.top + plotHeight * (1 - ratio);
          return (
            <g key={ratio}>
              <line
                x1={PAD.left}
                y1={y}
                x2={PAD.left + plotWidth}
                y2={y}
                stroke="#e2e8f0"
                strokeDasharray="4 4"
              />
              {hasMeasurements && (
                <text
                  x={PAD.left - 8}
                  y={y + 3}
                  textAnchor="end"
                  className="perf-graph-tick"
                >
                  {formatTick(maxY * ratio, maxY)}
                </text>
              )}
            </g>
          );
        })}

        {/* Axes */}
        <line
          x1={PAD.left}
          y1={PAD.top}
          x2={PAD.left}
          y2={PAD.top + plotHeight}
          stroke="#94a3b8"
          strokeWidth="1.5"
        />
        <line
          x1={PAD.left}
          y1={PAD.top + plotHeight}
          x2={PAD.left + plotWidth}
          y2={PAD.top + plotHeight}
          stroke="#94a3b8"
          strokeWidth="1.5"
        />

        {/* Axis Labels */}
        <text
          x={PAD.left + plotWidth / 2}
          y={SVG_HEIGHT - 10}
          textAnchor="middle"
          className="perf-graph-axis-label"
        >
          Input Size (n)
        </text>
        <text
          x={16}
          y={PAD.top + plotHeight / 2}
          textAnchor="middle"
          transform={`rotate(-90 16 ${PAD.top + plotHeight / 2})`}
          className="perf-graph-axis-label"
        >
          Running Time ({unit})
        </text>

        {hasMeasurements ? (
          <>
            <polygon
              fill="rgba(56, 103, 232, 0.1)"
              points={areaPoints}
            />
            <polyline
              fill="none"
              stroke="#3867e8"
              strokeWidth="2.5"
              strokeLinejoin="round"
              strokeLinecap="round"
              points={polylinePoints}
            />
            {validPoints.map((pt, index) => {
              const cx = mapX(pt.inputSize);
              const cy = mapY(pt.timeMs);
              const showLabel =
                index % labelStride === 0 || index === validPoints.length - 1;
              return (
                <g key={pt.inputSize}>
                  <circle
                    cx={cx}
                    cy={cy}
                    r="4.5"
                    fill="#ffffff"
                    stroke="#3867e8"
                    strokeWidth="2.5"
                  >
                    <title>{`n = ${pt.inputSize}, time = ${pt.timeMs} ${unit}`}</title>
                  </circle>
                  {showLabel && (
                    <text
                      x={cx}
                      y={PAD.top + plotHeight + 16}
                      textAnchor="middle"
                      className="perf-graph-tick"
                    >
                      {pt.inputSize}
                    </text>
                  )}
                </g>
              );
            })}
          </>
        ) : (
          <g>
            <rect
              x={PAD.left + 32}
              y={PAD.top + plotHeight / 2 - 26}
              width={plotWidth - 64}
              height={52}
              rx="8"
              fill="#f8f9fc"
              stroke="#cbd5e1"
              strokeDasharray="5 5"
            />
            <text
              x={PAD.left + plotWidth / 2}
              y={PAD.top + plotHeight / 2 - 3}
              textAnchor="middle"
              className="perf-graph-axis-label"
              style={{ fill: '#14213d', fontWeight: 600 }}
            >
              Performance Graph Placeholder
            </text>
            <text
              x={PAD.left + plotWidth / 2}
              y={PAD.top + plotHeight / 2 + 15}
              textAnchor="middle"
              className="perf-graph-tick"
            >
              Add measured (inputSize, timeMs) points to render curve
            </text>
          </g>
        )}
      </svg>

      {!hasMeasurements && (
        <p className="perf-graph-empty-note">
          Experimental measurements are not invented. Populate{' '}
          <span className="mono">graphPoints</span> in{' '}
          <span className="mono">src/data/labTopics.js</span> after running benchmarks.
        </p>
      )}
    </div>
  );
}

export default PerformanceGraph;
