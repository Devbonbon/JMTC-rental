
import "./Navbar.css";
import { FaTachometerAlt, FaCar, FaClipboardCheck, FaTools, FaWarehouse } from "react-icons/fa";

export default function Navbar() {
  return (
    <aside>
     <div className="logo">
      <img src="/jmtc_logo.png" alt="JMTC Logo" />
     </div>

      {/* Navigation */}
      <nav>
        <ul>
          <li className="active">
            <FaTachometerAlt />
            <span>Dashboard</span>
          </li>

          <li>
            <FaCar />
            <span>Vehicles</span>
          </li>

          <li>
            <FaClipboardCheck />
            <span>Inspection</span>
          </li>

          <li>
            <FaTools />
            <span>Issues</span>
          </li>

          <li>
            <FaWarehouse />
            <span>Parts / Inventory</span>
          </li>
        </ul>
      </nav>
    </aside>
  );
}

