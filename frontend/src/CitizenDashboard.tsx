import { Card, Grid, PageTitle } from "./components/DashUI";

export default function CitizenDashboard() {
  return (
    <div>
      <PageTitle
        title="Citizen Dashboard"
        subtitle="Browse government programs, apply schemes and track requests."
      />

      <Grid>
        <Card
          title="Search Schemes"
          desc="Explore available schemes by category, eligibility, location."
          btnText="Search"
          to="/citizen/search"
        />
        <Card
          title="Apply for Scheme"
          desc="Submit new application for schemes and services."
          btnText="Apply"
          to="/citizen/apply"
        />
        <Card
          title="Track Requests"
          desc="Check your submitted applications status and progress."
          btnText="Track"
          to="/citizen/track"
        />
        <Card
          title="Appointments"
          desc="Book appointment for service verification or support."
          btnText="Book"
          to="/citizen/appointments"
        />
      </Grid>
    </div>
  );
}
