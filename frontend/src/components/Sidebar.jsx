import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import {
  HiHome,
  HiOutlineHome,
  HiOutlineChartPie,
  HiChartPie,
  HiOutlineSquares2X2,
  HiSquares2X2,
  HiOutlineClock,
  HiClock,
  HiOutlineArrowRightOnRectangle,
} from "react-icons/hi2";

function Sidebar({ activeMenu, setActiveMenu }) {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { isDark } = useTheme();

  const menuItems = [
    {
      key: "home",
      label: "Home",
      path: "/dashboard",
      icon: <HiOutlineHome />,
      activeIcon: <HiHome />,
      accent: "#f72d73",
    },
    {
      key: "analisis",
      label: "Analisis",
      path: "/analisis",
      icon: <HiOutlineChartPie />,
      activeIcon: <HiChartPie />,
      accent: "#f72d73",
    },
    {
      key: "lainnya",
      label: "Lainnya",
      path: "/lainnya",
      icon: <HiOutlineSquares2X2 />,
      activeIcon: <HiSquares2X2 />,
      accent: "#f72d73",
    },
    {
      key: "riwayat",
      label: "Riwayat",
      path: "/riwayat",
      icon: <HiOutlineClock />,
      activeIcon: <HiClock />,
      accent: "#f72d73",
    },
  ];

  const handleMenuClick = (item) => {
    if (setActiveMenu) setActiveMenu(item.key);
    navigate(item.path);
  };

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  // ── Dark mode colours ──────────────────────────────────────────────────
  const sidebarBg       = isDark ? "#111222" : "#f3f3f4";
  const borderColor     = isDark ? "#2e3050" : "#dddddd";
  const menuTextInactive = isDark ? "#9ca3c7" : "#1f2b3d";
  const menuIconInactive = isDark ? "#9ca3c7" : "#434c5e";
  const menuActiveBg    = isDark ? "#1f2035" : "#ffffff";
  const menuActiveShadow = isDark
    ? "0 8px 24px rgba(0,0,0,0.35)"
    : "0 8px 24px rgba(47,43,123,0.08)";
  const logoutTextColor = isDark ? "#9ca3c7" : "#2f2b7b";

  const styles = {
    sidebar: {
      width: "250px",
      height: "100vh",
      backgroundColor: sidebarBg,
      borderRight: `1px solid ${borderColor}`,
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      flexShrink: 0,
      overflow: "hidden",
      transition: "background-color 0.3s, border-color 0.3s",
    },
    logoArea: {
      padding: "28px 14px 22px",
      borderBottom: `1px solid ${borderColor}`,
      display: "flex",
      justifyContent: "center",
    },
    logo: {
      width: "220px",
      display: "block",
    },
    menuArea: {
      padding: "22px 18px",
    },
    menuButton: (active, accent) => ({
      width: "100%",
      border: "none",
      background: active ? menuActiveBg : "transparent",
      borderRadius: "18px",
      display: "flex",
      alignItems: "center",
      gap: "16px",
      padding: "14px 16px",
      marginBottom: "10px",
      cursor: "pointer",
      boxShadow: active ? menuActiveShadow : "none",
      color: active ? accent : menuIconInactive,
      transition: "background 0.2s, box-shadow 0.2s",
    }),
    menuIconWrap: (active, accent) => ({
      width: "42px",
      height: "42px",
      borderRadius: "13px",
      background: active ? accent : "transparent",
      color: active ? "#fff" : menuIconInactive,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "22px",
      flexShrink: 0,
      transition: "background 0.2s, color 0.2s",
    }),
    menuText: (active, accent) => ({
      fontSize: "18px",
      fontWeight: 800,
      color: active ? accent : menuTextInactive,
      textAlign: "left",
      transition: "color 0.2s",
    }),
    logoutArea: {
      borderTop: `1px solid ${borderColor}`,
      padding: "18px",
    },
    logoutButton: {
      width: "100%",
      border: "none",
      backgroundColor: "transparent",
      display: "flex",
      alignItems: "center",
      gap: "14px",
      padding: "10px 12px",
      cursor: "pointer",
    },
    logoutCircle: {
      width: "44px",
      height: "44px",
      borderRadius: "50%",
      backgroundColor: "#f42d73",
      color: "#fff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "20px",
      flexShrink: 0,
      boxShadow: "0 8px 18px rgba(244,45,115,0.28)",
    },
    logoutText: {
      color: logoutTextColor,
      fontSize: "17px",
      fontWeight: 800,
      transition: "color 0.3s",
    },
  };

  return (
    <aside style={styles.sidebar}>
      <div>
        <div style={styles.logoArea}>
          <img src={logo} alt="Spendly Logo" style={styles.logo} />
        </div>

        <div style={styles.menuArea}>
          {menuItems.map((item) => {
            const isActive = activeMenu === item.key;

            return (
              <button
                key={item.key}
                type="button"
                style={styles.menuButton(isActive, item.accent)}
                onClick={() => handleMenuClick(item)}
              >
                <div style={styles.menuIconWrap(isActive, item.accent)}>
                  {isActive ? item.activeIcon : item.icon}
                </div>
                <span style={styles.menuText(isActive, item.accent)}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div style={styles.logoutArea}>
        <button type="button" style={styles.logoutButton} onClick={handleLogout}>
          <div style={styles.logoutCircle}>
            <HiOutlineArrowRightOnRectangle />
          </div>
          <span style={styles.logoutText}>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;