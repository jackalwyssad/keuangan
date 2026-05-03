import {
  HiOutlineCalendarDays,
  HiOutlineClock,
  HiOutlinePencilSquare,
  HiOutlineTrash,
  HiOutlinePlus,
} from "react-icons/hi2";

function SavingTargetList({
  targets,
  formatRupiah,
  formatDate,
  onEdit,
  onDelete,
  onAddSaving,
}) {
  const getProgress = (saved, target) => {
    if (!target) return 0;
    return Math.min(Math.round((saved / target) * 100), 100);
  };

  const getStatus = (progress) => {
    if (progress >= 100) return { label: "Selesai", bg: "#e4fbf5", color: "#22b693" };
    if (progress >= 50) return { label: "On Track", bg: "#eee9ff", color: "#7b5ce6" };
    return { label: "Butuh Fokus", bg: "#ffe6ef", color: "#f72d73" };
  };

  const styles = {
    wrap: { marginBottom: "28px" },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "18px",
    },
    title: {
      fontSize: "28px",
      fontWeight: 800,
      color: "#1f2b3d",
    },
    list: {
      display: "flex",
      flexDirection: "column",
      gap: "16px",
    },
    item: {
      backgroundColor: "#ffffff",
      borderRadius: "22px",
      padding: "18px 22px",
      display: "grid",
      gridTemplateColumns: "120px 1.4fr 1fr 1fr 150px",
      alignItems: "center",
      gap: "18px",
      boxShadow: "0 6px 18px rgba(0,0,0,0.04)",
    },
    thumb: (bg) => ({
      width: "108px",
      height: "108px",
      borderRadius: "20px",
      backgroundColor: bg || "#ebe4fb",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "52px",
    }),
    mainInfo: {
      display: "flex",
      flexDirection: "column",
      gap: "10px",
    },
    itemTitle: {
      fontSize: "18px",
      fontWeight: 800,
      color: "#1f2b3d",
    },
    amountText: {
      fontSize: "14px",
      color: "#4f5b6d",
      fontWeight: 600,
    },
    progressRow: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
    },
    progressBar: {
      flex: 1,
      height: "8px",
      borderRadius: "999px",
      backgroundColor: "#eceaf3",
      overflow: "hidden",
    },
    progressFill: (width, color) => ({
      width: `${width}%`,
      height: "100%",
      backgroundColor: color || "#7b5ce6",
      borderRadius: "999px",
    }),
    progressLabel: {
      minWidth: "42px",
      fontSize: "14px",
      fontWeight: 700,
      color: "#1f2b3d",
      textAlign: "right",
    },
    metaInfo: {
      display: "flex",
      flexDirection: "column",
      gap: "12px",
      color: "#4f5b6d",
      fontSize: "14px",
      fontWeight: 500,
    },
    metaRow: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
    },
    statusWrap: {
      display: "flex",
      flexDirection: "column",
      gap: "12px",
      alignItems: "flex-start",
    },
    badge: (bg, color) => ({
      backgroundColor: bg,
      color,
      borderRadius: "999px",
      padding: "10px 14px",
      fontSize: "14px",
      fontWeight: 700,
    }),
    monthlyText: {
      fontSize: "14px",
      color: "#4f5b6d",
      fontWeight: 500,
      lineHeight: 1.5,
    },
    monthlyValue: {
      fontSize: "15px",
      color: "#1f2b3d",
      fontWeight: 800,
    },
    actions: {
      display: "flex",
      flexDirection: "column",
      gap: "10px",
      alignItems: "flex-end",
    },
    addSavingBtn: {
      height: "38px",
      border: "none",
      borderRadius: "12px",
      backgroundColor: "#e4fbf5",
      color: "#22b693",
      fontSize: "14px",
      fontWeight: 800,
      padding: "0 12px",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: "6px",
    },
    actionRow: {
      display: "flex",
      gap: "8px",
    },
    actionBtn: (color, bg) => ({
      width: "38px",
      height: "38px",
      borderRadius: "12px",
      border: "none",
      backgroundColor: bg,
      color,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "18px",
      cursor: "pointer",
    }),
    empty: {
      backgroundColor: "#ffffff",
      borderRadius: "22px",
      padding: "30px",
      textAlign: "center",
      color: "#6f7485",
      fontWeight: 600,
    },
  };

  return (
    <div style={styles.wrap}>
      <div style={styles.header}>
        <div style={styles.title}>Daftar Target</div>
      </div>

      {targets.length === 0 ? (
        <div style={styles.empty}>Belum ada target tabungan.</div>
      ) : (
        <div style={styles.list}>
          {targets.map((item) => {
            const progress = getProgress(item.saved_amount, item.target_amount);
            const status = getStatus(progress);

            return (
              <div key={item.id} style={styles.item}>
                <div style={styles.thumb(item.thumbBg || "#ebe4fb")}>{item.icon || "🎯"}</div>

                <div style={styles.mainInfo}>
                  <div style={styles.itemTitle}>{item.name}</div>
                  <div style={styles.amountText}>
                    {formatRupiah(item.saved_amount)} / {formatRupiah(item.target_amount)}
                  </div>

                  <div style={styles.progressRow}>
                    <div style={styles.progressBar}>
                      <div style={styles.progressFill(progress, item.color || "#7b5ce6")} />
                    </div>
                    <div style={styles.progressLabel}>{progress}%</div>
                  </div>
                </div>

                <div style={styles.metaInfo}>
                  <div style={styles.metaRow}>
                    <HiOutlineCalendarDays />
                    <span>Target {formatDate(item.deadline)}</span>
                  </div>
                  <div style={styles.metaRow}>
                    <HiOutlineClock />
                    <span>Progress {progress}%</span>
                  </div>
                </div>

                <div style={styles.statusWrap}>
                  <div style={styles.badge(status.bg, status.color)}>
                    {status.label}
                  </div>
                  <div style={styles.monthlyText}>
                    {item.notes || ""}
                  </div>
                </div>

                <div style={styles.actions}>
                  <button
                    type="button"
                    style={styles.addSavingBtn}
                    onClick={() => onAddSaving(item)}
                  >
                    <HiOutlinePlus />
                    Tambah
                  </button>

                  <div style={styles.actionRow}>
                    <button
                      type="button"
                      style={styles.actionBtn("#7b5ce6", "#f3efff")}
                      onClick={() => onEdit(item)}
                    >
                      <HiOutlinePencilSquare />
                    </button>

                    <button
                      type="button"
                      style={styles.actionBtn("#f72d73", "#ffe4ef")}
                      onClick={() => onDelete(item.id)}
                    >
                      <HiOutlineTrash />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default SavingTargetList;