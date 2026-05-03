function ScheduleCalendarPanel({ schedules = [] }) {
  const today = new Date();

  const year = today.getFullYear();
  const month = today.getMonth();
  const todayDate = today.getDate();

  const monthLabel = today.toLocaleDateString("id-ID", {
    month: "long",
    year: "numeric",
  });

  const dayLabels = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

  const firstDay = new Date(year, month, 1);
  const lastDate = new Date(year, month + 1, 0).getDate();

  const startDay = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1;

  const prevMonthLastDate = new Date(year, month, 0).getDate();

  const calendarDays = [];

  for (let i = startDay - 1; i >= 0; i--) {
    calendarDays.push({
      date: prevMonthLastDate - i,
      currentMonth: false,
      fullDate: "",
    });
  }

  for (let i = 1; i <= lastDate; i++) {
    const fullDate = `${year}-${String(month + 1).padStart(2, "0")}-${String(i).padStart(2, "0")}`;

    calendarDays.push({
      date: i,
      currentMonth: true,
      fullDate,
    });
  }

  while (calendarDays.length % 7 !== 0) {
    calendarDays.push({
      date: calendarDays.length,
      currentMonth: false,
      fullDate: "",
    });
  }

  const hasSchedule = (fullDate) => {
    return schedules.some((item) => item.date === fullDate);
  };

  const styles = {
    card: {
      backgroundColor: "#ffffff",
      borderRadius: "24px",
      padding: "26px 22px",
      boxShadow: "0 6px 18px rgba(0,0,0,0.04)",
    },
    title: {
      fontSize: "28px",
      fontWeight: 800,
      color: "#2f2b7b",
      marginBottom: "18px",
    },
    monthRow: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "18px",
      color: "#1f2b3d",
      fontWeight: 800,
      fontSize: "18px",
    },
    nav: {
      color: "#1f2b3d",
      fontWeight: 800,
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(7, 1fr)",
      gap: "10px",
      textAlign: "center",
    },
    dayLabel: {
      color: "#8a90a2",
      fontSize: "14px",
      fontWeight: 800,
      marginBottom: "8px",
    },
    day: (isToday, currentMonth, marked) => ({
      height: "42px",
      borderRadius: "50%",
      border: marked && !isToday ? "2px solid #f72d73" : "none",
      backgroundColor: isToday ? "#f72d73" : "transparent",
      color: isToday ? "#ffffff" : currentMonth ? "#1f2b3d" : "#b8bdc9",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontWeight: 800,
      fontSize: "15px",
      position: "relative",
    }),
    dot: {
      position: "absolute",
      bottom: "4px",
      width: "5px",
      height: "5px",
      borderRadius: "50%",
      backgroundColor: "#f72d73",
    },
  };

  return (
    <div style={styles.card}>
      <div style={styles.title}>Kalender</div>

      <div style={styles.monthRow}>
        <span>{monthLabel}</span>
        <span style={styles.nav}>‹ ›</span>
      </div>

      <div style={styles.grid}>
        {dayLabels.map((day) => (
          <div key={day} style={styles.dayLabel}>
            {day}
          </div>
        ))}

        {calendarDays.map((item, index) => {
          const isToday = item.currentMonth && item.date === todayDate;
          const marked = item.currentMonth && hasSchedule(item.fullDate);

          return (
            <div
              key={`${item.date}-${index}`}
              style={styles.day(isToday, item.currentMonth, marked)}
            >
              {item.date}
              {marked && !isToday && <span style={styles.dot} />}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ScheduleCalendarPanel;