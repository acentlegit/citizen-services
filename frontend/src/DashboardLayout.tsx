import { Link, Outlet, useLocation } from "react-router-dom";
import "./DashboardLayout.css";

export default function DashboardLayout() {
  const location = useLocation();

  const isActive = (path: string) => location.pathname.startsWith(path);

  return (
    <div className="layout">
      {/* LEFT MENU */}
      <aside className="sidebar">
        <h2 className="logo">Citizen Services</h2>

        <nav className="nav">
          <Link className={isActive("/citizen") ? "active" : ""} to="/citizen">
            Citizen
          </Link>
          <Link className={isActive("/employee") ? "active" : ""} to="/employee">
            Employee
          </Link>
          <Link
            className={isActive("/org-admin") ? "active" : ""}
            to="/org-admin"
          >
            Org Admin
          </Link>
          <Link
            className={isActive("/super-admin") ? "active" : ""}
            to="/super-admin"
          >
            Super Admin
          </Link>
        </nav>
      </aside>

      {/* RIGHT CONTENT */}
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
