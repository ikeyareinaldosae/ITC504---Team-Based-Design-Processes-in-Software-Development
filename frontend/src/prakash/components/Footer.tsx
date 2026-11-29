import { NavLink } from 'react-router-dom';

const TEAM = [
  { name: 'Prakash', role: 'Input and report pages' },
  { name: 'Rose', role: 'Database' },
  { name: 'Chandani', role: 'API' },
  { name: 'Reinaldo', role: 'UI/UX and Git' },
  { name: 'Avishek', role: 'Data handling and charts' },
];

export default function Footer() {
  return (
    <footer className="nf-footer">
      <div className="nf-footer-grid">
        <div>
          <p className="nf-footer-logo">CINEMA</p>
          <p>Movie Performance Management System</p>
          <p>Helping cinema staff track weekly revenue and decide which movies keep screening.</p>
        </div>

        <div>
          <h4>Pages</h4>
          <ul>
            <li><NavLink to="/report">Weekly report</NavLink></li>
            <li><NavLink to="/insights">Insights</NavLink></li>
            <li><NavLink to="/input">Enter data</NavLink></li>
          </ul>
        </div>

        <div>
          <h4>Our team</h4>
          <ul>
            {TEAM.map((m) => (
              <li key={m.name}>{m.name}: {m.role}</li>
            ))}
          </ul>
        </div>
      </div>

      <p className="nf-footer-small">
        © {new Date().getFullYear()} Movie Performance Management System. ITC504 Team Based Design
        Processes in Software Development. A student prototype using dummy data. All amounts are in
        Australian dollars (AUD).
      </p>
    </footer>
  );
}