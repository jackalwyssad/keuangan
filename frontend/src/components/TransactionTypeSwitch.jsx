import { HiArrowUpRight, HiArrowDownLeft } from "react-icons/hi2";
import { useNavigate } from "react-router-dom";

function TransactionTypeSwitch({ activeType }) {
  const navigate = useNavigate();

  const styles = {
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
  };

  return (
    <div style={styles.selectorWrap}>
      <button
        type="button"
        style={styles.selectorButton(activeType === "pengeluaran", "pengeluaran")}
        onClick={() => navigate("/add-expense")}
      >
        <span style={styles.selectorIcon}>
          <HiArrowUpRight />
        </span>
        Pengeluaran
      </button>

      <button
        type="button"
        style={styles.selectorButton(activeType === "pemasukan", "pemasukan")}
        onClick={() => navigate("/add-income")}
      >
        <span style={styles.selectorIcon}>
          <HiArrowDownLeft />
        </span>
        Pemasukan
      </button>
    </div>
  );
}

export default TransactionTypeSwitch;