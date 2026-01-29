import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "./api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("citizen");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const response = await api.post("/api/login", {
        email,
        password,
        role,
      });

      const token = response.data.token;
      localStorage.setItem("token", token);
      localStorage.setItem("role", role);

      if (role === "citizen") navigate("/citizen");
      else if (role === "employee") navigate("/employee");
      else if (role === "org-admin") navigate("/org-admin");
      else if (role === "super-admin") navigate("/super-admin");
    } catch (error) {
      alert("Invalid email or password");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Welcome Back 👋</h2>
        <p style={styles.subtitle}>Login to continue</p>

        <label style={styles.label}>Email</label>
        <input
          style={styles.input}
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label style={styles.label}>Password</label>
        <input
          style={styles.input}
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <label style={styles.label}>Select Role</label>
        <select
          style={styles.select}
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="citizen">Citizen</option>
          <option value="employee">Employee</option>
          <option value="org-admin">Org Admin</option>
          <option value="super-admin">Super Admin</option>
        </select>

        <button style={styles.btn} onClick={handleLogin}>
          Login
        </button>

        <p style={styles.footer}>
          Don’t have an account? <Link to="/signup">Signup</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;

const styles: any = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "linear-gradient(135deg, #fce7f3, #e0f2fe, #ecfccb)",
    padding: "20px",
  },
  card: {
    width: "420px",
    background: "rgba(255,255,255,0.85)",
    borderRadius: "18px",
    padding: "30px",
    boxShadow: "0 20px 50px rgba(0,0,0,0.12)",
    border: "1px solid rgba(0,0,0,0.06)",
    backdropFilter: "blur(12px)",
  },
  title: {
    margin: 0,
    fontSize: "26px",
    fontWeight: 800,
    color: "#111827",
  },
  subtitle: {
    marginTop: "6px",
    marginBottom: "20px",
    color: "#374151",
    fontSize: "14px",
  },
  label: {
    display: "block",
    marginTop: "12px",
    marginBottom: "6px",
    fontSize: "13px",
    fontWeight: 700,
    color: "#374151",
  },
  input: {
    width: "100%",
    padding: "12px 14px",
    borderRadius: "12px",
    border: "1px solid #e5e7eb",
    outline: "none",
    fontSize: "14px",
  },
  select: {
    width: "100%",
    padding: "12px 14px",
    borderRadius: "12px",
    border: "1px solid #e5e7eb",
    outline: "none",
    fontSize: "14px",
    background: "#fff",
  },
  btn: {
    width: "100%",
    marginTop: "18px",
    padding: "12px 14px",
    borderRadius: "12px",
    border: "none",
    cursor: "pointer",
    fontWeight: 800,
    fontSize: "15px",
    color: "white",
    background: "linear-gradient(90deg, #8b5cf6, #06b6d4)",
  },
  footer: {
    textAlign: "center",
    marginTop: "14px",
    fontSize: "14px",
    color: "#374151",
  },
};
