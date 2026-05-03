import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import Banner from "../components/Banner";
import {
  HiOutlineArrowRight,
  HiOutlineArrowDownTray,
  HiOutlineDocumentDuplicate,
  HiOutlineArrowPath,
  HiOutlineInformationCircle,
  HiOutlineBell,
  HiOutlineCog6Tooth,
  HiOutlineShieldCheck,
  HiOutlineLightBulb,
  HiOutlineCalendarDays,
  HiOutlineRocketLaunch,
  HiOutlineXMark,
  HiOutlineCheckCircle,
} from "react-icons/hi2";

function Lainnya() {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState("lainnya");
  const [modalType, setModalType] = useState(null);

  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem("appSettings");

    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return {
          darkMode: false,
          accent: "#f72d73",
          compactNumber: false,
          notification: true,
        };
      }
    }

    return {
      darkMode: false,
      accent: "#f72d73",
      compactNumber: false,
      notification: true,
    };
  });

  const updateSetting = (key, value) => {
    const updated = { ...settings, [key]: value };
    setSettings(updated);
    localStorage.setItem("appSettings", JSON.stringify(updated));
  };

  const resetSettings = () => {
    const defaultSettings = {
      darkMode: false,
      accent: "#f72d73",
      compactNumber: false,
      notification: true,
    };

    setSettings(defaultSettings);
    localStorage.setItem("appSettings", JSON.stringify(defaultSettings));
  };

  const getStorageData = () => ({
    transactions: JSON.parse(localStorage.getItem("transactions") || "[]"),
    schedules: JSON.parse(localStorage.getItem("financialSchedules") || "[]"),
    savingTargets: JSON.parse(localStorage.getItem("savingTargets") || "[]"),
    settings,
    exportedAt: new Date().toISOString(),
  });

  const downloadFile = (filename, content, type) => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();

    URL.revokeObjectURL(url);
  };

  const handleExportCSV = () => {
    const transactions = JSON.parse(localStorage.getItem("transactions") || "[]");

    if (transactions.length === 0) {
      alert("Belum ada data transaksi untuk diexport.");
      return;
    }

    const header = ["Tanggal", "Tipe", "Kategori", "Jumlah", "Deskripsi"];
    const rows = transactions.map((item) => [
      item.date || "",
      item.type || "",
      item.category || "",
      item.amount || 0,
      item.description || "",
    ]);

    const csvContent = [header, ...rows]
      .map((row) => row.map((cell) => `"${cell}"`).join(","))
      .join("\n");

    downloadFile("spendly-transaksi.csv", csvContent, "text/csv;charset=utf-8;");
  };

  const handleBackupData = () => {
    const data = getStorageData();
    downloadFile(
      "spendly-backup.json",
      JSON.stringify(data, null, 2),
      "application/json"
    );
  };

  const handleResetData = () => {
    const confirmReset = window.confirm(
      "Yakin ingin menghapus semua data? Data transaksi, jadwal, dan target tabungan akan hilang."
    );

    if (!confirmReset) return;

    localStorage.removeItem("transactions");
    localStorage.removeItem("financialSchedules");
    localStorage.removeItem("savingTargets");

    alert("Data berhasil direset.");
    navigate("/");
  };

  const modalContent = {
    privacy: {
      title: "Keamanan & Privasi",
      text: "Semua data kamu tersimpan secara lokal di browser perangkat ini.",
      items: [
        "Data tidak dikirim ke server.",
        "Backup data bisa kamu simpan sendiri.",
        "Reset data akan menghapus semua data lokal.",
      ],
    },
    notification: {
      title: "Notifikasi",
      text: "Atur preferensi notifikasi aplikasi.",
      items: [
        "Notifikasi jadwal pemasukan.",
        "Notifikasi jadwal pengeluaran.",
        "Notifikasi target tabungan.",
      ],
    },
    about: {
      title: "Tentang Spendly",
      text: "Spendly adalah aplikasi web pencatatan keuangan pribadi.",
      items: [
        "Mencatat pemasukan dan pengeluaran.",
        "Membuat target tabungan.",
        "Mengatur jadwal keuangan.",
        "Melihat analisis keuangan.",
      ],
    },
    help: {
      title: "Bantuan & Dukungan",
      text: "Gunakan menu utama untuk mengelola data keuanganmu.",
      items: [
        "Home untuk melihat ringkasan.",
        "Analisis untuk melihat grafik keuangan.",
        "Riwayat untuk melihat transaksi.",
        "Lainnya untuk export, backup, dan reset data.",
      ],
    },
  };

  const bgColor = settings.darkMode ? "#15162a" : "#f7f7f7";
  const cardColor = settings.darkMode ? "#20223a" : "#ffffff";
  const textColor = settings.darkMode ? "#ffffff" : "#1f2b3d";
  const subTextColor = settings.darkMode ? "#b9bed0" : "#5f6678";
  const borderColor = settings.darkMode ? "#34364f" : "#ececf4";

  const styles = {
    page: {
      height: "100vh",
      overflow: "hidden",
      backgroundColor: bgColor,
      fontFamily: "Arial, sans-serif",
    },
    shell: {
      display: "flex",
      height: "100vh",
    },
    main: {
      flex: 1,
      overflowY: "auto",
      backgroundColor: bgColor,
    },
    content: {
      padding: "30px 32px 40px",
    },
    title: {
      fontSize: "30px",
      fontWeight: 900,
      color: textColor,
      marginBottom: "8px",
    },
    subtitle: {
      fontSize: "16px",
      color: subTextColor,
      marginBottom: "28px",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "1.25fr 1fr",
      gap: "22px",
      marginBottom: "22px",
    },
    card: {
      backgroundColor: cardColor,
      borderRadius: "24px",
      padding: "24px",
      boxShadow: "0 12px 28px rgba(31, 43, 61, 0.06)",
      border: `1px solid ${borderColor}`,
    },
    sectionTitle: {
      fontSize: "19px",
      fontWeight: 900,
      color: textColor,
      marginBottom: "20px",
    },
    featureGrid: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "18px",
    },
    featureCard: {
      border: `1px solid ${borderColor}`,
      borderRadius: "20px",
      padding: "18px",
      backgroundColor: cardColor,
      boxShadow: "0 8px 18px rgba(31, 43, 61, 0.03)",
    },
    featureTop: {
      display: "flex",
      gap: "14px",
      alignItems: "center",
      marginBottom: "18px",
    },
    iconBox: (bg, color) => ({
      width: "58px",
      height: "58px",
      borderRadius: "18px",
      backgroundColor: bg,
      color,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "28px",
      flexShrink: 0,
    }),
    featureTitle: {
      fontSize: "17px",
      fontWeight: 900,
      color: textColor,
      marginBottom: "6px",
    },
    featureText: {
      fontSize: "14px",
      color: subTextColor,
      lineHeight: 1.45,
      fontWeight: 600,
    },
    featureButton: (bg, color) => ({
      width: "100%",
      height: "48px",
      border: "none",
      borderRadius: "15px",
      backgroundColor: bg,
      color,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "0 16px",
      fontWeight: 900,
      cursor: "pointer",
      fontSize: "14px",
    }),
    listCard: {
      border: `1px solid ${borderColor}`,
      borderRadius: "20px",
      overflow: "hidden",
      backgroundColor: cardColor,
    },
    listItem: {
      width: "100%",
      border: "none",
      backgroundColor: cardColor,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "18px",
      cursor: "pointer",
      borderBottom: `1px solid ${borderColor}`,
    },
    listLeft: {
      display: "flex",
      alignItems: "center",
      gap: "16px",
      textAlign: "left",
    },
    listTitle: {
      fontSize: "17px",
      fontWeight: 900,
      color: textColor,
      marginBottom: "5px",
    },
    listText: {
      fontSize: "14px",
      color: subTextColor,
      fontWeight: 600,
    },
    arrow: {
      color: subTextColor,
      fontSize: "22px",
      flexShrink: 0,
    },
    tips: {
      background: settings.darkMode
        ? "linear-gradient(135deg, #242544 0%, #30203c 100%)"
        : "linear-gradient(135deg, #f3efff 0%, #fff7fb 100%)",
      borderRadius: "24px",
      padding: "24px 28px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      boxShadow: "0 12px 28px rgba(31, 43, 61, 0.06)",
      border: `1px solid ${borderColor}`,
    },
    tipsLeft: {
      display: "flex",
      alignItems: "center",
      gap: "18px",
    },
    tipsTitle: {
      fontSize: "19px",
      fontWeight: 900,
      color: textColor,
      marginBottom: "8px",
    },
    tipsText: {
      fontSize: "15px",
      color: subTextColor,
      lineHeight: 1.5,
      maxWidth: "760px",
      fontWeight: 600,
    },
    illustration: {
      fontSize: "62px",
    },
    overlay: {
      position: "fixed",
      inset: 0,
      backgroundColor: "rgba(31, 43, 61, 0.35)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 999,
    },
    modal: {
      width: "500px",
      backgroundColor: cardColor,
      borderRadius: "24px",
      padding: "24px",
      boxShadow: "0 22px 60px rgba(31, 43, 61, 0.22)",
      border: `1px solid ${borderColor}`,
    },
    modalHeader: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "14px",
    },
    modalTitle: {
      fontSize: "22px",
      fontWeight: 900,
      color: textColor,
    },
    closeBtn: {
      border: "none",
      backgroundColor: settings.darkMode ? "#2c2e48" : "#f5f5fb",
      width: "40px",
      height: "40px",
      borderRadius: "12px",
      cursor: "pointer",
      fontSize: "22px",
      color: subTextColor,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    modalText: {
      fontSize: "15px",
      color: subTextColor,
      lineHeight: 1.5,
      fontWeight: 600,
      marginBottom: "18px",
    },
    modalItem: {
      display: "flex",
      gap: "12px",
      alignItems: "center",
      padding: "12px",
      borderRadius: "14px",
      backgroundColor: settings.darkMode ? "#2a2c46" : "#f8f8fc",
      marginBottom: "10px",
      color: textColor,
      fontWeight: 700,
      fontSize: "14px",
    },
    settingRow: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "14px",
      borderRadius: "16px",
      backgroundColor: settings.darkMode ? "#2a2c46" : "#f8f8fc",
      marginBottom: "12px",
    },
    settingTitle: {
      color: textColor,
      fontWeight: 900,
      fontSize: "15px",
      marginBottom: "4px",
    },
    settingText: {
      color: subTextColor,
      fontWeight: 600,
      fontSize: "13px",
    },
    toggle: (active) => ({
      width: "48px",
      height: "26px",
      borderRadius: "999px",
      backgroundColor: active ? settings.accent : "#cfd3dd",
      border: "none",
      padding: "3px",
      cursor: "pointer",
      display: "flex",
      justifyContent: active ? "flex-end" : "flex-start",
      alignItems: "center",
    }),
    toggleCircle: {
      width: "20px",
      height: "20px",
      borderRadius: "50%",
      backgroundColor: "#ffffff",
    },
    colorRow: {
      display: "flex",
      gap: "10px",
      alignItems: "center",
    },
    colorButton: (color) => ({
      width: "28px",
      height: "28px",
      borderRadius: "50%",
      backgroundColor: color,
      cursor: "pointer",
      border: settings.accent === color ? "3px solid #1f2b3d" : "3px solid #ffffff",
      boxShadow: "0 4px 10px rgba(0,0,0,0.12)",
    }),
    resetSettingBtn: {
      width: "100%",
      height: "44px",
      border: "none",
      borderRadius: "14px",
      backgroundColor: settings.accent,
      color: "#ffffff",
      fontWeight: 900,
      cursor: "pointer",
      marginTop: "8px",
    },
  };

  const activeModal = modalType ? modalContent[modalType] : null;

  return (
    <div style={styles.page}>
      <div style={styles.shell}>
        <Sidebar activeMenu={activeMenu} setActiveMenu={setActiveMenu} />

        <main style={styles.main}>
          <Topbar />
          <Banner />

          <div style={styles.content}>
            <div style={styles.title}>Lainnya</div>
            <div style={styles.subtitle}>Kelola pengaturan dan data keuanganmu</div>

            <div style={styles.grid}>
              <div style={styles.card}>
                <div style={styles.sectionTitle}>Target & Perencanaan</div>

                <div style={styles.featureGrid}>
                  <div style={styles.featureCard}>
                    <div style={styles.featureTop}>
                      <div style={styles.iconBox("#e4fbf5", "#22b693")}>
                        <HiOutlineRocketLaunch />
                      </div>
                      <div>
                        <div style={styles.featureTitle}>Target Tabungan</div>
                        <div style={styles.featureText}>
                          Pantau dan kelola target tabunganmu
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      style={styles.featureButton("#eafaf6", "#1f9f80")}
                      onClick={() => navigate("/target-tabungan")}
                    >
                      Lihat & Kelola
                      <HiOutlineArrowRight />
                    </button>
                  </div>

                  <div style={styles.featureCard}>
                    <div style={styles.featureTop}>
                      <div style={styles.iconBox("#f1edff", "#7b5ce6")}>
                        <HiOutlineCalendarDays />
                      </div>
                      <div>
                        <div style={styles.featureTitle}>Jadwal Keuangan</div>
                        <div style={styles.featureText}>
                          Kelola jadwal pemasukan dan pengeluaran rutin
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      style={styles.featureButton("#f4f1ff", "#6f5cff")}
                      onClick={() => navigate("/jadwal-keuangan")}
                    >
                      Lihat Jadwal
                      <HiOutlineArrowRight />
                    </button>
                  </div>
                </div>
              </div>

              <div style={styles.card}>
                <div style={styles.sectionTitle}>Data & Laporan</div>

                <div style={styles.listCard}>
                  <button type="button" style={styles.listItem} onClick={handleExportCSV}>
                    <div style={styles.listLeft}>
                      <div style={styles.iconBox("#eaf7ff", "#2ba7df")}>
                        <HiOutlineArrowDownTray />
                      </div>
                      <div>
                        <div style={styles.listTitle}>Export Data</div>
                        <div style={styles.listText}>
                          Unduh data transaksi dalam format CSV
                        </div>
                      </div>
                    </div>
                    <HiOutlineArrowRight style={styles.arrow} />
                  </button>

                  <button type="button" style={styles.listItem} onClick={handleBackupData}>
                    <div style={styles.listLeft}>
                      <div style={styles.iconBox("#fff3df", "#f2a91f")}>
                        <HiOutlineDocumentDuplicate />
                      </div>
                      <div>
                        <div style={styles.listTitle}>Backup Data</div>
                        <div style={styles.listText}>
                          Cadangkan semua data keuangan secara manual
                        </div>
                      </div>
                    </div>
                    <HiOutlineArrowRight style={styles.arrow} />
                  </button>
                </div>
              </div>
            </div>

            <div style={styles.grid}>
              <div style={styles.card}>
                <div style={styles.sectionTitle}>Pengaturan Aplikasi</div>

                <div style={styles.listCard}>
                  <button type="button" style={styles.listItem} onClick={() => setModalType("settings")}>
                    <div style={styles.listLeft}>
                      <div style={styles.iconBox("#ffeaf1", settings.accent)}>
                        <HiOutlineCog6Tooth />
                      </div>
                      <div>
                        <div style={styles.listTitle}>Pengaturan Umum</div>
                        <div style={styles.listText}>Tema, warna aksen, angka, dan notifikasi</div>
                      </div>
                    </div>
                    <HiOutlineArrowRight style={styles.arrow} />
                  </button>

                  <button type="button" style={styles.listItem} onClick={() => setModalType("privacy")}>
                    <div style={styles.listLeft}>
                      <div style={styles.iconBox("#f1edff", "#7b5ce6")}>
                        <HiOutlineShieldCheck />
                      </div>
                      <div>
                        <div style={styles.listTitle}>Keamanan & Privasi</div>
                        <div style={styles.listText}>Kelola keamanan akun dan data pribadi</div>
                      </div>
                    </div>
                    <HiOutlineArrowRight style={styles.arrow} />
                  </button>

                  <button type="button" style={styles.listItem} onClick={() => setModalType("notification")}>
                    <div style={styles.listLeft}>
                      <div style={styles.iconBox("#e4fbf5", "#22b693")}>
                        <HiOutlineBell />
                      </div>
                      <div>
                        <div style={styles.listTitle}>Notifikasi</div>
                        <div style={styles.listText}>Atur preferensi notifikasi</div>
                      </div>
                    </div>
                    <HiOutlineArrowRight style={styles.arrow} />
                  </button>
                </div>
              </div>

              <div style={styles.card}>
                <div style={styles.sectionTitle}>Lainnya</div>

                <div style={styles.listCard}>
                  <button type="button" style={styles.listItem} onClick={handleResetData}>
                    <div style={styles.listLeft}>
                      <div style={styles.iconBox("#f1edff", "#7b5ce6")}>
                        <HiOutlineArrowPath />
                      </div>
                      <div>
                        <div style={styles.listTitle}>Reset Data</div>
                        <div style={styles.listText}>Hapus semua data dan mulai dari awal</div>
                      </div>
                    </div>
                    <HiOutlineArrowRight style={styles.arrow} />
                  </button>

                  <button type="button" style={styles.listItem} onClick={() => setModalType("about")}>
                    <div style={styles.listLeft}>
                      <div style={styles.iconBox("#ffeaf1", settings.accent)}>
                        <HiOutlineInformationCircle />
                      </div>
                      <div>
                        <div style={styles.listTitle}>Tentang Spendly</div>
                        <div style={styles.listText}>Informasi tentang aplikasi Spendly</div>
                      </div>
                    </div>
                    <HiOutlineArrowRight style={styles.arrow} />
                  </button>

                  <button type="button" style={styles.listItem} onClick={() => setModalType("help")}>
                    <div style={styles.listLeft}>
                      <div style={styles.iconBox("#e4fbf5", "#22b693")}>
                        <HiOutlineBell />
                      </div>
                      <div>
                        <div style={styles.listTitle}>Bantuan & Dukungan</div>
                        <div style={styles.listText}>Pusat bantuan dan kontak aplikasi</div>
                      </div>
                    </div>
                    <HiOutlineArrowRight style={styles.arrow} />
                  </button>
                </div>
              </div>
            </div>

            <div style={styles.tips}>
              <div style={styles.tipsLeft}>
                <div style={styles.iconBox("#ede6ff", "#7b5ce6")}>
                  <HiOutlineLightBulb />
                </div>
                <div>
                  <div style={styles.tipsTitle}>Tips Mengelola Keuangan</div>
                  <div style={styles.tipsText}>
                    Buat target tabungan yang realistis, catat setiap transaksi,
                    dan evaluasi pengeluaran secara rutin untuk mencapai kondisi
                    keuangan yang lebih baik.
                  </div>
                </div>
              </div>

              <div style={styles.illustration}>👛</div>
            </div>
          </div>
        </main>
      </div>

      {modalType === "settings" && (
        <div style={styles.overlay} onClick={() => setModalType(null)}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <div style={styles.modalTitle}>Pengaturan Umum</div>
              <button type="button" style={styles.closeBtn} onClick={() => setModalType(null)}>
                <HiOutlineXMark />
              </button>
            </div>

            <div style={styles.modalText}>
              Sesuaikan tampilan dan preferensi aplikasi Spendly.
            </div>

            <div style={styles.settingRow}>
              <div>
                <div style={styles.settingTitle}>Dark Mode</div>
                <div style={styles.settingText}>Ubah tampilan menjadi gelap</div>
              </div>
              <button
                type="button"
                style={styles.toggle(settings.darkMode)}
                onClick={() => updateSetting("darkMode", !settings.darkMode)}
              >
                <span style={styles.toggleCircle} />
              </button>
            </div>

            <div style={styles.settingRow}>
              <div>
                <div style={styles.settingTitle}>Angka Ringkas</div>
                <div style={styles.settingText}>Tampilkan angka besar lebih singkat</div>
              </div>
              <button
                type="button"
                style={styles.toggle(settings.compactNumber)}
                onClick={() => updateSetting("compactNumber", !settings.compactNumber)}
              >
                <span style={styles.toggleCircle} />
              </button>
            </div>

            <div style={styles.settingRow}>
              <div>
                <div style={styles.settingTitle}>Notifikasi</div>
                <div style={styles.settingText}>Aktifkan pengingat aplikasi</div>
              </div>
              <button
                type="button"
                style={styles.toggle(settings.notification)}
                onClick={() => updateSetting("notification", !settings.notification)}
              >
                <span style={styles.toggleCircle} />
              </button>
            </div>

            <div style={styles.settingRow}>
              <div>
                <div style={styles.settingTitle}>Warna Aksen</div>
                <div style={styles.settingText}>Pilih warna utama aplikasi</div>
              </div>
              <div style={styles.colorRow}>
                {["#f72d73", "#7b5ce6", "#22b693", "#2ba7df", "#f2a91f"].map((color) => (
                  <button
                    key={color}
                    type="button"
                    style={styles.colorButton(color)}
                    onClick={() => updateSetting("accent", color)}
                  />
                ))}
              </div>
            </div>

            <button type="button" style={styles.resetSettingBtn} onClick={resetSettings}>
              Reset Pengaturan
            </button>
          </div>
        </div>
      )}

      {activeModal && modalType !== "settings" && (
        <div style={styles.overlay} onClick={() => setModalType(null)}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <div style={styles.modalTitle}>{activeModal.title}</div>
              <button type="button" style={styles.closeBtn} onClick={() => setModalType(null)}>
                <HiOutlineXMark />
              </button>
            </div>

            <div style={styles.modalText}>{activeModal.text}</div>

            {activeModal.items.map((item) => (
              <div key={item} style={styles.modalItem}>
                <HiOutlineCheckCircle color="#22b693" size={22} />
                {item}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Lainnya;