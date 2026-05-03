export const rupiah = (value) => {
  return `Rp ${Number(value || 0).toLocaleString("id-ID")}`;
};

export const getMonthLabel = (dateString) => {
  const date = dateString ? new Date(dateString) : new Date();

  return date.toLocaleDateString("id-ID", {
    month: "long",
    year: "numeric",
  });
};

export const getShortMonth = (dateString) => {
  const date = dateString ? new Date(dateString) : new Date();

  return date.toLocaleDateString("id-ID", {
    month: "short",
  });
};

export const buildAnalysisData = (transactions) => {
  let totalIncome = 0;
  let totalExpense = 0;

  const categoryMap = {};
  const monthlyMap = {};

  transactions.forEach((item) => {
    const type = item.type;
    const amount = Number(item.amount || 0);
    const category = item.category || "Lainnya";
    const monthLabel = getMonthLabel(item.date);
    const shortMonth = getShortMonth(item.date);

    if (!monthlyMap[monthLabel]) {
      monthlyMap[monthLabel] = {
        month: monthLabel,
        shortMonth,
        income: 0,
        expense: 0,
      };
    }

    if (type === "pemasukan") {
      totalIncome += amount;
      monthlyMap[monthLabel].income += amount;
    }

    if (type === "pengeluaran") {
      totalExpense += amount;
      monthlyMap[monthLabel].expense += amount;

      if (!categoryMap[category]) {
        categoryMap[category] = 0;
      }

      categoryMap[category] += amount;
    }
  });

  const balance = totalIncome - totalExpense;
  const savingPercent =
    totalIncome > 0 ? Math.round((balance / totalIncome) * 100) : 0;

  const categoryData = Object.entries(categoryMap)
    .map(([name, amount]) => ({
      name,
      amount,
      percent: totalExpense > 0 ? Math.round((amount / totalExpense) * 100) : 0,
    }))
    .sort((a, b) => b.amount - a.amount);

  const monthlyData = Object.values(monthlyMap).slice(-6);

  return {
    totalIncome,
    totalExpense,
    balance,
    savingPercent,
    categoryData,
    monthlyData,
  };
};