import SideNav from "../components/SideNav";
import TopBar from "../components/TopBar";

const AdminLayout = ({ children }) => {
  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "Inter" }}>
      <SideNav />
      <div style={{ flex: 1, background: "#F8FAFC" }}>
        <TopBar />
        <div style={{ padding: 24 }}>{children}</div>
      </div>
    </div>
  );
};

export default AdminLayout;
