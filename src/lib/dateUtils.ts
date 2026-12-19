const pad = (n: number) => String(n).padStart(2, "0");

/** Formats a Date object as local YYYY-MM-DD without UTC drift. */
export function toLocalISODate(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
    date.getDate()
  )}`;
}

/** Parses YYYY-MM-DD safely into a local Date at midnight. */
export function parseLocalDate(isoDate: string): Date {
  const [y, m, d] = isoDate.split("-").map(Number);
  if (!y || !m || !d) return new Date(NaN);
  return new Date(y, m - 1, d);
}

export function isValidISODate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = parseLocalDate(value);
  if (Number.isNaN(parsed.getTime())) return false;
  return toLocalISODate(parsed) === value;
}

export function getTodayISO(): string {
  return toLocalISODate(new Date());
}

export function addDaysISO(baseISO: string, days: number): string {
  const date = parseLocalDate(baseISO);
  date.setDate(date.getDate() + days);
  return toLocalISODate(date);
}

export function isTaskToday(dueDate: string, todayISO = getTodayISO()): boolean {
  return dueDate === todayISO;
}

export function isTaskOverdue(
  dueDate: string,
  status: "Pending" | "Completed",
  todayISO = getTodayISO()
): boolean {
  return status === "Pending" && dueDate < todayISO;
}

export function isTaskUpcoming(
  dueDate: string,
  status: "Pending" | "Completed",
  todayISO = getTodayISO()
): boolean {
  return status === "Pending" && dueDate > todayISO;
}

export function formatLongDate(date: Date = new Date()): {
  weekday: string;
  fullDate: string;
} {
  const weekday = date.toLocaleDateString("en-US", { weekday: "long" });
  const fullDate = date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  return { weekday, fullDate };
}

export function formatShortDueDate(isoDate: string): string {
  const date = parseLocalDate(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  const todayYear = new Date().getFullYear();
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    ...(date.getFullYear() !== todayYear ? { year: "numeric" } : {}),
  });
}

export function getRelativeDueLabel(
  isoDate: string,
  status: "Pending" | "Completed",
  todayISO = getTodayISO()
): string {
  if (status === "Completed") return formatShortDueDate(isoDate);
  const dueParsed = parseLocalDate(isoDate);
  const todayParsed = parseLocalDate(todayISO);
  if (Number.isNaN(dueParsed.getTime()) || Number.isNaN(todayParsed.getTime())) {
    return isoDate;
  }
  const diffMs = dueParsed.getTime() - todayParsed.getTime();
  const diffDays = Math.round(diffMs / 86400000);

  if (diffDays === 0) return "Due today";
  if (diffDays === 1) return "Due tomorrow";
  if (diffDays === -1) return "1 day overdue";
  if (diffDays < -1) return `${Math.abs(diffDays)} days overdue`;
  if (diffDays <= 7) return `In ${diffDays} days`;
  return formatShortDueDate(isoDate);
}

export interface CalendarCell {
  isoDate: string;
  dayNumber: number;
  isCurrentMonth: boolean;
  isToday: boolean;
}

export function getMonthGrid(year: number, monthIndex: number): CalendarCell[] {
  const firstOfMonth = new Date(year, monthIndex, 1);
  const startWeekday = firstOfMonth.getDay(); // 0 = Sunday
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const todayISO = getTodayISO();

  const cells: CalendarCell[] = [];

  // Leading days from previous month
  const prevMonthDays = new Date(year, monthIndex, 0).getDate();
  for (let i = startWeekday - 1; i >= 0; i--) {
    const date = new Date(year, monthIndex - 1, prevMonthDays - i);
    const isoDate = toLocalISODate(date);
    cells.push({
      isoDate,
      dayNumber: date.getDate(),
      isCurrentMonth: false,
      isToday: isoDate === todayISO,
    });
  }

  // Current month days
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, monthIndex, day);
    const isoDate = toLocalISODate(date);
    cells.push({
      isoDate,
      dayNumber: day,
      isCurrentMonth: true,
      isToday: isoDate === todayISO,
    });
  }

  // Trailing days to complete the 7-column grid (35 or 42 cells)
  const remainder = cells.length % 7;
  if (remainder !== 0) {
    const needed = 7 - remainder;
    for (let day = 1; day <= needed; day++) {
      const date = new Date(year, monthIndex + 1, day);
      const isoDate = toLocalISODate(date);
      cells.push({
        isoDate,
        dayNumber: day,
        isCurrentMonth: false,
        isToday: isoDate === todayISO,
      });
    }
  }

  return cells;
}

export function formatMonthYear(year: number, monthIndex: number): string {
  return new Date(year, monthIndex, 1).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
}

export function getNextSevenDays(startISO = getTodayISO()): Array<{
  isoDate: string;
  label: string;
  dayNum: string;
}> {
  const result = [];
  for (let i = 0; i < 7; i++) {
    const isoDate = addDaysISO(startISO, i);
    const date = parseLocalDate(isoDate);
    result.push({
      isoDate,
      label:
        i === 0
          ? "Today"
          : date.toLocaleDateString("en-US", { weekday: "short" }),
      dayNum: String(date.getDate()),
    });
  }
  return result;
}
