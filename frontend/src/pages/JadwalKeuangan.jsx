import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import Banner from "../components/Banner";
import ScheduleSummaryCards from "../components/ScheduleSummaryCards";
import ScheduleList from "../components/ScheduleList";
import ScheduleCalendarPanel from "../components/ScheduleCalendarPanel";
import ScheduleModal from "../components/ScheduleModal";
import { scheduleAPI } from "../api/api";
import {
  HiOutlinePlus,
  HiOutlineArrowLeft,
  HiOutlineCalendarDays,
  HiOutlineFunnel,
} from "react-icons/hi2";

function JadwalKeuangan() {
  const navigate = useNavigate();

  const today = new Date();
  const currentMonthLabel = today.toLocaleDateString("id-ID", {
    month: "long",
    year: "numeric",
  });

  const [activeMenu, setActiveMenu] = useState("home");
  const [schedules, setSchedules] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [activeFilter, setActiveFilter] = useState("semua");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState(null);

  const refreshSchedules = useCallback(async () => {
    try {
      setLoadingData(true);
      const res = await scheduleAPI.getAll();
      const payload = res.data?.data;
      const list = Array.isArray(payload) ? payload : Array.isArray(payload?.items) ? payload.items : Array.isArray(res.data) ? res.data : [];
      setSchedules(list);
    } catch (err) {
      console.error("Gagal memuat jadwal:", err);
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => { refreshSchedules(); }, [refreshSchedules]);

  const filteredSchedules = useMemo(() => {
    const sorted = [...schedules].sort((a, b) => {
      const dateA = new Date(`${a.date}T${a.time || "00:00"}`);
      const dateB = new Date(`${b.date}T${b.time || "00:00"}`);
      return dateA - dateB;
    });

    if (activeFilter === "semua") return sorted;

    if (activeFilter === "mendatang") {
      const now = new Date();
      return sorted.filter((item) => {
        const itemDate = new Date(`${item.date}T${item.time || "00:00"}`);
        return itemDate >= now && item.status !== "Selesai";
      });
    }

    return sorted.filter((item) => item.type === activeFilter);
  }, [schedules, activeFilter]);

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    const [year, month, day] = dateString.split("-");
    return `${day}/${month}/${year}`;
  };

  const handleOpenAdd = () => {
    setEditingSchedule(null);
    setIsModalOpen(true);
  };

  const handleEdit = (schedule) => {
    setEditingSchedule(schedule);
    setIsModalOpen(true);
  };

  const filterButtons = [
    { label: "Semua", value: "semua" },
    { label: "Pemasukan", value: "pemasukan" },
    { label: "Pengeluaran", value: "pengeluaran" },
    { label: "Mendatang", value: "mendatang" },
  ];

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Yakin ingin menghapus jadwal ini?");
    if (!confirmDelete) return;
    try {
      await scheduleAPI.delete(id);
      await refreshSchedules();
    } catch (err) {
      console.error("Gagal hapus jadwal:", err);
    }
  };

  const handleSubmitSchedule = async (scheduleData) => {
    if (editingSchedule) {
      await scheduleAPI.update(editingSchedule.id, scheduleData);
    } else {
      await scheduleAPI.create(scheduleData);
    }
    await refreshSchedules();
    setEditingSchedule(null);
    setIsModalOpen(false);
  };

  const handleCloseModal = () => {
    setEditingSchedule(null);
    setIsModalOpen(false);
  };

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  const getFilterStyle = (value) => {
    const active = activeFilter === value;

    if (active) return { bg: "#2f2b7b", color: "#ffffff" };
    if (value === "pemasukan") return { bg: "#ffffff", color: "#22b693" };
    if (value === "pengeluaran") return { bg: "#ffffff", color: "#f72d73" };
    if (value === "mendatang") return { bg: "#ffffff", color: "#f2b534" };

    return { bg: "#ffffff", color: "#5d6475" };
  };

  const styles = {
    page: {
      height: "100vh",
      backgroundColor: "#f5f5f5",
      overflow: "hidden",
      fontFamily: "Arial, sans-serif",
    },
    shell: {
      display: "flex",
      height: "100vh",
    },
    main: {
      flex: 1,
      overflowY: "auto",
      position: "relative",
      backgroundColor: "#f7f7f7",
    },
    backButton: {
      position: "absolute",
      top: "20px",
      left: "20px",
      width: "48px",
      height: "48px",
      borderRadius: "14px",
      border: "none",
      backgroundColor: "#ffffff",
      color: "#2f2b7b",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "24px",
      cursor: "pointer",
      zIndex: 50,
      boxShadow: "0 6px 16px rgba(0,0,0,0.12)",
    },
    content: {
      padding: "36px 32px 30px",
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "24px",
    },
    headingWrap: {
      display: "flex",
      flexDirection: "column",
      gap: "8px",
    },
    title: {
      fontSize: "44px",
      fontWeight: 800,
      color: "#1f2b3d",
      lineHeight: 1.1,
    },
    subtitle: {
      fontSize: "20px",
      color: "#6f7485",
      fontWeight: 500,
    },
    addButton: {
      backgroundColor: "#f72d73",
      color: "#fff",
      border: "none",
      borderRadius: "16px",
      padding: "14px 22px",
      display: "flex",
      alignItems: "center",
      gap: "10px",
      cursor: "pointer",
      fontSize: "18px",
      fontWeight: 700,
      boxShadow: "0 8px 18px rgba(247,45,115,0.22)",
    },
    topActions: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "22px",
    },
    filterRow: {
      display: "flex",
      gap: "14px",
      alignItems: "center",
    },
    filterBtn: (bg, color) => ({
      border: "1px solid #ececf2",
      backgroundColor: bg,
      color,
      borderRadius: "999px",
      padding: "12px 18px",
      fontSize: "16px",
      fontWeight: 700,
      cursor: "pointer",
    }),
    rightActions: {
      display: "flex",
      gap: "12px",
      alignItems: "center",
    },
    actionBtn: {
      border: "1px solid #ececf2",
      backgroundColor: "#ffffff",
      color: "#5d6475",
      borderRadius: "14px",
      padding: "12px 18px",
      fontSize: "16px",
      fontWeight: 600,
      display: "flex",
      alignItems: "center",
      gap: "10px",
      cursor: "pointer",
    },
    bodyGrid: {
      display: "grid",
      gridTemplateColumns: "2.3fr 1fr",
      gap: "22px",
      alignItems: "start",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.shell}>
        <Sidebar activeMenu={activeMenu} setActiveMenu={setActiveMenu} />

        <main style={styles.main}>
          <button type="button" onClick={handleBack} style={styles.backButton}>
            <HiOutlineArrowLeft />
          </button>

          <Topbar />
          <Banner />

          <div style={styles.content}>
            <div style={styles.header}>
              <div style={styles.headingWrap}>
                <div style={styles.title}>Jadwal Keuangan</div>
                <div style={styles.subtitle}>
                  Kelola jadwal pemasukan dan pengeluaranmu
                </div>
              </div>

              <button type="button" style={styles.addButton} onClick={handleOpenAdd}>
                <HiOutlinePlus />
                Tambah Jadwal
              </button>
            </div>

            <ScheduleSummaryCards schedules={schedules} />

            <div style={styles.topActions}>
              <div style={styles.filterRow}>
                {filterButtons.map((item) => {
                  const styleData = getFilterStyle(item.value);

                  return (
                    <button
                      key={item.value}
                      type="button"
                      style={styles.filterBtn(styleData.bg, styleData.color)}
                      onClick={() => setActiveFilter(item.value)}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <div style={styles.rightActions}>
                <button type="button" style={styles.actionBtn}>
                  <HiOutlineCalendarDays />
                  {currentMonthLabel}
                </button>

                <button type="button" style={styles.actionBtn}>
                  <HiOutlineFunnel />
                  Filter
                </button>
              </div>
            </div>

            <div style={styles.bodyGrid}>
              <ScheduleList
                schedules={filteredSchedules}
                formatDate={formatDate}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />

              <ScheduleCalendarPanel schedules={schedules} />
            </div>
          </div>
        </main>
      </div>

      <ScheduleModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmitSchedule}
        editData={editingSchedule}
      />
    </div>
  );
}

export default JadwalKeuangan;