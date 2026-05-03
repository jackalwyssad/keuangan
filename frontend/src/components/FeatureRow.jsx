import {
  HiOutlineArrowRight,
  HiOutlineRocketLaunch,
  HiOutlineCalendarDays,
} from "react-icons/hi2";
import { useNavigate } from "react-router-dom";

function FeatureRow() {
  const navigate = useNavigate();

  const features = [
    {
      title: "Target Tabungan",
      subtitle: "Pantau dan capai tujuan tabunganmu",
      icon: <HiOutlineRocketLaunch />,
      cardBg: "#dff1ef",
      iconColor: "#22b693",
      arrowColor: "#22b693",
      path: "/target-tabungan",
    },
    {
      title: "Jadwal Keuangan",
      subtitle: "Kelola jadwal pemasukan & pengeluaran",
      icon: <HiOutlineCalendarDays />,
      cardBg: "#ebe4fb",
      iconColor: "#7b5ce6",
      arrowColor: "#7b5ce6",
      path: "/jadwal-keuangan",
    },
  ];

  const styles = {
    featureRow: {
      display: "grid",
      gridTemplateColumns: "repeat(2, 1fr)",
      gap: "24px",
      marginTop: "24px",
      padding: "0 54px",
    },

    featureCard: (cardBg) => ({
      backgroundColor: cardBg,
      borderRadius: "18px",
      minHeight: "114px",
      padding: "18px 20px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
      cursor: "pointer",
    }),

    leftSide: {
      display: "flex",
      alignItems: "center",
      gap: "18px",
    },

    iconBox: (iconColor) => ({
      width: "82px",
      height: "82px",
      borderRadius: "20px",
      backgroundColor: "#ffffff",
      color: iconColor,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "42px",
      flexShrink: 0,
      boxShadow: "0 6px 14px rgba(0,0,0,0.05)",
    }),

    textWrap: {
      display: "flex",
      flexDirection: "column",
      gap: "8px",
    },

    title: {
      fontSize: "20px",
      fontWeight: 800,
      color: "#1f2b3d",
      lineHeight: 1.2,
    },

    subtitle: {
      fontSize: "15px",
      fontWeight: 500,
      color: "#4f5b6d",
      lineHeight: 1.4,
    },

    arrowButton: (arrowColor) => ({
      width: "42px",
      height: "42px",
      borderRadius: "50%",
      backgroundColor: "#f7f7f7",
      color: arrowColor,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "24px",
      flexShrink: 0,
    }),
  };

  return (
    <div style={styles.featureRow}>
      {features.map((item, index) => (
        <div
          key={index}
          style={styles.featureCard(item.cardBg)}
          onClick={() => navigate(item.path)}
        >
          <div style={styles.leftSide}>
            <div style={styles.iconBox(item.iconColor)}>
              {item.icon}
            </div>

            <div style={styles.textWrap}>
              <div style={styles.title}>{item.title}</div>
              <div style={styles.subtitle}>{item.subtitle}</div>
            </div>
          </div>

          <div style={styles.arrowButton(item.arrowColor)}>
            <HiOutlineArrowRight />
          </div>
        </div>
      ))}
    </div>
  );
}

export default FeatureRow;