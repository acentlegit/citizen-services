import { Card, Grid, PageTitle } from "./components/DashUI";

export default function SuperAdminDashboard() {
  return (
    <div>
      <PageTitle
        title="Super Admin Dashboard"
        subtitle="Monitor system health, manage organizations and user access."
      />

      <Grid>
        <Card
          title="Organizations"
          desc="Enable/disable organizations and configure modules."
          btnText="Open"
          to="/super-admin/orgs"
        />
        <Card
          title="User Access Management"
          desc="Assign roles and permissions to users."
          btnText="Manage Users"
          to="/super-admin/users"
        />
        <Card
          title="System Health"
          desc="Monitor uptime, performance and errors."
          btnText="View Health"
          to="/super-admin/health"
        />
        <Card
          title="Audit & Logs"
          desc="Track system audit trail and activity logs."
          btnText="Logs"
          to="/super-admin/audit"
        />
        <Card
          title="Reports"
          desc="Download analytics and system reports."
          btnText="Download"
          to="/super-admin/reports"
        />
      </Grid>
    </div>
  );
}
