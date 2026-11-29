import { NavLink } from 'react-router-dom';

export default function TopBar() {
  return (
    <header className="nf-topbar">
      <NavLink to="/report" className="nf-logo">CINEMA</NavLink>
      <nav aria-label="Pages">
        <NavLink to="/report">Weekly report</NavLink>
        <NavLink to="/insights">Insights</NavLink>
        <NavLink to="/input">Enter data</NavLink>
      </nav>
    </header>
  );
}