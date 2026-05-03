function DateFilterModal({
  isDateModalOpen,
  setIsDateModalOpen,
  applyQuickFilter,
  rangeStart,
  setRangeStart,
  rangeEnd,
  setRangeEnd,
  applyRangeFilter,
}) {
  if (!isDateModalOpen) return null;

  const styles = {
    dateModalOverlay: {
      position: "fixed",
      inset: 0,
      backgroundColor: "rgba(0,0,0,0.18)",
      zIndex: 999,
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "center",
    },
    dateModalSheet: {
      width: "100%",
      maxWidth: "430px",
      height: "100vh",
      backgroundColor: "#f6f6f6",
      display: "flex",
      flexDirection: "column",
    },
    dateModalHeader: {
      height: "68px",
      backgroundColor: "#ef5b93",
      color: "#fff",
      display: "flex",
      alignItems: "center",
      padding: "0 18px",
      gap: "14px",
      fontSize: "18px",
      fontWeight: 600,
    },
    dateModalClose: {
      border: "none",
      background: "transparent",
      color: "#fff",
      fontSize: "28px",
      cursor: "pointer",
      padding: 0,
      lineHeight: 1,
    },
    dateModalTitle: {
      fontSize: "18px",
      fontWeight: 500,
    },
    dateModalBody: {
      flex: 1,
      overflowY: "auto",
      backgroundColor: "#fff",
    },
    dateSectionLabel: {
      fontSize: "14px",
      color: "#a0a0a0",
      padding: "16px 28px 8px",
    },
    dateOption: {
      width: "100%",
      border: "none",
      backgroundColor: "#fff",
      borderBottom: "1px solid #efefef",
      textAlign: "left",
      padding: "22px 28px",
      fontSize: "18px",
      color: "#333",
      cursor: "pointer",
    },
    rangeRow: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      borderBottom: "1px solid #efefef",
      padding: "18px 28px",
    },
    rangeLabel: {
      fontSize: "18px",
      color: "#333",
    },
    rangeInput: {
      border: "none",
      background: "transparent",
      fontSize: "18px",
      color: "#777",
      outline: "none",
      textAlign: "right",
    },
    dateModalFooter: {
      padding: "14px 20px 24px",
      backgroundColor: "#fff",
    },
    dateOkButton: {
      width: "100%",
      border: "none",
      background: "transparent",
      color: "#ef5b93",
      fontSize: "18px",
      fontWeight: 700,
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.dateModalOverlay}>
      <div style={styles.dateModalSheet}>
        <div style={styles.dateModalHeader}>
          <button
            type="button"
            style={styles.dateModalClose}
            onClick={() => setIsDateModalOpen(false)}
          >
            ✕
          </button>
          <span style={styles.dateModalTitle}>Tanggal</span>
        </div>

        <div style={styles.dateModalBody}>
          <div style={styles.dateSectionLabel}>Jalan pintas</div>

          <button type="button" style={styles.dateOption} onClick={() => applyQuickFilter("all", "Semua")}>
            Semua
          </button>
          <button type="button" style={styles.dateOption} onClick={() => applyQuickFilter("today", "Hari ini")}>
            Hari ini
          </button>
          <button type="button" style={styles.dateOption} onClick={() => applyQuickFilter("yesterday", "Kemarin")}>
            Kemarin
          </button>
          <button type="button" style={styles.dateOption} onClick={() => applyQuickFilter("thisWeek", "Minggu ini")}>
            Minggu ini
          </button>
          <button type="button" style={styles.dateOption} onClick={() => applyQuickFilter("lastWeek", "Minggu lalu")}>
            Minggu lalu
          </button>
          <button type="button" style={styles.dateOption} onClick={() => applyQuickFilter("thisMonth", "Bulan ini")}>
            Bulan ini
          </button>
          <button type="button" style={styles.dateOption} onClick={() => applyQuickFilter("lastMonth", "Bulan lalu")}>
            Bulan lalu
          </button>
          <button type="button" style={styles.dateOption} onClick={() => applyQuickFilter("thisYear", "Tahun ini")}>
            Tahun ini
          </button>
          <button type="button" style={styles.dateOption} onClick={() => applyQuickFilter("lastYear", "Tahun lalu")}>
            Tahun lalu
          </button>

          <div style={styles.dateSectionLabel}>Rentang tanggal</div>

          <div style={styles.rangeRow}>
            <label style={styles.rangeLabel}>Awal</label>
            <input
              type="date"
              value={rangeStart}
              onChange={(e) => setRangeStart(e.target.value)}
              style={styles.rangeInput}
            />
          </div>

          <div style={styles.rangeRow}>
            <label style={styles.rangeLabel}>Akhir</label>
            <input
              type="date"
              value={rangeEnd}
              onChange={(e) => setRangeEnd(e.target.value)}
              style={styles.rangeInput}
            />
          </div>
        </div>

        <div style={styles.dateModalFooter}>
          <button type="button" style={styles.dateOkButton} onClick={applyRangeFilter}>
            OK
          </button>
        </div>
      </div>
    </div>
  );
}

export default DateFilterModal;