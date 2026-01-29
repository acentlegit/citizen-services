import { Card, Grid, PageTitle } from "./components/DashUI";

export default function EmployeeDashboard() {
  return (
    <div>
      <PageTitle
        title="Employee Dashboard"
        subtitle="Manage citizen applications and process service requests."
      />

      <Grid>
        <Card
          title="Assigned Tasks"
          desc="View tasks assigned to you and pending items."
          btnText="Open"
          to="/employee/tasks"
        />
        <Card
          title="Approve Requests"
          desc="Approve/reject scheme applications and service requests."
          btnText="Approve"
          to="/employee/approve"
        />
        <Card
          title="Update Status"
          desc="Update processing stage and comments for applications."
          btnText="Update"
          to="/employee/status"
        />
        <Card
          title="Reports"
          desc="Generate daily/weekly reports for department."
          btnText="View"
          to="/employee/reports"
        />
      </Grid>
    </div>
  );
}
