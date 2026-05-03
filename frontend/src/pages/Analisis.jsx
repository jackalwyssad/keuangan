import { useEffect, useMemo, useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import Banner from "../components/Banner";
import { transactionAPI } from "../api/api";
import {
  buildAnalysisData,
  rupiah,
} from "../features/analysisUtils";
import {
  HiOutlineArrowDownCircle,
  HiOutlineArrowUpCircle,
  HiOutlineWallet,
  HiOutlineChartPie,
  HiOutlineStar,
  HiOutlineLightBulb,
} from "react-icons/hi2";

function Analisis() {
  const [activeMenu, setActiveMenu] = useState("analisis");

  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    transactionAPI.getAll()
      .then((res) => {
        const list = res.data?.data ?? res.data ?? [];
        setTransactions(Array.isArray(list) ? list : []);
      })
      .catch((err) => console.error("Gagal memuat analisis:", err));
  }, []);

  const analysis = useMemo(() => buildAnalysisData(transactions), [transactions]);

  const maxBar = Math.max(
    ...analysis.monthlyData.map((item) => Math.max(item.income, item.expense)),
    1
  );

  const topCategory = analysis.categoryData[0];

  const currentMonth = new Date().toLocaleDateString("id-ID", {
    month: "long",
    year: "numeric",
  });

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
      fontSize: "28px",
      fontWeight: 800,
      color: "#1f2b3d",
      marginBottom: "8px",
    },
    subtitle: {
      fontSize: "16px",
      color: "#5f6678",
    },
    filterRow: {
      display: "flex",
      gap: "12px",
    },
    filterBtn: {
      height: "46px",
      padding: "0 18px",
      borderRadius: "14px",
      border: "1px solid #e9e9f1",
      backgroundColor: "#ffffff",
      color: "#5d6475",
      fontWeight: 700,
      cursor: "pointer",
    },
    summaryGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: "18px",
      marginBottom: "22px",
    },
    card: {
      backgroundColor: "#ffffff",
      borderRadius: "18px",
      padding: "22px",
      boxShadow: "0 8px 20px rgba(0,0,0,0.04)",
    },
    summaryCard: {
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
      fontSize: "30px",
      flexShrink: 0,
    }),
    smallLabel: {
      fontSize: "14px",
      fontWeight: 800,
      color: "#1f2b3d",
      marginBottom: "8px",
    },
    amount: {
      fontSize: "24px",
      fontWeight: 900,
      color: "#1f2b3d",
    },
    noteGreen: {
      color: "#22b693",
      fontSize: "13px",
      fontWeight: 800,
      marginTop: "8px",
    },
    notePink: {
      color: "#f72d73",
      fontSize: "13px",
      fontWeight: 800,
      marginTop: "8px",
    },
    gridTwo: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "22px",
      marginBottom: "22px",
    },
    sectionTitle: {
      fontSize: "18px",
      fontWeight: 900,
      color: "#1f2b3d",
      marginBottom: "20px",
    },
    legend: {
      display: "flex",
      gap: "18px",
      justifyContent: "center",
      marginBottom: "14px",
      color: "#6f7485",
      fontSize: "13px",
      fontWeight: 700,
    },
    legendItem: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
    },
    dot: (color) => ({
      width: "12px",
      height: "12px",
      borderRadius: "50%",
      backgroundColor: color,
    }),
    chartWrap: {
      height: "260px",
      display: "flex",
      alignItems: "end",
      gap: "22px",
      padding: "10px 10px 0",
      borderBottom: "1px solid #e9e9f1",
    },
    monthCol: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "10px",
    },
    bars: {
      height: "190px",
      display: "flex",
      alignItems: "end",
      gap: "8px",
    },
    barIncome: (height) => ({
      width: "18px",
      height,
      borderRadius: "999px 999px 0 0",
      backgroundColor: "#22b693",
    }),
    barExpense: (height) => ({
      width: "18px",
      height,
      borderRadius: "999px 999px 0 0",
      backgroundColor: "#f72d73",
    }),
    monthLabel: {
      fontSize: "12px",
      color: "#6f7485",
      fontWeight: 700,
    },
    donutWrap: {
      display: "grid",
      gridTemplateColumns: "220px 1fr",
      gap: "28px",
      alignItems: "center",
    },
    donut: {
      width: "190px",
      height: "190px",
      borderRadius: "50%",
      background:
        analysis.totalExpense > 0
          ? `conic-gradient(#2f2b9f 0% ${analysis.categoryData[0]?.percent || 0}%, #7774df ${analysis.categoryData[0]?.percent || 0}% 100%)`
          : "#f1f1f5",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      margin: "0 auto",
    },
    donutInner: {
      width: "110px",
      height: "110px",
      borderRadius: "50%",
      backgroundColor: "#ffffff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      color: "#1f2b3d",
      fontWeight: 900,
      fontSize: "13px",
    },
    categoryRow: {
      display: "grid",
      gridTemplateColumns: "1fr 90px 50px",
      gap: "12px",
      alignItems: "center",
      marginBottom: "18px",
      color: "#1f2b3d",
      fontSize: "15px",
      fontWeight: 700,
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
      fontSize: "15px",
    },
    th: {
      textAlign: "left",
      padding: "14px 10px",
      color: "#6f7485",
      fontWeight: 800,
      borderBottom: "1px solid #eeeeee",
    },
    td: {
      padding: "14px 10px",
      color: "#1f2b3d",
      borderBottom: "1px solid #eeeeee",
      fontWeight: 600,
    },
    insightItem: (bg) => ({
      display: "flex",
      gap: "16px",
      alignItems: "center",
      padding: "16px",
      borderRadius: "14px",
      backgroundColor: bg,
      marginBottom: "12px",
    }),
    insightIcon: (bg, color) => ({
      width: "44px",
      height: "44px",
      borderRadius: "14px",
      backgroundColor: bg,
      color,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "23px",
      flexShrink: 0,
    }),
    insightTitle: {
      fontSize: "15px",
      fontWeight: 900,
      color: "#1f2b3d",
      marginBottom: "4px",
    },
    insightText: {
      fontSize: "13px",
      color: "#5f6678",
      fontWeight: 600,
    },
    emptyText: {
      color: "#8a90a2",
      fontWeight: 700,
      textAlign: "center",
      padding: "30px",
    },
  };

  const summaryCards = [
    {
      label: "Total Pemasukan",
      value: rupiah(analysis.totalIncome),
      note: "↑ transaksi pemasukan",
      icon: <HiOutlineArrowDownCircle />,
      bg: "#e4fbf5",
      color: "#22b693",
      noteStyle: styles.noteGreen,
    },
    {
      label: "Total Pengeluaran",
      value: rupiah(analysis.totalExpense),
      note: "↓ transaksi pengeluaran",
      icon: <HiOutlineArrowUpCircle />,
      bg: "#ffeaf1",
      color: "#f72d73",
      noteStyle: styles.notePink,
    },
    {
      label: "Selisih",
      value: rupiah(analysis.balance),
      note: "Tabungan bersih",
      icon: <HiOutlineWallet />,
      bg: "#f1edff",
      color: "#7b5ce6",
      noteStyle: styles.noteGreen,
    },
    {
      label: "Persentase Tabungan",
      value: `${analysis.savingPercent}%`,
      note: "dari total pemasukan",
      icon: <HiOutlineChartPie />,
      bg: "#e4fbf5",
      color: "#22b693",
      noteStyle: styles.noteGreen,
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
                <div style={styles.title}>Analisis Keuangan</div>
                <div style={styles.subtitle}>Ringkasan dan analisis keuanganmu</div>
              </div>

              <div style={styles.filterRow}>
                <button type="button" style={styles.filterBtn}>
                  {currentMonth}
                </button>
                <button type="button" style={styles.filterBtn}>
                  Filter
                </button>
              </div>
            </div>

            <div style={styles.summaryGrid}>
              {summaryCards.map((item) => (
                <div key={item.label} style={{ ...styles.card, ...styles.summaryCard }}>
                  <div style={styles.iconBox(item.bg, item.color)}>{item.icon}</div>
                  <div>
                    <div style={styles.smallLabel}>{item.label}</div>
                    <div style={styles.amount}>{item.value}</div>
                    <div style={item.noteStyle}>{item.note}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={styles.gridTwo}>
              <div style={styles.card}>
                <div style={styles.sectionTitle}>
                  Perbandingan Pemasukan & Pengeluaran
                </div>

                <div style={styles.legend}>
                  <div style={styles.legendItem}>
                    <span style={styles.dot("#22b693")} />
                    Pemasukan
                  </div>
                  <div style={styles.legendItem}>
                    <span style={styles.dot("#f72d73")} />
                    Pengeluaran
                  </div>
                </div>

                {analysis.monthlyData.length === 0 ? (
                  <div style={styles.emptyText}>Belum ada data transaksi.</div>
                ) : (
                  <div style={styles.chartWrap}>
                    {analysis.monthlyData.map((item) => {
                      const incomeHeight = `${Math.max((item.income / maxBar) * 180, 8)}px`;
                      const expenseHeight = `${Math.max((item.expense / maxBar) * 180, 8)}px`;

                      return (
                        <div key={item.month} style={styles.monthCol}>
                          <div style={styles.bars}>
                            <div style={styles.barIncome(incomeHeight)} />
                            <div style={styles.barExpense(expenseHeight)} />
                          </div>
                          <div style={styles.monthLabel}>{item.shortMonth}</div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div style={styles.card}>
                <div style={styles.sectionTitle}>Pengeluaran Berdasarkan Kategori</div>

                <div style={styles.donutWrap}>
                  <div style={styles.donut}>
                    <div style={styles.donutInner}>
                      <div>
                        <div>Total</div>
                        <div>{rupiah(analysis.totalExpense)}</div>
                      </div>
                    </div>
                  </div>

                  <div>
                    {analysis.categoryData.length === 0 ? (
                      <div style={styles.emptyText}>Belum ada pengeluaran.</div>
                    ) : (
                      analysis.categoryData.map((item) => (
                        <div key={item.name} style={styles.categoryRow}>
                          <div>{item.name}</div>
                          <div>{rupiah(item.amount)}</div>
                          <div>{item.percent}%</div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div style={styles.gridTwo}>
              <div style={styles.card}>
                <div style={styles.sectionTitle}>Ringkasan Bulanan</div>

                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th style={styles.th}>Bulan</th>
                      <th style={styles.th}>Pemasukan</th>
                      <th style={styles.th}>Pengeluaran</th>
                      <th style={styles.th}>Selisih</th>
                      <th style={styles.th}>Tabungan</th>
                    </tr>
                  </thead>

                  <tbody>
                    {analysis.monthlyData.map((item) => {
                      const balance = item.income - item.expense;
                      const percent =
                        item.income > 0 ? Math.round((balance / item.income) * 100) : 0;

                      return (
                        <tr key={item.month}>
                          <td style={styles.td}>{item.month}</td>
                          <td style={{ ...styles.td, color: "#22b693" }}>
                            {rupiah(item.income)}
                          </td>
                          <td style={{ ...styles.td, color: "#f72d73" }}>
                            {rupiah(item.expense)}
                          </td>
                          <td style={{ ...styles.td, color: "#2f2b9f" }}>
                            {rupiah(balance)}
                          </td>
                          <td style={{ ...styles.td, color: "#22b693" }}>
                            {percent}%
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>

                {analysis.monthlyData.length === 0 && (
                  <div style={styles.emptyText}>Belum ada ringkasan bulanan.</div>
                )}
              </div>

              <div style={styles.card}>
                <div style={styles.sectionTitle}>Insight</div>

                <div style={styles.insightItem("#eafaf6")}>
                  <div style={styles.insightIcon("#d6f8ef", "#22b693")}>
                    <HiOutlineChartPie />
                  </div>
                  <div>
                    <div style={styles.insightTitle}>
                      Tabungan kamu {analysis.savingPercent >= 50 ? "sangat baik" : "perlu ditingkatkan"}.
                    </div>
                    <div style={styles.insightText}>
                      Persentase tabungan saat ini {analysis.savingPercent}% dari pemasukan.
                    </div>
                  </div>
                </div>

                <div style={styles.insightItem("#f3efff")}>
                  <div style={styles.insightIcon("#e8ddff", "#7b5ce6")}>
                    <HiOutlineStar />
                  </div>
                  <div>
                    <div style={styles.insightTitle}>
                      Kategori terbesar: {topCategory?.name || "belum ada data"}.
                    </div>
                    <div style={styles.insightText}>
                      Total pengeluaran kategori ini {rupiah(topCategory?.amount || 0)}.
                    </div>
                  </div>
                </div>

                <div style={styles.insightItem("#fff6e5")}>
                  <div style={styles.insightIcon("#fff0c7", "#f2b534")}>
                    <HiOutlineLightBulb />
                  </div>
                  <div>
                    <div style={styles.insightTitle}>Catat transaksi secara rutin.</div>
                    <div style={styles.insightText}>
                      Data analisis akan lebih akurat kalau transaksi selalu diperbarui.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Analisis;