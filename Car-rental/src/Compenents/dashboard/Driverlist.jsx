
export default function DriverList() {
  const drivers = [
    "Firstname Lastname",
    "APOLLO QUIBOLOY",
    "WILLIE REVILLAME",
    "FRANK SINATRA",
    "VINCENT VAN GOGH",
    "FRANCIS GREG",
    "AUBREY DRAKE GRAHAM",
    "BOBBY PACQUIAO",
    "JAMES HARDEN",
    "CHRISTIAN GREY",
  ];

  return (
    <div className="card driver-list">
      <h2>Driver list</h2>

      <div className="stats">
        <p className="green">10 Available</p>
        <p className="blue">8 Assigned</p>
      </div>

      <ul>
        {drivers.map((name) => (
          <li key={name}>
            {name} <span className="dot green-dot"></span>
          </li>
        ))}
      </ul>
    </div>
  );
}
