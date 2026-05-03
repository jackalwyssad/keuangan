import { useState, useEffect } from "react";
import {
  HiOutlineXMark,
  HiOutlineChevronDown,
  HiOutlinePlus,
} from "react-icons/hi2";
import { transactionAPI, categoryAPI } from "../api/api";

const getTodayDate = () => {
  return new Date().toISOString().split("T")[0];
};

const formatRupiahInput = (value) => {
  const numberOnly = value.replace(/\D/g, "");

  if (!numberOnly) return "";

  return new Intl.NumberFormat("id-ID").format(Number(numberOnly));
};

const parseRupiahInput = (value) => {
  return Number(value.replace(/\D/g, ""));
};

function TransactionFormCompact({ onClose, onSuccess, editData }) {
  const [type, setType] = useState(editData?.type || "pemasukan");
  const [amount, setAmount] = useState(
    editData?.amount ? formatRupiahInput(String(editData.amount)) : ""
  );
  // Default to the category ID if editData is provided
  const [categoryId, setCategoryId] = useState(editData?.category?.id || "");
  const [date, setDate] = useState(editData?.date || getTodayDate());
  const [notes, setNotes] = useState(
    editData?.notes || editData?.description || ""
  );

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await categoryAPI.getAll();
        const payload = res.data?.data || res.data || [];
        setCategories(Array.isArray(payload) ? payload : (payload.items || []));
      } catch (err) {
        console.error("Gagal load kategori:", err);
      }
    };
    fetchCategories();
  }, []);

  const categoryOptions = categories.filter((c) => c.type === type);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const parsedAmount = parseRupiahInput(amount);

    if (!parsedAmount || !categoryId) {
      alert("Mohon isi jumlah dan kategori terlebih dahulu");
      return;
    }

    const transactionData = {
      type,
      date,
      amount: parsedAmount,
      category_id: categoryId,
      description:
        notes ||
        (type === "pemasukan" ? "Pemasukan baru" : "Pengeluaran baru"),
      notes,
    };

    try {
      setLoading(true);
      if (editData?.id) {
        await transactionAPI.update(editData.id, transactionData);
      } else {
        await transactionAPI.create(transactionData);
      }
      if (onSuccess) onSuccess();
      if (onClose) onClose();
    } catch (err) {
      console.error("Gagal menyimpan transaksi:", err);
      alert("Gagal menyimpan transaksi. Coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    modalCard: {
      width: "100%",
      maxWidth: "520px",
      backgroundColor: "#ffffff",
      borderRadius: "20px",
      padding: "22px",
      boxShadow: "0 20px 40px rgba(20, 18, 80, 0.18)",
    },

    header: {
      display: "flex",
      justifyContent: "space-between",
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
    },

    closeBtn: {
      border: "none",
      background: "transparent",
      fontSize: "26px",
      cursor: "pointer",
    },

    typeTabs: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      backgroundColor: "#f6f7fb",
      borderRadius: "12px",
      marginBottom: "18px",
      overflow: "hidden",
      border: "1px solid #ececf4",
    },

    typeTab: (active, tabType) => ({
      border: "none",
      padding: "14px",
      fontWeight: 700,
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

    input: {
      width: "100%",
      height: "48px",
      borderRadius: "12px",
      border: "1px solid #e8e8f0",
      padding: "0 14px",
      marginBottom: "12px",
      boxSizing: "border-box",
      outline: "none",
      fontSize: "15px",
      color: "#1f2b3d",
    },

    selectRow: {
      display: "grid",
      gridTemplateColumns: "1fr 46px",
      gap: "10px",
      marginBottom: "12px",
    },

    selectWrap: {
      position: "relative",
    },

    select: {
      width: "100%",
      height: "48px",
      borderRadius: "12px",
      border: "1px solid #e8e8f0",
      padding: "0 40px 0 14px",
      boxSizing: "border-box",
      appearance: "none",
      outline: "none",
      fontSize: "15px",
      color: "#1f2b3d",
      backgroundColor: "#ffffff",
    },

    chevron: {
      position: "absolute",
      right: "12px",
      top: "50%",
      transform: "translateY(-50%)",
      color: "#7b8190",
      fontSize: "20px",
      pointerEvents: "none",
      display: "flex",
    },

    addBtn: {
      border: "none",
      borderRadius: "12px",
      backgroundColor: "#6f5cff",
      color: "#fff",
      fontSize: "22px",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },

    textarea: {
      width: "100%",
      borderRadius: "12px",
      border: "1px solid #e8e8f0",
      padding: "12px",
      minHeight: "80px",
      marginBottom: "16px",
      boxSizing: "border-box",
      resize: "none",
      outline: "none",
      fontFamily: "Arial, sans-serif",
      fontSize: "15px",
      color: "#1f2b3d",
    },

    saveBtn: {
      width: "100%",
      height: "50px",
      borderRadius: "14px",
      border: "none",
      background: "linear-gradient(90deg, #6f5cff 0%, #5a4df0 100%)",
      color: "#fff",
      fontWeight: 800,
      fontSize: "16px",
      cursor: "pointer",
      boxShadow: "0 10px 18px rgba(90,77,240,0.18)",
    },
  };

  return (
    <div style={styles.modalCard}>
      <div style={styles.header}>
        <div>
          <div style={styles.title}>
            {editData ? "Edit Transaksi" : "Tambah Transaksi"}
          </div>
          <div style={styles.subtitle}>
            {editData
              ? "Ubah data transaksi kamu"
              : "Catat pemasukan atau pengeluaranmu"}
          </div>
        </div>

        <button type="button" onClick={onClose} style={styles.closeBtn}>
          <HiOutlineXMark />
        </button>
      </div>

      <div style={styles.typeTabs}>
        <button
          type="button"
          style={styles.typeTab(type === "pemasukan", "pemasukan")}
          onClick={() => {
            setType("pemasukan");
            setCategoryId("");
          }}
        >
          ↓ Pemasukan
        </button>

        <button
          type="button"
          style={styles.typeTab(type === "pengeluaran", "pengeluaran")}
          onClick={() => {
            setType("pengeluaran");
            setCategoryId("");
          }}
        >
          ↑ Pengeluaran
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Rp 0"
          value={amount}
          onChange={(e) => setAmount(formatRupiahInput(e.target.value))}
          style={styles.input}
        />

        <div style={styles.selectRow}>
          <div style={styles.selectWrap}>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              style={styles.select}
            >
              <option value="">Pilih kategori</option>
              {categoryOptions.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>

            <div style={styles.chevron}>
              <HiOutlineChevronDown />
            </div>
          </div>

          <button type="button" style={styles.addBtn}>
            <HiOutlinePlus />
          </button>
        </div>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          style={styles.input}
        />

        <textarea
          placeholder="Tulis catatan..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          style={styles.textarea}
        />

        <button type="submit" style={styles.saveBtn} disabled={loading}>
          {loading ? "Menyimpan..." : editData ? "Simpan Perubahan" : "Simpan Transaksi"}
        </button>
      </form>
    </div>
  );
}

export default TransactionFormCompact;