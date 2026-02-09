const cardStyle = {
  background: "#FFFFFF",
  borderRadius: 12,
  padding: 16,
  border: "1px solid #E5E7EB",
};

const Dashboard = () => {
  return (
    <div>
      <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(4, 1fr)" }}>
        <div style={cardStyle}>Daily Enrollments</div>
        <div style={cardStyle}>Active Users</div>
        <div style={cardStyle}>Watch-time</div>
        <div style={cardStyle}>Conversion</div>
      </div>
      <div style={{ marginTop: 20, ...cardStyle, height: 240 }}>
        Conversion Funnel (placeholder)
      </div>
    </div>
  );
};

export default Dashboard;
