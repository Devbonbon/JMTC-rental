
export default function ToolStatus() {
  return (
    <div className="card wide">
      <h2>Tool Status</h2>
      <ul className="status-list">
        <li><span className="dot green-dot"></span> In-Service (1)</li>
        <li><span className="dot red-dot"></span> Out-of-Service (1)</li>
        <li><span className="dot yellow-dot"></span> Disposed (0)</li>
        <li><span className="dot gray-dot"></span> Missing (0)</li>
      </ul>
    </div>
  );
}
