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

function SavingTargetModal({ isOpen, onClose, onSubmit, editData }) {
  const [name, setName] = useState(editData?.name || "");
  const [icon, setIcon] = useState(editData?.icon || "🎯");
  const [savedAmount, setSavedAmount] = useState(
    editData?.saved_amount ? formatRupiahInput(editData.saved_amount) : ""
  );
  const [targetAmount, setTargetAmount] = useState(
    editData?.target_amount ? formatRupiahInput(editData.target_amount) : ""
  );
  const [deadline, setDeadline] = useState(editData?.deadline || "");
  const [notes, setNotes] = useState(editData?.notes || "");

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !targetAmount || !deadline) {
      alert("Mohon isi nama target, nominal target, dan tanggal target");
      return;
    }

    const data = {
      name,
      icon,
      saved_amount: parseRupiahInput(savedAmount),
      target_amount: parseRupiahInput(targetAmount),
      deadline,
      notes,
    };

    onSubmit(data);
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
      zIndex: 1200,
    },
    modal: {
      width: "100%",
      maxWidth: "520px",
      backgroundColor: "#ffffff",
      borderRadius: "22px",
      padding: "22px",
      boxShadow: "0 20px 40px rgba(20, 18, 80, 0.18)",
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      marginBottom: "18px",
    },
    title: {
      fontSize: "26px",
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
      fontSize: "26px",
      cursor: "pointer",
      color: "#5d6475",
    },
    form: {
      display: "flex",
      flexDirection: "column",
      gap: "12px",
    },
    row: {
      display: "grid",
      gridTemplateColumns: "80px 1fr",
      gap: "12px",
    },
    input: {
      width: "100%",
      height: "48px",
      borderRadius: "12px",
      border: "1px solid #e8e8f0",
      padding: "0 14px",
      boxSizing: "border-box",
      outline: "none",
      fontSize: "15px",
      color: "#1f2b3d",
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
      marginTop: "4px",
    },
  };

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div style={styles.header}>
          <div>
            <div style={styles.title}>
              {editData ? "Edit Target" : "Buat Target"}
            </div>
            <div style={styles.subtitle}>
              Atur target tabungan dan pantau progress-nya
            </div>
          </div>

          <button type="button" style={styles.closeBtn} onClick={onClose}>
            <HiOutlineXMark />
          </button>
        </div>

        <form style={styles.form} onSubmit={handleSubmit}>
          <div style={styles.row}>
            <input
              type="text"
              placeholder="Emoji"
              value={icon}
              onChange={(e) => setIcon(e.target.value)}
              style={styles.input}
            />

            <input
              type="text"
              placeholder="Nama target"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={styles.input}
            />
          </div>

          <input
            type="text"
            placeholder="Nominal terkumpul (opsional)"
            value={savedAmount}
            onChange={(e) => setSavedAmount(formatRupiahInput(e.target.value))}
            style={styles.input}
          />

          <input
            type="text"
            placeholder="Nominal target"
            value={targetAmount}
            onChange={(e) => setTargetAmount(formatRupiahInput(e.target.value))}
            style={styles.input}
          />

          <input
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            style={styles.input}
          />

          <input
            type="text"
            placeholder="Menabung per bulan"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            style={styles.input}
          />

          <button type="submit" style={styles.saveBtn}>
            {editData ? "Simpan Perubahan" : "Simpan Target"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default SavingTargetModal;