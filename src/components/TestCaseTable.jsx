import './DataTable.css';
import './TestCaseTable.css';

function getCategoryClass(category) {
  const key = category.toLowerCase();
  if (key === 'boundary') return 'tc-cat--boundary';
  if (key === 'special') return 'tc-cat--special';
  return 'tc-cat--normal';
}

function getStatusClass(status) {
  const key = status.toLowerCase();
  if (key === 'pass' || key === 'passed') return 'tc-status--pass';
  if (key === 'fail' || key === 'failed') return 'tc-status--fail';
  return 'tc-status--pending';
}

function TestCaseTable({ testCases }) {
  return (
    <div className="data-table-wrap">
      <table className="data-table" aria-label="Test cases verification table">
        <thead>
          <tr>
            <th scope="col">ID</th>
            <th scope="col">Category</th>
            <th scope="col">Input</th>
            <th scope="col">Expected Result</th>
            <th scope="col">Actual Result</th>
            <th scope="col">Status</th>
          </tr>
        </thead>
        <tbody>
          {testCases.map((tc) => (
            <tr key={tc.id}>
              <td className="data-table-cell--mono">{tc.id}</td>
              <td>
                <span className={`tc-badge ${getCategoryClass(tc.category)}`}>
                  {tc.category}
                </span>
                {tc.description && <span className="tc-desc">{tc.description}</span>}
              </td>
              <td className="data-table-cell--mono">{tc.input}</td>
              <td>{tc.expected}</td>
              <td>{tc.actual}</td>
              <td>
                <span className={`tc-badge ${getStatusClass(tc.status)}`}>
                  {tc.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TestCaseTable;
