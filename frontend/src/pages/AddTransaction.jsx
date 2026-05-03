import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import bgImage from "../assets/background1.png";
import {
  HiOutlineArrowLeft,
  HiOutlineCheck,
  HiOutlineCalendarDays,
  HiOutlineChevronDown,
  HiOutlineDocumentText,
  HiOutlinePencilSquare,
} from "react-icons/hi2";
import { HiArrowDownLeft, HiArrowUpRight } from "react-icons/hi2";

function AddTransaction() {
  const navigate = useNavigate();

  const [transactionType, setTransactionType] = useState("pengeluaran");
  const [date, setDate] = useState("2026-01-01");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [notes, setNotes] = useState("");

  const categoryOptions = useMemo(() => {
    if (transactionType === "pemasukan") {
      return ["Gaji", "Bonus", "Freelance", "Hadiah", "Saldo Awal"];
    }

    return ["Belanja", "Nongki", "Transport", "Tagihan", "Kebutuhan", "Hiburan"];
  }, [transactionType]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newTransaction = {
      id: Date.now(),
      type: transactionType,
      date,
      amount: Number(amount),
      category,
      description,
      notes,
    };

    console.log("Data transaksi:", newTransaction);

    alert("Transaksi berhasil disimpan");
  };

  const styles = {
    page: {
      minHeight: "100vh",
      backgroundColor: "#f3f3f4",
      fontFamily: "Arial, sans-serif",
    },

    bannerWrap: {
      position: "relative",
      height: "120px",
      backgroundImage: `url(${bgImage})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      borderBottomLeftRadius: "24px",
      borderBottomRightRadius: "24px",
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
    },

    container: {
      maxWidth: "1100px",
      margin: "0 auto",
      padding: "28px 24px 40px",
    },

    headingWrap: {
      textAlign: "center",
      marginBottom: "26px",
    },

    heading: {
      fontSize: "46px",
      fontWeight: 800,
      color: "#2f2b7b",
      marginBottom: "10px",
    },

    subheading: {
      fontSize: "20px",
      color: "#6f7485",
      fontWeight: 500,
    },

    typeBar: {
      display: "grid",
      gridTemplateColumns: "72px 1fr 72px",
      alignItems: "center",
      gap: "18px",
      marginBottom: "26px",
    },

    sideIconButton: {
      width: "64px",
      height: "64px",
      border: "none",
      borderRadius: "20px",
      backgroundColor: "#ffffff",
      color: "#f06292",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "34px",
      boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
      cursor: "pointer",
    },

    confirmButton: {
      width: "64px",
      height: "64px",
      border: "none",
      borderRadius: "20px",
      backgroundColor: "#ffffff",
      color: "#f06292",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "34px",
      boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
      cursor: "pointer",
    },

    selectorWrap: {
      backgroundColor: "#ffffff",
      borderRadius: "999px",
      padding: "8px",
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "10px",
      boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
    },

    selectorButton: (active, type) => ({
      border: "none",
      height: "60px",
      borderRadius: "999px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "12px",
      cursor: "pointer",
      fontSize: "20px",
      fontWeight: 800,
      transition: "0.2s",
      backgroundColor: active
        ? type === "pengeluaran"
          ? "#f06292"
          : "#6c7ae0"
        : "#f4f4f8",
      color: active ? "#ffffff" : "#545b6d",
    }),

    selectorIcon: {
      fontSize: "24px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },

    formCard: {
      backgroundColor: "#ffffff",
      borderRadius: "28px",
      padding: "34px",
      boxShadow: "0 8px 24px rgba(0,0,0,0.05)",
    },

    formGrid: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "26px 28px",
      marginBottom: "26px",
    },

    fieldWrap: {
      display: "flex",
      flexDirection: "column",
      gap: "10px",
    },

    label: {
      fontSize: "20px",
      fontWeight: 800,
      color: "#1f2b3d",
    },

    inputRow: {
      display: "flex",
      alignItems: "stretch",
      gap: "14px",
    },

    iconBox: (bg, color) => ({
      width: "70px",
      minWidth: "70px",
      height: "70px",
      borderRadius: "18px",
      backgroundColor: bg,
      color,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "32px",
    }),

    input: {
      width: "100%",
      height: "70px",
      border: "none",
      outline: "none",
      borderRadius: "18px",
      backgroundColor: "#e8f5fb",
      padding: "0 18px",
      fontSize: "18px",
      color: "#1f2b3d",
      boxSizing: "border-box",
    },

    select: {
      width: "100%",
      height: "70px",
      border: "none",
      outline: "none",
      borderRadius: "18px",
      backgroundColor: "#e8f5fb",
      padding: "0 18px",
      fontSize: "18px",
      color: "#1f2b3d",
      appearance: "none",
      boxSizing: "border-box",
      cursor: "pointer",
    },

    selectWrap: {
      position: "relative",
      width: "100%",
    },

    selectArrow: {
      position: "absolute",
      right: "18px",
      top: "50%",
      transform: "translateY(-50%)",
      pointerEvents: "none",
      color: "#4f5b6d",
      fontSize: "24px",
      display: "flex",
    },

    textareaWrap: {
      display: "flex",
      flexDirection: "column",
      gap: "10px",
      marginBottom: "28px",
    },

    textareaRow: {
      display: "flex",
      gap: "14px",
      alignItems: "flex-start",
    },

    textarea: {
      width: "100%",
      minHeight: "160px",
      border: "none",
      outline: "none",
      borderRadius: "18px",
      backgroundColor: "#e8f5fb",
      padding: "18px",
      fontSize: "18px",
      color: "#1f2b3d",
      resize: "none",
      boxSizing: "border-box",
      fontFamily: "Arial, sans-serif",
    },

    footerButtons: {
      display: "flex",
      justifyContent: "flex-end",
      gap: "16px",
    },

    cancelButton: {
      border: "none",
      height: "58px",
      padding: "0 28px",
      borderRadius: "16px",
      backgroundColor: "#efedf6",
      color: "#5d6475",
      fontSize: "18px",
      fontWeight: 700,
      cursor: "pointer",
    },

    saveButton: {
      border: "none",
      height: "58px",
      padding: "0 32px",
      borderRadius: "16px",
      backgroundColor: "#2f2b7b",
      color: "#ffffff",
      fontSize: "18px",
      fontWeight: 700,
      cursor: "pointer",
      boxShadow: "0 8px 18px rgba(47,43,123,0.20)",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.bannerWrap}>
        <button type="button" style={styles.backButton} onClick={() => navigate(-1)}>
          <HiOutlineArrowLeft />
        </button>
      </div>

      <div style={styles.container}>
        <div style={styles.headingWrap}>
          <div style={styles.heading}>Tambah Transaksi</div>
          <div style={styles.subheading}>
            Catat pemasukan dan pengeluaran harianmu
          </div>
        </div>

        <div style={styles.typeBar}>
          <button
            type="button"
            style={styles.sideIconButton}
            onClick={() => navigate(-1)}
          >
            ×
          </button>

          <div style={styles.selectorWrap}>
            <button
              type="button"
              style={styles.selectorButton(
                transactionType === "pengeluaran",
                "pengeluaran"
              )}
              onClick={() => setTransactionType("pengeluaran")}
            >
              <span style={styles.selectorIcon}>
                <HiArrowUpRight />
              </span>
              Pengeluaran
            </button>

            <button
              type="button"
              style={styles.selectorButton(
                transactionType === "pemasukan",
                "pemasukan"
              )}
              onClick={() => setTransactionType("pemasukan")}
            >
              <span style={styles.selectorIcon}>
                <HiArrowDownLeft />
              </span>
              Pemasukan
            </button>
          </div>

          <button
            type="submit"
            form="transaction-form"
            style={styles.confirmButton}
          >
            <HiOutlineCheck />
          </button>
        </div>

        <form id="transaction-form" style={styles.formCard} onSubmit={handleSubmit}>
          <div style={styles.formGrid}>
            <div style={styles.fieldWrap}>
              <label style={styles.label}>Tanggal</label>
              <div style={styles.inputRow}>
                <div style={styles.iconBox("#edf3ff", "#3b82f6")}>
                  <HiOutlineCalendarDays />
                </div>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  style={styles.input}
                />
              </div>
            </div>

            <div style={styles.fieldWrap}>
              <label style={styles.label}>Nominal</label>
              <div style={styles.inputRow}>
                <div style={styles.iconBox("#f1edff", "#7b5ce6")}>Rp</div>
                <input
                  type="number"
                  placeholder="Rp 0"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  style={styles.input}
                />
              </div>
            </div>

            <div style={styles.fieldWrap}>
              <label style={styles.label}>Kategori</label>
              <div style={styles.inputRow}>
                <div style={styles.iconBox("#f3efff", "#8b5cf6")}>
                  <HiOutlineDocumentText />
                </div>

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

            <div style={styles.fieldWrap}>
              <label style={styles.label}>Deskripsi</label>
              <div style={styles.inputRow}>
                <div style={styles.iconBox("#edf7ff", "#4f9cf9")}>
                  <HiOutlinePencilSquare />
                </div>
                <input
                  type="text"
                  placeholder="Deskripsi singkat"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  style={styles.input}
                />
              </div>
            </div>
          </div>

          <div style={styles.textareaWrap}>
            <label style={styles.label}>Catatan</label>
            <div style={styles.textareaRow}>
              <div style={styles.iconBox("#e8fbf5", "#22b693")}>
                <HiOutlinePencilSquare />
              </div>
              <textarea
                placeholder="Catatan tambahan (opsional)"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                style={styles.textarea}
              />
            </div>
          </div>

          <div style={styles.footerButtons}>
            <button
              type="button"
              style={styles.cancelButton}
              onClick={() => navigate(-1)}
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
  );
}

export default AddTransaction;