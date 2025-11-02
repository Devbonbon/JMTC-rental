
export default function MaintenanceCard() {
  return (
    <div className="card">
      <h2>Pending Maintenance</h2>
      <div className="stats">
        <p className="red">3 Overdue</p>
        <p className="yellow">9 Due Soon</p>
      </div>
    </div>
  );
}
