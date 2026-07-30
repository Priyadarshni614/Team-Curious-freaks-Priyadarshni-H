import StatCard from "../cards/StatCard";

function StatsCards() {
  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        marginTop: "20px",
        flexWrap: "wrap",
      }}
    >
      <StatCard title="Total" value="0" />

      <StatCard title="Pending" value="0" />

      <StatCard title="In Progress" value="0" />

      <StatCard title="Resolved" value="0" />
    </div>
  );
}

export default StatsCards;