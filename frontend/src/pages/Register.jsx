import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import bg from "../assets/background1.png";
import { HiOutlineSun, HiOutlineMoon } from "react-icons/hi2";

function Register() {
  const { register } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", password: "", password_confirmation: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const cardBg = isDark ? "#1f2035" : "#ffffff";
  const textPrimary = isDark ? "#e8eaf0" : "#1a1d2e";
  const textSecondary = isDark ? "#9ca3c7" : "#5f6678";
  const inputBg = isDark ? "#252740" : "#f7f8fc";
  const inputBorder = isDark ? "#2e3050" : "#dde2ef";

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.password_confirmation) {
      setError("Password dan konfirmasi password tidak sama.");
      return;
    }
    setLoading(true);
    try {
      await register(form.name, form.email, form.password, form.password_confirmation);
      navigate("/dashboard");
    } catch (err) {
      const data = err?.response?.data;
      if (data?.errors) {
        const firstError = Object.values(data.errors)[0];
        setError(Array.isArray(firstError) ? firstError[0] : firstError);
      } else {
        setError(data?.message || "Gagal mendaftar. Coba lagi.");
      }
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
      marginBottom: "24px",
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
      marginBottom: "14px",
      transition: "border-color 0.2s",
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
      marginBottom: "14px",
    },
    footer: { textAlign: "center", fontSize: "14px", color: textSecondary },
    footerLink: { color: isDark ? "#7b8cff" : "#6c7ae0", fontWeight: 600, textDecoration: "none" },
  };

  return (
    <div style={styles.page}>
      <div style={styles.overlay} />
      <div style={styles.card}>
        <button style={styles.themeToggle} onClick={toggleTheme}>
          {isDark ? <HiOutlineSun /> : <HiOutlineMoon />}
        </button>

        <h2 style={styles.title}>Buat Akun Baru ✨</h2>
        <p style={styles.subtitle}>Bergabung dengan Spendly sekarang</p>

        {error && <div style={styles.error}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <label style={styles.label}>Nama Lengkap</label>
          <input
            type="text"
            name="name"
            style={styles.input}
            placeholder="Nama Anda"
            value={form.name}
            onChange={handleChange}
            required
            autoFocus
          />

          <label style={styles.label}>Email</label>
          <input
            type="email"
            name="email"
            style={styles.input}
            placeholder="email@contoh.com"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label style={styles.label}>Password</label>
          <input
            type="password"
            name="password"
            style={styles.input}
            placeholder="Min. 8 karakter"
            value={form.password}
            onChange={handleChange}
            required
          />

          <label style={styles.label}>Konfirmasi Password</label>
          <input
            type="password"
            name="password_confirmation"
            style={styles.input}
            placeholder="Ulangi password"
            value={form.password_confirmation}
            onChange={handleChange}
            required
          />

          <button type="submit" style={styles.btn} disabled={loading}>
            {loading ? "Mendaftarkan..." : "Daftar Sekarang"}
          </button>
        </form>

        <p style={styles.footer}>
          Sudah punya akun?{" "}
          <Link to="/login" style={styles.footerLink}>Masuk</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;