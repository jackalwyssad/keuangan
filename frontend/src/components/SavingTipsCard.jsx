import { HiOutlineSparkles } from "react-icons/hi2";

function SavingTipsCard() {
  const styles = {
    card: {
      backgroundColor: "#ffffff",
      borderRadius: "22px",
      padding: "22px 24px",
      display: "flex",
      alignItems: "center",
      gap: "18px",
      boxShadow: "0 6px 18px rgba(0,0,0,0.04)",
      marginBottom: "30px",
    },
    iconBox: {
      width: "56px",
      height: "56px",
      borderRadius: "18px",
      backgroundColor: "#ebe4fb",
      color: "#7b5ce6",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "28px",
      flexShrink: 0,
    },
    textWrap: {
      display: "flex",
      flexDirection: "column",
      gap: "8px",
    },
    title: {
      fontSize: "24px",
      fontWeight: 800,
      color: "#6c63ff",
    },
    desc: {
      fontSize: "18px",
      color: "#5d6475",
      lineHeight: 1.5,
      fontWeight: 500,
    },
  };

  return (
    <div style={styles.card}>
      <div style={styles.iconBox}>
        <HiOutlineSparkles />
      </div>

      <div style={styles.textWrap}>
        <div style={styles.title}>Tips Menabung</div>
        <div style={styles.desc}>
          Konsisten menabung sedikit demi sedikit akan membawamu lebih dekat
          dengan tujuanmu.
        </div>
      </div>
    </div>
  );
}

export default SavingTipsCard;