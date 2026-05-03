const STORAGE_KEY = "savingTargets";

export const getDefaultSavingTargets = () => {
  return [
    {
      id: 1,
      title: "Liburan ke Bali",
      icon: "🏝️",
      savedAmount: 3750000,
      targetAmount: 7500000,
      targetDate: "2025-12-30",
      monthlySaving: 1000000,
      accent: "#22b693",
      thumbBg: "#dff4f8",
    },
    {
      id: 2,
      title: "Beli Laptop",
      icon: "💻",
      savedAmount: 6000000,
      targetAmount: 10000000,
      targetDate: "2025-10-15",
      monthlySaving: 1250000,
      accent: "#7b5ce6",
      thumbBg: "#ebe4fb",
    },
    {
      id: 3,
      title: "DP Rumah",
      icon: "🏡",
      savedAmount: 10000000,
      targetAmount: 20000000,
      targetDate: "2027-01-01",
      monthlySaving: 1500000,
      accent: "#7dbb42",
      thumbBg: "#e7f5df",
    },
  ];
};

export const getSavingTargets = () => {
  const data = localStorage.getItem(STORAGE_KEY);

  if (!data) {
    const defaultTargets = getDefaultSavingTargets();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultTargets));
    return defaultTargets;
  }

  try {
    return JSON.parse(data);
  } catch (error) {
    console.error("Gagal membaca target tabungan:", error);
    return getDefaultSavingTargets();
  }
};

export const saveSavingTargets = (targets) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(targets));
};

export const addSavingTarget = (newTarget) => {
  const targets = getSavingTargets();
  const updatedTargets = [newTarget, ...targets];

  saveSavingTargets(updatedTargets);
};

export const updateSavingTarget = (updatedTarget) => {
  const targets = getSavingTargets();

  const updatedTargets = targets.map((item) =>
    item.id === updatedTarget.id ? updatedTarget : item
  );

  saveSavingTargets(updatedTargets);
};

export const deleteSavingTarget = (id) => {
  const targets = getSavingTargets();

  const updatedTargets = targets.filter((item) => item.id !== id);

  saveSavingTargets(updatedTargets);
};