"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  ListTodo,
  TrendingUp,
} from "lucide-react";
import type { Category, Priority, Task } from "@/types/task";
import { getNextSevenDays, isTaskOverdue } from "@/lib/dateUtils";
import { CircularProgress } from "./CircularProgress";
import { EmptyState } from "./EmptyState";

interface AnalyticsViewProps {
  tasks: Task[];
  todayISO: string;
  onAddTask: () => void;
}

const PRIORITY_META: Array<{
  key: Priority;
  barClass: string;
  labelClass: string;
}> = [
  {
    key: "High",
    barClass: "bg-rose-500",
    labelClass: "text-rose-700 dark:text-rose-300",
  },
  {
    key: "Medium",
    barClass: "bg-amber-500",
    labelClass: "text-amber-700 dark:text-amber-300",
  },
  {
    key: "Low",
    barClass: "bg-emerald-500",
    labelClass: "text-emerald-700 dark:text-emerald-300",
  },
];

const CATEGORY_META: Array<{ key: Category; barClass: string }> = [
  { key: "Assignment", barClass: "bg-lavender-500" },
  { key: "Exam", barClass: "bg-rose-500" },
  { key: "Project", barClass: "bg-indigo-400" },
  { key: "Study", barClass: "bg-sky-500" },
  { key: "Personal", barClass: "bg-emerald-500" },
];

export function AnalyticsView({
  tasks,
  todayISO,
  onAddTask,
}: AnalyticsViewProps) {
  const analytics = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === "Completed").length;
    const pending = tasks.filter((t) => t.status === "Pending").length;
    const overdue = tasks.filter((t) =>
      isTaskOverdue(t.dueDate, t.status, todayISO)
    ).length;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    const byPriority = PRIORITY_META.map(({ key, barClass, labelClass }) => {
      const subset = tasks.filter((t) => t.priority === key);
      const done = subset.filter((t) => t.status === "Completed").length;
      const pct = total > 0 ? Math.round((subset.length / total) * 100) : 0;
      return { key, count: subset.length, done, pct, barClass, labelClass };
    });

    const byCategory = CATEGORY_META.map(({ key, barClass }) => {
      const subset = tasks.filter((t) => t.category === key);
      const done = subset.filter((t) => t.status === "Completed").length;
      const pct = total > 0 ? Math.round((subset.length / total) * 100) : 0;
      return { key, count: subset.length, done, pct, barClass };
    });

    const sevenDays = getNextSevenDays(todayISO).map((day) => {
      const dayTasks = tasks.filter((t) => t.dueDate === day.isoDate);
      const done = dayTasks.filter((t) => t.status === "Completed").length;
      return {
        ...day,
        total: dayTasks.length,
        done,
        pending: dayTasks.length - done,
      };
    });
    const maxDaily = Math.max(1, ...sevenDays.map((d) => d.total));

    const subjectMap = new Map<string, { total: number; completed: number }>();
    for (const task of tasks) {
      const entry = subjectMap.get(task.subject) ?? { total: 0, completed: 0 };
      entry.total += 1;
      if (task.status === "Completed") entry.completed += 1;
      subjectMap.set(task.subject, entry);
    }
    const bySubject = Array.from(subjectMap.entries())
      .map(([subject, data]) => ({
        subject,
        total: data.total,
        completed: data.completed,
        pct: Math.round((data.completed / data.total) * 100),
      }))
      .sort((a, b) => b.total - a.total || a.subject.localeCompare(b.subject));

    return {
      total,
      completed,
      pending,
      overdue,
      completionRate,
      byPriority,
      byCategory,
      sevenDays,
      maxDaily,
      bySubject,
    };
  }, [tasks, todayISO]);

  if (tasks.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4 }}
        transition={{ duration: 0.2 }}
        className="space-y-6"
      >
        <div>
          <h1 className="font-display text-[26px] font-bold tracking-[-0.025em] text-slate-900 dark:text-white">
            Productivity Analytics
          </h1>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Track your academic progress, priorities, and subject workload.
          </p>
        </div>

        <EmptyState
          title="No analytics data yet"
          description="Add a few tasks to unlock completion insights, priority breakdowns, category charts, and your 7-day workload."
          actionLabel="Add First Task"
          onAction={onAddTask}
        />
      </motion.div>
    );
  }

  const statItems = [
    {
      label: "Total Created",
      value: analytics.total,
      icon: ListTodo,
      tone: "text-lavender-600 bg-lavender-50 dark:bg-lavender-500/[0.14] dark:text-lavender-300",
    },
    {
      label: "Completed",
      value: analytics.completed,
      icon: CheckCircle2,
      tone: "text-emerald-600 bg-emerald-50 dark:bg-emerald-500/[0.14] dark:text-emerald-400",
    },
    {
      label: "Pending",
      value: analytics.pending,
      icon: Clock,
      tone: "text-amber-600 bg-amber-50 dark:bg-amber-500/[0.14] dark:text-amber-400",
    },
    {
      label: "Overdue",
      value: analytics.overdue,
      icon: AlertTriangle,
      tone: "text-rose-600 bg-rose-50 dark:bg-rose-500/[0.14] dark:text-rose-400",
    },
    {
      label: "Completion Rate",
      value: `${analytics.completionRate}%`,
      icon: TrendingUp,
      tone: "text-indigo-600 bg-indigo-50 dark:bg-indigo-500/[0.14] dark:text-indigo-300",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-6"
    >
      <div>
        <h1 className="font-display text-[26px] font-bold tracking-[-0.025em] text-slate-900 dark:text-white">
          Productivity Analytics
        </h1>
        <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
          Live breakdown that updates automatically as you manage tasks.
        </p>
      </div>

      {/* Summary metrics strip */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
        {statItems.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="saas-card p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12.5px] font-medium text-slate-500 dark:text-slate-400">
                  {item.label}
                </span>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${item.tone}`}
                >
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-3 font-display text-[28px] font-bold leading-none tracking-[-0.03em] text-slate-900 tabular-nums dark:text-white">
                {item.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Row 2: Overall Ring + Priority + Category */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="saas-card flex flex-col items-center justify-center p-6 lg:col-span-4">
          <div className="w-full">
            <h2 className="font-display text-[15px] font-semibold tracking-[-0.01em] text-slate-900 dark:text-white">
              Overall Progress
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              All active and completed tasks
            </p>
          </div>
          <div className="my-6">
            <CircularProgress
              percentage={analytics.completionRate}
              size={172}
              strokeWidth={13}
              sublabel="Complete"
            />
          </div>
          <p className="text-center text-xs text-slate-500 tabular-nums dark:text-slate-400">
            {analytics.completed} completed · {analytics.pending} pending
            {analytics.overdue > 0 ? ` · ${analytics.overdue} overdue` : ""}
          </p>
        </section>

        <section className="saas-card p-6 lg:col-span-4">
          <h2 className="font-display text-[15px] font-semibold tracking-[-0.01em] text-slate-900 dark:text-white">
            Tasks by Priority
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Share across urgency levels
          </p>

          <div className="mt-6 space-y-5">
            {analytics.byPriority.map((item) => (
              <div key={item.key}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className={`font-semibold ${item.labelClass}`}>
                    {item.key} Priority
                  </span>
                  <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                    {item.count} ({item.pct}%)
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-white/[0.06]">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: item.pct / 100 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    style={{ transformOrigin: "left center" }}
                    className={`h-full w-full rounded-full ${item.barClass}`}
                  />
                </div>
                <p className="mt-1 text-[11.5px] text-slate-400 tabular-nums dark:text-slate-500">
                  {item.done} of {item.count} completed
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="saas-card p-6 lg:col-span-4">
          <h2 className="font-display text-[15px] font-semibold tracking-[-0.01em] text-slate-900 dark:text-white">
            Tasks by Category
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Balance across academic & personal areas
          </p>

          <div className="mt-6 space-y-4">
            {analytics.byCategory.map((item) => (
              <div key={item.key}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-800 dark:text-slate-200">
                    {item.key}
                  </span>
                  <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                    {item.count} · {item.pct}%
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-white/[0.06]">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: item.pct / 100 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    style={{ transformOrigin: "left center" }}
                    className={`h-full w-full rounded-full ${item.barClass}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Row 3: Stacked 7-Day Workload + Subject Progress Table with bars */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="saas-card p-6 lg:col-span-6">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h2 className="font-display text-[15px] font-semibold tracking-[-0.01em] text-slate-900 dark:text-white">
                Next 7 Days Workload
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Pending vs completed tasks due this week
              </p>
            </div>
            <div className="flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-sm bg-lavender-500" aria-hidden="true" />
                Pending
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-sm bg-emerald-500" aria-hidden="true" />
                Done
              </span>
            </div>
          </div>

          <div className="mt-6 flex h-44 items-end justify-between gap-2 sm:gap-3">
            {analytics.sevenDays.map((day) => {
              const totalPct =
                day.total > 0
                  ? Math.max(18, (day.total / analytics.maxDaily) * 100)
                  : 0;
              const doneShare =
                day.total > 0 ? (day.done / day.total) * 100 : 0;
              const pendingShare = 100 - doneShare;

              return (
                <div
                  key={day.isoDate}
                  className="flex flex-1 flex-col items-center gap-2"
                >
                  <span className="font-mono text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
                    {day.total}
                  </span>
                  <div
                    className="relative flex h-28 w-full max-w-[44px] items-end overflow-hidden rounded-lg bg-slate-100/90 dark:bg-white/[0.05]"
                    title={`${day.label} (${day.isoDate}): ${day.total} total (${day.done} completed, ${day.pending} pending)`}
                  >
                    {day.total > 0 && (
                      <motion.div
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                          height: `${totalPct}%`,
                          transformOrigin: "bottom center",
                        }}
                        className="flex w-full flex-col overflow-hidden rounded-lg"
                      >
                        {pendingShare > 0 && (
                          <div
                            style={{ height: `${pendingShare}%` }}
                            className="w-full bg-gradient-to-t from-lavender-600 to-lavender-400"
                          />
                        )}
                        {doneShare > 0 && (
                          <div
                            style={{ height: `${doneShare}%` }}
                            className="w-full bg-emerald-500"
                          />
                        )}
                      </motion.div>
                    )}
                  </div>
                  <div className="text-center leading-tight">
                    <p
                      className={`text-xs font-medium ${
                        day.label === "Today"
                          ? "text-lavender-600 dark:text-lavender-300"
                          : "text-slate-600 dark:text-slate-300"
                      }`}
                    >
                      {day.label}
                    </p>
                    <p className="font-mono text-[11px] text-slate-400 tabular-nums dark:text-slate-500">
                      {day.dayNum}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="saas-card p-6 lg:col-span-6">
          <h2 className="font-display text-[15px] font-semibold tracking-[-0.01em] text-slate-900 dark:text-white">
            Progress by Subject
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Completion rate across your active courses
          </p>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[340px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-[11.5px] font-medium text-slate-400 dark:border-white/[0.06] dark:text-slate-500">
                  <th className="pb-2.5 pr-3 font-medium">Subject</th>
                  <th className="pb-2.5 px-2 font-medium">Progress</th>
                  <th className="pb-2.5 px-2 text-right font-medium">Done</th>
                  <th className="pb-2.5 pl-2 text-right font-medium">Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-white/[0.06]">
                {analytics.bySubject.map((row) => (
                  <tr key={row.subject}>
                    <td className="py-3 pr-3 font-medium text-slate-800 dark:text-slate-200">
                      {row.subject}
                    </td>
                    <td className="w-24 py-3 px-2">
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-white/[0.07]">
                        <motion.div
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: row.pct / 100 }}
                          transition={{
                            duration: 0.5,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          style={{ transformOrigin: "left center" }}
                          className={`h-full w-full rounded-full ${
                            row.pct === 100 ? "bg-emerald-500" : "bg-lavender-500"
                          }`}
                        />
                      </div>
                    </td>
                    <td className="py-3 px-2 text-right font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                      {row.completed}/{row.total}
                    </td>
                    <td className="py-3 pl-2 text-right">
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums ${
                          row.pct === 100
                            ? "text-emerald-600 dark:text-emerald-400"
                            : row.pct >= 50
                            ? "text-lavender-600 dark:text-lavender-300"
                            : "text-slate-600 dark:text-slate-400"
                        }`}
                      >
                        {row.pct}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </motion.div>
  );
}
