function DeleteConfirmModal({ isOpen, onClose, onConfirm }) {
  if (!isOpen) return null;

  const styles = {
    overlay: {
      position: "fixed",
      inset: 0,
      backgroundColor: "rgba(25, 23, 70, 0.28)",
      backdropFilter: "blur(4px)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 1200,
    },
    modal: {
      width: "360px",
      backgroundColor: "#ffffff",
      borderRadius: "22px",
      padding: "24px",
      boxShadow: "0 20px 40px rgba(20, 18, 80, 0.18)",
      textAlign: "center",
    },
    icon: {
      width: "64px",
      height: "64px",
      borderRadius: "50%",
      backgroundColor: "#ffe4ef",
      color: "#f72d73",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "32px",
      margin: "0 auto 16px",
    },
    title: {
      fontSize: "22px",
      fontWeight: 800,
      color: "#1f2b3d",
      marginBottom: "8px",
    },
    text: {
      fontSize: "15px",
      color: "#6f7485",
      lineHeight: 1.5,
      marginBottom: "22px",
    },
    actions: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "12px",
    },
    cancelBtn: {
      height: "46px",
      borderRadius: "14px",
      border: "1px solid #e8e8f0",
      backgroundColor: "#ffffff",
      color: "#4f5b6d",
      fontSize: "15px",
      fontWeight: 700,
      cursor: "pointer",
    },
    deleteBtn: {
      height: "46px",
      borderRadius: "14px",
      border: "none",
      backgroundColor: "#f72d73",
      color: "#ffffff",
      fontSize: "15px",
      fontWeight: 800,
      cursor: "pointer",
      boxShadow: "0 10px 18px rgba(247,45,115,0.18)",
    },
  };

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div style={styles.icon}>!</div>

        <div style={styles.title}>Hapus Transaksi?</div>

        <div style={styles.text}>
          Data transaksi yang dihapus tidak bisa dikembalikan.
        </div>

        <div style={styles.actions}>
          <button type="button" style={styles.cancelBtn} onClick={onClose}>
            Batal
          </button>

          <button type="button" style={styles.deleteBtn} onClick={onConfirm}>
            Hapus
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteConfirmModal;