import { Link, Outlet, useNavigate } from "react-router-dom";

export default function DashboardLayout() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token"); // if you use it later
    navigate("/login");
  };

  return (
    <div style={container}>
      {/* Sidebar */}
      <aside style={sidebar}>
        <h2 style={{ marginBottom: "30px" }}>Nonprofit</h2>

        <NavLink to="/dashboard" label="🏠 Home" />
        <NavLink to="/citizen" label="👤 Citizen" />
        <NavLink to="/employee" label="🧑‍💼 Employee" />
        <NavLink to="/org-admin" label="🏢 Org Admin" />
        <NavLink to="/super-admin" label="🛡️ Super Admin" />

        <button style={logoutBtn} onClick={logout}>
          🚪 Logout
        </button>
      </aside>

      {/* Main Content */}
      <main style={content}>
        <Outlet />
      </main>
    </div>
  );
}

function NavLink({ to, label }: { to: string; label: string }) {
  return (
    <Link to={to} style={linkStyle}>
      {label}
    </Link>
  );
}

/* ---------- STYLES ---------- */

const container: React.CSSProperties = {
  display: "flex",
  minHeight: "100vh",
};

const sidebar: React.CSSProperties = {
  width: "220px",
  background: "#111827",
  color: "#fff",
  padding: "25px",
  display: "flex",
  flexDirection: "column",
};

const content: React.CSSProperties = {
  flex: 1,
  padding: "40px",
  background: "#f4f6f8",
};

const linkStyle: React.CSSProperties = {
  color: "#e5e7eb",
  textDecoration: "none",
  marginBottom: "15px",
  fontSize: "15px",
};

const logoutBtn: React.CSSProperties = {
  marginTop: "auto",
  padding: "10px",
  background: "#dc2626",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};
