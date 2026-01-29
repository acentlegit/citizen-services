import { useNavigate } from "react-router-dom";

function NonprofitDashboard() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "30px" }}>
      <h1>Nonprofit Dashboards</h1>

      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <div
          style={{ border: "1px solid #ccc", padding: "20px", cursor: "pointer" }}
          onClick={() => navigate("/citizen")}
        >
          <h3>Citizen Dashboard</h3>
        </div>

        <div
          style={{ border: "1px solid #ccc", padding: "20px", cursor: "pointer" }}
          onClick={() => navigate("/employee")}
        >
          <h3>Employee Dashboard</h3>
        </div>

        <div
          style={{ border: "1px solid #ccc", padding: "20px", cursor: "pointer" }}
          onClick={() => navigate("/admin")}
        >
          <h3>Org Admin Dashboard</h3>
        </div>

        <div
          style={{ border: "1px solid #ccc", padding: "20px", cursor: "pointer" }}
          onClick={() => navigate("/superadmin")}
        >
          <h3>Super Admin Dashboard</h3>
        </div>
      </div>
    </div>
  );
}

export default NonprofitDashboard;
