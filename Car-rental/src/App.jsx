import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from './Compenents/Navbar.jsx'
import Topbar from './Compenents/Topbar.jsx'
import Dashboard from './pages/Dashboard.jsx'


export default function App() {
  return (
      <div className="app-container">

        {/* LEFT SIDE NAV */}
        <Navbar />

        {/* RIGHT SIDE MAIN AREA */}
        <div className="main-content">
          <Topbar />
          <Dashboard />
        </div>
      </div>
    
  );
}
