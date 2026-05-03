function Toast({ message, type }) {
  if (!message) return null;

  const styles = {
    toast: {
      position: "fixed",
      top: "22px",
      right: "22px",
      zIndex: 2000,
      backgroundColor: type === "error" ? "#ffe4ef" : "#e4fbf5",
      color: type === "error" ? "#f72d73" : "#22b693",
      borderRadius: "16px",
      padding: "14px 18px",
      fontSize: "15px",
      fontWeight: 700,
      boxShadow: "0 12px 28px rgba(20,18,80,0.14)",
      border: `1px solid ${type === "error" ? "#ffc2d8" : "#bdf3e7"}`,
    },
  };

  return <div style={styles.toast}>{message}</div>;
}

export default Toast;