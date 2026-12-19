"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  ArrowUp,
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardList,
  FolderKanban,
  GraduationCap,
  Pencil,
  Trash2,
  User,
} from "lucide-react";
import { EASE_OUT_EXPO } from "@/lib/motion";
import type { Category, Priority, Task } from "@/types/task";
import {
  formatShortDueDate,
  getRelativeDueLabel,
  isTaskOverdue,
} from "@/lib/dateUtils";

interface TaskCardProps {
  task: Task;
  todayISO: string;
  onToggleComplete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  compact?: boolean;
  layout?: "grid" | "list";
}

const PRIORITY_STYLES: Record<
  Priority,
  {
    text: string;
    bg: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  High: {
    text: "text-rose-700 dark:text-rose-300",
    bg: "bg-rose-50/90 dark:bg-rose-500/[0.14]",
    icon: ArrowUp,
  },
  Medium: {
    text: "text-amber-700 dark:text-amber-300",
    bg: "bg-amber-50/90 dark:bg-amber-500/[0.14]",
    icon: ArrowRight,
  },
  Low: {
    text: "text-emerald-700 dark:text-emerald-300",
    bg: "bg-emerald-50/90 dark:bg-emerald-500/[0.14]",
    icon: ArrowDown,
  },
};

const CATEGORY_ICONS: Record<
  Category,
  React.ComponentType<{ className?: string }>
> = {
  Assignment: ClipboardList,
  Exam: GraduationCap,
  Project: FolderKanban,
  Personal: User,
  Study: BookOpen,
};

export function TaskCard({
  task,
  todayISO,
  onToggleComplete,
  onEdit,
  onDelete,
  compact = false,
  layout = "grid",
}: TaskCardProps) {
  const isCompleted = task.status === "Completed";
  const overdue = isTaskOverdue(task.dueDate, task.status, todayISO);
  const priorityStyle = PRIORITY_STYLES[task.priority];
  const PriorityIcon = priorityStyle.icon;
  const CategoryIcon = CATEGORY_ICONS[task.category];
  const dueLabel = getRelativeDueLabel(task.dueDate, task.status, todayISO);
  const shortDate = formatShortDueDate(task.dueDate);

  const animatedCheck = isCompleted ? (
    <svg
      viewBox="0 0 14 14"
      className="h-3.5 w-3.5 text-white"
      fill="none"
      aria-hidden="true"
    >
      <motion.path
        d="M2.75 7.25L5.6 10.1L11.25 4.25"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0.4 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
      />
    </svg>
  ) : null;

  const cardSurface = isCompleted
    ? "border-slate-200/70 bg-slate-50/70 dark:border-white/[0.05] dark:bg-[#0D1322]/75"
    : overdue
    ? "border-rose-200/90 bg-white hover:border-rose-300 hover:shadow-card-hover dark:border-rose-500/30 dark:bg-[#0F1629] dark:hover:border-rose-500/45"
    : "border-slate-200/80 bg-white hover:border-lavender-300/90 hover:shadow-card-hover dark:border-white/[0.075] dark:bg-[#0F1629] dark:hover:border-lavender-400/35";

  const checkButtonClass = isCompleted
    ? "border-emerald-600 bg-emerald-600 text-white dark:border-emerald-500 dark:bg-emerald-500"
    : overdue
    ? "border-rose-300 bg-white hover:border-rose-500 hover:bg-rose-50 dark:border-rose-500/50 dark:bg-navy-900 dark:hover:bg-rose-500/20"
    : "border-slate-300 bg-white hover:border-lavender-500 hover:bg-lavender-50 dark:border-slate-600 dark:bg-navy-900 dark:hover:border-lavender-400 dark:hover:bg-lavender-500/15";

  if (layout === "list") {
    return (
      <motion.article
        layout="position"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4 }}
        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
        className={`group flex flex-col gap-3 rounded-xl border px-4 py-3.5 shadow-card transition-all duration-150 sm:flex-row sm:items-center sm:justify-between dark:shadow-card-dark ${cardSurface}`}
      >
        <div className="flex min-w-0 flex-1 items-start gap-3.5 sm:items-center">
          <motion.button
            whileTap={{ scale: 0.88 }}
            type="button"
            onClick={() => onToggleComplete(task.id)}
            aria-label={
              isCompleted
                ? `Mark "${task.title}" as pending`
                : `Mark "${task.title}" as completed`
            }
            title={isCompleted ? "Mark as pending" : "Mark as completed"}
            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors duration-150 sm:mt-0 ${checkButtonClass}`}
          >
            {animatedCheck}
          </motion.button>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <h3
                className={`truncate font-display text-[14.5px] font-semibold tracking-[-0.01em] transition-colors ${
                  isCompleted
                    ? "text-slate-400 line-through dark:text-slate-500"
                    : "text-slate-900 dark:text-slate-100"
                }`}
              >
                {task.title}
              </h3>
              {overdue && (
                <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md bg-rose-50 px-1.5 py-0.5 text-[11px] font-semibold text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
                  <AlertTriangle className="h-3 w-3" />
                  Overdue
                </span>
              )}
              {isCompleted && (
                <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="h-3 w-3" />
                  Completed
                </span>
              )}
            </div>

            <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-medium text-slate-600 dark:text-slate-300">
                {task.subject}
              </span>
              <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">
                ·
              </span>
              <span className="inline-flex items-center gap-1 whitespace-nowrap">
                <CategoryIcon className="h-3 w-3 text-slate-400" />
                {task.category}
              </span>
              <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">
                ·
              </span>
              <span
                className={`inline-flex items-center gap-1 whitespace-nowrap font-mono text-[11.5px] tabular-nums ${
                  overdue
                    ? "font-medium text-rose-600 dark:text-rose-400"
                    : ""
                }`}
              >
                <Calendar className="h-3 w-3" />
                {dueLabel}
              </span>
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center justify-between gap-2 pl-8 sm:justify-end sm:pl-0">
          <span
            className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md px-2 py-1 text-[11px] font-semibold ${priorityStyle.bg} ${priorityStyle.text}`}
          >
            <PriorityIcon className="h-3 w-3" />
            {task.priority}
          </span>

          <div className="flex items-center gap-0.5">
            <button
              type="button"
              onClick={() => onEdit(task)}
              title="Edit task"
              aria-label={`Edit "${task.title}"`}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-lavender-600 dark:hover:bg-white/[0.07] dark:hover:text-lavender-300"
            >
              <Pencil className="h-[15px] w-[15px]" />
            </button>
            <button
              type="button"
              onClick={() => onDelete(task)}
              title="Delete task"
              aria-label={`Delete "${task.title}"`}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/15 dark:hover:text-rose-400"
            >
              <Trash2 className="h-[15px] w-[15px]" />
            </button>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      layout="position"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
      className={`group flex h-full flex-col justify-between rounded-2xl border p-5 shadow-card transition-[transform,border-color,box-shadow,background-color] duration-150 hover:-translate-y-[1px] dark:shadow-card-dark ${cardSurface}`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-medium text-lavender-600 dark:text-lavender-300/90">
              {task.subject}
            </p>
            <h3
              className={`mt-1 font-display text-[15.5px] font-semibold leading-[1.35] tracking-[-0.015em] transition-colors ${
                isCompleted
                  ? "text-slate-400 line-through dark:text-slate-500"
                  : "text-slate-900 dark:text-white"
              }`}
            >
              {task.title}
            </h3>
          </div>

          <motion.button
            whileTap={{ scale: 0.86 }}
            type="button"
            onClick={() => onToggleComplete(task.id)}
            title={isCompleted ? "Mark as pending" : "Mark as completed"}
            aria-label={
              isCompleted
                ? `Mark "${task.title}" as pending`
                : `Mark "${task.title}" as completed`
            }
            className={`mt-0.5 flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-[7px] border transition-colors duration-150 ${checkButtonClass}`}
          >
            {animatedCheck}
          </motion.button>
        </div>

        {!compact && task.description && (
          <p
            className={`mt-2.5 line-clamp-2 text-[13.5px] leading-[1.55] ${
              isCompleted
                ? "text-slate-400 dark:text-slate-500"
                : "text-slate-600 dark:text-slate-400"
            }`}
          >
            {task.description}
          </p>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
          <span
            className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md px-2 py-0.5 text-[11px] font-semibold ${priorityStyle.bg} ${priorityStyle.text}`}
          >
            <PriorityIcon className="h-3 w-3" />
            {task.priority}
          </span>

          <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[11.5px] font-medium text-slate-500 dark:text-slate-400">
            <CategoryIcon className="h-3 w-3 text-slate-400 dark:text-slate-500" />
            {task.category}
          </span>

          {overdue && (
            <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md bg-rose-50 px-2 py-0.5 text-[11px] font-semibold text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
              <AlertTriangle className="h-3 w-3" />
              Overdue
            </span>
          )}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5 dark:border-white/[0.06]">
        <div
          className={`flex min-w-0 items-center gap-1.5 font-mono text-[11.5px] tabular-nums ${
            overdue
              ? "font-medium text-rose-600 dark:text-rose-400"
              : isCompleted
              ? "text-emerald-700 dark:text-emerald-400"
              : "text-slate-500 dark:text-slate-400"
          }`}
        >
          {isCompleted ? (
            <>
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">Done · {shortDate}</span>
            </>
          ) : (
            <>
              <Calendar className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">
                {dueLabel}
                {dueLabel !== shortDate ? ` · ${shortDate}` : ""}
              </span>
            </>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-0.5">
          <motion.button
            whileTap={{ scale: 0.94 }}
            type="button"
            onClick={() => onToggleComplete(task.id)}
            title={isCompleted ? "Reopen task" : "Mark as completed"}
            className="whitespace-nowrap rounded-lg px-2 py-1 text-xs font-medium text-slate-500 transition-colors hover:bg-lavender-50 hover:text-lavender-700 dark:text-slate-400 dark:hover:bg-lavender-500/15 dark:hover:text-lavender-300"
          >
            {isCompleted ? "Undo" : "Done"}
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            type="button"
            onClick={() => onEdit(task)}
            title="Edit task"
            aria-label={`Edit "${task.title}"`}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-lavender-600 dark:hover:bg-white/[0.07] dark:hover:text-lavender-300"
          >
            <Pencil className="h-3.5 w-3.5" />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            type="button"
            onClick={() => onDelete(task)}
            title="Delete task"
            aria-label={`Delete "${task.title}"`}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/15 dark:hover:text-rose-400"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
