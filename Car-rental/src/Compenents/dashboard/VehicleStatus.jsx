
export default function VehicleStatus() {
  return (
    <div className="card wide">
      <h2>Vehicle Status</h2>
      <ul className="status-list">
        <li><span className="dot green-dot"></span> Active (10)</li>
        <li><span className="dot blue-dot"></span> Inactive (8)</li>
        <li><span className="dot yellow-dot"></span> In Shop (1)</li>
        <li><span className="dot red-dot"></span> Out of Service (3)</li>
      </ul>
    </div>
  );
}
