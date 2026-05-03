import TransactionFormCompact from "./TransactionFormCompact";

function TransactionModal({ isOpen, onClose, onSuccess, editData }) {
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
      zIndex: 999,
    },
  };

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()}>
        <TransactionFormCompact
          onClose={onClose}
          onSuccess={onSuccess}
          editData={editData} // 🔥 INI PENTING BANGET
        />
      </div>
    </div>
  );
}

export default TransactionModal;