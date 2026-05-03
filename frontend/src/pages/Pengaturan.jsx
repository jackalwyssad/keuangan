import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { authAPI } from "../api/api";
import {
  HiOutlineUser,
  HiOutlineKey,
  HiOutlineCamera,
  HiOutlineCheckCircle,
  HiOutlineXCircle,
  HiOutlineArrowLeft,
  HiOutlineBell,
  HiOutlineCurrencyDollar,
  HiOutlineGlobeAlt,
  HiOutlineCalendar,
  HiOutlinePhone,
} from "react-icons/hi2";

const TABS = [
  { key: "profil", label: "Profil", icon: <HiOutlineUser size={17} /> },
  { key: "password", label: "Password", icon: <HiOutlineKey size={17} /> },
  { key: "preferensi", label: "Preferensi", icon: <HiOutlineBell size={17} /> },
];

export default function Pengaturan() {
  const { user, updateUser, logout } = useAuth();
  const { isDark } = useTheme();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [activeMenu, setActiveMenu] = useState("lainnya");
  const [activeTab, setActiveTab] = useState("profil");
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Profil form
  const [profil, setProfil] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    birth_date: user?.birth_date || "",
  });

  // Password form
  const [passwords, setPasswords] = useState({
    password: "",
    password_confirmation: "",
  });

  // Preferensi form
  const [pref, setPref] = useState({
    currency: user?.currency || "IDR",
    timezone: user?.timezone || "Asia/Jakarta",
    email_notification: user?.email_notification ?? true,
  });

  // Avatar preview
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(user?.avatar_url || null);

  // ─── Theme styles ──────────────────────────────────────────────────────
  const bg = isDark ? "#12131f" : "#f7f7f7";
  const cardBg = isDark ? "#1f2035" : "#ffffff";
  const textPrimary = isDark ? "#e8eaf0" : "#1a1d2e";
  const textSecondary = isDark ? "#9ca3c7" : "#5f6678";
  const inputBg = isDark ? "#252740" : "#f7f8fc";
  const inputBorder = isDark ? "#2e3050" : "#dde2ef";
  const border = isDark ? "#2e3050" : "#e5e7eb";
  const accentGrad = "linear-gradient(135deg, #6c7ae0, #f72d73)";

  const showSuccess = (msg) => {
    setSuccessMsg(msg);
    setErrorMsg("");
    setTimeout(() => setSuccessMsg(""), 4000);
  };

  const showError = (msg) => {
    setErrorMsg(msg);
    setSuccessMsg("");
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
  };

  // ─── Submit profil ────────────────────────────────────────────────────
  const submitProfil = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append("name", profil.name);
      if (profil.phone) fd.append("phone", profil.phone);
      if (profil.birth_date) fd.append("birth_date", profil.birth_date);
      if (avatarFile) fd.append("avatar", avatarFile);

      const res = await authAPI.updateProfile(fd);
      updateUser(res.data.data);
      showSuccess("Profil berhasil diperbarui ✓");
      setAvatarFile(null);
    } catch (err) {
      const data = err?.response?.data;
      if (data?.errors) {
        showError(Object.values(data.errors)[0][0]);
      } else {
        showError(data?.message || "Gagal memperbarui profil.");
      }
    } finally {
      setLoading(false);
    }
  };

  // ─── Submit password ──────────────────────────────────────────────────
  const submitPassword = async (e) => {
    e.preventDefault();
    if (passwords.password !== passwords.password_confirmation) {
      showError("Password dan konfirmasi tidak cocok.");
      return;
    }
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append("password", passwords.password);
      fd.append("password_confirmation", passwords.password_confirmation);

      await authAPI.updateProfile(fd);
      showSuccess("Password berhasil diubah ✓");
      setPasswords({ password: "", password_confirmation: "" });
    } catch (err) {
      const data = err?.response?.data;
      showError(data?.errors?.password?.[0] || data?.message || "Gagal mengubah password.");
    } finally {
      setLoading(false);
    }
  };

  // ─── Submit preferensi ────────────────────────────────────────────────
  const submitPref = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append("currency", pref.currency);
      fd.append("timezone", pref.timezone);
      fd.append("email_notification", pref.email_notification ? "1" : "0");

      const res = await authAPI.updateProfile(fd);
      updateUser(res.data.data);
      showSuccess("Preferensi berhasil disimpan ✓");
    } catch (err) {
      showError(err?.response?.data?.message || "Gagal menyimpan preferensi.");
    } finally {
      setLoading(false);
    }
  };

  const getInitial = (name) => (name ? name.charAt(0).toUpperCase() : "U");

  const styles = {
    page: { height: "100vh", overflow: "hidden", backgroundColor: bg, fontFamily: "'Inter', Arial, sans-serif", transition: "background-color 0.3s" },
    shell: { display: "flex", height: "100vh" },
    main: { flex: 1, overflowY: "auto", backgroundColor: bg },
    content: { padding: "30px 32px 60px" },
    header: { display: "flex", alignItems: "center", gap: "14px", marginBottom: "28px" },
    backBtn: {
      width: "36px", height: "36px", borderRadius: "10px",
      border: `1px solid ${border}`, background: "transparent",
      color: textSecondary, cursor: "pointer",
      display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px",
    },
    pageTitle: { fontSize: "22px", fontWeight: 800, color: textPrimary },
    // Tabs
    tabs: {
      display: "flex", gap: "8px", marginBottom: "28px",
      borderBottom: `1px solid ${border}`, paddingBottom: "0",
    },
    tab: (active) => ({
      display: "flex", alignItems: "center", gap: "7px",
      padding: "10px 18px",
      fontSize: "14px", fontWeight: 600,
      cursor: "pointer", border: "none", background: "transparent",
      borderBottom: active ? "2px solid #6c7ae0" : "2px solid transparent",
      color: active ? (isDark ? "#7b8cff" : "#6c7ae0") : textSecondary,
      marginBottom: "-1px", transition: "all 0.2s",
    }),
    // Card
    card: {
      backgroundColor: cardBg,
      borderRadius: "20px",
      padding: "32px",
      border: `1px solid ${border}`,
      boxShadow: isDark ? "0 4px 20px rgba(0,0,0,0.3)" : "0 4px 20px rgba(0,0,0,0.06)",
      maxWidth: "600px",
    },
    // Avatar
    avatarSection: { display: "flex", alignItems: "center", gap: "20px", marginBottom: "28px" },
    avatarCircle: {
      width: "80px", height: "80px", borderRadius: "50%",
      backgroundColor: "#6c7ae0", color: "#fff",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontWeight: 700, fontSize: "28px", overflow: "hidden",
      border: `3px solid ${isDark ? "#7b8cff" : "#6c7ae0"}`, flexShrink: 0,
    },
    avatarImg: { width: "100%", height: "100%", objectFit: "cover" },
    avatarActions: { display: "flex", flexDirection: "column", gap: "8px" },
    changePhotoBtn: {
      display: "inline-flex", alignItems: "center", gap: "7px",
      padding: "8px 16px", borderRadius: "10px",
      background: isDark ? "#2a2f5a" : "#e3e8ff",
      color: isDark ? "#7b8cff" : "#6c7ae0",
      border: "none", cursor: "pointer", fontSize: "13px", fontWeight: 600,
    },
    photoNote: { fontSize: "12px", color: textSecondary },
    // Form
    formGroup: { marginBottom: "18px" },
    label: {
      display: "flex", alignItems: "center", gap: "6px",
      fontSize: "13px", fontWeight: 600, color: textSecondary, marginBottom: "7px",
    },
    input: {
      width: "100%", padding: "11px 14px", borderRadius: "10px",
      border: `1.5px solid ${inputBorder}`, backgroundColor: inputBg,
      color: textPrimary, fontSize: "14px", outline: "none",
      transition: "border-color 0.2s",
      appearance: "none",
    },
    select: {
      width: "100%", padding: "11px 14px", borderRadius: "10px",
      border: `1.5px solid ${inputBorder}`, backgroundColor: inputBg,
      color: textPrimary, fontSize: "14px", outline: "none", cursor: "pointer",
    },
    saveBtn: {
      padding: "11px 28px", borderRadius: "10px", border: "none",
      background: accentGrad, color: "#fff", fontWeight: 700, fontSize: "14px",
      cursor: loading ? "not-allowed" : "pointer",
      opacity: loading ? 0.8 : 1, transition: "opacity 0.2s",
      marginTop: "4px",
    },
    alert: (type) => ({
      display: "flex", alignItems: "center", gap: "8px",
      padding: "12px 16px", borderRadius: "10px",
      marginBottom: "20px", fontSize: "14px",
      backgroundColor: type === "success"
        ? (isDark ? "#1a3a2a" : "#ecfdf5")
        : (isDark ? "#3a1c2e" : "#fff0f5"),
      color: type === "success"
        ? (isDark ? "#34d399" : "#059669")
        : (isDark ? "#f75c8d" : "#f72d73"),
      border: `1px solid ${type === "success"
        ? (isDark ? "#34d399" : "#a7f3d0")
        : (isDark ? "#f75c8d" : "#f72d73")}`,
    }),
    // Toggle
    toggleRow: {
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "14px 0", borderBottom: `1px solid ${border}`,
    },
    toggleLabel: { fontSize: "14px", fontWeight: 600, color: textPrimary },
    toggleSub: { fontSize: "12px", color: textSecondary, marginTop: "2px" },
    toggleSwitch: (on) => ({
      width: "44px", height: "24px", borderRadius: "12px",
      backgroundColor: on ? "#6c7ae0" : (isDark ? "#3a3d5c" : "#d1d5db"),
      position: "relative", cursor: "pointer", transition: "background 0.3s", border: "none",
      flexShrink: 0,
    }),
    toggleCircle: (on) => ({
      position: "absolute", top: "4px", left: on ? "22px" : "4px",
      width: "16px", height: "16px", borderRadius: "50%",
      backgroundColor: "#fff", transition: "left 0.3s",
    }),
  };

  return (
    <div style={styles.page}>
      <div style={styles.shell}>
        <Sidebar activeMenu={activeMenu} setActiveMenu={setActiveMenu} />
        <div style={styles.main}>
          <Topbar />
          <div style={styles.content}>
            {/* HEADER */}
            <div style={styles.header}>
              <button style={styles.backBtn} onClick={() => navigate(-1)}>
                <HiOutlineArrowLeft />
              </button>
              <h1 style={styles.pageTitle}>Pengaturan Akun</h1>
            </div>

            {/* TABS */}
            <div style={styles.tabs}>
              {TABS.map((t) => (
                <button
                  key={t.key}
                  style={styles.tab(activeTab === t.key)}
                  onClick={() => { setActiveTab(t.key); setSuccessMsg(""); setErrorMsg(""); }}
                >
                  {t.icon} {t.label}
                </button>
              ))}
            </div>

            {/* ALERTS */}
            {successMsg && (
              <div style={styles.alert("success")}>
                <HiOutlineCheckCircle size={18} /> {successMsg}
              </div>
            )}
            {errorMsg && (
              <div style={styles.alert("error")}>
                <HiOutlineXCircle size={18} /> {errorMsg}
              </div>
            )}

            {/* ── TAB: PROFIL ─────────────────────────────────────── */}
            {activeTab === "profil" && (
              <div style={styles.card}>
                {/* Avatar */}
                <div style={styles.avatarSection}>
                  <div style={styles.avatarCircle}>
                    {avatarPreview ? (
                      <img src={avatarPreview} alt="avatar" style={styles.avatarImg} />
                    ) : (
                      getInitial(user?.name)
                    )}
                  </div>
                  <div style={styles.avatarActions}>
                    <button style={styles.changePhotoBtn} onClick={() => fileInputRef.current?.click()}>
                      <HiOutlineCamera size={15} /> Ganti Foto
                    </button>
                    <span style={styles.photoNote}>JPG, PNG, atau WebP · Maks. 1MB</span>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      style={{ display: "none" }}
                      onChange={handleAvatarChange}
                    />
                  </div>
                </div>

                <form onSubmit={submitProfil}>
                  <div style={styles.formGroup}>
                    <label style={styles.label}><HiOutlineUser size={14} /> Nama Lengkap</label>
                    <input
                      type="text"
                      style={styles.input}
                      value={profil.name}
                      onChange={(e) => setProfil((p) => ({ ...p, name: e.target.value }))}
                      placeholder="Nama lengkap"
                      required
                    />
                  </div>
                  <div style={styles.formGroup}>
                    <label style={styles.label}><HiOutlinePhone size={14} /> Nomor Telepon</label>
                    <input
                      type="tel"
                      style={styles.input}
                      value={profil.phone}
                      onChange={(e) => setProfil((p) => ({ ...p, phone: e.target.value }))}
                      placeholder="+62 xxx xxxx xxxx"
                    />
                  </div>
                  <div style={styles.formGroup}>
                    <label style={styles.label}><HiOutlineCalendar size={14} /> Tanggal Lahir</label>
                    <input
                      type="date"
                      style={styles.input}
                      value={profil.birth_date}
                      onChange={(e) => setProfil((p) => ({ ...p, birth_date: e.target.value }))}
                    />
                  </div>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Email</label>
                    <input
                      type="email"
                      style={{ ...styles.input, opacity: 0.6, cursor: "not-allowed" }}
                      value={user?.email || ""}
                      readOnly
                    />
                    <span style={{ fontSize: "11px", color: textSecondary }}>Email tidak dapat diubah</span>
                  </div>
                  <button type="submit" style={styles.saveBtn} disabled={loading}>
                    {loading ? "Menyimpan..." : "Simpan Perubahan"}
                  </button>
                </form>
              </div>
            )}

            {/* ── TAB: PASSWORD ────────────────────────────────────── */}
            {activeTab === "password" && (
              <div style={styles.card}>
                <form onSubmit={submitPassword}>
                  <div style={styles.formGroup}>
                    <label style={styles.label}><HiOutlineKey size={14} /> Password Baru</label>
                    <input
                      type="password"
                      style={styles.input}
                      value={passwords.password}
                      onChange={(e) => setPasswords((p) => ({ ...p, password: e.target.value }))}
                      placeholder="Min. 8 karakter"
                      required
                      minLength={8}
                    />
                  </div>
                  <div style={styles.formGroup}>
                    <label style={styles.label}><HiOutlineKey size={14} /> Konfirmasi Password Baru</label>
                    <input
                      type="password"
                      style={styles.input}
                      value={passwords.password_confirmation}
                      onChange={(e) => setPasswords((p) => ({ ...p, password_confirmation: e.target.value }))}
                      placeholder="Ulangi password baru"
                      required
                    />
                  </div>
                  <button type="submit" style={styles.saveBtn} disabled={loading}>
                    {loading ? "Mengubah..." : "Ubah Password"}
                  </button>
                </form>
              </div>
            )}

            {/* ── TAB: PREFERENSI ──────────────────────────────────── */}
            {activeTab === "preferensi" && (
              <div style={styles.card}>
                <form onSubmit={submitPref}>
                  <div style={styles.formGroup}>
                    <label style={styles.label}><HiOutlineCurrencyDollar size={14} /> Mata Uang</label>
                    <select
                      style={styles.select}
                      value={pref.currency}
                      onChange={(e) => setPref((p) => ({ ...p, currency: e.target.value }))}
                    >
                      <option value="IDR">IDR — Rupiah Indonesia</option>
                      <option value="USD">USD — US Dollar</option>
                      <option value="EUR">EUR — Euro</option>
                      <option value="SGD">SGD — Singapore Dollar</option>
                      <option value="MYR">MYR — Malaysian Ringgit</option>
                    </select>
                  </div>

                  <div style={styles.formGroup}>
                    <label style={styles.label}><HiOutlineGlobeAlt size={14} /> Zona Waktu</label>
                    <select
                      style={styles.select}
                      value={pref.timezone}
                      onChange={(e) => setPref((p) => ({ ...p, timezone: e.target.value }))}
                    >
                      <option value="Asia/Jakarta">WIB — Jakarta (UTC+7)</option>
                      <option value="Asia/Makassar">WITA — Makassar (UTC+8)</option>
                      <option value="Asia/Jayapura">WIT — Jayapura (UTC+9)</option>
                      <option value="Asia/Singapore">SGT — Singapore (UTC+8)</option>
                      <option value="UTC">UTC</option>
                    </select>
                  </div>

                  {/* Notification toggle */}
                  <div style={styles.toggleRow}>
                    <div>
                      <div style={styles.toggleLabel}>Notifikasi Email</div>
                      <div style={styles.toggleSub}>Terima laporan keuangan mingguan via email</div>
                    </div>
                    <button
                      type="button"
                      style={styles.toggleSwitch(pref.email_notification)}
                      onClick={() => setPref((p) => ({ ...p, email_notification: !p.email_notification }))}
                    >
                      <div style={styles.toggleCircle(pref.email_notification)} />
                    </button>
                  </div>

                  <br />
                  <button type="submit" style={styles.saveBtn} disabled={loading}>
                    {loading ? "Menyimpan..." : "Simpan Preferensi"}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
