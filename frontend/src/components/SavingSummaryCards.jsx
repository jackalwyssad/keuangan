import {
  HiOutlineWallet,
  HiOutlineArrowTrendingUp,
  HiOutlineChartPie,
  HiOutlineCalendarDays,
} from "react-icons/hi2";

function SavingSummaryCards({ targets, formatRupiah }) {
  const totalTarget = targets.reduce((sum, item) => sum + item.targetAmount, 0);
  const totalSaved = targets.reduce((sum, item) => sum + item.savedAmount, 0);

  const averageProgress =
    totalTarget > 0 ? Math.round((totalSaved / totalTarget) * 100) : 0;

  const finishedTargets = targets.filter(
    (item) => item.savedAmount >= item.targetAmount
  ).length;

  const cards = [
    {
      title: "Total Target",
      value: formatRupiah(totalTarget),
      subtitle: `${targets.length} target aktif`,
      bg: "#2f2b7b",
      color: "#ffffff",
      iconBg: "#ffffff",
      iconColor: "#6c7ae0",
      arrowBg: "rgba(255,255,255,0.12)",
      arrowColor: "#ffffff",
      icon: <HiOutlineWallet />,
    },
    {
      title: "Terkumpul",
      value: formatRupiah(totalSaved),
      subtitle: `${averageProgress}% dari total target`,
      bg: "#dff1ef",
      color: "#1f2b3d",
      iconBg: "#ffffff",
      iconColor: "#22b693",
      arrowBg: "#f6fbfb",
      arrowColor: "#22b693",
      icon: <HiOutlineArrowTrendingUp />,
    },
    {
      title: "Rata-rata Progress",
      value: `${averageProgress}%`,
      subtitle: "dari semua target",
      bg: "#ebe4fb",
      color: "#1f2b3d",
      iconBg: "#ffffff",
      iconColor: "#7b5ce6",
      arrowBg: "#f7f4ff",
      arrowColor: "#7b5ce6",
      icon: <HiOutlineChartPie />,
    },
    {
      title: "Target Selesai",
      value: finishedTargets,
      subtitle: `dari ${targets.length} target`,
      bg: "#fff1d9",
      color: "#1f2b3d",
      iconBg: "#ffffff",
      iconColor: "#f2b534",
      arrowBg: "#fffaf0",
      arrowColor: "#f2b534",
      icon: <HiOutlineCalendarDays />,
    },
  ];

  const styles = {
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: "22px",
      marginBottom: "28px",
    },
    card: (bg, color) => ({
      backgroundColor: bg,
      color,
      borderRadius: "22px",
      padding: "20px",
      minHeight: "132px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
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
    },
    value: {
      fontSize: "22px",
      fontWeight: 800,
      lineHeight: 1.2,
      wordBreak: "break-word",
    },
    subtitle: {
      fontSize: "14px",
      opacity: 0.9,
      fontWeight: 500,
    },
    right: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "14px",
    },
    iconBox: (bg, color) => ({
      width: "54px",
      height: "54px",
      borderRadius: "16px",
      backgroundColor: bg,
      color,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "28px",
      flexShrink: 0,
    }),
    arrowBox: (bg, color) => ({
      width: "36px",
      height: "36px",
      borderRadius: "50%",
      backgroundColor: bg,
      color,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "20px",
    }),
  };

  return (
    <div style={styles.grid}>
      {cards.map((item, index) => (
        <div key={index} style={styles.card(item.bg, item.color)}>
          <div style={styles.left}>
            <div style={styles.title}>{item.title}</div>
            <div style={styles.value}>{item.value}</div>
            <div style={styles.subtitle}>{item.subtitle}</div>
          </div>

          <div style={styles.right}>
            <div style={styles.iconBox(item.iconBg, item.iconColor)}>
              {item.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default SavingSummaryCards;