import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import bg from "../assets/background1.png";
import { HiOutlineSun, HiOutlineMoon } from "react-icons/hi2";

function Login() {
  const { login } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const cardBg = isDark ? "#1f2035" : "#ffffff";
  const textPrimary = isDark ? "#e8eaf0" : "#1a1d2e";
  const textSecondary = isDark ? "#9ca3c7" : "#5f6678";
  const inputBg = isDark ? "#252740" : "#f7f8fc";
  const inputBorder = isDark ? "#2e3050" : "#dde2ef";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      navigate("/dashboard");
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        "Email atau password salah.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    page: {
      minHeight: "100vh",
      backgroundImage: `url(${bg})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontFamily: "'Inter', Arial, sans-serif",
    },
    overlay: {
      position: "fixed",
      inset: 0,
      backgroundColor: isDark ? "rgba(0,0,0,0.65)" : "rgba(0,0,0,0.25)",
      transition: "background-color 0.3s",
    },
    card: {
      position: "relative",
      zIndex: 2,
      width: "370px",
      backgroundColor: cardBg,
      borderRadius: "20px",
      padding: "36px 32px",
      boxShadow: isDark
        ? "0 20px 60px rgba(0,0,0,0.5)"
        : "0 20px 60px rgba(0,0,0,0.15)",
    },
    themeToggle: {
      position: "absolute",
      top: "16px",
      right: "16px",
      background: "transparent",
      border: "none",
      color: textSecondary,
      cursor: "pointer",
      fontSize: "20px",
      padding: "4px",
    },
    title: {
      fontSize: "24px",
      fontWeight: 800,
      color: textPrimary,
      marginBottom: "6px",
      textAlign: "center",
    },
    subtitle: {
      fontSize: "14px",
      color: textSecondary,
      textAlign: "center",
      marginBottom: "28px",
    },
    label: { fontSize: "13px", fontWeight: 600, color: textSecondary, marginBottom: "6px", display: "block" },
    input: {
      width: "100%",
      padding: "11px 14px",
      borderRadius: "10px",
      border: `1.5px solid ${inputBorder}`,
      backgroundColor: inputBg,
      color: textPrimary,
      fontSize: "14px",
      outline: "none",
      marginBottom: "16px",
      transition: "border-color 0.2s",
    },
    forgotLink: {
      fontSize: "13px",
      color: isDark ? "#7b8cff" : "#6c7ae0",
      textDecoration: "none",
      display: "block",
      textAlign: "right",
      marginTop: "-10px",
      marginBottom: "20px",
    },
    btn: {
      width: "100%",
      padding: "12px",
      borderRadius: "10px",
      border: "none",
      background: "linear-gradient(135deg, #6c7ae0, #f72d73)",
      color: "#fff",
      fontWeight: 700,
      fontSize: "15px",
      cursor: loading ? "not-allowed" : "pointer",
      opacity: loading ? 0.8 : 1,
      marginBottom: "16px",
      transition: "opacity 0.2s",
    },
    error: {
      backgroundColor: isDark ? "#3a1c2e" : "#fff0f5",
      border: `1px solid ${isDark ? "#f75c8d" : "#f72d73"}`,
      color: isDark ? "#f75c8d" : "#f72d73",
      borderRadius: "8px",
      padding: "10px 14px",
      fontSize: "13px",
      marginBottom: "16px",
    },
    footer: {
      textAlign: "center",
      fontSize: "14px",
      color: textSecondary,
    },
    footerLink: {
      color: isDark ? "#7b8cff" : "#6c7ae0",
      fontWeight: 600,
      textDecoration: "none",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.overlay} />
      <div style={styles.card}>
        <button style={styles.themeToggle} onClick={toggleTheme}>
          {isDark ? <HiOutlineSun /> : <HiOutlineMoon />}
        </button>

        <h2 style={styles.title}>Selamat Datang 👋</h2>
        <p style={styles.subtitle}>Masuk ke akun Spendly Anda</p>

        {error && <div style={styles.error}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <label style={styles.label}>Email</label>
          <input
            type="email"
            style={styles.input}
            placeholder="email@contoh.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoFocus
          />

          <label style={styles.label}>Password</label>
          <input
            type="password"
            style={styles.input}
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <Link to="/reset" style={styles.forgotLink}>Lupa password?</Link>

          <button type="submit" style={styles.btn} disabled={loading}>
            {loading ? "Memuat..." : "Masuk"}
          </button>
        </form>

        <p style={styles.footer}>
          Belum punya akun?{" "}
          <Link to="/register" style={styles.footerLink}>Daftar sekarang</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;