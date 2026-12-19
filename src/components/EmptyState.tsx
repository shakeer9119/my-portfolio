"use client";

import React from "react";
import { Plus } from "lucide-react";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  secondaryLabel?: string;
  onSecondaryAction?: () => void;
  variant?: "tasks" | "search" | "calendar" | "today";
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  secondaryLabel,
  onSecondaryAction,
  variant = "tasks",
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white/75 px-6 py-12 text-center dark:border-white/[0.1] dark:bg-[#0F1629]/60">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-lavender-50 dark:bg-lavender-500/[0.12]">
        {variant === "search" ? (
          <svg
            viewBox="0 0 48 48"
            className="h-9 w-9 text-lavender-500 dark:text-lavender-300"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="21"
              cy="21"
              r="11"
              stroke="currentColor"
              strokeWidth="2.5"
            />
            <path
              d="M29.5 29.5L39 39"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M17 21h8"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.5"
            />
          </svg>
        ) : variant === "calendar" ? (
          <svg
            viewBox="0 0 48 48"
            className="h-9 w-9 text-lavender-500 dark:text-lavender-300"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="7"
              y="10"
              width="34"
              height="30"
              rx="6"
              stroke="currentColor"
              strokeWidth="2.5"
            />
            <path
              d="M7 19h34M16 6v8M32 6v8"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="18" cy="27" r="2" fill="currentColor" opacity="0.5" />
            <circle cx="24" cy="27" r="2" fill="currentColor" opacity="0.5" />
            <circle cx="30" cy="27" r="2" fill="currentColor" opacity="0.5" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 48 48"
            className="h-9 w-9 text-lavender-500 dark:text-lavender-300"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="9"
              y="8"
              width="30"
              height="32"
              rx="6"
              stroke="currentColor"
              strokeWidth="2.5"
            />
            <path
              d="M17 19l3 3 6-6"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M17 29h14M17 34h9"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.55"
            />
          </svg>
        )}
      </div>

      <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
        {title}
      </h3>
      <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-slate-500 dark:text-slate-400">
        {description}
      </p>

      {(actionLabel || secondaryLabel) && (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          {actionLabel && onAction && (
            <button
              type="button"
              onClick={onAction}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-lavender-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-lavender-700 dark:bg-lavender-500 dark:hover:bg-lavender-400"
            >
              <Plus className="h-4 w-4" />
              {actionLabel}
            </button>
          )}
          {secondaryLabel && onSecondaryAction && (
            <button
              type="button"
              onClick={onSecondaryAction}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-navy-800 dark:text-slate-200 dark:hover:bg-navy-700"
            >
              {secondaryLabel}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
