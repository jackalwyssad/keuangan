import { useCallback, useEffect, useMemo, useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import Banner from "../components/Banner";
import { transactionAPI } from "../api/api";
import {
  HiOutlineArrowDownCircle,
  HiOutlineArrowUpCircle,
  HiOutlineWallet,
  HiOutlineChartBar,
  HiOutlineMagnifyingGlass,
  HiOutlineTrash,
  HiOutlineArrowDownTray,
  HiOutlineArrowPath,
} from "react-icons/hi2";

function Riwayat() {
  const [activeMenu, setActiveMenu] = useState("riwayat");
  const [transactions, setTransactions] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("semua");
  const [categoryFilter, setCategoryFilter] = useState("semua");

  const rupiah = (value) => {
    return `Rp ${Number(value || 0).toLocaleString("id-ID")}`;
  };

  const formatDate = (dateString) => {
    if (!dateString) return "-";

    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  const refreshTransactions = useCallback(async () => {
    try {
      setLoadingData(true);
      const res = await transactionAPI.getAll();
      const list = res.data?.data ?? res.data ?? [];
      setTransactions(Array.isArray(list) ? list : []);
    } catch (err) {
      console.error("Gagal memuat transaksi:", err);
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    refreshTransactions();
  }, [refreshTransactions]);

  const totalIncome = useMemo(() => {
    return transactions
      .filter((item) => item.type === "pemasukan")
      .reduce((total, item) => total + Number(item.amount || 0), 0);
  }, [transactions]);

  const totalExpense = useMemo(() => {
    return transactions
      .filter((item) => item.type === "pengeluaran")
      .reduce((total, item) => total + Number(item.amount || 0), 0);
  }, [transactions]);

  const categories = useMemo(() => {
    const uniqueCategories = transactions
      .map((item) => item.category)
      .filter(Boolean);

    return ["semua", ...new Set(uniqueCategories)];
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    return transactions
      .filter((item) => {
        const keyword = search.toLowerCase();

        const matchSearch =
          item.category?.toLowerCase().includes(keyword) ||
          item.description?.toLowerCase().includes(keyword) ||
          item.type?.toLowerCase().includes(keyword);

        const matchType =
          typeFilter === "semua" ? true : item.type === typeFilter;

        const matchCategory =
          categoryFilter === "semua" ? true : item.category === categoryFilter;

        return matchSearch && matchType && matchCategory;
      })
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [transactions, search, typeFilter, categoryFilter]);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Yakin ingin menghapus transaksi ini?");
    if (!confirmDelete) return;
    try {
      await transactionAPI.delete(id);
      await refreshTransactions();
    } catch (err) {
      console.error("Gagal menghapus:", err);
    }
  };

  const handleResetFilter = () => {
    setSearch("");
    setTypeFilter("semua");
    setCategoryFilter("semua");
  };

  const handleExportCSV = () => {
    if (filteredTransactions.length === 0) {
      alert("Tidak ada transaksi untuk diexport.");
      return;
    }

    const header = ["Tanggal", "Tipe", "Kategori", "Jumlah", "Deskripsi"];
    const rows = filteredTransactions.map((item) => [
      item.date || "",
      item.type || "",
      item.category || "",
      item.amount || 0,
      item.description || "",
    ]);

    const csvContent = [header, ...rows]
      .map((row) => row.map((cell) => `"${cell}"`).join(","))
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "spendly-riwayat-transaksi.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const styles = {
    page: {
      height: "100vh",
      overflow: "hidden",
      backgroundColor: "#f7f7f7",
      fontFamily: "Arial, sans-serif",
    },
    shell: {
      display: "flex",
      height: "100vh",
    },
    main: {
      flex: 1,
      overflowY: "auto",
      backgroundColor: "#f7f7f7",
    },
    content: {
      padding: "30px 32px 40px",
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "26px",
    },
    title: {
      fontSize: "30px",
      fontWeight: 900,
      color: "#1f2b3d",
      marginBottom: "8px",
    },
    subtitle: {
      fontSize: "16px",
      color: "#5f6678",
      fontWeight: 600,
    },
    exportBtn: {
      height: "46px",
      padding: "0 18px",
      borderRadius: "14px",
      border: "1px solid #d9d3ff",
      backgroundColor: "#ffffff",
      color: "#7b5ce6",
      fontWeight: 900,
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: "8px",
      fontSize: "14px",
    },
    summaryGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: "18px",
      marginBottom: "24px",
    },
    summaryCard: {
      backgroundColor: "#ffffff",
      borderRadius: "20px",
      padding: "22px",
      boxShadow: "0 10px 24px rgba(31,43,61,0.05)",
      display: "flex",
      alignItems: "center",
      gap: "18px",
    },
    iconBox: (bg, color) => ({
      width: "62px",
      height: "62px",
      borderRadius: "18px",
      backgroundColor: bg,
      color,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "31px",
      flexShrink: 0,
    }),
    summaryLabel: {
      fontSize: "14px",
      color: "#5f6678",
      fontWeight: 800,
      marginBottom: "8px",
    },
    summaryValue: (color) => ({
      fontSize: "23px",
      color,
      fontWeight: 900,
      marginBottom: "6px",
    }),
    summaryText: {
      fontSize: "13px",
      color: "#7b8190",
      fontWeight: 700,
    },
    filterRow: {
      display: "grid",
      gridTemplateColumns: "1.4fr 0.8fr 0.8fr auto",
      gap: "14px",
      marginBottom: "24px",
    },
    searchBox: {
      height: "50px",
      backgroundColor: "#ffffff",
      border: "1px solid #e8e8f0",
      borderRadius: "16px",
      display: "flex",
      alignItems: "center",
      gap: "12px",
      padding: "0 16px",
      color: "#7b8190",
      boxShadow: "0 8px 18px rgba(31,43,61,0.03)",
    },
    searchInput: {
      border: "none",
      outline: "none",
      width: "100%",
      fontSize: "15px",
      color: "#1f2b3d",
      backgroundColor: "transparent",
      fontWeight: 600,
    },
    select: {
      height: "50px",
      border: "1px solid #e8e8f0",
      borderRadius: "16px",
      backgroundColor: "#ffffff",
      padding: "0 14px",
      color: "#5f6678",
      fontWeight: 800,
      fontSize: "14px",
      outline: "none",
      cursor: "pointer",
      boxShadow: "0 8px 18px rgba(31,43,61,0.03)",
    },
    resetBtn: {
      height: "50px",
      border: "none",
      borderRadius: "16px",
      backgroundColor: "#ffeaf1",
      color: "#f72d73",
      padding: "0 18px",
      fontWeight: 900,
      fontSize: "14px",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: "8px",
    },
    tableCard: {
      backgroundColor: "#ffffff",
      borderRadius: "20px",
      overflow: "hidden",
      boxShadow: "0 10px 24px rgba(31,43,61,0.05)",
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
    },
    th: {
      textAlign: "left",
      backgroundColor: "#f6f6fb",
      color: "#6f7485",
      fontSize: "14px",
      fontWeight: 900,
      padding: "16px",
    },
    td: {
      padding: "16px",
      borderBottom: "1px solid #f0f0f4",
      color: "#1f2b3d",
      fontSize: "15px",
      fontWeight: 700,
      verticalAlign: "middle",
    },
    typeBadge: (type) => ({
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      padding: "9px 12px",
      borderRadius: "12px",
      backgroundColor: type === "pemasukan" ? "#e4fbf5" : "#ffeaf1",
      color: type === "pemasukan" ? "#22b693" : "#f72d73",
      fontWeight: 900,
      fontSize: "13px",
    }),
    categoryBadge: {
      display: "inline-flex",
      alignItems: "center",
      padding: "9px 12px",
      borderRadius: "12px",
      backgroundColor: "#f4f1ff",
      color: "#7b5ce6",
      fontWeight: 900,
      fontSize: "13px",
    },
    amountText: (type) => ({
      color: type === "pemasukan" ? "#22b693" : "#f72d73",
      fontWeight: 900,
      fontSize: "16px",
    }),
    deleteBtn: {
      width: "40px",
      height: "40px",
      borderRadius: "12px",
      border: "none",
      backgroundColor: "#fff0f5",
      color: "#f72d73",
      cursor: "pointer",
      fontSize: "18px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    empty: {
      padding: "38px",
      textAlign: "center",
      color: "#7b8190",
      fontWeight: 800,
      fontSize: "15px",
    },
    footer: {
      marginTop: "18px",
      color: "#6f7485",
      fontWeight: 700,
      fontSize: "14px",
    },
  };

  const summaryCards = [
    {
      label: "Total Pemasukan",
      value: rupiah(totalIncome),
      text: `${transactions.filter((item) => item.type === "pemasukan").length} transaksi`,
      icon: <HiOutlineArrowDownCircle />,
      bg: "#e4fbf5",
      color: "#22b693",
    },
    {
      label: "Total Pengeluaran",
      value: rupiah(totalExpense),
      text: `${transactions.filter((item) => item.type === "pengeluaran").length} transaksi`,
      icon: <HiOutlineArrowUpCircle />,
      bg: "#ffeaf1",
      color: "#f72d73",
    },
    {
      label: "Saldo Bersih",
      value: rupiah(totalIncome - totalExpense),
      text: "Pemasukan - pengeluaran",
      icon: <HiOutlineWallet />,
      bg: "#f1edff",
      color: "#7b5ce6",
    },
    {
      label: "Total Transaksi",
      value: transactions.length,
      text: "Semua catatan",
      icon: <HiOutlineChartBar />,
      bg: "#fff3df",
      color: "#f2a91f",
    },
  ];

  return (
    <div style={styles.page}>
      <div style={styles.shell}>
        <Sidebar activeMenu={activeMenu} setActiveMenu={setActiveMenu} />

        <main style={styles.main}>
          <Topbar />
          <Banner />

          <div style={styles.content}>
            <div style={styles.header}>
              <div>
                <div style={styles.title}>Riwayat Transaksi</div>
                <div style={styles.subtitle}>
                  Lihat semua catatan pemasukan dan pengeluaranmu
                </div>
              </div>

              <button type="button" style={styles.exportBtn} onClick={handleExportCSV}>
                <HiOutlineArrowDownTray />
                Export CSV
              </button>
            </div>

            <div style={styles.summaryGrid}>
              {summaryCards.map((item) => (
                <div key={item.label} style={styles.summaryCard}>
                  <div style={styles.iconBox(item.bg, item.color)}>
                    {item.icon}
                  </div>

                  <div>
                    <div style={styles.summaryLabel}>{item.label}</div>
                    <div style={styles.summaryValue(item.color)}>{item.value}</div>
                    <div style={styles.summaryText}>{item.text}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={styles.filterRow}>
              <div style={styles.searchBox}>
                <HiOutlineMagnifyingGlass size={22} />
                <input
                  type="text"
                  placeholder="Cari transaksi, kategori, atau catatan..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  style={styles.searchInput}
                />
              </div>

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                style={styles.select}
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item === "semua" ? "Semua Kategori" : item}
                  </option>
                ))}
              </select>

              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                style={styles.select}
              >
                <option value="semua">Semua Tipe</option>
                <option value="pemasukan">Pemasukan</option>
                <option value="pengeluaran">Pengeluaran</option>
              </select>

              <button type="button" style={styles.resetBtn} onClick={handleResetFilter}>
                <HiOutlineArrowPath />
                Reset Filter
              </button>
            </div>

            <div style={styles.tableCard}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Tanggal</th>
                    <th style={styles.th}>Tipe</th>
                    <th style={styles.th}>Kategori</th>
                    <th style={styles.th}>Deskripsi</th>
                    <th style={styles.th}>Jumlah</th>
                    <th style={styles.th}>Aksi</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredTransactions.map((item) => (
                    <tr key={item.id}>
                      <td style={styles.td}>{formatDate(item.date)}</td>

                      <td style={styles.td}>
                        <span style={styles.typeBadge(item.type)}>
                          {item.type === "pemasukan" ? (
                            <HiOutlineArrowDownCircle />
                          ) : (
                            <HiOutlineArrowUpCircle />
                          )}
                          {item.type === "pemasukan" ? "Pemasukan" : "Pengeluaran"}
                        </span>
                      </td>

                      <td style={styles.td}>
                        <span style={styles.categoryBadge}>
                          {item.category || "Lainnya"}
                        </span>
                      </td>

                      <td style={styles.td}>{item.description || "-"}</td>

                      <td style={styles.td}>
                        <span style={styles.amountText(item.type)}>
                          {item.type === "pemasukan" ? "+" : "-"}
                          {rupiah(item.amount)}
                        </span>
                      </td>

                      <td style={styles.td}>
                        <button
                          type="button"
                          style={styles.deleteBtn}
                          onClick={() => handleDelete(item.id)}
                        >
                          <HiOutlineTrash />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredTransactions.length === 0 && (
                <div style={styles.empty}>Belum ada transaksi yang cocok.</div>
              )}
            </div>

            <div style={styles.footer}>
              Menampilkan {filteredTransactions.length} dari {transactions.length} transaksi
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Riwayat;