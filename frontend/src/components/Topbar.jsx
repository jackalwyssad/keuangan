import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  HiOutlineBell,
  HiOutlinePlus,
  HiOutlineSun,
  HiOutlineMoon,
  HiOutlineUser,
  HiOutlineCog6Tooth,
  HiOutlineArrowRightOnRectangle,
  HiOutlineChevronDown,
} from "react-icons/hi2";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

function Topbar({ onOpenTransactionModal }) {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const getInitial = (name) => {
    if (!name) return "?";
    return name.charAt(0).toUpperCase();
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    setDropdownOpen(false);
    await logout();
    navigate("/login");
  };

  const topbarBg = isDark ? "#1a1b2e" : "#ffffff";
  const borderColor = isDark ? "#2e3050" : "#f0f2f8";
  const iconBtnBg = isDark ? "#252740" : "#f0f4ff";
  const iconBtnColor = isDark ? "#7b8cff" : "#6577db";
  const bellBg = isDark ? "#1e3040" : "#dff4f8";
  const bellColor = isDark ? "#4db5cf" : "#4db5cf";
  const textPrimary = isDark ? "#e8eaf0" : "#1a1d2e";
  const textSecondary = isDark ? "#9ca3c7" : "#5f6678";
  const dropdownBg = isDark ? "#1f2035" : "#ffffff";
  const dropdownBorder = isDark ? "#2e3050" : "#e5e7eb";
  const hoverBg = isDark ? "#252740" : "#f7f8fc";

  const styles = {
    topbar: {
      height: "60px",
      backgroundColor: topbarBg,
      display: "flex",
      justifyContent: "flex-end",
      alignItems: "center",
      gap: "12px",
      padding: "0 24px",
      position: "sticky",
      top: 0,
      zIndex: 20,
      borderBottom: `1px solid ${borderColor}`,
      transition: "background-color 0.3s, border-color 0.3s",
    },
    iconButton: (bg, color) => ({
      width: "40px",
      height: "40px",
      borderRadius: "11px",
      backgroundColor: bg,
      color: color,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "20px",
      cursor: "pointer",
      border: "none",
      transition: "all 0.2s",
      flexShrink: 0,
    }),
    profileWrapper: {
      position: "relative",
      display: "flex",
      alignItems: "center",
      gap: "7px",
      cursor: "pointer",
      padding: "4px 8px",
      borderRadius: "12px",
      transition: "background 0.2s",
    },
    profileAvatar: {
      width: "36px",
      height: "36px",
      borderRadius: "50%",
      backgroundColor: "#6c7ae0",
      color: "#fff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontWeight: 700,
      fontSize: "14px",
      overflow: "hidden",
      flexShrink: 0,
      border: `2px solid ${isDark ? "#7b8cff" : "#6c7ae0"}`,
    },
    profileImg: { width: "100%", height: "100%", objectFit: "cover" },
    profileName: {
      fontSize: "13px",
      fontWeight: 600,
      color: textPrimary,
      maxWidth: "90px",
      overflow: "hidden",
      whiteSpace: "nowrap",
      textOverflow: "ellipsis",
    },
    chevron: {
      color: textSecondary,
      fontSize: "14px",
      transition: "transform 0.2s",
      transform: dropdownOpen ? "rotate(180deg)" : "rotate(0deg)",
    },
    // Dropdown
    dropdown: {
      position: "absolute",
      top: "calc(100% + 10px)",
      right: 0,
      backgroundColor: dropdownBg,
      border: `1px solid ${dropdownBorder}`,
      borderRadius: "16px",
      boxShadow: isDark
        ? "0 10px 40px rgba(0,0,0,0.5)"
        : "0 10px 40px rgba(0,0,0,0.12)",
      minWidth: "210px",
      zIndex: 100,
      overflow: "hidden",
      animation: "dropIn 0.18s ease",
    },
    dropHeader: {
      padding: "14px 16px",
      borderBottom: `1px solid ${dropdownBorder}`,
    },
    dropName: {
      fontSize: "14px",
      fontWeight: 700,
      color: textPrimary,
      marginBottom: "2px",
    },
    dropEmail: {
      fontSize: "12px",
      color: textSecondary,
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
    },
    dropBody: { padding: "8px" },
    dropItem: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      padding: "9px 12px",
      borderRadius: "10px",
      fontSize: "14px",
      color: textPrimary,
      cursor: "pointer",
      transition: "background 0.15s",
      border: "none",
      backgroundColor: "transparent",
      width: "100%",
      textAlign: "left",
    },
    dropDivider: {
      height: "1px",
      backgroundColor: dropdownBorder,
      margin: "6px 0",
    },
    dropLogout: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      padding: "9px 12px",
      borderRadius: "10px",
      fontSize: "14px",
      color: isDark ? "#f75c8d" : "#f72d73",
      cursor: "pointer",
      transition: "background 0.15s",
      border: "none",
      backgroundColor: "transparent",
      width: "100%",
      textAlign: "left",
    },
    toggleRow: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      padding: "9px 12px",
      borderRadius: "10px",
      fontSize: "14px",
      color: textPrimary,
      cursor: "pointer",
      justifyContent: "space-between",
    },
    toggleSwitch: {
      width: "36px",
      height: "20px",
      borderRadius: "10px",
      backgroundColor: isDark ? "#6c7ae0" : "#d1d5db",
      position: "relative",
      transition: "background 0.3s",
      flexShrink: 0,
    },
    toggleCircle: {
      position: "absolute",
      top: "3px",
      left: isDark ? "19px" : "3px",
      width: "14px",
      height: "14px",
      borderRadius: "50%",
      backgroundColor: "#fff",
      transition: "left 0.3s",
    },
  };

  return (
    <>
      <style>{`
        @keyframes dropIn {
          from { opacity: 0; transform: translateY(-6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .drop-item:hover { background: ${hoverBg} !important; }
        .drop-logout:hover { background: ${isDark ? "#3a1c2e" : "#fff0f5"} !important; }
      `}</style>

      <div style={styles.topbar}>
        {/* Add Transaction */}
        <button
          type="button"
          style={styles.iconButton(iconBtnBg, iconBtnColor)}
          onClick={onOpenTransactionModal}
          title="Tambah transaksi"
        >
          <HiOutlinePlus />
        </button>

        {/* Bell */}
        <button type="button" style={styles.iconButton(bellBg, bellColor)} title="Notifikasi">
          <HiOutlineBell />
        </button>

        {/* Dark Mode toggle shortcut */}
        <button
          type="button"
          style={styles.iconButton(isDark ? "#252740" : "#f0f0ff", isDark ? "#f7c948" : "#6c7ae0")}
          onClick={toggleTheme}
          title={isDark ? "Light Mode" : "Dark Mode"}
        >
          {isDark ? <HiOutlineSun /> : <HiOutlineMoon />}
        </button>

        {/* Profile + Dropdown */}
        <div
          ref={dropdownRef}
          style={styles.profileWrapper}
          onClick={() => setDropdownOpen((o) => !o)}
        >
          <div style={styles.profileAvatar}>
            {user?.avatar_url ? (
              <img src={user.avatar_url} alt="avatar" style={styles.profileImg} />
            ) : (
              getInitial(user?.name || "U")
            )}
          </div>
          <span style={styles.profileName}>{user?.name || "User"}</span>
          <span style={styles.chevron}><HiOutlineChevronDown size={14} /></span>

          {/* DROPDOWN MENU */}
          {dropdownOpen && (
            <div style={styles.dropdown}>
              <div style={styles.dropHeader}>
                <div style={styles.dropName}>{user?.name || "User"}</div>
                <div style={styles.dropEmail}>{user?.email || ""}</div>
              </div>

              <div style={styles.dropBody}>
                <button
                  className="drop-item"
                  style={styles.dropItem}
                  onClick={() => { setDropdownOpen(false); navigate("/pengaturan"); }}
                >
                  <HiOutlineUser size={16} />
                  Profil & Pengaturan
                </button>

                <button
                  className="drop-item"
                  style={styles.dropItem}
                  onClick={() => { setDropdownOpen(false); navigate("/pengaturan"); }}
                >
                  <HiOutlineCog6Tooth size={16} />
                  Pengaturan Akun
                </button>

                {/* Dark mode toggle inside dropdown */}
                <div style={styles.toggleRow} onClick={toggleTheme}>
                  <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    {isDark ? <HiOutlineSun size={16} /> : <HiOutlineMoon size={16} />}
                    {isDark ? "Light Mode" : "Dark Mode"}
                  </span>
                  <div style={styles.toggleSwitch}>
                    <div style={styles.toggleCircle} />
                  </div>
                </div>

                <div style={styles.dropDivider} />

                <button
                  className="drop-logout"
                  style={styles.dropLogout}
                  onClick={handleLogout}
                >
                  <HiOutlineArrowRightOnRectangle size={16} />
                  Keluar
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Topbar;