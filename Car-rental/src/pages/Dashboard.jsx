import "./dashboard.css";
import DriverList from "../Compenents/dashboard/Driverlist.jsx";
import VehiclesCard from "../Compenents/dashboard/VehiclesCard.jsx";
import AssignmentsCard from "../Compenents/dashboard/AssignmentsCard.jsx";
import InventoryCard from "../Compenents/dashboard/InventoryCard.jsx";
import MaintenanceCard from "../Compenents/dashboard/MaintenanceCard.jsx";
import IssuesCard from "../Compenents/dashboard/IssuesCard.jsx";
import RenewalCard from "../Compenents/dashboard/RenewalCard.jsx";
import VehicleStatus from "../Compenents/dashboard/VehicleStatus.jsx";
import ToolStatus from "../Compenents/dashboard/ToolStatus.jsx";

export default function Dashboard() {
  return (
    <div className="dashboard">
      <h1>My Dashboard</h1>

      <div className="grid">

        <DriverList />
        <VehiclesCard />
        <AssignmentsCard />
        <InventoryCard />
        <MaintenanceCard />
        <IssuesCard />
        <RenewalCard />
        <VehicleStatus />
        <ToolStatus />

      </div>
    </div>
  );
}
