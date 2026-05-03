import {
  HiOutlineWallet,
  HiOutlineArrowDownCircle,
  HiOutlineArrowUpCircle,
} from "react-icons/hi2";

function SummaryCard({
  filterLabel,
  setIsDateModalOpen,
  totalBalance,
  totalIncome,
  totalExpense,
  formatRupiah,
}) {
  const baseTotal = Math.max(totalIncome + totalExpense, 1);
  const incomePercent = Math.round((totalIncome / baseTotal) * 100);
  const expensePercent = Math.round((totalExpense / baseTotal) * 100);

  const styles = {
    summaryCard: {
      position: "relative",
      marginTop: "-80px",
      backgroundColor: "#2f2b7b",
      borderRadius: "22px",
      padding: "18px 22px 22px",
      color: "#fff",
      overflow: "hidden",
      zIndex: 11,
      boxShadow: "0 14px 26px rgba(47,43,123,0.18)",
    },

    summaryDateBox: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      marginBottom: "18px",
      position: "relative",
      zIndex: 2,
    },

    summarySelect: {
      border: "1px solid rgba(255,255,255,0.14)",
      background: "rgba(255,255,255,0.08)",
      color: "#ffffff",
      fontSize: "13px",
      fontWeight: 700,
      borderRadius: "999px",
      padding: "8px 18px",
      outline: "none",
      cursor: "pointer",
      minWidth: "160px",
      textAlign: "center",
      boxShadow: "0 6px 14px rgba(0,0,0,0.08)",
    },

    summaryGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      alignItems: "stretch",
      position: "relative",
      zIndex: 2,
    },

    summaryItem: (withBorder = false) => ({
      padding: "14px 28px",
      display: "flex",
      alignItems: "center",
      gap: "18px",
      minHeight: "128px",
      borderRight: withBorder ? "1px solid rgba(255,255,255,0.16)" : "none",
    }),

    iconBox: (bg, color) => ({
      width: "86px",
      height: "86px",
      borderRadius: "24px",
      backgroundColor: bg,
      color,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "38px",
      flexShrink: 0,
      boxShadow: "0 8px 18px rgba(0,0,0,0.10)",
    }),

    infoWrap: {
      display: "flex",
      flexDirection: "column",
      gap: "8px",
      flex: 1,
      minWidth: 0,
    },

    title: {
      fontSize: "18px",
      fontWeight: 700,
      color: "#f3eeff",
      lineHeight: 1,
    },

    value: {
      fontSize: "24px",
      fontWeight: 800,
      color: "#ffffff",
      lineHeight: 1.2,
      whiteSpace: "nowrap",
    },

    labelRow: {
      display: "flex",
      alignItems: "center",
      gap: "6px",
      fontSize: "14px",
      fontWeight: 600,
      color: "#ddd9f6",
    },

    progressWrap: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      marginTop: "2px",
    },

    progressBar: {
      flex: 1,
      height: "12px",
      borderRadius: "999px",
      backgroundColor: "rgba(10, 9, 50, 0.55)",
      overflow: "hidden",
    },

    progressFill: (width, color) => ({
      width: `${width}%`,
      height: "100%",
      borderRadius: "999px",
      backgroundColor: color,
    }),

    progressText: {
      fontSize: "14px",
      fontWeight: 700,
      color: "#f3eeff",
      minWidth: "40px",
      textAlign: "right",
    },

    compareText: (color) => ({
      fontSize: "14px",
      fontWeight: 700,
      color,
    }),
  };

  return (
    <div style={styles.summaryCard}>
      <div
        style={{
          position: "absolute",
          left: "20px",
          top: "14px",
          width: "18px",
          height: "18px",
          borderRadius: "50%",
          backgroundColor: "#f2bf17",
          zIndex: 1,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "48px",
          top: "16px",
          width: "36px",
          height: "18px",
          borderRadius: "20px",
          backgroundColor: "#f72d73",
          transform: "rotate(20deg)",
          zIndex: 1,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "8px",
          top: "34px",
          width: "18px",
          height: "48px",
          borderRadius: "18px",
          backgroundColor: "#4bc3e7",
          transform: "rotate(28deg)",
          zIndex: 1,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: "30px",
          top: "28px",
          width: "18px",
          height: "48px",
          borderRadius: "18px",
          backgroundColor: "#4bc3e7",
          transform: "rotate(-28deg)",
          zIndex: 1,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: "8px",
          top: "42px",
          width: "18px",
          height: "42px",
          borderRadius: "18px",
          backgroundColor: "#f72d73",
          transform: "rotate(-30deg)",
          zIndex: 1,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: "24px",
          bottom: "24px",
          width: "12px",
          height: "12px",
          borderRadius: "50%",
          backgroundColor: "#f2bf17",
          zIndex: 1,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: "6px",
          bottom: "-8px",
          width: "40px",
          height: "40px",
          borderRadius: "50%",
          border: "10px solid rgba(28, 25, 102, 0.95)",
          zIndex: 1,
        }}
      />

      <div style={styles.summaryDateBox}>
        <button
          type="button"
          style={styles.summarySelect}
          onClick={() => setIsDateModalOpen(true)}
        >
          {filterLabel}
        </button>
      </div>

      <div style={styles.summaryGrid}>
        <div style={styles.summaryItem(true)}>
          <div style={styles.iconBox("#f3eeff", "#7b5ce6")}>
            <HiOutlineWallet />
          </div>

          <div style={styles.infoWrap}>
            <div style={styles.title}>Total</div>
            <div style={styles.value}>{formatRupiah(totalBalance)}</div>
            <div style={styles.labelRow}>
              <HiOutlineWallet color="#f72d73" size={16} />
              Total
            </div>
          </div>
        </div>

        <div style={styles.summaryItem(true)}>
          <div style={styles.iconBox("#dff7f3", "#22b693")}>
            <HiOutlineArrowDownCircle />
          </div>

          <div style={styles.infoWrap}>
            <div style={styles.title}>Pemasukan</div>
            <div style={styles.value}>{formatRupiah(totalIncome)}</div>

            <div style={styles.progressWrap}>
              <div style={styles.progressBar}>
                <div style={styles.progressFill(incomePercent, "#2ed7a1")} />
              </div>
              <div style={styles.progressText}>{incomePercent}%</div>
            </div>

            <div style={styles.compareText("#2ed7a1")}>
              ↑ +16,7% dari bulan lalu
            </div>
          </div>
        </div>

        <div style={styles.summaryItem(false)}>
          <div style={styles.iconBox("#ffe8f1", "#f72d73")}>
            <HiOutlineArrowUpCircle />
          </div>

          <div style={styles.infoWrap}>
            <div style={styles.title}>Pengeluaran</div>
            <div style={styles.value}>{formatRupiah(totalExpense)}</div>

            <div style={styles.progressWrap}>
              <div style={styles.progressBar}>
                <div style={styles.progressFill(expensePercent, "#ff4d8d")} />
              </div>
              <div style={styles.progressText}>{expensePercent}%</div>
            </div>

            <div style={styles.compareText("#ff4d8d")}>
              ↓ -8,3% dari bulan lalu
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SummaryCard;