"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpDown,
  LayoutGrid,
  List,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import type { Category, SortOption, Task, TaskFilter } from "@/types/task";
import { isTaskOverdue, isTaskToday, isTaskUpcoming } from "@/lib/dateUtils";
import { TaskCard } from "./TaskCard";
import { EmptyState } from "./EmptyState";

interface TasksViewProps {
  tasks: Task[];
  todayISO: string;
  activeFilter: TaskFilter;
  onChangeFilter: (filter: TaskFilter) => void;
  onAddTask: () => void;
  onToggleComplete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onClearCompleted: () => void;
}

const FILTER_OPTIONS: Array<{ id: TaskFilter; label: string }> = [
  { id: "all", label: "All Tasks" },
  { id: "today", label: "Today's Tasks" },
  { id: "upcoming", label: "Upcoming" },
  { id: "pending", label: "Pending" },
  { id: "completed", label: "Completed" },
  { id: "overdue", label: "Overdue" },
];

const CATEGORY_OPTIONS: Array<Category | "All"> = [
  "All",
  "Assignment",
  "Exam",
  "Project",
  "Study",
  "Personal",
];

const PRIORITY_RANK = { High: 0, Medium: 1, Low: 2 };

export function TasksView({
  tasks,
  todayISO,
  activeFilter,
  onChangeFilter,
  onAddTask,
  onToggleComplete,
  onEdit,
  onDelete,
  onClearCompleted,
}: TasksViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("due-asc");
  const [categoryFilter, setCategoryFilter] = useState<Category | "All">("All");
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Press '/' outside inputs to focus search cleanly
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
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
      e.preventDefault();
      searchInputRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filterCounts = useMemo(() => {
    return {
      all: tasks.length,
      today: tasks.filter((t) => isTaskToday(t.dueDate, todayISO)).length,
      upcoming: tasks.filter((t) =>
        isTaskUpcoming(t.dueDate, t.status, todayISO)
      ).length,
      pending: tasks.filter((t) => t.status === "Pending").length,
      completed: tasks.filter((t) => t.status === "Completed").length,
      overdue: tasks.filter((t) =>
        isTaskOverdue(t.dueDate, t.status, todayISO)
      ).length,
    };
  }, [tasks, todayISO]);

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matched = tasks.filter((task) => {
      if (activeFilter === "today" && !isTaskToday(task.dueDate, todayISO))
        return false;
      if (
        activeFilter === "upcoming" &&
        !isTaskUpcoming(task.dueDate, task.status, todayISO)
      )
        return false;
      if (activeFilter === "completed" && task.status !== "Completed")
        return false;
      if (activeFilter === "pending" && task.status !== "Pending")
        return false;
      if (
        activeFilter === "overdue" &&
        !isTaskOverdue(task.dueDate, task.status, todayISO)
      )
        return false;

      if (categoryFilter !== "All" && task.category !== categoryFilter) {
        return false;
      }

      if (query) {
        const haystack =
          `${task.title} ${task.subject} ${task.description}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      return true;
    });

    const sorted = [...matched];
    sorted.sort((a, b) => {
      if (sortBy === "due-asc") {
        if (a.dueDate !== b.dueDate) return a.dueDate.localeCompare(b.dueDate);
        const pDiff = PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
        if (pDiff !== 0) return pDiff;
        return a.title.localeCompare(b.title);
      }
      if (sortBy === "due-desc") {
        if (a.dueDate !== b.dueDate) return b.dueDate.localeCompare(a.dueDate);
        const pDiff = PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
        if (pDiff !== 0) return pDiff;
        return a.title.localeCompare(b.title);
      }
      if (sortBy === "priority-desc") {
        const diff = PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
        if (diff !== 0) return diff;
        if (a.dueDate !== b.dueDate) return a.dueDate.localeCompare(b.dueDate);
        return a.title.localeCompare(b.title);
      }
      const createdDiff = b.createdAt.localeCompare(a.createdAt);
      if (createdDiff !== 0) return createdDiff;
      return a.title.localeCompare(b.title);
    });

    return sorted;
  }, [tasks, activeFilter, categoryFilter, searchQuery, sortBy, todayISO]);

  const hasActiveModifiers =
    searchQuery.trim() !== "" ||
    activeFilter !== "all" ||
    categoryFilter !== "All";

  const handleResetFilters = () => {
    setSearchQuery("");
    setCategoryFilter("All");
    onChangeFilter("all");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-6"
    >
      {/* Header row */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-[26px] font-bold tracking-[-0.025em] text-slate-900 dark:text-white">
            My Tasks
          </h1>
          <p className="mt-0.5 text-sm text-slate-500 tabular-nums dark:text-slate-400">
            Showing {filteredTasks.length} of {tasks.length}{" "}
            {tasks.length === 1 ? "task" : "tasks"}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {filterCounts.completed > 0 && (
            <button
              type="button"
              onClick={onClearCompleted}
              className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200/90 bg-white px-3.5 text-sm font-medium text-slate-600 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 dark:border-white/[0.08] dark:bg-[#0F1629] dark:text-slate-300 dark:hover:border-rose-500/35 dark:hover:bg-rose-500/10 dark:hover:text-rose-400"
            >
              <Trash2 className="h-4 w-4" />
              Clear Completed ({filterCounts.completed})
            </button>
          )}
          <button
            type="button"
            onClick={onAddTask}
            className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-xl bg-lavender-600 px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-lavender-700 lg:hidden dark:bg-lavender-500 dark:hover:bg-lavender-400"
          >
            <Plus className="h-4 w-4 stroke-[2.25]" />
            Add New Task
          </button>
        </div>
      </div>

      {/* Filter & Controls Surface */}
      <div className="saas-card p-4">
        {/* Sliding Segmented Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-1 border-b border-slate-100 pb-3.5 dark:border-white/[0.06]"
          role="tablist"
          aria-label="Filter tasks"
        >
          {FILTER_OPTIONS.map((option) => {
            const active = activeFilter === option.id;
            const count = filterCounts[option.id];
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onChangeFilter(option.id)}
                className={`relative inline-flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-3 text-[13.5px] font-medium transition-colors duration-150 ${
                  active
                    ? "text-white"
                    : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/[0.05] dark:hover:text-slate-100"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="tasks-filter-indicator"
                    transition={{ type: "spring", stiffness: 450, damping: 35 }}
                    className="absolute inset-0 rounded-lg bg-lavender-600 shadow-sm dark:bg-lavender-500"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{option.label}</span>
                <span
                  className={`relative z-10 font-mono text-[11.5px] tabular-nums ${
                    active
                      ? "text-lavender-100"
                      : option.id === "overdue" && count > 0
                      ? "font-semibold text-rose-600 dark:text-rose-400"
                      : "text-slate-400 dark:text-slate-500"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search, Category, Sort, Layout — uniform h-10 baseline */}
        <div className="mt-3.5 flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  if (searchQuery) setSearchQuery("");
                  else searchInputRef.current?.blur();
                }
              }}
              placeholder="Search by title, subject, or description..."
              aria-label="Search tasks"
              className="saas-input h-10 w-full pl-10 pr-10"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  searchInputRef.current?.focus();
                }}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 hover:bg-slate-200/70 hover:text-slate-700 dark:hover:bg-white/[0.08] dark:hover:text-slate-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : (
              <kbd
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-md border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-400 sm:inline-block dark:border-white/[0.1] dark:bg-[#0F1629] dark:text-slate-500"
              >
                /
              </kbd>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={categoryFilter}
              onChange={(e) =>
                setCategoryFilter(e.target.value as Category | "All")
              }
              aria-label="Filter by category"
              className="saas-input h-10 px-3 font-medium"
            >
              {CATEGORY_OPTIONS.map((c) => (
                <option key={c} value={c}>
                  {c === "All" ? "All Categories" : c}
                </option>
              ))}
            </select>

            <div className="relative flex items-center">
              <ArrowUpDown className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-slate-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort tasks"
                className="saas-input h-10 pl-8 pr-3 font-medium"
              >
                <option value="due-asc">Due Date: Earliest First</option>
                <option value="due-desc">Due Date: Latest First</option>
                <option value="priority-desc">Priority: High to Low</option>
                <option value="created-desc">Recently Added</option>
              </select>
            </div>

            <div
              className="flex h-10 items-center rounded-xl border border-slate-200/90 bg-slate-50/75 p-1 dark:border-white/[0.09] dark:bg-[#0B1120]"
              role="group"
              aria-label="Task view layout"
            >
              <button
                type="button"
                onClick={() => setLayout("grid")}
                title="Grid view"
                aria-label="Grid view"
                aria-pressed={layout === "grid"}
                className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                  layout === "grid"
                    ? "bg-white text-lavender-600 shadow-sm dark:bg-[#151E35] dark:text-lavender-300"
                    : "text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                }`}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setLayout("list")}
                title="List view"
                aria-label="List view"
                aria-pressed={layout === "list"}
                className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                  layout === "list"
                    ? "bg-white text-lavender-600 shadow-sm dark:bg-[#151E35] dark:text-lavender-300"
                    : "text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                }`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      {tasks.length === 0 ? (
        <EmptyState
          variant="tasks"
          title="Your task list is empty"
          description="Create your first academic task to start tracking assignments, exams, projects, and daily study goals."
          actionLabel="Add New Task"
          onAction={onAddTask}
        />
      ) : filteredTasks.length === 0 ? (
        <EmptyState
          variant="search"
          title="No matching tasks found"
          description="Try adjusting your search query, category, or status filter to see more tasks."
          actionLabel="Reset filters"
          onAction={handleResetFilters}
        />
      ) : (
        <>
          {hasActiveModifiers && (
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>
                Filtered view active ·{" "}
                <strong className="font-semibold text-slate-700 tabular-nums dark:text-slate-200">
                  {filteredTasks.length}
                </strong>{" "}
                {filteredTasks.length === 1 ? "result" : "results"}
              </span>
              <button
                type="button"
                onClick={handleResetFilters}
                className="font-medium text-lavender-600 hover:underline dark:text-lavender-300"
              >
                Reset filters
              </button>
            </div>
          )}

          <div
            className={
              layout === "grid"
                ? "grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"
                : "flex flex-col gap-2.5"
            }
          >
            <AnimatePresence mode="popLayout">
              {filteredTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  todayISO={todayISO}
                  onToggleComplete={onToggleComplete}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  layout={layout}
                />
              ))}
            </AnimatePresence>
          </div>
        </>
      )}
    </motion.div>
  );
}
