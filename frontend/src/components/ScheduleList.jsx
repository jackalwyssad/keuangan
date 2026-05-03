import {
  HiOutlineBolt,
  HiOutlineWifi,
  HiOutlineShoppingCart,
  HiOutlineAcademicCap,
  HiOutlinePencilSquare,
  HiOutlineTrash,
  HiOutlineBriefcase,
  HiOutlineHome,
  HiOutlineBanknotes,
} from "react-icons/hi2";

function ScheduleList({ schedules, formatDate, onEdit, onDelete }) {
  const getScheduleIcon = (category, type) => {
    const categoryName = typeof category === "object" ? category?.name : category;
    const name = (categoryName || "").toLowerCase();

    const iconMap = {
      gaji: {
        icon: <HiOutlineBanknotes />,
        bg: "#e4fbf5",
        color: "#22b693",
      },
      tagihan: {
        icon: <HiOutlineBolt />,
        bg: "#ffe4ef",
        color: "#f72d73",
      },
      internet: {
        icon: <HiOutlineWifi />,
        bg: "#ebe4fb",
        color: "#7b5ce6",
      },
      belanja: {
        icon: <HiOutlineShoppingCart />,
        bg: "#fff1d9",
        color: "#f2b534",
      },
      pendidikan: {
        icon: <HiOutlineAcademicCap />,
        bg: "#dff1ef",
        color: "#22b693",
      },
      rumah: {
        icon: <HiOutlineHome />,
        bg: "#fff3dc",
        color: "#f2b534",
      },
      kerja: {
        icon: <HiOutlineBriefcase />,
        bg: "#edf3ff",
        color: "#4f7cff",
      },
    };

    return (
      iconMap[name] || {
        icon:
          type === "pemasukan" ? (
            <HiOutlineBanknotes />
          ) : (
            <HiOutlineShoppingCart />
          ),
        bg: type === "pemasukan" ? "#e4fbf5" : "#ffe4ef",
        color: type === "pemasukan" ? "#22b693" : "#f72d73",
      }
    );
  };

  const getTypeStyle = (type) => {
    if (type === "pemasukan") {
      return {
        label: "Pemasukan",
        bg: "#e4fbf5",
        color: "#22b693",
      };
    }

    return {
      label: "Pengeluaran",
      bg: "#ffe4ef",
      color: "#f72d73",
    };
  };

  const getStatusStyle = (status) => {
    if (status === "Selesai") {
      return {
        bg: "#e4fbf5",
        color: "#22b693",
      };
    }

    if (status === "Mendatang") {
      return {
        bg: "#fff1d9",
        color: "#f2b534",
      };
    }

    return {
      bg: "#e4fbf5",
      color: "#22b693",
    };
  };

  const styles = {
    wrap: {
      backgroundColor: "#ffffff",
      borderRadius: "24px",
      boxShadow: "0 6px 18px rgba(0,0,0,0.04)",
      overflow: "hidden",
    },
    header: {
      display: "grid",
      gridTemplateColumns: "2fr 1fr 1.2fr 1fr 1fr 110px",
      padding: "16px 22px",
      fontSize: "15px",
      color: "#8a90a2",
      fontWeight: 700,
      borderBottom: "1px solid #f1f1f4",
      backgroundColor: "#fcfcfd",
    },
    row: {
      display: "grid",
      gridTemplateColumns: "2fr 1fr 1.2fr 1fr 1fr 110px",
      padding: "18px 22px",
      alignItems: "center",
      borderBottom: "1px solid #f3f3f6",
      gap: "10px",
    },
    firstCol: {
      display: "flex",
      alignItems: "center",
      gap: "16px",
    },
    iconBox: (bg, color) => ({
      width: "52px",
      height: "52px",
      borderRadius: "16px",
      backgroundColor: bg,
      color,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "24px",
      flexShrink: 0,
    }),
    textWrap: {
      display: "flex",
      flexDirection: "column",
      gap: "4px",
    },
    title: {
      fontSize: "17px",
      fontWeight: 800,
      color: "#1f2b3d",
    },
    subtitle: {
      fontSize: "14px",
      color: "#6f7485",
      fontWeight: 500,
    },
    chip: (bg, color) => ({
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: "fit-content",
      padding: "8px 14px",
      borderRadius: "999px",
      backgroundColor: bg,
      color,
      fontSize: "14px",
      fontWeight: 700,
    }),
    timeWrap: {
      display: "flex",
      flexDirection: "column",
      gap: "4px",
      color: "#1f2b3d",
      fontWeight: 600,
      fontSize: "15px",
    },
    frequency: {
      color: "#1f2b3d",
      fontWeight: 600,
      fontSize: "15px",
    },
    actions: {
      display: "flex",
      gap: "10px",
      justifyContent: "flex-end",
    },
    actionBtn: (color, bg) => ({
      width: "40px",
      height: "40px",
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
      padding: "28px",
      textAlign: "center",
      color: "#7b8190",
      fontSize: "15px",
      fontWeight: 600,
    },
  };

  return (
    <div style={styles.wrap}>
      <div style={styles.header}>
        <div>Nama Jadwal</div>
        <div>Tipe</div>
        <div>Waktu</div>
        <div>Frekuensi</div>
        <div>Status</div>
        <div style={{ textAlign: "right" }}>Aksi</div>
      </div>

      {schedules.length === 0 ? (
        <div style={styles.empty}>Belum ada jadwal keuangan.</div>
      ) : (
        schedules.map((item) => {
          const iconData = getScheduleIcon(item.category, item.type);
          const typeData = getTypeStyle(item.type);
          const statusData = getStatusStyle(item.status);

          return (
            <div key={item.id} style={styles.row}>
              <div style={styles.firstCol}>
                <div style={styles.iconBox(iconData.bg, iconData.color)}>
                  {iconData.icon}
                </div>

                <div style={styles.textWrap}>
                  <div style={styles.title}>{item.title}</div>
                  <div style={styles.subtitle}>
                    {item.notes || "Jadwal keuangan"}
                  </div>
                </div>
              </div>

              <div>
                <div style={styles.chip(typeData.bg, typeData.color)}>
                  {typeData.label}
                </div>
              </div>

              <div style={styles.timeWrap}>
                <span>{formatDate(item.date)}</span>
                <span>{item.time}</span>
              </div>

              <div style={styles.frequency}>
                {item.repeat === "none" ? "Sekali" :
                 item.repeat === "daily" ? "Setiap hari" :
                 item.repeat === "weekly" ? "Setiap minggu" :
                 item.repeat === "monthly" ? "Setiap bulan" :
                 item.frequency || "-"}
              </div>

              <div>
                <div style={styles.chip(statusData.bg, statusData.color)}>
                  {item.status}
                </div>
              </div>

              <div style={styles.actions}>
                <button
                  type="button"
                  style={styles.actionBtn("#7b5ce6", "#f4f1ff")}
                  onClick={() => onEdit(item)}
                >
                  <HiOutlinePencilSquare />
                </button>

                <button
                  type="button"
                  style={styles.actionBtn("#f72d73", "#fff0f5")}
                  onClick={() => onDelete(item.id)}
                >
                  <HiOutlineTrash />
                </button>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}

export default ScheduleList;