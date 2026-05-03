import { useEffect, useState } from "react";
import { HiOutlineXMark } from "react-icons/hi2";

const formatRupiahInput = (value) => {
  const numberOnly = String(value).replace(/\D/g, "");
  if (!numberOnly) return "";
  return new Intl.NumberFormat("id-ID").format(Number(numberOnly));
};

const parseRupiahInput = (value) =>
  Number(String(value).replace(/\D/g, ""));

const frequencyToRepeat = {
  "Sekali": "none",
  "Setiap hari": "daily",
  "Setiap minggu": "weekly",
  "Setiap bulan": "monthly",
  "Setiap tahun": "monthly",
};

const repeatToFrequency = {
  "none": "Sekali",
  "daily": "Setiap hari",
  "weekly": "Setiap minggu",
  "monthly": "Setiap bulan",
};

const hours = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, "0"));
const minutes = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, "0"));

const getTodayDate = () => new Date().toISOString().split("T")[0];

function ScheduleModal({ isOpen, onClose, onSubmit, editData }) {
  const [formData, setFormData] = useState({
    title: "",
    notes: "",
    type: "pengeluaran",
    amount: "",
    date: getTodayDate(),
    hour: "08",
    minute: "00",
    frequency: "Sekali",
    status: "Mendatang",
  });

  useEffect(() => {
    if (!isOpen) return;

    if (editData && typeof editData === "object") {
      const scheduleTime = editData.time || "08:00";
      const splitTime = scheduleTime.split(":");
      setFormData({
        title: editData.title || "",
        notes: editData.notes || "",
        type: editData.type || "pengeluaran",
        amount: editData.amount ? formatRupiahInput(String(editData.amount)) : "",
        date: editData.date || getTodayDate(),
        hour: splitTime[0] || "08",
        minute: splitTime[1] || "00",
        frequency: repeatToFrequency[editData.repeat] || "Sekali",
        status: editData.status || "Mendatang",
      });
    } else {
      setFormData({
        title: "",
        notes: "",
        type: "pengeluaran",
        amount: "",
        date: getTodayDate(),
        hour: "08",
        minute: "00",
        frequency: "Sekali",
        status: "Mendatang",
      });
    }
  }, [isOpen, editData]);

  if (!isOpen) return null;

  const updateField = (field, value) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

  const changeType = (newType) =>
    setFormData((prev) => ({ ...prev, type: newType }));

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      alert("Mohon isi nama jadwal");
      return;
    }
    if (!parseRupiahInput(formData.amount)) {
      alert("Mohon isi jumlah nominal");
      return;
    }

    const scheduleData = {
      title: formData.title.trim(),
      notes: formData.notes.trim(),
      type: formData.type,
      amount: parseRupiahInput(formData.amount),
      date: formData.date,
      time: `${formData.hour}:${formData.minute}`,
      repeat: frequencyToRepeat[formData.frequency] || "none",
      status: formData.status,
    };

    try {
      await onSubmit(scheduleData);
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        (err?.response?.data?.errors
          ? Object.values(err.response.data.errors).flat().join("\n")
          : null) ||
        "Gagal menyimpan jadwal. Coba lagi.";
      alert(msg);
    }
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
      maxWidth: "540px",
      backgroundColor: "#ffffff",
      borderRadius: "22px",
      padding: "22px",
      boxShadow: "0 20px 40px rgba(20,18,80,0.18)",
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      marginBottom: "18px",
    },
    titleStyle: {
      fontSize: "26px",
      fontWeight: 800,
      color: "#1f2b3d",
    },
    subtitleStyle: {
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
    tabs: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      backgroundColor: "#f6f7fb",
      borderRadius: "12px",
      marginBottom: "14px",
      overflow: "hidden",
      border: "1px solid #ececf4",
    },
    tab: (active, tabType) => ({
      border: "none",
      padding: "14px",
      fontWeight: 800,
      cursor: "pointer",
      backgroundColor: active
        ? tabType === "pemasukan"
          ? "#e4fbf5"
          : "#ffeaf1"
        : "transparent",
      color: active
        ? tabType === "pemasukan"
          ? "#22b693"
          : "#f72d73"
        : "#5d6475",
    }),
    form: {
      display: "flex",
      flexDirection: "column",
      gap: "12px",
    },
    row: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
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
      backgroundColor: "#ffffff",
    },
    textarea: {
      width: "100%",
      minHeight: "78px",
      borderRadius: "12px",
      border: "1px solid #e8e8f0",
      padding: "12px 14px",
      boxSizing: "border-box",
      outline: "none",
      resize: "none",
      fontSize: "15px",
      fontFamily: "Arial, sans-serif",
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
            <div style={styles.titleStyle}>
              {editData ? "Edit Jadwal" : "Tambah Jadwal"}
            </div>
            <div style={styles.subtitleStyle}>
              Atur jadwal pemasukan atau pengeluaran
            </div>
          </div>

          <button type="button" style={styles.closeBtn} onClick={onClose}>
            <HiOutlineXMark />
          </button>
        </div>

        <div style={styles.tabs}>
          <button
            type="button"
            style={styles.tab(formData.type === "pemasukan", "pemasukan")}
            onClick={() => changeType("pemasukan")}
          >
            ↓ Pemasukan
          </button>

          <button
            type="button"
            style={styles.tab(formData.type === "pengeluaran", "pengeluaran")}
            onClick={() => changeType("pengeluaran")}
          >
            ↑ Pengeluaran
          </button>
        </div>

        <form style={styles.form} onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Nama jadwal"
            value={formData.title}
            onChange={(e) => updateField("title", e.target.value)}
            style={styles.input}
          />

          <input
            type="text"
            placeholder="Rp 0 (jumlah nominal)"
            value={formData.amount}
            onChange={(e) => updateField("amount", formatRupiahInput(e.target.value))}
            style={styles.input}
          />

          <textarea
            placeholder="Catatan singkat (opsional)"
            value={formData.notes}
            onChange={(e) => updateField("notes", e.target.value)}
            style={styles.textarea}
          />

          <div style={styles.row}>
            <select
              value={formData.frequency}
              onChange={(e) => updateField("frequency", e.target.value)}
              style={styles.input}
            >
              <option value="Sekali">Sekali</option>
              <option value="Setiap hari">Setiap hari</option>
              <option value="Setiap minggu">Setiap minggu</option>
              <option value="Setiap bulan">Setiap bulan</option>
            </select>

            <select
              value={formData.status}
              onChange={(e) => updateField("status", e.target.value)}
              style={styles.input}
            >
              <option value="Mendatang">Mendatang</option>
              <option value="Selesai">Selesai</option>
              <option value="Dibatalkan">Dibatalkan</option>
            </select>
          </div>

          <div style={styles.row}>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => updateField("date", e.target.value)}
              style={styles.input}
            />

            <div style={styles.row}>
              <select
                value={formData.hour}
                onChange={(e) => updateField("hour", e.target.value)}
                style={styles.input}
              >
                {hours.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>

              <select
                value={formData.minute}
                onChange={(e) => updateField("minute", e.target.value)}
                style={styles.input}
              >
                {minutes.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>
          </div>

          <button type="submit" style={styles.saveBtn}>
            {editData ? "Simpan Perubahan" : "Simpan Jadwal"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ScheduleModal;