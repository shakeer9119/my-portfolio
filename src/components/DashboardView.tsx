"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  ListTodo,
  Quote,
  RefreshCw,
} from "lucide-react";
import type { NavSection, Task, TaskFilter } from "@/types/task";
import { MOTIVATIONAL_QUOTES } from "@/data/seedTasks";
import {
  formatLongDate,
  formatShortDueDate,
  isTaskOverdue,
  isTaskToday,
  isTaskUpcoming,
  parseLocalDate,
} from "@/lib/dateUtils";
import { CircularProgress } from "./CircularProgress";
import { TaskCard } from "./TaskCard";
import { EmptyState } from "./EmptyState";

interface DashboardViewProps {
  tasks: Task[];
  todayISO: string;
  onAddTask: (presetDate?: string) => void;
  onToggleComplete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onNavigateTasks: (filter: TaskFilter) => void;
  onNavigateSection: (section: NavSection) => void;
  hasSampleTasks: boolean;
  onRemoveSamples: () => void;
}

const PRIORITY_RANK = { High: 0, Medium: 1, Low: 2 };

export function DashboardView({
  tasks,
  todayISO,
  onAddTask,
  onToggleComplete,
  onEdit,
  onDelete,
  onNavigateTasks,
  onNavigateSection,
  hasSampleTasks,
  onRemoveSamples,
}: DashboardViewProps) {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const { weekday, fullDate } = useMemo(
    () => formatLongDate(parseLocalDate(todayISO)),
    [todayISO]
  );

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === "Completed").length;
    const pending = tasks.filter((t) => t.status === "Pending").length;
    const overdue = tasks.filter((t) =>
      isTaskOverdue(t.dueDate, t.status, todayISO)
    ).length;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, pending, overdue, completionRate };
  }, [tasks, todayISO]);

  const todaysTasks = useMemo(() => {
    return tasks
      .filter((t) => isTaskToday(t.dueDate, todayISO))
      .sort((a, b) => {
        if (a.status !== b.status) return a.status === "Pending" ? -1 : 1;
        return PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
      });
  }, [tasks, todayISO]);

  const todayDoneCount = useMemo(
    () => todaysTasks.filter((t) => t.status === "Completed").length,
    [todaysTasks]
  );

  const upcomingPreview = useMemo(() => {
    return tasks
      .filter((t) => isTaskUpcoming(t.dueDate, t.status, todayISO))
      .sort((a, b) => {
        if (a.dueDate !== b.dueDate) return a.dueDate.localeCompare(b.dueDate);
        return PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
      })
      .slice(0, 4);
  }, [tasks, todayISO]);

  const currentQuote = MOTIVATIONAL_QUOTES[quoteIdx];

  const handleNextQuote = () => {
    setQuoteIdx((prev) => (prev + 1) % MOTIVATIONAL_QUOTES.length);
  };

  const kpiCards: Array<{
    label: string;
    value: number;
    icon: React.ComponentType<{ className?: string }>;
    iconTone: string;
    filter: TaskFilter;
    helper: string;
  }> = [
    {
      label: "Total Tasks",
      value: stats.total,
      icon: ListTodo,
      iconTone:
        "bg-lavender-50 text-lavender-600 dark:bg-lavender-500/[0.14] dark:text-lavender-300",
      filter: "all",
      helper: "All scheduled items",
    },
    {
      label: "Completed",
      value: stats.completed,
      icon: CheckCircle2,
      iconTone:
        "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/[0.14] dark:text-emerald-400",
      filter: "completed",
      helper: `${stats.completionRate}% overall rate`,
    },
    {
      label: "Pending",
      value: stats.pending,
      icon: Clock,
      iconTone:
        "bg-amber-50 text-amber-600 dark:bg-amber-500/[0.14] dark:text-amber-400",
      filter: "pending",
      helper: "Remaining to finish",
    },
    {
      label: "Overdue",
      value: stats.overdue,
      icon: AlertTriangle,
      iconTone:
        stats.overdue > 0
          ? "bg-rose-50 text-rose-600 dark:bg-rose-500/[0.14] dark:text-rose-400"
          : "bg-slate-100 text-slate-500 dark:bg-white/[0.06] dark:text-slate-400",
      filter: "overdue",
      helper: stats.overdue > 0 ? "Needs attention" : "All caught up",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-7"
    >
      {/* Welcome Banner — clean focal anchor without duplicate CTA clutter */}
      <section className="saas-card relative overflow-hidden p-6 sm:p-7">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-lavender-400/[0.09] blur-3xl dark:bg-lavender-500/[0.12]"
          aria-hidden="true"
        />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0 max-w-2xl">
            <p className="text-[13px] font-medium text-lavender-600 dark:text-lavender-300">
              {weekday} · {fullDate}
            </p>
            <h1 className="mt-1.5 font-display text-[26px] font-bold leading-tight tracking-[-0.025em] text-slate-900 dark:text-white sm:text-[30px]">
              Welcome back, Student!
            </h1>

            <div className="mt-3.5 flex items-start gap-2.5 text-[14px] leading-relaxed text-slate-600 dark:text-slate-400">
              <Quote className="mt-1 h-3.5 w-3.5 shrink-0 text-lavender-400" />
              <div className="min-w-0 flex-1">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={quoteIdx}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                  >
                    {currentQuote.text}{" "}
                    <span className="text-slate-400 dark:text-slate-500">
                      — {currentQuote.author}
                    </span>
                  </motion.p>
                </AnimatePresence>
              </div>
              <button
                type="button"
                onClick={handleNextQuote}
                title="Show another quote"
                aria-label="Show another motivational quote"
                className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 hover:text-lavender-600 dark:hover:bg-white/[0.08] dark:hover:text-lavender-300"
              >
                <RefreshCw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-4 lg:flex-col lg:items-end lg:gap-2">
            <div className="flex items-baseline gap-2 lg:text-right">
              <span className="font-display text-2xl font-bold tracking-tight text-slate-900 tabular-nums dark:text-white">
                {todayDoneCount}/{todaysTasks.length}
              </span>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                done today
              </span>
            </div>

            {hasSampleTasks && (
              <button
                type="button"
                onClick={onRemoveSamples}
                className="whitespace-nowrap rounded-lg border border-slate-200/90 bg-slate-50/80 px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-slate-300 hover:bg-white hover:text-slate-900 dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-slate-300 dark:hover:bg-white/[0.08]"
              >
                Remove sample tasks
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 4 KPI Summary Cards */}
      <section
        className="grid grid-cols-2 gap-4 xl:grid-cols-4"
        aria-label="Task summary counters"
      >
        {kpiCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <motion.button
              key={card.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.22,
                delay: index * 0.035,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileTap={{ scale: 0.985 }}
              type="button"
              onClick={() => onNavigateTasks(card.filter)}
              className="saas-card group flex flex-col justify-between p-5 text-left transition-[transform,border-color,box-shadow] duration-150 hover:-translate-y-0.5 hover:border-lavender-300 hover:shadow-card-hover dark:hover:border-lavender-400/35"
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span className="text-[13px] font-medium text-slate-500 dark:text-slate-400">
                  {card.label}
                </span>
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform duration-150 group-hover:scale-105 ${card.iconTone}`}
                >
                  <Icon className="h-[18px] w-[18px]" />
                </span>
              </div>
              <div className="mt-4 flex items-end justify-between gap-2">
                <div>
                  <p className="font-display text-[32px] font-bold leading-none tracking-[-0.03em] text-slate-900 tabular-nums dark:text-white">
                    {card.value}
                  </p>
                  <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                    {card.helper}
                  </p>
                </div>
                <ArrowUpRight className="mb-0.5 h-4 w-4 shrink-0 text-slate-300 transition-all duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lavender-500 dark:text-slate-600 dark:group-hover:text-lavender-300" />
              </div>
            </motion.button>
          );
        })}
      </section>

      {/* Main Content Split: Today's Overview + Progress Rail */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Today's Overview */}
        <section className="flex flex-col xl:col-span-8">
          <div className="mb-4 flex items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-semibold tracking-[-0.015em] text-slate-900 dark:text-white">
                Today&apos;s Overview
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 tabular-nums dark:text-slate-400">
                {todaysTasks.length}{" "}
                {todaysTasks.length === 1 ? "task" : "tasks"} scheduled for{" "}
                {formatShortDueDate(todayISO)}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigateTasks("today")}
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-sm font-medium text-lavender-600 transition-colors hover:text-lavender-700 dark:text-lavender-300 dark:hover:text-lavender-200"
            >
              View all
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {todaysTasks.length === 0 ? (
            <EmptyState
              variant="today"
              title="No tasks scheduled for today"
              description="Enjoy the breathing room, or schedule a focused study session for today to stay ahead of deadlines."
              actionLabel="Add task for today"
              onAction={() => onAddTask(todayISO)}
              secondaryLabel="Browse all tasks"
              onSecondaryAction={() => onNavigateTasks("all")}
            />
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {todaysTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  todayISO={todayISO}
                  onToggleComplete={onToggleComplete}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))}
            </div>
          )}
        </section>

        {/* Right rail */}
        <aside className="space-y-6 xl:col-span-4">
          <div className="saas-card p-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-[15px] font-semibold tracking-[-0.01em] text-slate-900 dark:text-white">
                Completion Progress
              </h2>
              <button
                type="button"
                onClick={() => onNavigateSection("analytics")}
                className="whitespace-nowrap text-xs font-medium text-lavender-600 transition-colors hover:text-lavender-700 hover:underline dark:text-lavender-300"
              >
                Analytics
              </button>
            </div>

            <div className="my-6 flex justify-center">
              <CircularProgress
                percentage={stats.completionRate}
                size={156}
                strokeWidth={11}
                sublabel={`${stats.completed} of ${stats.total} done`}
              />
            </div>

            <div className="space-y-2.5 border-t border-slate-100 pt-4 text-[13px] dark:border-white/[0.06]">
              <div className="flex items-center justify-between">
                <span className="text-slate-500 dark:text-slate-400">
                  Completed tasks
                </span>
                <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
                  {stats.completed}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500 dark:text-slate-400">
                  Remaining pending
                </span>
                <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {stats.pending}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500 dark:text-slate-400">
                  Past due date
                </span>
                <span
                  className={`font-mono text-xs font-semibold tabular-nums ${
                    stats.overdue > 0
                      ? "text-rose-600 dark:text-rose-400"
                      : "text-slate-400 dark:text-slate-500"
                  }`}
                >
                  {stats.overdue}
                </span>
              </div>
            </div>
          </div>

          <div className="saas-card p-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-[15px] font-semibold tracking-[-0.01em] text-slate-900 dark:text-white">
                Upcoming Deadlines
              </h2>
              <button
                type="button"
                onClick={() => onNavigateSection("calendar")}
                className="whitespace-nowrap text-xs font-medium text-lavender-600 transition-colors hover:text-lavender-700 hover:underline dark:text-lavender-300"
              >
                Calendar
              </button>
            </div>

            {upcomingPreview.length === 0 ? (
              <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
                No upcoming pending deadlines right now.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-slate-100 dark:divide-white/[0.06]">
                {upcomingPreview.map((task) => (
                  <li key={task.id} className="py-3 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => onEdit(task)}
                      className="group flex w-full items-start justify-between gap-3 text-left"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13.5px] font-medium text-slate-900 transition-colors group-hover:text-lavender-600 dark:text-slate-100 dark:group-hover:text-lavender-300">
                          {task.title}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                          {task.subject} · {task.priority}
                        </p>
                      </div>
                      <span className="mt-0.5 shrink-0 whitespace-nowrap font-mono text-[11px] font-medium text-slate-500 tabular-nums dark:text-slate-400">
                        {formatShortDueDate(task.dueDate)}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </aside>
      </div>
    </motion.div>
  );
}
