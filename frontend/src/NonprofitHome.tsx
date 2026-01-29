import { Link } from "react-router-dom";

export default function NonprofitHome() {
  return (
    <div style={pageStyle}>
      <h1 style={titleStyle}>Nonprofit Dashboard Portal</h1>
      <p style={subtitleStyle}>
        Select your role to access the system
      </p>

      <div style={cardGrid}>
        <Card
          title="Citizen"
          icon="👤"
          color="#16a34a"
          desc="Browse services, apply for schemes, track requests."
          link="/citizen"
        />
        <Card
          title="Employee"
          icon="🧑‍💼"
          color="#2563eb"
          desc="Process applications and manage assigned tasks."
          link="/employee"
        />
        <Card
          title="Org Admin"
          icon="🏢"
          color="#9333ea"
          desc="Manage organization services and staff."
          link="/org-admin"
        />
        <Card
          title="Super Admin"
          icon="🛡️"
          color="#dc2626"
          desc="Monitor system, audit logs, and platform health."
          link="/super-admin"
        />
      </div>
    </div>
  );
}

function Card({
  title,
  desc,
  link,
  icon,
  color,
}: {
  title: string;
  desc: string;
  link: string;
  icon: string;
  color: string;
}) {
  return (
    <div style={{ ...cardStyle, borderTop: `6px solid ${color}` }}>
      <h3 style={{ marginBottom: "10px" }}>
        <span style={{ fontSize: "24px" }}>{icon}</span>{" "}
        {title} Dashboard
      </h3>

      <p style={{ fontSize: "14px", color: "#555" }}>{desc}</p>

      <Link
        to={link}
        style={{ ...buttonStyle, background: color }}
      >
        Open →
      </Link>
    </div>
  );
}

/* ---------- STYLES ---------- */
const pageStyle: React.CSSProperties = {
  minHeight: "100vh",
  padding: "50px",
  background: "#f4f6f8",
};

const titleStyle: React.CSSProperties = {
  fontSize: "32px",
  marginBottom: "8px",
};

const subtitleStyle: React.CSSProperties = {
  color: "#555",
  marginBottom: "40px",
};

const cardGrid: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
  gap: "25px",
};

const cardStyle: React.CSSProperties = {
  background: "#fff",
  padding: "25px",
  borderRadius: "12px",
  boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
};

const buttonStyle: React.CSSProperties = {
  display: "inline-block",
  marginTop: "15px",
  padding: "10px 14px",
  color: "#fff",
  borderRadius: "6px",
  textDecoration: "none",
  fontSize: "14px",
};
