const TopBar = () => {
  return (
    <div
      style={{
        height: 64,
        background: "#FFFFFF",
        borderBottom: "1px solid #E5E7EB",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 20px",
      }}
    >
      <div style={{ fontWeight: 600 }}>Dashboard</div>
      <div style={{ color: "#4B5563" }}>admin@mitra.in</div>
    </div>
  );
};

export default TopBar;
