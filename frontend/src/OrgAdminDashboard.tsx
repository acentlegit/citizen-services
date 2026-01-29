import { Card, Grid, PageTitle } from "./components/DashUI";

export default function OrgAdminDashboard() {
  return (
    <div>
      <PageTitle
        title="Org Admin Dashboard"
        subtitle="Manage services, staff and organization submissions."
      />

      <Grid>
        <Card
          title="Manage Services"
          desc="Create/update services and enable/disable programs."
          btnText="Open"
          to="/org-admin/services"
        />
        <Card
          title="Staff Management"
          desc="Add staff, assign roles, reset passwords."
          btnText="Manage"
          to="/org-admin/staff"
        />
        <Card
          title="Submissions"
          desc="View all citizen submissions under your organization."
          btnText="View"
          to="/org-admin/submissions"
        />
        <Card
          title="Analytics"
          desc="Reports and performance dashboard for org services."
          btnText="Open"
          to="/org-admin/analytics"
        />
      </Grid>
    </div>
  );
}
