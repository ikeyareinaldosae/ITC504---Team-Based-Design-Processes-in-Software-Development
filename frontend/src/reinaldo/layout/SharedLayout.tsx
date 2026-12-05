import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import "../styles/SharedLayout.css";
const pageTitles: Record<string, string> = {
  "/dashboard": "Analytics Dashboard",
  "/performance-analysis": "Performance Analysis",
  "/input": "Movie Input",
  "/report": "Weekly Report",
  "/insights": "Report Insights",
};
export default function SharedLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const pageTitle =
    pageTitles[location.pathname] ??
    (location.pathname.startsWith("/movies/")
      ? "Movie Details"
      : "Movie Performance Management");
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);
  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }
    window.addEventListener("keydown", handleEscape);
    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);
  return (
    <div className="rl-layout">
      <a className="rl-skip-link" href="#rl-main">
        Skip to main content
      </a>
      {menuOpen && (
        <button
          className="rl-overlay"
          aria-label="Close navigation"
          onClick={() => setMenuOpen(false)}
        />
      )}
      <div
        id="rl-navigation"
        className={`rl-sidebar-container ${
          menuOpen ? "rl-sidebar-open" : ""
        }`}
      >
        <Sidebar onNavigate={() => setMenuOpen(false)} />
      </div>
      <div className="rl-workspace">
        <header className="rl-header">
          <div className="rl-header-left">
            <button
              type="button"
              className="rl-menu-button"
              aria-label={
                menuOpen ? "Close navigation" : "Open navigation"
              }
              aria-expanded={menuOpen}
              aria-controls="rl-navigation"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            </button>
            <div>
              <span className="rl-header-label">
                Cinema Management
              </span>
              <span className="rl-page-title">
                {pageTitle}
              </span>
            </div>
          </div>
          <div className="rl-header-badge">
            Single Cinema
          </div>
        </header>
        <main id="rl-main" className="rl-main" tabIndex={-1}>
          <Outlet />
        </main>
        <footer className="rl-footer">
          <span>Movie Performance Management System</span>
          <span>ITC504 | SAE University College</span>
        </footer>
      </div>
    </div>
  );
}
