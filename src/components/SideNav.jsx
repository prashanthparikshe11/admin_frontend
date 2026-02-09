const items = [
  "Dashboard",
  "Products",
  "Content",
  "Live",
  "Tests",
  "Coupons",
  "Users",
  "Reports",
  "Settings",
];

const SideNav = () => {
  return (
    <aside
      style={{
        width: 240,
        background: "#0E7B74",
        color: "#fff",
        padding: 20,
      }}
    >
      <div style={{ fontWeight: 700, fontSize: 20, marginBottom: 20 }}>
        MITRA Admin
      </div>
      <div>
        {items.map((item) => (
          <div
            key={item}
            style={{
              padding: "10px 12px",
              borderRadius: 8,
              marginBottom: 6,
              background: item === "Dashboard" ? "#0A5F59" : "transparent",
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </aside>
  );
};

export default SideNav;
