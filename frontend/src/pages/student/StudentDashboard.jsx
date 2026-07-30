import DashboardHeader from "../../components/dashboard/DashboardHeader";
import StatsCards from "../../components/dashboard/StatsCards";
import QuickActions from "../../components/dashboard/QuickActions";

function StudentDashboard() {
  return (
    <div
      style={{
        padding: "40px",
      }}
    >
      <DashboardHeader />

      <StatsCards />

      <QuickActions />
    </div>
  );
}

export default StudentDashboard;