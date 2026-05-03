import bgImage from "../assets/background1.png";
import { useNavigate } from "react-router-dom";
import {
  HiOutlineArrowLeft,
  HiOutlineWallet,
  HiOutlineArrowDownCircle,
  HiOutlineArrowUpCircle,
  HiOutlineCalendarDays,
  HiOutlineChevronDown,
  HiOutlineSquares2X2,
  HiOutlinePencilSquare,
} from "react-icons/hi2";

function TransactionForm({
  activeType,
  date,
  setDate,
  amount,
  setAmount,
  category,
  setCategory,
  notes,
  setNotes,
  categoryOptions,
  handleSubmit,
}) {
  const navigate = useNavigate();

  const isIncome = activeType === "pemasukan";

  const styles = {
    page: {
      minHeight: "100vh",
      backgroundColor: "#f3f3f4",
      fontFamily: "Arial, sans-serif",
      paddingBottom: "40px",
    },

    bannerWrap: {
      position: "relative",
      height: "180px",
      backgroundImage: `url(${bgImage})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      overflow: "hidden",
    },

    backButton: {
      position: "absolute",
      top: "24px",
      left: "24px",
      width: "52px",
      height: "52px",
      border: "none",
      borderRadius: "18px",
      backgroundColor: "#ffffff",
      color: "#2f2b7b",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "28px",
      cursor: "pointer",
      boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
      zIndex: 5,
    },

    container: {
      maxWidth: "620px",
      margin: "-70px auto 0",
      padding: "0 20px",
      position: "relative",
      zIndex: 5,
    },

    formCard: {
      backgroundColor: "#ffffff",
      borderRadius: "30px",
      boxShadow: "0 18px 40px rgba(24,22,84,0.12)",
      overflow: "hidden",
    },

    headerTop: {
      height: "120px",
      backgroundImage: `url(${bgImage})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      position: "relative",
      display: "flex",
      justifyContent: "center",
      alignItems: "flex-end",
      paddingBottom: "0",
    },

    topGlowLeft: {
      position: "absolute",
      left: "18px",
      top: "18px",
      width: "46px",
      height: "46px",
      borderRadius: "16px",
      background: "rgba(255,255,255,0.10)",
      backdropFilter: "blur(3px)",
    },

    topGlowDot: {
      position: "absolute",
      left: "72px",
      top: "32px",
      width: "8px",
      height: "8px",
      borderRadius: "50%",
      backgroundColor: "rgba(255,255,255,0.35)",
    },

    topDecorRightA: {
      position: "absolute",
      right: "22px",
      top: "18px",
      width: "16px",
      height: "54px",
      borderRadius: "20px",
      backgroundColor: "#4bc3e7",
      transform: "rotate(-28deg)",
    },

    topDecorRightB: {
      position: "absolute",
      right: "44px",
      top: "54px",
      width: "12px",
      height: "12px",
      borderRadius: "50%",
      backgroundColor: "#f2bf17",
    },

    topIconWrap: {
      width: "92px",
      height: "92px",
      borderRadius: "50%",
      backgroundColor: "#ffffff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      boxShadow: "0 14px 30px rgba(0,0,0,0.12)",
      transform: "translateY(46px)",
      zIndex: 2,
    },

    topIcon: {
      fontSize: "40px",
      color: "#6f5cff",
    },

    content: {
      padding: "60px 24px 26px",
    },

    headingWrap: {
      textAlign: "center",
      marginBottom: "24px",
    },

    heading: {
      fontSize: "34px",
      fontWeight: 800,
      color: "#1f2b3d",
      marginBottom: "8px",
      lineHeight: 1.1,
    },

    subheading: {
      fontSize: "15px",
      color: "#6f7485",
      fontWeight: 500,
      lineHeight: 1.5,
    },

    typeTabs: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "0",
      borderBottom: "1px solid #ececf4",
      marginBottom: "22px",
    },

    typeTab: (active, type) => ({
      border: "none",
      backgroundColor: "transparent",
      padding: "0 0 14px",
      fontSize: "16px",
      fontWeight: 700,
      color: active
        ? type === "pemasukan"
          ? "#22b693"
          : "#f72d73"
        : "#6f7485",
      borderBottom: active
        ? `3px solid ${type === "pemasukan" ? "#22b693" : "#f72d73"}`
        : "3px solid transparent",
      cursor: "default",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "8px",
    }),

    formBody: {
      display: "flex",
      flexDirection: "column",
      gap: "14px",
      marginBottom: "24px",
    },

    fieldCard: {
      minHeight: "66px",
      borderRadius: "16px",
      backgroundColor: "#ffffff",
      border: "1px solid #ececf4",
      display: "flex",
      alignItems: "center",
      gap: "12px",
      padding: "12px 14px",
      boxShadow: "0 3px 10px rgba(0,0,0,0.03)",
    },

    iconBox: (bg, color) => ({
      width: "42px",
      minWidth: "42px",
      height: "42px",
      borderRadius: "12px",
      backgroundColor: bg,
      color,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "22px",
      flexShrink: 0,
    }),

    fieldContent: {
      flex: 1,
      minWidth: 0,
      display: "flex",
      flexDirection: "column",
      gap: "4px",
    },

    fieldTitle: {
      fontSize: "13px",
      fontWeight: 700,
      color: "#6f7485",
      lineHeight: 1.1,
    },

    input: {
      width: "100%",
      border: "none",
      outline: "none",
      fontSize: "17px",
      fontWeight: 600,
      color: "#1f2b3d",
      backgroundColor: "transparent",
      padding: 0,
      boxSizing: "border-box",
    },

    valueText: {
      fontSize: "17px",
      fontWeight: 600,
      color: "#1f2b3d",
      whiteSpace: "nowrap",
    },

    selectWrap: {
      position: "relative",
      width: "100%",
    },

    select: {
      width: "100%",
      border: "none",
      outline: "none",
      fontSize: "16px",
      fontWeight: 600,
      color: "#1f2b3d",
      backgroundColor: "transparent",
      padding: 0,
      appearance: "none",
      boxSizing: "border-box",
      cursor: "pointer",
    },

    selectArrow: {
      position: "absolute",
      right: "0",
      top: "50%",
      transform: "translateY(-50%)",
      pointerEvents: "none",
      color: "#7b8190",
      fontSize: "20px",
      display: "flex",
    },

    textareaCard: {
      borderRadius: "16px",
      backgroundColor: "#ffffff",
      border: "1px solid #ececf4",
      display: "flex",
      alignItems: "flex-start",
      gap: "12px",
      padding: "12px 14px",
      boxShadow: "0 3px 10px rgba(0,0,0,0.03)",
    },

    textarea: {
      width: "100%",
      minHeight: "82px",
      border: "none",
      outline: "none",
      fontSize: "16px",
      color: "#1f2b3d",
      backgroundColor: "transparent",
      resize: "none",
      boxSizing: "border-box",
      fontFamily: "Arial, sans-serif",
      paddingTop: "2px",
    },

    footerButtons: {
      display: "grid",
      gridTemplateColumns: "1fr 1.2fr",
      gap: "12px",
    },

    cancelButton: {
      border: "1px solid #e7e7ef",
      height: "52px",
      borderRadius: "14px",
      backgroundColor: "#ffffff",
      color: "#3f4760",
      fontSize: "16px",
      fontWeight: 700,
      cursor: "pointer",
    },

    saveButton: {
      border: "none",
      height: "52px",
      borderRadius: "14px",
      background:
        "linear-gradient(90deg, #6f5cff 0%, #5a4df0 45%, #7b5ce6 100%)",
      color: "#ffffff",
      fontSize: "16px",
      fontWeight: 800,
      cursor: "pointer",
      boxShadow: "0 10px 20px rgba(90,77,240,0.20)",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.bannerWrap}>
        <button
          type="button"
          style={styles.backButton}
          onClick={() => navigate("/")}
        >
          <HiOutlineArrowLeft />
        </button>
      </div>

      <div style={styles.container}>
        <div style={styles.formCard}>
          <div style={styles.headerTop}>
            <div style={styles.topGlowLeft} />
            <div style={styles.topGlowDot} />
            <div style={styles.topDecorRightA} />
            <div style={styles.topDecorRightB} />

            <div style={styles.topIconWrap}>
              <div style={styles.topIcon}>
                <HiOutlineWallet />
              </div>
            </div>
          </div>

          <div style={styles.content}>
            <div style={styles.headingWrap}>
              <div style={styles.heading}>Tambah Transaksi</div>
              <div style={styles.subheading}>
                Catat pemasukan atau pengeluaranmu
              </div>
            </div>

            <div style={styles.typeTabs}>
              <button
                type="button"
                style={styles.typeTab(isIncome, "pemasukan")}
              >
                <HiOutlineArrowDownCircle />
                Pemasukan
              </button>

              <button
                type="button"
                style={styles.typeTab(!isIncome, "pengeluaran")}
              >
                <HiOutlineArrowUpCircle />
                Pengeluaran
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div style={styles.formBody}>
                <div style={styles.fieldCard}>
                  <div style={styles.iconBox("#f1edff", "#7b5ce6")}>Rp</div>

                  <div style={styles.fieldContent}>
                    <div style={styles.fieldTitle}>Jumlah</div>
                    <input
                      type="number"
                      placeholder="Rp 0"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      style={styles.input}
                    />
                  </div>

                  <div style={styles.valueText}>Rp 0</div>
                </div>

                <div style={styles.fieldCard}>
                  <div style={styles.iconBox("#f3efff", "#8b5cf6")}>
                    <HiOutlineSquares2X2 />
                  </div>

                  <div style={styles.fieldContent}>
                    <div style={styles.fieldTitle}>Kategori</div>
                    <div style={styles.selectWrap}>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        style={styles.select}
                      >
                        <option value="">Pilih kategori</option>
                        {categoryOptions.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>

                      <div style={styles.selectArrow}>
                        <HiOutlineChevronDown />
                      </div>
                    </div>
                  </div>
                </div>

                <div style={styles.fieldCard}>
                  <div style={styles.iconBox("#edf3ff", "#6f5cff")}>
                    <HiOutlineCalendarDays />
                  </div>

                  <div style={styles.fieldContent}>
                    <div style={styles.fieldTitle}>Tanggal</div>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      style={styles.input}
                    />
                  </div>
                </div>

                <div style={styles.textareaCard}>
                  <div style={styles.iconBox("#eee9ff", "#7b5ce6")}>
                    <HiOutlinePencilSquare />
                  </div>

                  <div style={styles.fieldContent}>
                    <div style={styles.fieldTitle}>Catatan (Opsional)</div>
                    <textarea
                      placeholder="Tulis catatan..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      style={styles.textarea}
                    />
                  </div>
                </div>
              </div>

              <div style={styles.footerButtons}>
                <button
                  type="button"
                  style={styles.cancelButton}
                  onClick={() => navigate("/")}
                >
                  Batal
                </button>

                <button type="submit" style={styles.saveButton}>
                  Simpan Transaksi
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TransactionForm;