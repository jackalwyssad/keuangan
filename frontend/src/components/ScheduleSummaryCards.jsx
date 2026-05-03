import {
  HiOutlineCalendarDays,
  HiOutlineArrowDownTray,
  HiOutlineArrowUpTray,
  HiOutlineClock,
} from "react-icons/hi2";

function ScheduleSummaryCards({ schedules }) {
  const totalSchedules = schedules.length;

  const totalIncome = schedules.filter(
    (item) => item.type === "pemasukan"
  ).length;

  const totalExpense = schedules.filter(
    (item) => item.type === "pengeluaran"
  ).length;

  const upcoming = schedules.filter(
    (item) => item.status === "Mendatang" || item.status === "Aktif"
  ).length;

  const cards = [
    {
      title: "Total Jadwal",
      value: totalSchedules,
      subtitle: "semua jadwal",
      bg: "#ebe4fb",
      icon: <HiOutlineCalendarDays />,
      iconColor: "#7b5ce6",
    },
    {
      title: "Pemasukan",
      value: totalIncome,
      subtitle: "jadwal",
      bg: "#dff1ef",
      icon: <HiOutlineArrowDownTray />,
      iconColor: "#22b693",
    },
    {
      title: "Pengeluaran",
      value: totalExpense,
      subtitle: "jadwal",
      bg: "#ffe4ef",
      icon: <HiOutlineArrowUpTray />,
      iconColor: "#f72d73",
    },
    {
      title: "Mendatang",
      value: upcoming,
      subtitle: "jadwal aktif",
      bg: "#fff1d9",
      icon: <HiOutlineClock />,
      iconColor: "#f2b534",
    },
  ];

  const styles = {
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: "20px",
      marginBottom: "26px",
    },
    card: (bg) => ({
      backgroundColor: bg,
      borderRadius: "22px",
      padding: "20px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      minHeight: "120px",
      boxShadow: "0 6px 18px rgba(0,0,0,0.04)",
    }),
    left: {
      display: "flex",
      flexDirection: "column",
      gap: "8px",
    },
    title: {
      fontSize: "18px",
      fontWeight: 700,
      color: "#1f2b3d",
    },
    value: {
      fontSize: "36px",
      fontWeight: 800,
      color: "#1f2b3d",
      lineHeight: 1,
    },
    subtitle: {
      fontSize: "15px",
      fontWeight: 500,
      color: "#5d6475",
    },
    iconBox: (color) => ({
      width: "58px",
      height: "58px",
      borderRadius: "16px",
      backgroundColor: "#ffffff",
      color,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "30px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
    }),
  };

  return (
    <div style={styles.grid}>
      {cards.map((item, index) => (
        <div key={index} style={styles.card(item.bg)}>
          <div style={styles.left}>
            <div style={styles.title}>{item.title}</div>
            <div style={styles.value}>{item.value}</div>
            <div style={styles.subtitle}>{item.subtitle}</div>
          </div>

          <div style={styles.iconBox(item.iconColor)}>{item.icon}</div>
        </div>
      ))}
    </div>
  );
}

export default ScheduleSummaryCards;