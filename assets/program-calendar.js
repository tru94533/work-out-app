(() => {
  const REQUIRED_METRICS = [
    "weight", "height", "age", "targetWeight",
    "neck", "shoulders", "chest",
    "waist", "navel", "hips",
    "armRelaxedL", "armRelaxedR", "armFlexedL", "armFlexedR", "forearmL", "forearmR",
    "thighL", "thighR", "calfL", "calfR"
  ];

  function parseDateKey(value) {
    if (typeof value !== "string") return null;
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    if (!match) return null;

    const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 12);
    if (
      date.getFullYear() !== Number(match[1]) ||
      date.getMonth() !== Number(match[2]) - 1 ||
      date.getDate() !== Number(match[3])
    ) {
      return null;
    }
    return date;
  }

  function formatDateKey(date) {
    if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
      throw new Error("A valid date is required.");
    }
    const year = String(date.getFullYear()).padStart(4, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function addDays(date, days) {
    const result = new Date(date.getTime());
    result.setHours(12, 0, 0, 0);
    result.setDate(result.getDate() + days);
    return result;
  }

  function isBaselineComplete(profile) {
    return Boolean(
      profile &&
      profile.unlocked === true &&
      profile.metrics &&
      REQUIRED_METRICS.every(key => {
        const value = Number(profile.metrics[key]);
        return Number.isFinite(value) && value > 0;
      })
    );
  }

  function ensureStartDate(profile) {
    if (!isBaselineComplete(profile) || parseDateKey(profile.programStartDate)) return false;
    profile.programStartDate = formatDateKey(new Date());
    return true;
  }

  function getStartDate(profile) {
    return profile ? parseDateKey(profile.programStartDate) : null;
  }

  function getWeekRange(startDate, weekId) {
    const start = addDays(startDate, (weekId - 1) * 7);
    return { start, end: addDays(start, 6) };
  }

  function getWeekdayOffset(date) {
    return (date.getDay() + 6) % 7;
  }

  function getRelativeWeekdayOffset(startDate, weekdayOffset) {
    return (weekdayOffset - getWeekdayOffset(startDate) + 7) % 7;
  }

  function getWeekdayDate(startDate, weekId, weekdayOffset) {
    const dayOffset = getRelativeWeekdayOffset(startDate, weekdayOffset);
    return addDays(startDate, (weekId - 1) * 7 + dayOffset);
  }

  function formatLongDate(date) {
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  }

  function formatShortDate(date) {
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  }

  function formatWeekdayDate(date) {
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric"
    });
  }

  function formatDateRange(start, end) {
    const startDate = formatShortDate(start);
    const endDate = formatShortDate(end);
    if (start.getFullYear() === end.getFullYear()) {
      return `${startDate} – ${endDate}, ${end.getFullYear()}`;
    }
    return `${formatLongDate(start)} – ${formatLongDate(end)}`;
  }

  function formatSessionDate(startDate, weekId, weekdayOffset, isWeekend) {
    if (!isWeekend) {
      return formatLongDate(getWeekdayDate(startDate, weekId, weekdayOffset));
    }

    const weekendDates = [
      getWeekdayDate(startDate, weekId, 5),
      getWeekdayDate(startDate, weekId, 6)
    ].sort((a, b) => a.getTime() - b.getTime());
    const nextDay = addDays(weekendDates[0], 1);
    if (formatDateKey(nextDay) === formatDateKey(weekendDates[1])) {
      return formatDateRange(weekendDates[0], weekendDates[1]);
    }
    return weekendDates.map(formatWeekdayDate).join(" & ");
  }

  window.ProgramCalendar = {
    addDays,
    ensureStartDate,
    formatDateKey,
    formatDateRange,
    formatLongDate,
    formatSessionDate,
    formatShortDate,
    formatWeekdayDate,
    getRelativeWeekdayOffset,
    getStartDate,
    getWeekRange,
    getWeekdayDate,
    getWeekdayOffset,
    isBaselineComplete,
    parseDateKey
  };
})();
