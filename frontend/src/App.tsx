import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./login";
import Signup from "./signup";

import DashboardLayout from "./DashboardLayout";
import NonprofitHome from "./NonprofitHome";

import CitizenDashboard from "./CitizenDashboard";
import EmployeeDashboard from "./EmployeeDashboard";
import OrgAdminDashboard from "./OrgAdminDashboard";
import SuperAdminDashboard from "./SuperAdminDashboard";

// Citizen subpages
import CitizenSearchSchemes from "./citizen/CitizenSearchSchemes";
import CitizenApplyScheme from "./citizen/CitizenApplyScheme";
import CitizenTrackRequests from "./citizen/CitizenTrackRequests";
import CitizenAppointments from "./citizen/CitizenAppointments";

// Employee subpages
import EmployeeAssignedTasks from "./employee/employeeAssignedTasks";
import EmployeeApproveRequests from "./employee/EmployeeApproveRequests";
import EmployeeUpdateStatus from "./employee/EmployeeUpdateStatus";
import EmployeeReports from "./employee/EmployeeReports";

// Org Admin subpages
import OrgManageServices from "./orgadmin/OrgManageServices";
import OrgStaffManagement from "./orgadmin/OrgStaffManagement";
import OrgSubmissions from "./orgadmin/OrgSubmissions";
import OrgAnalytics from "./orgadmin/OrgAnalytics";

// Super Admin subpages
import AdminOrganizations from "./superadmin/AdminOrganizations";
import AdminUserAccess from "./superadmin/AdminUserAccess";
import AdminSystemHealth from "./superadmin/AdminSystemHealth";
import AdminAuditLogs from "./superadmin/AdminAuditLogs";
import AdminReports from "./superadmin/AdminReports";

export default function App() {
  return (
    <Routes>
      {/* AUTH */}
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* PORTAL HOME + DASHBOARDS WITH LAYOUT */}
      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<NonprofitHome />} />

        {/* MAIN DASHBOARDS */}
        <Route path="/citizen" element={<CitizenDashboard />} />
        <Route path="/employee" element={<EmployeeDashboard />} />
        <Route path="/org-admin" element={<OrgAdminDashboard />} />
        <Route path="/super-admin" element={<SuperAdminDashboard />} />

        {/* CITIZEN SUB PAGES */}
        <Route path="/citizen/search" element={<CitizenSearchSchemes />} />
        <Route path="/citizen/apply" element={<CitizenApplyScheme />} />
        <Route path="/citizen/track" element={<CitizenTrackRequests />} />
        <Route path="/citizen/appointments" element={<CitizenAppointments />} />

        {/* EMPLOYEE SUB PAGES */}
        <Route path="/employee/tasks" element={<EmployeeAssignedTasks />} />
        <Route path="/employee/approve" element={<EmployeeApproveRequests />} />
        <Route path="/employee/status" element={<EmployeeUpdateStatus />} />
        <Route path="/employee/reports" element={<EmployeeReports />} />

        {/* ORG ADMIN SUB PAGES */}
        <Route path="/org-admin/services" element={<OrgManageServices />} />
        <Route path="/org-admin/staff" element={<OrgStaffManagement />} />
        <Route path="/org-admin/submissions" element={<OrgSubmissions />} />
        <Route path="/org-admin/analytics" element={<OrgAnalytics />} />

        {/* SUPER ADMIN SUB PAGES */}
        <Route path="/super-admin/orgs" element={<AdminOrganizations />} />
        <Route path="/super-admin/users" element={<AdminUserAccess />} />
        <Route path="/super-admin/health" element={<AdminSystemHealth />} />
        <Route path="/super-admin/audit" element={<AdminAuditLogs />} />
        <Route path="/super-admin/reports" element={<AdminReports />} />
      </Route>

      {/* fallback */}
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}
