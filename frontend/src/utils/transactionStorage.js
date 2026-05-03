const STORAGE_KEY = "transactions";

export const getStoredTransactions = () => {
  const data = localStorage.getItem(STORAGE_KEY);

  if (!data) return [];

  try {
    return JSON.parse(data);
  } catch (error) {
    console.error("Gagal membaca data transaksi:", error);
    return [];
  }
};

export const saveStoredTransactions = (transactions) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
};

export const addTransaction = (newTransaction) => {
  const currentTransactions = getStoredTransactions();
  const updatedTransactions = [newTransaction, ...currentTransactions];

  saveStoredTransactions(updatedTransactions);
};

export const deleteTransaction = (id) => {
  const currentTransactions = getStoredTransactions();

  const updatedTransactions = currentTransactions.filter(
    (item) => item.id !== id
  );

  saveStoredTransactions(updatedTransactions);
};

export const updateTransaction = (updatedTransaction) => {
  const currentTransactions = getStoredTransactions();

  const updatedTransactions = currentTransactions.map((item) =>
    item.id === updatedTransaction.id ? updatedTransaction : item
  );

  saveStoredTransactions(updatedTransactions);
};

export const getDefaultTransactions = () => {
  return [
    {
      id: 1,
      type: "pengeluaran",
      amount: 200000,
      category: "Belanja",
      date: "2026-01-01",
      description: "Belanja bulanan",
    },
    {
      id: 2,
      type: "pengeluaran",
      amount: 74000,
      category: "Nongki",
      date: "2026-01-31",
      description: "Ngopi",
    },
    {
      id: 3,
      type: "pemasukan",
      amount: 7000000,
      category: "Gaji",
      date: "2026-02-10",
      description: "Gaji bulanan",
    },
    {
      id: 4,
      type: "pengeluaran",
      amount: 3700000,
      category: "Kebutuhan",
      date: "2026-02-10",
      description: "Pengeluaran bulan ini",
    },
    {
      id: 5,
      type: "pemasukan",
      amount: 30000000,
      category: "Saldo Awal",
      date: "2026-02-10",
      description: "Saldo total",
    },
  ];
};

export const initializeTransactions = () => {
  const existingTransactions = getStoredTransactions();

  if (existingTransactions.length === 0) {
    saveStoredTransactions(getDefaultTransactions());
  }
};