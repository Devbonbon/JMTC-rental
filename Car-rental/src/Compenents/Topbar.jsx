import "./topbar.css";

export default function Topbar() {
  return (
    <header className="topbar">
      {/* Left spacer (keeps search centered) */}
      <div className="left-placeholder"></div>

      {/* Search bar */}
      <div className="search-container">
        <input type="text" placeholder="Search JMTC" />
      </div>

    </header>
  );
}
