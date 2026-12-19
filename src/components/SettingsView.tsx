"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Database,
  Download,
  Moon,
  RotateCcw,
  Sparkles,
  Sun,
  Trash2,
  Upload,
} from "lucide-react";
import type { Task, ThemeMode } from "@/types/task";
import { getTodayISO } from "@/lib/dateUtils";

interface SettingsViewProps {
  tasks: Task[];
  theme: ThemeMode;
  onSetTheme: (theme: ThemeMode) => void;
  hasSampleTasks: boolean;
  onRemoveSamples: () => void;
  onLoadSamples: () => void;
  onClearCompleted: () => void;
  onResetAll: () => void;
  onImportTasks: (rawTasks: unknown) => void;
  onExportSuccess: (count: number) => void;
}

export function SettingsView({
  tasks,
  theme,
  onSetTheme,
  hasSampleTasks,
  onRemoveSamples,
  onLoadSamples,
  onClearCompleted,
  onResetAll,
  onImportTasks,
  onExportSuccess,
}: SettingsViewProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const completedCount = tasks.filter((t) => t.status === "Completed").length;
  const sampleCount = tasks.filter((t) => t.isSample).length;
  const personalCount = tasks.length - sampleCount;

  const handleExport = () => {
    const payload = JSON.stringify(
      {
        app: "StudyFlow",
        exportedAt: new Date().toISOString(),
        tasks,
      },
      null,
      2
    );
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `studyflow-tasks-${getTodayISO()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    onExportSuccess(tasks.length);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        onImportTasks(Array.isArray(parsed) ? parsed : parsed?.tasks);
      } catch {
        onImportTasks(null);
      }
    };
    reader.onerror = () => {
      onImportTasks(null);
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto max-w-3xl space-y-6"
    >
      <div>
        <h1 className="font-display text-[26px] font-bold tracking-[-0.025em] text-slate-900 dark:text-white">
          Settings
        </h1>
        <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
          Customize your workspace appearance and manage local browser storage.
        </p>
      </div>

      {/* Appearance */}
      <section className="saas-card p-6">
        <h2 className="font-display text-[15px] font-semibold tracking-[-0.01em] text-slate-900 dark:text-white">
          Appearance
        </h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Choose between crisp light surfaces or the dark navy workspace.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => onSetTheme("light")}
            className={`flex items-center justify-between gap-3 rounded-xl border p-4 text-left transition-all ${
              theme === "light"
                ? "border-lavender-500 bg-lavender-50/75 ring-1 ring-inset ring-lavender-500/20 dark:border-lavender-400 dark:bg-lavender-500/10"
                : "border-slate-200/90 bg-white hover:border-slate-300 dark:border-white/[0.08] dark:bg-[#0B1120] dark:hover:border-white/[0.16]"
            }`}
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300">
                <Sun className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  Light Mode
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Crisp white & light-gray canvas
                </p>
              </div>
            </div>
            {theme === "light" && (
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lavender-600 text-white">
                <Check className="h-3 w-3 stroke-[2.5]" />
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => onSetTheme("dark")}
            className={`flex items-center justify-between gap-3 rounded-xl border p-4 text-left transition-all ${
              theme === "dark"
                ? "border-lavender-500 bg-lavender-50/75 ring-1 ring-inset ring-lavender-500/20 dark:border-lavender-400 dark:bg-lavender-500/15"
                : "border-slate-200/90 bg-white hover:border-slate-300 dark:border-white/[0.08] dark:bg-[#0B1120] dark:hover:border-white/[0.16]"
            }`}
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-lavender-100 text-lavender-700 dark:bg-[#151E35] dark:text-lavender-300">
                <Moon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  Dark Mode
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Deep navy & soft lavender accents
                </p>
              </div>
            </div>
            {theme === "dark" && (
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lavender-500 text-white">
                <Check className="h-3 w-3 stroke-[2.5]" />
              </span>
            )}
          </button>
        </div>
      </section>

      {/* Data Backup & Storage */}
      <section className="saas-card p-6">
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-lavender-50 text-lavender-600 dark:bg-lavender-500/[0.14] dark:text-lavender-300">
            <Database className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-[15px] font-semibold tracking-[-0.01em] text-slate-900 dark:text-white">
              Local Storage & Data Backup
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Your tasks are saved privately in your browser&apos;s LocalStorage.
              No login, registration, or external server is required.
            </p>

            {/* Quiet storage summary metadata */}
            <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
              <span>{tasks.length} total saved</span>
              <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
              <span>{personalCount} created by you</span>
              <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
              <span>{sampleCount} sample</span>
              <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
              <span>{completedCount} completed</span>
            </div>
          </div>
        </div>

        <div className="mt-6 divide-y divide-slate-100 border-t border-slate-100 dark:divide-white/[0.06] dark:border-white/[0.06]">
          {/* Export / Import */}
          <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-slate-900 dark:text-white">
                Backup or restore tasks (JSON)
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Download a backup copy or import a previous StudyFlow export.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleExport}
                disabled={tasks.length === 0}
                className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200/90 bg-white px-3.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/[0.09] dark:bg-[#151E35] dark:text-slate-200 dark:hover:bg-[#1E2944]"
              >
                <Download className="h-4 w-4" />
                Export
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200/90 bg-white px-3.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-white/[0.09] dark:bg-[#151E35] dark:text-slate-200 dark:hover:bg-[#1E2944]"
              >
                <Upload className="h-4 w-4" />
                Import
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json"
                onChange={handleFileChange}
                className="hidden"
                aria-label="Import tasks JSON file"
              />
            </div>
          </div>

          {/* Sample Tasks */}
          <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-slate-900 dark:text-white">
                Sample academic tasks
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {hasSampleTasks
                  ? "Starter sample tasks are currently loaded."
                  : "Reload starter tasks anytime to preview all views."}
              </p>
            </div>
            {hasSampleTasks ? (
              <button
                type="button"
                onClick={onRemoveSamples}
                className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200/90 bg-white px-3.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-white/[0.09] dark:bg-[#151E35] dark:text-slate-200 dark:hover:bg-[#1E2944]"
              >
                <Trash2 className="h-4 w-4" />
                Remove samples
              </button>
            ) : (
              <button
                type="button"
                onClick={onLoadSamples}
                className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200/90 bg-white px-3.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-white/[0.09] dark:bg-[#151E35] dark:text-slate-200 dark:hover:bg-[#1E2944]"
              >
                <Sparkles className="h-4 w-4 text-lavender-500" />
                Load sample tasks
              </button>
            )}
          </div>

          {/* Clear Completed */}
          <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-slate-900 dark:text-white">
                Clear completed tasks
              </p>
              <p className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
                {completedCount}{" "}
                {completedCount === 1 ? "completed task" : "completed tasks"}{" "}
                available to remove.
              </p>
            </div>
            <button
              type="button"
              onClick={onClearCompleted}
              disabled={completedCount === 0}
              className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200/90 bg-white px-3.5 text-sm font-medium text-slate-700 transition-colors hover:border-amber-300 hover:bg-amber-50 hover:text-amber-700 disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/[0.09] dark:bg-[#151E35] dark:text-slate-200 dark:hover:border-amber-500/40 dark:hover:bg-amber-500/10 dark:hover:text-amber-300"
            >
              <Trash2 className="h-4 w-4" />
              Clear completed
            </button>
          </div>

          {/* Reset All Data */}
          <div className="flex flex-col gap-3 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-rose-600 dark:text-rose-400">
                Delete all tasks
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Permanently clear every task saved in LocalStorage.
              </p>
            </div>
            <button
              type="button"
              onClick={onResetAll}
              disabled={tasks.length === 0}
              className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-xl border border-rose-200 bg-rose-50 px-3.5 text-sm font-semibold text-rose-700 transition-colors hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-rose-500/35 dark:bg-rose-500/15 dark:text-rose-300 dark:hover:bg-rose-500/25"
            >
              <RotateCcw className="h-4 w-4" />
              Clear all data
            </button>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
