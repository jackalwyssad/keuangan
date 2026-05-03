import { useCallback, useEffect, useMemo, useState } from "react";
import { transactionAPI } from "../api/api";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import Banner from "../components/Banner";
import SummaryCard from "../components/SummaryCard";
import FeatureRow from "../components/FeatureRow";
import HistoryList from "../components/HistoryList";
import DateFilterModal from "../components/DateFilterModal";
import TransactionModal from "../components/TransactionModal";
import Toast from "../components/Toast";
import DeleteConfirmModal from "../components/DeleteConfirmModal";

import {
  HiOutlineShoppingBag,
  HiOutlineBriefcase,
  HiOutlineHome,
  HiOutlineWallet,
  HiOutlineGift,
  HiOutlineTruck,
  HiOutlineBolt,
  HiOutlineFilm,
  HiOutlineBanknotes,
  HiOutlineCurrencyDollar,
} from "react-icons/hi2";

import { LuCoffee, LuUtensils } from "react-icons/lu";

function Dashboard() {
  const [activeMenu, setActiveMenu] = useState("home");
  const [dateFilter, setDateFilter] = useState("all");
  const [filterLabel, setFilterLabel] = useState("Semua");
  const [isDateModalOpen, setIsDateModalOpen] = useState(false);
  const [rangeStart, setRangeStart] = useState("2026-04-01");
  const [rangeEnd, setRangeEnd] = useState("2026-04-30");

  const [isTransactionModalOpen, setIsTransactionModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const [transactions, setTransactions] = useState([]);
  const [loadingData, setLoadingData] = useState(true);

  const [toast, setToast] = useState({
    message: "",
    type: "success",
  });

  const today = new Date();

  const showToast = (message, type = "success") => {
    setToast({ message, type });

    setTimeout(() => {
      setToast({ message: "", type: "success" });
    }, 2500);
  };

  const refreshTransactions = useCallback(async () => {
    try {
      setLoadingData(true);
      const res = await transactionAPI.getAll({ per_page: 100 });
      // API returns { success, data: { items: [...], meta: {...} } }
      const payload = res.data?.data;
      const list = Array.isArray(payload)
        ? payload
        : Array.isArray(payload?.items)
        ? payload.items
        : [];
      setTransactions(list);
    } catch (err) {
      console.error("Gagal memuat transaksi:", err);
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    refreshTransactions();
  }, [refreshTransactions]);

  const handleEditTransaction = (transaction) => {
    setEditingTransaction(transaction);
    setIsTransactionModalOpen(true);
  };

  const handleDeleteTransaction = (id) => {
    setDeleteId(id);
  };

  const confirmDeleteTransaction = async () => {
    if (!deleteId) return;
    try {
      await transactionAPI.delete(deleteId);
      await refreshTransactions();
      showToast("Transaksi berhasil dihapus", "success");
    } catch {
      showToast("Gagal menghapus transaksi", "error");
    } finally {
      setDeleteId(null);
    }
  };

  const closeDeleteModal = () => {
    setDeleteId(null);
  };

  const handleCloseModal = () => {
    setEditingTransaction(null);
    setIsTransactionModalOpen(false);
  };

  const handleTransactionSuccess = () => {
    refreshTransactions();

    if (editingTransaction) {
      showToast("Transaksi berhasil diperbarui", "success");
    } else {
      showToast("Transaksi berhasil disimpan", "success");
    }

    handleCloseModal();
  };

  const formatDisplayDate = (dateString) => {
    const [y, m, d] = dateString.split("-");
    return `${d}/${m}/${y}`;
  };

  const getStartOfMonth = (date) =>
    new Date(date.getFullYear(), date.getMonth(), 1);

  const getEndOfMonth = (date) =>
    new Date(date.getFullYear(), date.getMonth() + 1, 0, 23, 59, 59);

  const applyQuickFilter = (value, label) => {
    setDateFilter(value);
    setFilterLabel(label);
    setIsDateModalOpen(false);
  };

  const applyRangeFilter = () => {
    if (!rangeStart || !rangeEnd) return;

    const start = new Date(rangeStart);
    const end = new Date(rangeEnd);

    if (start > end) {
      showToast("Tanggal awal tidak boleh lebih besar", "error");
      return;
    }

    setDateFilter("range");
    setFilterLabel(
      `${formatDisplayDate(rangeStart)} - ${formatDisplayDate(rangeEnd)}`
    );
    setIsDateModalOpen(false);
  };

  const filteredTransactions = useMemo(() => {
    return transactions.filter((item) => {
      const itemDate = new Date(item.date);

      if (dateFilter === "all") return true;

      if (dateFilter === "thisMonth") {
        const start = getStartOfMonth(today);
        const end = getEndOfMonth(today);
        return itemDate >= start && itemDate <= end;
      }

      if (dateFilter === "range") {
        const start = new Date(rangeStart);
        const end = new Date(rangeEnd);
        start.setHours(0, 0, 0, 0);
        end.setHours(23, 59, 59, 999);
        return itemDate >= start && itemDate <= end;
      }

      return true;
    });
  }, [transactions, dateFilter, rangeStart, rangeEnd]);

  const totalIncome = filteredTransactions
    .filter((item) => String(item.type) === "pemasukan")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const totalExpense = filteredTransactions
    .filter((item) => String(item.type) === "pengeluaran")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const totalBalance = totalIncome - totalExpense;

  const formatRupiah = (number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(number);

  const getHistoryIcon = (category) => {
    const categoryName = typeof category === "object" ? category?.name : category;
    const name = (categoryName || "Lainnya").toLowerCase();

    const map = {
      belanja: {
        icon: <HiOutlineShoppingBag />,
        bg: "#dff4f8",
        color: "#4db5cf",
      },
      makan: {
        icon: <LuUtensils />,
        bg: "#fff1d9",
        color: "#f2b534",
      },
      nongki: {
        icon: <LuCoffee />,
        bg: "#e8e6ff",
        color: "#7b5ce6",
      },
      transport: {
        icon: <HiOutlineTruck />,
        bg: "#e0f7fa",
        color: "#00acc1",
      },
      tagihan: {
        icon: <HiOutlineBolt />,
        bg: "#ffe4ef",
        color: "#f72d73",
      },
      kebutuhan: {
        icon: <HiOutlineHome />,
        bg: "#fff3dc",
        color: "#f2b534",
      },
      hiburan: {
        icon: <HiOutlineFilm />,
        bg: "#f3e5f5",
        color: "#ab47bc",
      },
      gaji: {
        icon: <HiOutlineBanknotes />,
        bg: "#e4fbf5",
        color: "#22b693",
      },
      bonus: {
        icon: <HiOutlineCurrencyDollar />,
        bg: "#e7f5df",
        color: "#7dbb42",
      },
      freelance: {
        icon: <HiOutlineBriefcase />,
        bg: "#edf3ff",
        color: "#4f7cff",
      },
      hadiah: {
        icon: <HiOutlineGift />,
        bg: "#ffe4ef",
        color: "#f72d73",
      },
      "saldo awal": {
        icon: <HiOutlineWallet />,
        bg: "#ebe4fb",
        color: "#7b5ce6",
      },
    };

    return (
      map[name] || {
        icon: <HiOutlineWallet />,
        bg: "#ededed",
        color: "#888",
      }
    );
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <Sidebar activeMenu={activeMenu} setActiveMenu={setActiveMenu} />

      <main style={{ flex: 1, overflowY: "auto", position: "relative" }}>
        <Topbar
          onOpenTransactionModal={() => {
            setEditingTransaction(null);
            setIsTransactionModalOpen(true);
          }}
        />

        <Banner />

        <div style={{ padding: "120px 24px 24px", position: "relative" }}>
          <SummaryCard
            filterLabel={filterLabel}
            setIsDateModalOpen={setIsDateModalOpen}
            totalBalance={totalBalance}
            totalIncome={totalIncome}
            totalExpense={totalExpense}
            formatRupiah={formatRupiah}
          />

          <FeatureRow />

          <HistoryList
            filteredTransactions={filteredTransactions}
            getHistoryIcon={getHistoryIcon}
            formatDisplayDate={formatDisplayDate}
            formatRupiah={formatRupiah}
            onEditTransaction={handleEditTransaction}
            onDeleteTransaction={handleDeleteTransaction}
          />
        </div>
      </main>

      <TransactionModal
        isOpen={isTransactionModalOpen}
        onClose={handleCloseModal}
        onSuccess={handleTransactionSuccess}
        editData={editingTransaction}
      />

      {isDateModalOpen && (
        <DateFilterModal
          isDateModalOpen={isDateModalOpen}
          setIsDateModalOpen={setIsDateModalOpen}
          applyQuickFilter={applyQuickFilter}
          rangeStart={rangeStart}
          setRangeStart={setRangeStart}
          rangeEnd={rangeEnd}
          setRangeEnd={setRangeEnd}
          applyRangeFilter={applyRangeFilter}
        />
      )}

      <DeleteConfirmModal
        isOpen={deleteId !== null}
        onClose={closeDeleteModal}
        onConfirm={confirmDeleteTransaction}
      />

      <Toast message={toast.message} type={toast.type} />
    </div>
  );
}

export default Dashboard;