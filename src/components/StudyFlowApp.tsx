"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Menu, Moon, Plus, Sun } from "lucide-react";
import type {
  ConfirmState,
  NavSection,
  Task,
  TaskFilter,
  TaskFormValues,
  ThemeMode,
  ToastMessage,
} from "@/types/task";
import { formatLongDate, getTodayISO, parseLocalDate } from "@/lib/dateUtils";
import {
  loadTasksFromStorage,
  loadThemeFromStorage,
  sanitizeTask,
  saveTasksToStorage,
  saveThemeToStorage,
} from "@/lib/storage";
import { createSampleTasks } from "@/data/seedTasks";
import { EASE_OUT_EXPO, SPRING_SNAPPY, TOAST_DURATION_MS } from "@/lib/motion";
import { BrandMark, NAV_ITEMS, Sidebar } from "./Sidebar";
import { DashboardView } from "./DashboardView";
import { TasksView } from "./TasksView";
import { CalendarView } from "./CalendarView";
import { AnalyticsView } from "./AnalyticsView";
import { SettingsView } from "./SettingsView";
import { TaskModal } from "./TaskModal";
import { ConfirmDialog } from "./ConfirmDialog";
import { ToastContainer } from "./ToastContainer";

function generateId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `task-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

const SECTION_TITLES: Record<NavSection, string> = {
  dashboard: "Dashboard",
  tasks: "My Tasks",
  calendar: "Calendar",
  analytics: "Analytics",
  settings: "Settings",
};

export function StudyFlowApp() {
  const [hydrated, setHydrated] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [activeSection, setActiveSection] = useState<NavSection>("dashboard");
  const [tasksFilter, setTasksFilter] = useState<TaskFilter>("all");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [presetDate, setPresetDate] = useState<string | undefined>(undefined);

  const [confirmState, setConfirmState] = useState<ConfirmState | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const toastTimersRef = useRef<number[]>([]);
  const tasksRef = useRef<Task[]>(tasks);
  const storageErrorShownRef = useRef(false);

  tasksRef.current = tasks;

  const [todayISO, setTodayISO] = useState<string>(() => getTodayISO());
  const { weekday, fullDate } = useMemo(
    () => formatLongDate(parseLocalDate(todayISO)),
    [todayISO]
  );

  const showToast = useCallback(
    (
      title: string,
      variant: ToastMessage["variant"] = "success",
      description?: string
    ) => {
      const id = generateId();
      setToasts((prev) => [...prev.slice(-3), { id, title, description, variant }]);
      const timerId = window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, TOAST_DURATION_MS);
      toastTimersRef.current.push(timerId);
    },
    []
  );

  useEffect(() => {
    const storedTheme = loadThemeFromStorage();
    setTheme(storedTheme);
    document.documentElement.classList.toggle("dark", storedTheme === "dark");

    const {
      tasks: loadedTasks,
      isFirstLaunch,
      hadError,
    } = loadTasksFromStorage();

    if (hadError) {
      showToast(
        "Saved data could not be read",
        "warning",
        "LocalStorage contained invalid JSON and was safely reset."
      );
    }

    if (isFirstLaunch) {
      const samples = createSampleTasks();
      setTasks(samples);
      if (!saveTasksToStorage(samples)) {
        storageErrorShownRef.current = true;
        showToast(
          "Storage unavailable",
          "warning",
          "Changes may not persist in this browser session."
        );
      }
    } else {
      setTasks(loadedTasks);
    }

    // Sync client local todayISO immediately after mount
    setTodayISO(getTodayISO());
    setHydrated(true);

    return () => {
      toastTimersRef.current.forEach((timerId) => window.clearTimeout(timerId));
    };
  }, [showToast]);

  // Persist changes to LocalStorage & warn once if storage fails
  useEffect(() => {
    if (!hydrated) return;
    const ok = saveTasksToStorage(tasks);
    if (!ok && !storageErrorShownRef.current) {
      storageErrorShownRef.current = true;
      showToast(
        "Could not save to LocalStorage",
        "warning",
        "Your browser storage may be full or disabled."
      );
    }
  }, [tasks, hydrated, showToast]);

  // Keep todayISO accurate across midnight rollover and tab switches
  useEffect(() => {
    const refreshToday = () => {
      const current = getTodayISO();
      setTodayISO((prev) => (prev === current ? prev : current));
    };
    const interval = window.setInterval(refreshToday, 60000);
    window.addEventListener("visibilitychange", refreshToday);
    window.addEventListener("focus", refreshToday);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener("visibilitychange", refreshToday);
      window.removeEventListener("focus", refreshToday);
    };
  }, []);

  // Real-time cross-tab sync for tasks and theme
  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === "studyflow_tasks_v1") {
        const { tasks: syncedTasks } = loadTasksFromStorage();
        setTasks(syncedTasks);
      } else if (e.key === "studyflow_theme") {
        const next = e.newValue === "dark" ? "dark" : "light";
        setTheme(next);
        document.documentElement.classList.toggle("dark", next === "dark");
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  // Lock background scroll while modal, dialog, or mobile drawer is open
  useEffect(() => {
    const hasOverlay = modalOpen || Boolean(confirmState) || mobileMenuOpen;
    if (!hasOverlay) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [modalOpen, confirmState, mobileMenuOpen]);

  // Smooth keyboard shortcut: press 'n' outside inputs to add a new task
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (modalOpen || confirmState) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (
        tag === "input" ||
        tag === "textarea" ||
        tag === "select" ||
        target?.isContentEditable
      ) {
        return;
      }
      if (e.key === "n" || e.key === "N") {
        e.preventDefault();
        setEditingTask(null);
        setPresetDate(undefined);
        setModalOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalOpen, confirmState]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const applyTheme = useCallback(
    (nextTheme: ThemeMode, notify = true) => {
      setTheme(nextTheme);
      document.documentElement.classList.toggle("dark", nextTheme === "dark");
      saveThemeToStorage(nextTheme);
      if (notify) {
        showToast(
          nextTheme === "dark" ? "Dark mode enabled" : "Light mode enabled",
          "info"
        );
      }
    },
    [showToast]
  );

  const handleToggleTheme = useCallback(() => {
    applyTheme(theme === "dark" ? "light" : "dark", true);
  }, [theme, applyTheme]);

  const openAddModal = useCallback((date?: string) => {
    setEditingTask(null);
    setPresetDate(date);
    setModalOpen(true);
  }, []);

  const openEditModal = useCallback((task: Task) => {
    setEditingTask(task);
    setPresetDate(undefined);
    setModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setModalOpen(false);
    setEditingTask(null);
    setPresetDate(undefined);
  }, []);

  const handleSaveTask = useCallback(
    (values: TaskFormValues, editingId?: string): boolean => {
      const nowISO = new Date().toISOString();

      if (editingId) {
        setTasks((prev) =>
          prev.map((task) => {
            if (task.id !== editingId) return task;
            return {
              ...task,
              ...values,
              updatedAt: nowISO,
              completedAt:
                values.status === "Completed"
                  ? task.completedAt ?? nowISO
                  : undefined,
              isSample: false,
            };
          })
        );
        showToast("Task updated", "success", values.title);
        return true;
      }

      const newTask: Task = {
        id: generateId(),
        ...values,
        createdAt: nowISO,
        updatedAt: nowISO,
        completedAt: values.status === "Completed" ? nowISO : undefined,
        isSample: false,
      };

      setTasks((prev) => [newTask, ...prev]);
      showToast("Task created", "success", values.title);
      return true;
    },
    [showToast]
  );

  const handleToggleComplete = useCallback(
    (id: string) => {
      const target = tasksRef.current.find((t) => t.id === id);
      if (!target) return;
      const nextStatus = target.status === "Completed" ? "Pending" : "Completed";
      const nowISO = new Date().toISOString();

      setTasks((prev) =>
        prev.map((task) =>
          task.id === id
            ? {
                ...task,
                status: nextStatus,
                updatedAt: nowISO,
                completedAt: nextStatus === "Completed" ? nowISO : undefined,
              }
            : task
        )
      );

      showToast(
        nextStatus === "Completed" ? "Task completed" : "Task reopened",
        nextStatus === "Completed" ? "success" : "info",
        target.title
      );
    },
    [showToast]
  );

  const requestDeleteTask = useCallback(
    (task: Task) => {
      setConfirmState({
        title: "Delete this task?",
        message: `"${task.title}" will be permanently removed from your planner.`,
        confirmLabel: "Delete Task",
        variant: "danger",
        onConfirm: () => {
          setTasks((prev) => prev.filter((t) => t.id !== task.id));
          showToast("Task deleted", "warning", task.title);
        },
      });
    },
    [showToast]
  );

  const requestClearCompleted = useCallback(() => {
    const count = tasksRef.current.filter((t) => t.status === "Completed").length;
    if (count === 0) return;

    setConfirmState({
      title: "Clear completed tasks?",
      message: `This will permanently remove ${count} completed ${
        count === 1 ? "task" : "tasks"
      }. Pending tasks will not be affected.`,
      confirmLabel: "Clear Completed",
      variant: "warning",
      onConfirm: () => {
        setTasks((prev) => prev.filter((t) => t.status !== "Completed"));
        showToast(
          `Cleared ${count} completed ${count === 1 ? "task" : "tasks"}`,
          "info"
        );
      },
    });
  }, [showToast]);

  const requestRemoveSamples = useCallback(() => {
    const count = tasksRef.current.filter((t) => t.isSample).length;
    if (count === 0) return;

    setConfirmState({
      title: "Remove sample tasks?",
      message: `Remove the ${count} starter sample ${
        count === 1 ? "task" : "tasks"
      } while keeping any tasks you created or edited.`,
      confirmLabel: "Remove Samples",
      variant: "warning",
      onConfirm: () => {
        setTasks((prev) => prev.filter((t) => !t.isSample));
        showToast("Sample tasks removed", "info");
      },
    });
  }, [showToast]);

  const handleLoadSamples = useCallback(() => {
    const existingIds = new Set(tasksRef.current.map((t) => t.id));
    const freshSamples = createSampleTasks().filter(
      (sample) => !existingIds.has(sample.id)
    );
    if (freshSamples.length === 0) {
      showToast("Sample tasks are already loaded", "info");
      return;
    }
    setTasks((prev) => [...freshSamples, ...prev]);
    showToast(
      "Sample tasks added",
      "success",
      `${freshSamples.length} tasks loaded`
    );
  }, [showToast]);

  const requestResetAll = useCallback(() => {
    setConfirmState({
      title: "Delete all tasks?",
      message:
        "This permanently clears every task saved in your browser's LocalStorage. This action cannot be undone.",
      confirmLabel: "Delete All Data",
      variant: "danger",
      onConfirm: () => {
        setTasks([]);
        showToast("All tasks deleted", "warning");
      },
    });
  }, [showToast]);

  const handleImportTasks = useCallback(
    (rawTasks: unknown) => {
      if (!Array.isArray(rawTasks)) {
        showToast(
          "Invalid backup file",
          "error",
          "Please select a valid StudyFlow JSON export."
        );
        return;
      }

      const valid = rawTasks
        .map(sanitizeTask)
        .filter((t): t is Task => t !== null);
      const skipped = rawTasks.length - valid.length;

      if (valid.length === 0) {
        showToast(
          "No valid tasks found",
          "error",
          "The selected file did not contain valid task records."
        );
        return;
      }

      setTasks((prev) => {
        const existingIds = new Set(prev.map((t) => t.id));
        const deduplicated = valid.map((t) => {
          let uniqueId = t.id;
          while (existingIds.has(uniqueId)) {
            uniqueId = generateId();
          }
          existingIds.add(uniqueId);
          return uniqueId === t.id ? t : { ...t, id: uniqueId };
        });
        return [...prev, ...deduplicated];
      });

      showToast(
        "Tasks imported",
        "success",
        skipped > 0
          ? `${valid.length} tasks added (${skipped} invalid skipped)`
          : `${valid.length} tasks added`
      );
    },
    [showToast]
  );

  const handleExportSuccess = useCallback(
    (count: number) => {
      showToast(
        "Backup exported",
        "success",
        `Downloaded ${count} ${count === 1 ? "task" : "tasks"} as JSON.`
      );
    },
    [showToast]
  );

  const handleNavigateTasks = useCallback((filter: TaskFilter) => {
    setTasksFilter(filter);
    setActiveSection("tasks");
  }, []);

  const pendingCount = useMemo(
    () => tasks.filter((t) => t.status === "Pending").length,
    [tasks]
  );

  const overdueCount = useMemo(
    () =>
      tasks.filter((t) => t.status === "Pending" && t.dueDate < todayISO).length,
    [tasks, todayISO]
  );

  const hasSampleTasks = useMemo(
    () => tasks.some((t) => Boolean(t.isSample)),
    [tasks]
  );

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-[#F6F7FB] transition-colors duration-200 dark:bg-[#090D18]">
      <Sidebar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        onAddTask={() => openAddModal()}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        pendingCount={pendingCount}
        overdueCount={overdueCount}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex min-h-screen flex-col lg:pl-[256px]">
        {/* Mobile top header bar (compact 48px) */}
        <header className="sticky top-0 z-20 flex h-12 items-center justify-between border-b border-white/[0.08] bg-[#0B1120] px-3.5 text-white lg:hidden">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-200 transition-colors hover:bg-white/10"
            >
              <Menu className="h-5 w-5" />
            </button>
            <BrandMark />
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleToggleTheme}
              aria-label={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-200 transition-colors hover:bg-white/10"
            >
              {theme === "dark" ? (
                <Sun className="h-[18px] w-[18px] text-amber-300" />
              ) : (
                <Moon className="h-[18px] w-[18px] text-lavender-300" />
              )}
            </button>
            <button
              type="button"
              onClick={() => openAddModal()}
              aria-label="Add new task"
              className="flex h-8 items-center gap-1 whitespace-nowrap rounded-lg bg-lavender-500 px-2.5 text-xs font-semibold text-white transition-colors hover:bg-lavender-400"
            >
              <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
              New
            </button>
          </div>
        </header>

        {/* Desktop sticky top bar */}
        <header className="sticky top-0 z-20 hidden h-16 items-center justify-between border-b border-slate-200/75 bg-[#F6F7FB]/85 px-8 backdrop-blur-md dark:border-white/[0.06] dark:bg-[#090D18]/85 lg:flex">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-slate-400 dark:text-slate-500">StudyFlow</span>
            <span className="text-slate-300 dark:text-slate-600">/</span>
            <span className="font-display font-semibold tracking-tight text-slate-900 dark:text-white">
              {SECTION_TITLES[activeSection]}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {hydrated && (
              <span className="hidden text-xs font-medium text-slate-500 dark:text-slate-400 xl:inline">
                {weekday}, {fullDate}
              </span>
            )}
            <span
              className="hidden h-4 w-px bg-slate-200 dark:bg-white/[0.09] xl:inline-block"
              aria-hidden="true"
            />
            <motion.button
              whileTap={{ scale: 0.94 }}
              type="button"
              onClick={handleToggleTheme}
              title={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              aria-label={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl border border-slate-200/90 bg-white text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 dark:border-white/[0.08] dark:bg-[#0F1629] dark:text-slate-300 dark:hover:border-white/[0.16] dark:hover:text-white"
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === "dark" ? (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -35, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 35, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                  >
                    <Sun className="h-4 w-4 text-amber-400" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ rotate: 35, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: -35, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                  >
                    <Moon className="h-4 w-4 text-lavender-600" />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={() => openAddModal()}
              className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-xl bg-lavender-600 px-3.5 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-lavender-700 dark:bg-lavender-500 dark:hover:bg-lavender-400"
            >
              <Plus className="h-4 w-4 stroke-[2.25]" />
              New Task
            </motion.button>
          </div>
        </header>

        {/* Active View Content */}
        <main className="mx-auto w-full max-w-[1320px] flex-1 px-4 pb-20 pt-5 sm:px-6 sm:pt-6 lg:px-8 lg:pb-10 lg:pt-8">
          {!hydrated ? (
            <div
              className="space-y-6"
              aria-busy="true"
              aria-label="Loading StudyFlow"
            >
              <div className="h-36 animate-pulse rounded-2xl border border-slate-200/70 bg-white dark:border-white/[0.06] dark:bg-[#0F1629]" />
              <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-28 animate-pulse rounded-2xl border border-slate-200/70 bg-white dark:border-white/[0.06] dark:bg-[#0F1629]"
                  />
                ))}
              </div>
              <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
                <div className="h-72 animate-pulse rounded-2xl border border-slate-200/70 bg-white dark:border-white/[0.06] dark:bg-[#0F1629] xl:col-span-8" />
                <div className="h-72 animate-pulse rounded-2xl border border-slate-200/70 bg-white dark:border-white/[0.06] dark:bg-[#0F1629] xl:col-span-4" />
              </div>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              {activeSection === "dashboard" ? (
                <DashboardView
                  key="dashboard"
                  tasks={tasks}
                  todayISO={todayISO}
                  onAddTask={openAddModal}
                  onToggleComplete={handleToggleComplete}
                  onEdit={openEditModal}
                  onDelete={requestDeleteTask}
                  onNavigateTasks={handleNavigateTasks}
                  onNavigateSection={setActiveSection}
                  hasSampleTasks={hasSampleTasks}
                  onRemoveSamples={requestRemoveSamples}
                />
              ) : activeSection === "tasks" ? (
                <TasksView
                  key="tasks"
                  tasks={tasks}
                  todayISO={todayISO}
                  activeFilter={tasksFilter}
                  onChangeFilter={setTasksFilter}
                  onAddTask={() => openAddModal()}
                  onToggleComplete={handleToggleComplete}
                  onEdit={openEditModal}
                  onDelete={requestDeleteTask}
                  onClearCompleted={requestClearCompleted}
                />
              ) : activeSection === "calendar" ? (
                <CalendarView
                  key="calendar"
                  tasks={tasks}
                  todayISO={todayISO}
                  onAddTask={(date) => openAddModal(date)}
                  onToggleComplete={handleToggleComplete}
                  onEdit={openEditModal}
                  onDelete={requestDeleteTask}
                />
              ) : activeSection === "analytics" ? (
                <AnalyticsView
                  key="analytics"
                  tasks={tasks}
                  todayISO={todayISO}
                  onAddTask={() => openAddModal()}
                />
              ) : (
                <SettingsView
                  key="settings"
                  tasks={tasks}
                  theme={theme}
                  onSetTheme={(next) => applyTheme(next, true)}
                  hasSampleTasks={hasSampleTasks}
                  onRemoveSamples={requestRemoveSamples}
                  onLoadSamples={handleLoadSamples}
                  onClearCompleted={requestClearCompleted}
                  onResetAll={requestResetAll}
                  onImportTasks={handleImportTasks}
                  onExportSuccess={handleExportSuccess}
                />
              )}
            </AnimatePresence>
          )}
        </main>

        {/* Mobile bottom tab navigation (compact 52px) */}
        <nav
          aria-label="Mobile navigation"
          className="fixed inset-x-0 bottom-0 z-20 flex h-[52px] items-center justify-around border-t border-slate-200/85 bg-white/95 px-1 backdrop-blur-md dark:border-white/[0.08] dark:bg-[#0B1120]/95 lg:hidden"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveSection(item.id)}
                aria-current={active ? "page" : undefined}
                className={`relative flex h-full flex-1 flex-col items-center justify-center gap-0.5 text-[10px] font-medium transition-colors ${
                  active
                    ? "text-lavender-600 dark:text-lavender-300"
                    : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="mobile-bottom-active"
                    transition={SPRING_SNAPPY}
                    className="absolute top-0 h-[2px] w-7 rounded-full bg-lavender-600 dark:bg-lavender-400"
                    aria-hidden="true"
                  />
                )}
                <Icon className="h-[18px] w-[18px]" />
                <span className="whitespace-nowrap">{item.shortLabel}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Add / Edit Task Modal */}
      <TaskModal
        open={modalOpen}
        editingTask={editingTask}
        presetDate={presetDate}
        onClose={closeModal}
        onSave={handleSaveTask}
      />

      {/* Delete / Clear Confirmation Dialog */}
      <ConfirmDialog
        state={confirmState}
        onCancel={() => setConfirmState(null)}
      />

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
    </MotionConfig>
  );
}
