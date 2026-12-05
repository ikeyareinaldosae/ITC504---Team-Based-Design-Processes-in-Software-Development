import { NavLink } from "react-router-dom";

interface SidebarProps {
  onNavigate: () => void;
}

const navigation = [
  {
    title: "Analytics",
    items: [
      { label: "Dashboard", path: "/dashboard" },
      {
        label: "Performance Analysis",
        path: "/performance-analysis",
      },
    ],
  },
  {
    title: "Operations",
    items: [
      { label: "Movie Input", path: "/input" },
      { label: "Weekly Report", path: "/report" },
      { label: "Report Insights", path: "/insights" },
    ],
  },
];

export default function Sidebar({
  onNavigate,
}: SidebarProps) {
  return (
    <aside className="rl-sidebar">
      <div className="rl-brand">
        <span className="rl-brand-name">CINEMA</span>
        <span className="rl-brand-description">
          Performance Management
        </span>
      </div>

      <nav aria-label="Main navigation">
        {navigation.map((group) => (
          <div className="rl-nav-group" key={group.title}>
            <h2 className="rl-nav-heading">
              {group.title}
            </h2>

            {group.items.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end
                onClick={onNavigate}
                className={({ isActive }) =>
                  `rl-nav-link${isActive ? " rl-active" : ""}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      <div className="rl-sidebar-footer">
        <span>ITC504</span>
        <small>Movie Performance Management</small>
      </div>
    </aside>
  );
}
