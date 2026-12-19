import type { Category, Priority, Task, TaskStatus, ThemeMode } from "@/types/task";
import { isValidISODate } from "./dateUtils";

const TASKS_STORAGE_KEY = "studyflow_tasks_v1";
const INITIALIZED_KEY = "studyflow_initialized_v1";
const THEME_STORAGE_KEY = "studyflow_theme";

const VALID_PRIORITIES = new Set<Priority>(["High", "Medium", "Low"]);
const VALID_CATEGORIES = new Set<Category>([
  "Assignment",
  "Exam",
  "Project",
  "Personal",
  "Study",
]);
const VALID_STATUSES = new Set<TaskStatus>(["Pending", "Completed"]);

export function sanitizeTask(raw: unknown): Task | null {
  if (!raw || typeof raw !== "object") return null;
  const item = raw as Record<string, unknown>;

  if (typeof item.id !== "string" || !item.id.trim()) return null;
  if (typeof item.title !== "string" || !item.title.trim()) return null;
  if (typeof item.subject !== "string" || !item.subject.trim()) return null;
  if (typeof item.dueDate !== "string" || !isValidISODate(item.dueDate)) {
    return null;
  }

  const priority: Priority =
    typeof item.priority === "string" &&
    VALID_PRIORITIES.has(item.priority as Priority)
      ? (item.priority as Priority)
      : "Medium";

  const category: Category =
    typeof item.category === "string" &&
    VALID_CATEGORIES.has(item.category as Category)
      ? (item.category as Category)
      : "Study";

  const status: TaskStatus =
    typeof item.status === "string" &&
    VALID_STATUSES.has(item.status as TaskStatus)
      ? (item.status as TaskStatus)
      : "Pending";

  const nowISO = new Date().toISOString();
  const validTimestamp = (value: unknown): string | undefined => {
    if (typeof value !== "string" || !value.trim()) return undefined;
    const ms = Date.parse(value);
    return Number.isNaN(ms) ? undefined : new Date(ms).toISOString();
  };

  return {
    id: item.id.trim().slice(0, 100),
    title: item.title.trim().slice(0, 120),
    description:
      typeof item.description === "string"
        ? item.description.trim().slice(0, 600)
        : "",
    subject: item.subject.trim().slice(0, 80),
    dueDate: item.dueDate,
    priority,
    category,
    status,
    createdAt: validTimestamp(item.createdAt) ?? nowISO,
    updatedAt: validTimestamp(item.updatedAt) ?? nowISO,
    completedAt:
      status === "Completed" ? validTimestamp(item.completedAt) ?? nowISO : undefined,
    isSample: Boolean(item.isSample),
  };
}

export function loadTasksFromStorage(): {
  tasks: Task[];
  isFirstLaunch: boolean;
  hadError?: boolean;
} {
  if (typeof window === "undefined") {
    return { tasks: [], isFirstLaunch: true };
  }

  try {
    const initialized = window.localStorage.getItem(INITIALIZED_KEY);
    const raw = window.localStorage.getItem(TASKS_STORAGE_KEY);

    if (!initialized && raw === null) {
      return { tasks: [], isFirstLaunch: true };
    }

    if (!raw) {
      return { tasks: [], isFirstLaunch: false };
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return { tasks: [], isFirstLaunch: false, hadError: true };
    }

    const tasks = parsed
      .map(sanitizeTask)
      .filter((t): t is Task => t !== null);

    return { tasks, isFirstLaunch: false };
  } catch {
    return { tasks: [], isFirstLaunch: false, hadError: true };
  }
}

export function saveTasksToStorage(tasks: Task[]): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(INITIALIZED_KEY, "true");
    window.localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
    return true;
  } catch {
    return false;
  }
}

export function loadThemeFromStorage(): ThemeMode {
  if (typeof window === "undefined") return "light";
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "dark" || stored === "light") return stored;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  } catch {
    return "light";
  }
}

export function saveThemeToStorage(theme: ThemeMode): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // ignore storage quota / privacy mode issues
  }
}
