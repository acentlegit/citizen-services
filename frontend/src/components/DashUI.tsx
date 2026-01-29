import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import "./DashUI.css";

export function PageTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div className="pageTitle">
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </div>
  );
}

export function Grid({ children }: { children: ReactNode }) {
  return <div className="grid">{children}</div>;
}

export function Card({
  title,
  desc,
  btnText,
  to,
}: {
  title: string;
  desc: string;
  btnText: string;
  to: string;
}) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{desc}</p>
      <Link to={to} className="btn">
        {btnText}
      </Link>
    </div>
  );
}

export function SimplePage({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <div>
      <h1 style={{ marginBottom: 10 }}>{title}</h1>
      <p style={{ fontSize: 16, opacity: 0.85 }}>{text}</p>
      <div className="miniBox">
        ✅ This is a placeholder page. Later you can connect backend and show real data.
      </div>
    </div>
  );
}
