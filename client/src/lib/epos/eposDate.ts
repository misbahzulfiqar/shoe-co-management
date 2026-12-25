const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const WEEKDAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export type EposDateParts = {
  day: number;
  month: number;
  year: number;
};

export function parseEposDate(value: string): EposDateParts | null {
  const match = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(value.trim());
  if (!match) {
    return null;
  }
  const day = Number.parseInt(match[1], 10);
  const month = Number.parseInt(match[2], 10);
  const year = Number.parseInt(match[3], 10);
  if (month < 1 || month > 12 || day < 1 || day > 31) {
    return null;
  }
  return { day, month, year };
}

export function formatEposDate(parts: EposDateParts) {
  return `${String(parts.day).padStart(2, "0")}/${String(parts.month).padStart(2, "0")}/${parts.year}`;
}

export function formatEposDateLong(parts: EposDateParts) {
  const date = new Date(parts.year, parts.month - 1, parts.day);
  const weekday = WEEKDAY_NAMES[date.getDay()];
  const month = MONTH_NAMES[parts.month - 1];
  return `${weekday}, ${month} ${parts.day}, ${parts.year}`;
}

export function formatMonthYear(month: number, year: number) {
  const safeMonth = Math.min(12, Math.max(1, month));
  return `${MONTH_NAMES[safeMonth - 1]} ${year}`;
}

export function daysInMonth(month: number, year: number) {
  return new Date(year, month, 0).getDate();
}

export function shiftMonth(month: number, year: number, delta: number) {
  const date = new Date(year, month - 1 + delta, 1);
  return { month: date.getMonth() + 1, year: date.getFullYear() };
}

export function shiftYear(month: number, year: number, delta: number) {
  return { month, year: year + delta };
}

export type CalendarCell = {
  day: number;
  month: number;
  year: number;
  outside: boolean;
};

export function buildCalendarGrid(viewMonth: number, viewYear: number): CalendarCell[] {
  const firstWeekday = new Date(viewYear, viewMonth - 1, 1).getDay();
  const currentMonthDays = daysInMonth(viewMonth, viewYear);
  const prev = shiftMonth(viewMonth, viewYear, -1);
  const prevMonthDays = daysInMonth(prev.month, prev.year);

  const cells: CalendarCell[] = [];

  for (let index = firstWeekday - 1; index >= 0; index -= 1) {
    cells.push({
      day: prevMonthDays - index,
      month: prev.month,
      year: prev.year,
      outside: true,
    });
  }

  for (let day = 1; day <= currentMonthDays; day += 1) {
    cells.push({ day, month: viewMonth, year: viewYear, outside: false });
  }

  let nextDay = 1;
  while (cells.length % 7 !== 0) {
    const next = shiftMonth(viewMonth, viewYear, 1);
    cells.push({ day: nextDay, month: next.month, year: next.year, outside: true });
    nextDay += 1;
  }

  return cells;
}

export function defaultEposDate() {
  return { day: 18, month: 3, year: 2015 };
}