"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import type { Task } from "@/types/task";
import {
  formatMonthYear,
  formatShortDueDate,
  getMonthGrid,
  isTaskOverdue,
  parseLocalDate,
} from "@/lib/dateUtils";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { TaskCard } from "./TaskCard";
import { EmptyState } from "./EmptyState";

interface CalendarViewProps {
  tasks: Task[];
  todayISO: string;
  onAddTask: (presetDate: string) => void;
  onToggleComplete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const PRIORITY_RANK = { High: 0, Medium: 1, Low: 2 };

export function CalendarView({
  tasks,
  todayISO,
  onAddTask,
  onToggleComplete,
  onEdit,
  onDelete,
}: CalendarViewProps) {
  const initialDate = parseLocalDate(todayISO);
  const [viewYear, setViewYear] = useState(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialDate.getMonth());
  const [selectedISO, setSelectedISO] = useState(todayISO);

  const cells = useMemo(
    () => getMonthGrid(viewYear, viewMonth),
    [viewYear, viewMonth]
  );

  const tasksByDate = useMemo(() => {
    const map = new Map<string, Task[]>();
    for (const task of tasks) {
      const existing = map.get(task.dueDate);
      if (existing) existing.push(task);
      else map.set(task.dueDate, [task]);
    }
    return map;
  }, [tasks]);

  const selectedDayTasks = useMemo(() => {
    const list = tasksByDate.get(selectedISO) ?? [];
    return [...list].sort((a, b) => {
      if (a.status !== b.status) return a.status === "Pending" ? -1 : 1;
      return PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
    });
  }, [tasksByDate, selectedISO]);

  const selectedPendingCount = selectedDayTasks.filter(
    (t) => t.status === "Pending"
  ).length;
  const selectedDoneCount = selectedDayTasks.length - selectedPendingCount;

  const monthTaskCount = useMemo(() => {
    return cells.reduce((sum, cell) => {
      if (!cell.isCurrentMonth) return sum;
      return sum + (tasksByDate.get(cell.isoDate)?.length ?? 0);
    }, 0);
  }, [cells, tasksByDate]);

  const goToPrevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goToNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const goToToday = () => {
    const now = parseLocalDate(todayISO);
    setViewYear(now.getFullYear());
    setViewMonth(now.getMonth());
    setSelectedISO(todayISO);
  };

  const handleSelectCell = (isoDate: string, isCurrentMonth: boolean) => {
    setSelectedISO(isoDate);
    if (!isCurrentMonth) {
      const d = parseLocalDate(isoDate);
      setViewYear(d.getFullYear());
      setViewMonth(d.getMonth());
    }
  };

  const selectedDateLabel = parseLocalDate(selectedISO).toLocaleDateString(
    "en-US",
    {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    }
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-[26px] font-bold tracking-[-0.025em] text-slate-900 dark:text-white">
            Calendar
          </h1>
          <p className="mt-0.5 text-sm text-slate-500 tabular-nums dark:text-slate-400">
            {monthTaskCount}{" "}
            {monthTaskCount === 1 ? "task scheduled" : "tasks scheduled"} in{" "}
            {formatMonthYear(viewYear, viewMonth)}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onAddTask(selectedISO)}
          className="inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-200/90 bg-white px-4 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:border-lavender-300 hover:bg-lavender-50 hover:text-lavender-700 dark:border-white/[0.09] dark:bg-[#0F1629] dark:text-slate-200 dark:hover:border-lavender-400/40 dark:hover:bg-lavender-500/10 dark:hover:text-lavender-300"
        >
          <Plus className="h-4 w-4 stroke-[2.25]" />
          Add for Selected Date
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Monthly Calendar Grid */}
        <section className="saas-card p-4 sm:p-6 xl:col-span-8">
          <div className="mb-5 flex items-center justify-between gap-3">
            <h2 className="font-display text-lg font-semibold tracking-[-0.015em] text-slate-900 dark:text-white">
              {formatMonthYear(viewYear, viewMonth)}
            </h2>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={goToToday}
                className="h-8 whitespace-nowrap rounded-lg border border-slate-200/90 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-white/[0.09] dark:bg-[#151E35] dark:text-slate-200 dark:hover:bg-[#1E2944]"
              >
                Today
              </button>
              <motion.button
                whileTap={{ scale: 0.92 }}
                type="button"
                onClick={goToPrevMonth}
                title="Previous month"
                aria-label="Previous month"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200/90 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-white/[0.09] dark:bg-[#151E35] dark:text-slate-300 dark:hover:bg-[#1E2944]"
              >
                <ChevronLeft className="h-4 w-4" />
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.92 }}
                type="button"
                onClick={goToNextMonth}
                title="Next month"
                aria-label="Next month"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200/90 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-white/[0.09] dark:bg-[#151E35] dark:text-slate-300 dark:hover:bg-[#1E2944]"
              >
                <ChevronRight className="h-4 w-4" />
              </motion.button>
            </div>
          </div>

          {/* Weekday headers */}
          <div className="grid grid-cols-7 gap-1 pb-2.5 text-center sm:gap-1.5">
            {WEEKDAYS.map((day) => (
              <div
                key={day}
                className="py-1 text-[11.5px] font-semibold text-slate-400 dark:text-slate-500"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar cells */}
          <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
            {cells.map((cell) => {
              const dayTasks = tasksByDate.get(cell.isoDate) ?? [];
              const isSelected = cell.isoDate === selectedISO;
              const sortedPreview = [...dayTasks].sort((a, b) => {
                if (a.status !== b.status) return a.status === "Pending" ? -1 : 1;
                return PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
              });
              const hasOverdue = dayTasks.some((t) =>
                isTaskOverdue(t.dueDate, t.status, todayISO)
              );

              return (
                <button
                  key={cell.isoDate}
                  type="button"
                  onClick={() =>
                    handleSelectCell(cell.isoDate, cell.isCurrentMonth)
                  }
                  aria-label={`${formatShortDueDate(cell.isoDate)}, ${
                    dayTasks.length
                  } ${dayTasks.length === 1 ? "task" : "tasks"}`}
                  aria-pressed={isSelected}
                  className={`group flex min-h-[60px] flex-col items-start justify-between rounded-xl border p-1.5 text-left transition-all duration-150 sm:min-h-[86px] sm:p-2 ${
                    isSelected
                      ? "border-lavender-500 bg-lavender-50/85 ring-1 ring-inset ring-lavender-500/20 dark:border-lavender-400 dark:bg-lavender-500/[0.14] dark:ring-lavender-400/20"
                      : cell.isToday
                      ? "border-lavender-300/90 bg-white dark:border-lavender-400/45 dark:bg-[#131C33]"
                      : cell.isCurrentMonth
                      ? "border-slate-100 bg-slate-50/45 hover:border-slate-300/80 hover:bg-white dark:border-white/[0.04] dark:bg-[#0B1120]/60 dark:hover:border-white/[0.14] dark:hover:bg-[#131C33]"
                      : "border-transparent bg-transparent opacity-40 hover:opacity-75"
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-1">
                    <span
                      className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-semibold tabular-nums ${
                        cell.isToday
                          ? "bg-lavender-600 text-white shadow-sm dark:bg-lavender-500"
                          : isSelected
                          ? "text-lavender-700 dark:text-lavender-200"
                          : "text-slate-700 dark:text-slate-300"
                      }`}
                    >
                      {cell.dayNumber}
                    </span>

                    {dayTasks.length > 0 && (
                      <span
                        className={`hidden font-mono text-[10px] font-semibold tabular-nums sm:inline ${
                          hasOverdue
                            ? "text-rose-600 dark:text-rose-400"
                            : "text-slate-400 dark:text-slate-500"
                        }`}
                      >
                        {dayTasks.length}
                      </span>
                    )}
                  </div>

                  {dayTasks.length > 0 && (
                    <div className="mt-1 w-full">
                      {/* Compact task snippet on tablet/desktop */}
                      <div className="hidden space-y-1 md:block">
                        {sortedPreview.slice(0, 1).map((t) => {
                          const chipTone =
                            t.status === "Completed"
                              ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                              : isTaskOverdue(t.dueDate, t.status, todayISO)
                              ? "bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300"
                              : t.priority === "High"
                              ? "bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300"
                              : t.priority === "Medium"
                              ? "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300"
                              : "bg-lavender-100/80 text-lavender-700 dark:bg-lavender-500/20 dark:text-lavender-200";
                          return (
                            <p
                              key={t.id}
                              className={`truncate rounded px-1.5 py-0.5 text-[10px] font-medium leading-tight ${chipTone} ${
                                t.status === "Completed" ? "line-through opacity-75" : ""
                              }`}
                            >
                              {t.title}
                            </p>
                          );
                        })}
                        {sortedPreview.length > 1 && (
                          <p className="px-1 text-[10px] font-medium text-slate-400 dark:text-slate-500">
                            +{sortedPreview.length - 1} more
                          </p>
                        )}
                      </div>

                      {/* Clean dots on mobile */}
                      <div className="flex flex-wrap items-center gap-1 md:hidden">
                        {sortedPreview.slice(0, 3).map((t) => {
                          const dotColor =
                            t.status === "Completed"
                              ? "bg-emerald-500"
                              : isTaskOverdue(t.dueDate, t.status, todayISO) ||
                                t.priority === "High"
                              ? "bg-rose-500"
                              : t.priority === "Medium"
                              ? "bg-amber-400"
                              : "bg-lavender-500";
                          return (
                            <span
                              key={t.id}
                              className={`h-1.5 w-1.5 rounded-full ${dotColor}`}
                              aria-hidden="true"
                            />
                          );
                        })}
                      </div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Legend */}
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-100 pt-4 text-xs text-slate-500 dark:border-white/[0.06] dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-rose-500" aria-hidden="true" />
              High / Overdue
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-amber-400" aria-hidden="true" />
              Medium Priority
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-lavender-500" aria-hidden="true" />
              Low Priority
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              Completed
            </span>
          </div>
        </section>

        {/* Selected Date Panel */}
        <aside className="xl:col-span-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedISO}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
              className="flex flex-col space-y-4"
            >
              <div className="saas-card p-5">
                <p className="text-xs font-medium text-lavender-600 dark:text-lavender-300">
                  {selectedISO === todayISO ? "Today's Schedule" : "Selected Day"}
                </p>
                <h2 className="mt-1 font-display text-[17px] font-semibold tracking-[-0.015em] text-slate-900 dark:text-white">
                  {selectedDateLabel}
                </h2>
                <p className="mt-1 text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  {selectedDayTasks.length === 0
                    ? "Nothing scheduled"
                    : `${selectedPendingCount} pending · ${selectedDoneCount} completed`}
                </p>
              </div>

              {selectedDayTasks.length === 0 ? (
                <EmptyState
                  variant="calendar"
                  title="No tasks on this day"
                  description="Schedule an assignment, revision block, or deadline for this date."
                  actionLabel="Add task"
                  onAction={() => onAddTask(selectedISO)}
                />
              ) : (
                <div className="space-y-3">
                  {selectedDayTasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      todayISO={todayISO}
                      onToggleComplete={onToggleComplete}
                      onEdit={onEdit}
                      onDelete={onDelete}
                      compact
                    />
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </aside>
      </div>
    </motion.div>
  );
}
