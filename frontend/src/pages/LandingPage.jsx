import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import logo from "../assets/logo.png";
import {
  HiOutlineChartPie,
  HiOutlineWallet,
  HiOutlineCalendarDays,
  HiOutlineArrowRight,
  HiOutlineSun,
  HiOutlineMoon,
  HiOutlineShieldCheck,
  HiOutlineDevicePhoneMobile,
  HiOutlineBolt,
} from "react-icons/hi2";

const features = [
  {
    icon: <HiOutlineChartPie size={28} />,
    title: "Analisis Cerdas",
    desc: "Visualisasi pengeluaran & pemasukan dalam grafik interaktif yang mudah dipahami.",
    color: "#6c7ae0",
    bg: "#e3e8ff",
  },
  {
    icon: <HiOutlineCalendarDays size={28} />,
    title: "Jadwal Keuangan",
    desc: "Atur jadwal tagihan dan pengingat otomatis agar tidak ada yang terlewat.",
    color: "#22b693",
    bg: "#dff4f8",
  },
  {
    icon: <HiOutlineWallet size={28} />,
    title: "Target Tabungan",
    desc: "Buat target tabungan personal dan pantau progres setiap harinya.",
    color: "#f72d73",
    bg: "#ffe0eb",
  },
];

const steps = [
  { icon: <HiOutlineShieldCheck size={22} />, text: "Buat akun gratis dalam 30 detik" },
  { icon: <HiOutlineDevicePhoneMobile size={22} />, text: "Catat transaksi harian dengan mudah" },
  { icon: <HiOutlineBolt size={22} />, text: "Lihat laporan & pantau keuanganmu" },
];

export default function LandingPage() {
  const { isDark, toggleTheme } = useTheme();
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();

  // If already logged in, redirect to dashboard
  useEffect(() => {
    if (!isLoading && user) navigate("/dashboard");
  }, [user, isLoading, navigate]);

  const bg = isDark ? "#12131f" : "#f7f7f7";
  const cardBg = isDark ? "#1f2035" : "#ffffff";
  const textPrimary = isDark ? "#e8eaf0" : "#1a1d2e";
  const textSecondary = isDark ? "#9ca3c7" : "#5f6678";
  const border = isDark ? "#2e3050" : "#e5e7eb";
  const accentGrad = "linear-gradient(135deg, #6c7ae0, #f72d73)";

  const styles = {
    page: {
      minHeight: "100vh",
      backgroundColor: bg,
      color: textPrimary,
      fontFamily: "'Inter', 'Arial', sans-serif",
      transition: "all 0.3s ease",
    },
    nav: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "20px 40px",
      position: "sticky",
      top: 0,
      zIndex: 100,
      backgroundColor: isDark ? "rgba(18,19,31,0.92)" : "rgba(255,255,255,0.92)",
      backdropFilter: "blur(12px)",
      borderBottom: `1px solid ${border}`,
    },
    logo: { display: "flex", alignItems: "center", gap: "10px" },
    logoImg: { height: "36px", objectFit: "contain" },
    logoText: {
      fontSize: "20px",
      fontWeight: 800,
      background: accentGrad,
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    },
    navActions: { display: "flex", alignItems: "center", gap: "12px" },
    themeBtn: {
      width: "38px",
      height: "38px",
      borderRadius: "10px",
      border: `1px solid ${border}`,
      background: "transparent",
      color: textPrimary,
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "18px",
      transition: "all 0.2s",
    },
    btnOutline: {
      padding: "9px 20px",
      borderRadius: "10px",
      border: `1.5px solid ${isDark ? "#7b8cff" : "#6c7ae0"}`,
      background: "transparent",
      color: isDark ? "#7b8cff" : "#6c7ae0",
      fontWeight: 600,
      cursor: "pointer",
      fontSize: "14px",
      textDecoration: "none",
      display: "inline-flex",
      alignItems: "center",
      transition: "all 0.2s",
    },
    btnPrimary: {
      padding: "9px 22px",
      borderRadius: "10px",
      border: "none",
      background: accentGrad,
      color: "#fff",
      fontWeight: 700,
      cursor: "pointer",
      fontSize: "14px",
      textDecoration: "none",
      display: "inline-flex",
      alignItems: "center",
      gap: "6px",
      boxShadow: "0 4px 15px rgba(108,122,224,0.35)",
      transition: "all 0.2s",
    },
    // HERO
    hero: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center",
      padding: "90px 24px 70px",
    },
    badge: {
      display: "inline-flex",
      alignItems: "center",
      gap: "6px",
      padding: "6px 14px",
      borderRadius: "50px",
      background: isDark ? "#2a2f5a" : "#e3e8ff",
      color: isDark ? "#7b8cff" : "#6c7ae0",
      fontSize: "13px",
      fontWeight: 600,
      marginBottom: "24px",
    },
    heroTitle: {
      fontSize: "clamp(2rem, 5vw, 3.5rem)",
      fontWeight: 900,
      lineHeight: 1.15,
      maxWidth: "720px",
      marginBottom: "20px",
    },
    heroGradText: {
      background: accentGrad,
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    },
    heroSub: {
      fontSize: "17px",
      color: textSecondary,
      maxWidth: "520px",
      lineHeight: 1.7,
      marginBottom: "40px",
    },
    heroActions: {
      display: "flex",
      gap: "14px",
      flexWrap: "wrap",
      justifyContent: "center",
    },
    heroBtnPrimary: {
      padding: "14px 32px",
      borderRadius: "12px",
      border: "none",
      background: accentGrad,
      color: "#fff",
      fontWeight: 700,
      fontSize: "16px",
      cursor: "pointer",
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      boxShadow: "0 6px 25px rgba(108,122,224,0.4)",
      textDecoration: "none",
      transition: "transform 0.2s, box-shadow 0.2s",
    },
    heroBtnOutline: {
      padding: "14px 32px",
      borderRadius: "12px",
      border: `2px solid ${isDark ? "#7b8cff" : "#6c7ae0"}`,
      background: "transparent",
      color: isDark ? "#7b8cff" : "#6c7ae0",
      fontWeight: 700,
      fontSize: "16px",
      cursor: "pointer",
      textDecoration: "none",
      transition: "all 0.2s",
    },
    // STATS
    statsRow: {
      display: "flex",
      justifyContent: "center",
      gap: "40px",
      flexWrap: "wrap",
      padding: "20px 40px 60px",
    },
    statItem: {
      textAlign: "center",
    },
    statNum: {
      fontSize: "30px",
      fontWeight: 800,
      background: accentGrad,
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    },
    statLabel: {
      fontSize: "13px",
      color: textSecondary,
      marginTop: "4px",
    },
    // FEATURES
    featSection: {
      padding: "60px 40px 80px",
      textAlign: "center",
    },
    sectionLabel: {
      fontSize: "13px",
      fontWeight: 700,
      color: isDark ? "#7b8cff" : "#6c7ae0",
      letterSpacing: "0.08em",
      textTransform: "uppercase",
      marginBottom: "10px",
    },
    sectionTitle: {
      fontSize: "clamp(1.5rem, 3vw, 2.2rem)",
      fontWeight: 800,
      marginBottom: "12px",
      color: textPrimary,
    },
    sectionSub: {
      color: textSecondary,
      fontSize: "15px",
      maxWidth: "480px",
      margin: "0 auto 50px",
      lineHeight: 1.7,
    },
    featGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
      gap: "24px",
      maxWidth: "900px",
      margin: "0 auto",
    },
    featCard: {
      backgroundColor: cardBg,
      borderRadius: "20px",
      padding: "32px 28px",
      border: `1px solid ${border}`,
      boxShadow: isDark
        ? "0 4px 20px rgba(0,0,0,0.3)"
        : "0 4px 20px rgba(0,0,0,0.06)",
      textAlign: "left",
      transition: "transform 0.2s, box-shadow 0.2s",
    },
    featIcon: {
      width: "54px",
      height: "54px",
      borderRadius: "14px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      marginBottom: "18px",
    },
    featTitle: {
      fontSize: "17px",
      fontWeight: 700,
      marginBottom: "10px",
      color: textPrimary,
    },
    featDesc: {
      fontSize: "14px",
      color: textSecondary,
      lineHeight: 1.65,
    },
    // STEPS
    stepsSection: {
      padding: "60px 40px 80px",
      textAlign: "center",
      backgroundColor: isDark ? "#1a1b2e" : "#fff",
      borderTop: `1px solid ${border}`,
      borderBottom: `1px solid ${border}`,
    },
    stepsRow: {
      display: "flex",
      gap: "32px",
      justifyContent: "center",
      flexWrap: "wrap",
      maxWidth: "700px",
      margin: "0 auto",
    },
    stepItem: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      color: textSecondary,
      fontSize: "15px",
    },
    stepIcon: {
      width: "44px",
      height: "44px",
      borderRadius: "12px",
      background: isDark ? "#2a2f5a" : "#e3e8ff",
      color: isDark ? "#7b8cff" : "#6c7ae0",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    },
    // CTA
    ctaSection: {
      padding: "80px 24px",
      textAlign: "center",
    },
    ctaCard: {
      maxWidth: "620px",
      margin: "0 auto",
      padding: "60px 40px",
      borderRadius: "24px",
      background: accentGrad,
      color: "#fff",
    },
    ctaTitle: {
      fontSize: "2rem",
      fontWeight: 800,
      marginBottom: "14px",
    },
    ctaSub: {
      fontSize: "16px",
      opacity: 0.88,
      marginBottom: "36px",
      lineHeight: 1.7,
    },
    ctaBtn: {
      padding: "14px 36px",
      borderRadius: "12px",
      border: "2px solid #fff",
      background: "#fff",
      color: "#6c7ae0",
      fontWeight: 700,
      fontSize: "16px",
      cursor: "pointer",
      textDecoration: "none",
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
    },
    // FOOTER
    footer: {
      textAlign: "center",
      padding: "28px",
      borderTop: `1px solid ${border}`,
      color: textSecondary,
      fontSize: "13px",
    },
  };

  return (
    <div style={styles.page}>
      {/* NAV */}
      <nav style={styles.nav}>
        <div style={styles.logo}>
          <img src={logo} alt="Spendly" style={styles.logoImg} />
          <span style={styles.logoText}>Spendly</span>
        </div>
        <div style={styles.navActions}>
          <button style={styles.themeBtn} onClick={toggleTheme} title="Toggle theme">
            {isDark ? <HiOutlineSun size={18} /> : <HiOutlineMoon size={18} />}
          </button>
          <Link to="/login" style={styles.btnOutline}>Masuk</Link>
          <Link to="/register" style={styles.btnPrimary}>
            Mulai Gratis <HiOutlineArrowRight size={15} />
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section style={styles.hero}>
        <div style={styles.badge}>
          ✨ Aplikasi keuangan pribadi #1
        </div>
        <h1 style={styles.heroTitle}>
          Kelola Keuangan{" "}
          <span style={styles.heroGradText}>Lebih Cerdas</span>
          {" "}dengan Spendly
        </h1>
        <p style={styles.heroSub}>
          Catat pengeluaran, pantau pemasukan, atur tabungan, dan analisis keuangan pribadi Anda — semua dalam satu tempat.
        </p>
        <div style={styles.heroActions}>
          <Link to="/register" style={styles.heroBtnPrimary}>
            Mulai Gratis <HiOutlineArrowRight size={17} />
          </Link>
          <Link to="/login" style={styles.heroBtnOutline}>Sudah punya akun</Link>
        </div>
      </section>

      {/* STATS */}
      <div style={styles.statsRow}>
        {[
          { num: "10K+", label: "Pengguna Aktif" },
          { num: "99.9%", label: "Uptime" },
          { num: "4.9★", label: "Rating Pengguna" },
          { num: "Gratis", label: "Selamanya" },
        ].map((s, i) => (
          <div key={i} style={styles.statItem}>
            <div style={styles.statNum}>{s.num}</div>
            <div style={styles.statLabel}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* FEATURES */}
      <section style={styles.featSection}>
        <div style={styles.sectionLabel}>Fitur Unggulan</div>
        <h2 style={styles.sectionTitle}>Semua yang Anda Butuhkan</h2>
        <p style={styles.sectionSub}>
          Spendly hadir dengan fitur lengkap untuk membantu Anda mengontrol keuangan dengan lebih mudah.
        </p>
        <div style={styles.featGrid}>
          {features.map((f, i) => (
            <div key={i} style={styles.featCard}>
              <div style={{ ...styles.featIcon, background: f.bg, color: f.color }}>
                {f.icon}
              </div>
              <div style={styles.featTitle}>{f.title}</div>
              <div style={styles.featDesc}>{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* STEPS */}
      <section style={styles.stepsSection}>
        <div style={styles.sectionLabel}>Cara Kerja</div>
        <h2 style={{ ...styles.sectionTitle, marginBottom: "40px" }}>Mulai dalam 3 Langkah</h2>
        <div style={styles.stepsRow}>
          {steps.map((s, i) => (
            <div key={i} style={styles.stepItem}>
              <div style={styles.stepIcon}>{s.icon}</div>
              <span>{s.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={styles.ctaSection}>
        <div style={styles.ctaCard}>
          <div style={styles.ctaTitle}>Siap Mulai Hari Ini? 🚀</div>
          <p style={styles.ctaSub}>
            Bergabung dengan ribuan pengguna yang sudah mengelola keuangan mereka lebih baik bersama Spendly.
          </p>
          <Link to="/register" style={styles.ctaBtn}>
            Buat Akun Gratis <HiOutlineArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={styles.footer}>
        © {new Date().getFullYear()} Spendly — Kelola keuanganmu dengan bijak 💜
      </footer>
    </div>
  );
}
