const STORAGE_KEY = "financialSchedules";

export const getDefaultSchedules = () => {
  return [];
};

export const getSchedules = () => {
  const data = localStorage.getItem(STORAGE_KEY);

  if (!data) {
    const defaultSchedules = getDefaultSchedules();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultSchedules));
    return defaultSchedules;
  }

  try {
    const parsedData = JSON.parse(data);

    if (!Array.isArray(parsedData)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
      return [];
    }

    return parsedData;
  } catch (error) {
    console.error("Gagal membaca jadwal keuangan:", error);
    localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
    return [];
  }
};

export const saveSchedules = (schedules) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(schedules));
};

export const addSchedule = (newSchedule) => {
  const schedules = getSchedules();

  const scheduleWithId = {
    ...newSchedule,
    id: newSchedule.id || Date.now(),
  };

  const updatedSchedules = [scheduleWithId, ...schedules];
  saveSchedules(updatedSchedules);

  return updatedSchedules;
};

export const updateSchedule = (updatedSchedule) => {
  const schedules = getSchedules();

  const updatedSchedules = schedules.map((item) =>
    item.id === updatedSchedule.id ? updatedSchedule : item
  );

  saveSchedules(updatedSchedules);

  return updatedSchedules;
};

export const deleteSchedule = (id) => {
  const schedules = getSchedules();
  const updatedSchedules = schedules.filter((item) => item.id !== id);

  saveSchedules(updatedSchedules);

  return updatedSchedules;
};