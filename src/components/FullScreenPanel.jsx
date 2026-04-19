export default function FullScreenPanel({
  title,
  columns = [],
  rows = [],
  onClose,
}) {
  return (
    <div className="fullscreen-panel">
      <div className="fullscreen-panel-header">
        <div className="fullscreen-title">{title}</div>
        <button className="fullscreen-close" onClick={onClose}>
          Close
        </button>
      </div>

      <div className="fullscreen-panel-body">
        <div className="fullscreen-table-wrap">
          <table className="fullscreen-table">
            <thead>
              <tr>
                {columns.map((col, index) => (
                  <th key={index}>{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}