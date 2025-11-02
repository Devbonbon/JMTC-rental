// src/data/sidebarData.js

import { FaTachometerAlt, FaCar, FaTools, FaTools, FaWarehouse } from "react-icons/fa";

export const navData = [
  {
    title: "Dashboard",
    icon: <FaTachometerAlt />,
    path: "/",
  },
  {
    title: "Vehicles",
    icon: <FaCar />,
    path: "/vehicles",
  },
  {
    title: "Inspections",
    icon: <FaTools />,
    path: "/inspections",
  },
  {
    title: "Issues",
    icon: <FaTools />,
    path: "/issues",
  },
  {
    title: "Part/Inventory",
    icon: <FaWarehouse />,
    path: "/Part/Inventory",
  },
];
