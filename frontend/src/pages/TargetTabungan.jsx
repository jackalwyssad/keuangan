import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import Banner from "../components/Banner";
import SavingSummaryCards from "../components/SavingSummaryCards";
import SavingTargetList from "../components/SavingTargetList";
import SavingTipsCard from "../components/SavingTipsCard";
import SavingTargetModal from "../components/SavingTargetModal";
import AddSavingAmountModal from "../components/AddSavingAmountModal";
import { savingAPI } from "../api/api";
import { HiOutlinePlus, HiOutlineArrowLeft } from "react-icons/hi2";

function TargetTabungan() {
  const navigate = useNavigate();

  const [activeMenu, setActiveMenu] = useState("home");
  const [targets, setTargets] = useState([]);
  const [loadingData, setLoadingData] = useState(true);

  const refreshTargets = useCallback(async () => {
    try {
      setLoadingData(true);
      const res = await savingAPI.getAll();
      const payload = res.data?.data;
      const list = Array.isArray(payload)
        ? payload
        : Array.isArray(payload?.items)
        ? payload.items
        : Array.isArray(res.data)
        ? res.data
        : [];
      setTargets(list);
    } catch (err) {
      console.error("Gagal memuat target tabungan:", err);
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => { refreshTargets(); }, [refreshTargets]);

  const handleBack = () => {
    if (window.history.length > 1) navigate(-1);
    else navigate("/");
  };

  const handleOpenAdd = () => {
    setEditingTarget(null);
    setIsModalOpen(true);
  };

  const handleEdit = (target) => {
    setEditingTarget(target);
    setIsModalOpen(true);
  };

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTarget, setEditingTarget] = useState(null);
  const [selectedSavingTarget, setSelectedSavingTarget] = useState(null);

  const handleDelete = async (id) => {
    if (!window.confirm("Yakin hapus?")) return;
    try {
      await savingAPI.delete(id);
      await refreshTargets();
    } catch (err) {
      console.error("Gagal hapus:", err);
    }
  };

  const handleSubmitTarget = async (data) => {
    try {
      if (editingTarget) {
        await savingAPI.update(editingTarget.id, data);
      } else {
        await savingAPI.create(data);
      }
      await refreshTargets();
      setIsModalOpen(false);
      setEditingTarget(null);
    } catch (err) {
      console.error("Gagal simpan target:", err);
      const msg = err?.response?.data?.message
        || (err?.response?.data?.errors ? Object.values(err.response.data.errors).flat().join("\n") : null)
        || "Gagal menyimpan target. Coba lagi.";
      alert(msg);
    }
  };

  const handleAddSaving = (target) => {
    setSelectedSavingTarget(target);
  };

  const handleSubmitSaving = async (amount) => {
    try {
      const updated = {
        ...selectedSavingTarget,
        saved_amount: (selectedSavingTarget.saved_amount || selectedSavingTarget.savedAmount || 0) + amount,
      };
      await savingAPI.update(selectedSavingTarget.id, updated);
      await refreshTargets();
      setSelectedSavingTarget(null);
    } catch (err) {
      console.error("Gagal menambah tabungan:", err);
    }
  };

  const formatRupiah = (num) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(num || 0);

  const formatDate = (date) => {
    if (!date) return "-";
    const [y, m, d] = date.split("-");
    return `${d}/${m}/${y}`;
  };

  const styles = {
    page: { height: "100vh", background: "#f5f5f5" },
    shell: { display: "flex", height: "100vh" },
    main: { flex: 1, overflowY: "auto", position: "relative" },
    backButton: {
      position: "absolute",
      top: 20,
      left: 20,
      width: 48,
      height: 48,
      borderRadius: 14,
      border: "none",
      background: "#fff",
      cursor: "pointer",
      fontSize: 24,
      boxShadow: "0 6px 16px rgba(0,0,0,0.12)",
      zIndex: 10,
    },
    content: { padding: "36px" },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 24,
    },
    title: {
      fontSize: 36,
      fontWeight: 800,
      color: "#1f2b3d",
    },
    subtitle: {
      color: "#6f7485",
      marginTop: 6,
    },
    addBtn: {
      background: "#f72d73",
      color: "#fff",
      border: "none",
      padding: "12px 18px",
      borderRadius: 12,
      display: "flex",
      alignItems: "center",
      gap: 8,
      cursor: "pointer",
      fontWeight: 700,
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.shell}>
        <Sidebar activeMenu={activeMenu} setActiveMenu={setActiveMenu} />

        <main style={styles.main}>
          <button onClick={handleBack} style={styles.backButton}>
            <HiOutlineArrowLeft />
          </button>

          <Topbar />
          <Banner />

          <div style={styles.content}>
            <div style={styles.header}>
              <div>
                <div style={styles.title}>Target Tabungan</div>
                <div style={styles.subtitle}>
                  Kelola dan capai target keuanganmu
                </div>
              </div>

              <button style={styles.addBtn} onClick={handleOpenAdd}>
                <HiOutlinePlus /> Tambah
              </button>
            </div>

            <SavingSummaryCards targets={targets} formatRupiah={formatRupiah} />

            <SavingTargetList
              targets={targets}
              formatRupiah={formatRupiah}
              formatDate={formatDate}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onAddSaving={handleAddSaving}
            />

            <SavingTipsCard />
          </div>
        </main>
      </div>

      <SavingTargetModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmitTarget}
        editData={editingTarget}
      />

      <AddSavingAmountModal
        isOpen={selectedSavingTarget !== null}
        onClose={() => setSelectedSavingTarget(null)}
        onSubmit={handleSubmitSaving}
        target={selectedSavingTarget}
      />
    </div>
  );
}

export default TargetTabungan;