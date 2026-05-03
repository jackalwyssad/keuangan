import { useState } from "react";
import { HiOutlineXMark } from "react-icons/hi2";

const formatRupiahInput = (value) => {
  const numberOnly = String(value).replace(/\D/g, "");
  if (!numberOnly) return "";
  return new Intl.NumberFormat("id-ID").format(Number(numberOnly));
};

const parseRupiahInput = (value) => {
  return Number(String(value).replace(/\D/g, ""));
};

function AddSavingAmountModal({ isOpen, onClose, onSubmit, target }) {
  const [amount, setAmount] = useState("");

  if (!isOpen || !target) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    const parsedAmount = parseRupiahInput(amount);

    if (!parsedAmount) {
      alert("Masukkan nominal tabungan");
      return;
    }

    onSubmit(parsedAmount);
    setAmount("");
  };

  const styles = {
    overlay: {
      position: "fixed",
      inset: 0,
      backgroundColor: "rgba(25, 23, 70, 0.28)",
      backdropFilter: "blur(4px)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 1300,
    },
    modal: {
      width: "100%",
      maxWidth: "420px",
      backgroundColor: "#ffffff",
      borderRadius: "22px",
      padding: "22px",
      boxShadow: "0 20px 40px rgba(20, 18, 80, 0.18)",
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      marginBottom: "18px",
    },
    title: {
      fontSize: "24px",
      fontWeight: 800,
      color: "#1f2b3d",
    },
    subtitle: {
      fontSize: "14px",
      color: "#6f7485",
      marginTop: "6px",
    },
    closeBtn: {
      border: "none",
      backgroundColor: "transparent",
      fontSize: "24px",
      cursor: "pointer",
      color: "#5d6475",
    },
    targetBox: {
      backgroundColor: "#f7f4ff",
      borderRadius: "16px",
      padding: "14px",
      marginBottom: "14px",
      display: "flex",
      alignItems: "center",
      gap: "12px",
    },
    emoji: {
      width: "46px",
      height: "46px",
      borderRadius: "14px",
      backgroundColor: "#ebe4fb",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "26px",
    },
    targetName: {
      fontSize: "16px",
      fontWeight: 800,
      color: "#1f2b3d",
    },
    targetText: {
      fontSize: "13px",
      color: "#6f7485",
      marginTop: "4px",
    },
    input: {
      width: "100%",
      height: "50px",
      borderRadius: "14px",
      border: "1px solid #e8e8f0",
      padding: "0 14px",
      boxSizing: "border-box",
      outline: "none",
      fontSize: "16px",
      color: "#1f2b3d",
      marginBottom: "14px",
    },
    saveBtn: {
      width: "100%",
      height: "50px",
      borderRadius: "14px",
      border: "none",
      background: "linear-gradient(90deg, #6f5cff 0%, #5a4df0 100%)",
      color: "#ffffff",
      fontWeight: 800,
      fontSize: "16px",
      cursor: "pointer",
      boxShadow: "0 10px 18px rgba(90,77,240,0.18)",
    },
  };

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div style={styles.header}>
          <div>
            <div style={styles.title}>Tambah Tabungan</div>
            <div style={styles.subtitle}>Masukkan nominal yang kamu tabung</div>
          </div>

          <button type="button" style={styles.closeBtn} onClick={onClose}>
            <HiOutlineXMark />
          </button>
        </div>

        <div style={styles.targetBox}>
          <div style={styles.emoji}>{target.icon}</div>
          <div>
            <div style={styles.targetName}>{target.title}</div>
            <div style={styles.targetText}>
              Nominal akan ditambahkan ke target ini
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Contoh: 500.000"
            value={amount}
            onChange={(e) => setAmount(formatRupiahInput(e.target.value))}
            style={styles.input}
          />

          <button type="submit" style={styles.saveBtn}>
            Simpan Tabungan
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddSavingAmountModal;