export type Priority = "High" | "Medium" | "Low";

export type Category =
  | "Assignment"
  | "Exam"
  | "Project"
  | "Personal"
  | "Study";

export type TaskStatus = "Pending" | "Completed";

export type TaskFilter =
  | "all"
  | "today"
  | "upcoming"
  | "completed"
  | "pending"
  | "overdue";

export type SortOption =
  | "due-asc"
  | "due-desc"
  | "priority-desc"
  | "created-desc";

export type NavSection =
  | "dashboard"
  | "tasks"
  | "calendar"
  | "analytics"
  | "settings";

export type ThemeMode = "light" | "dark";

export interface Task {
  id: string;
  title: string;
  description: string;
  subject: string;
  dueDate: string; // YYYY-MM-DD local date
  priority: Priority;
  category: Category;
  status: TaskStatus;
  createdAt: string; // ISO timestamp
  updatedAt: string; // ISO timestamp
  completedAt?: string;
  isSample?: boolean;
}

export type TaskFormValues = {
  title: string;
  description: string;
  subject: string;
  dueDate: string;
  priority: Priority;
  category: Category;
  status: TaskStatus;
};

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant: "success" | "info" | "warning" | "error";
}

export interface ConfirmState {
  title: string;
  message: string;
  confirmLabel: string;
  variant: "danger" | "warning";
  onConfirm: () => void;
}
