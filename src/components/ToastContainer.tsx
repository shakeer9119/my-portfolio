"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import type { ToastMessage } from "@/types/task";
import { EASE_OUT_EXPO, TOAST_DURATION_MS } from "@/lib/motion";

interface ToastContainerProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

const VARIANT_CONFIG: Record<
  ToastMessage["variant"],
  {
    icon: React.ComponentType<{ className?: string }>;
    iconClass: string;
    borderClass: string;
    barClass: string;
  }
> = {
  success: {
    icon: CheckCircle2,
    iconClass: "text-emerald-600 dark:text-emerald-400",
    borderClass: "border-emerald-200/80 dark:border-emerald-500/30",
    barClass: "bg-emerald-500/70",
  },
  info: {
    icon: Info,
    iconClass: "text-lavender-600 dark:text-lavender-300",
    borderClass: "border-lavender-200/80 dark:border-lavender-400/30",
    barClass: "bg-lavender-500/70",
  },
  warning: {
    icon: AlertCircle,
    iconClass: "text-amber-600 dark:text-amber-400",
    borderClass: "border-amber-200/80 dark:border-amber-500/30",
    barClass: "bg-amber-500/70",
  },
  error: {
    icon: AlertCircle,
    iconClass: "text-rose-600 dark:text-rose-400",
    borderClass: "border-rose-200/80 dark:border-rose-500/30",
    barClass: "bg-rose-500/70",
  },
};

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  return (
    <div
      className="pointer-events-none fixed bottom-[68px] right-4 z-[60] flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2.5 lg:bottom-6 lg:right-6"
      aria-live="polite"
      aria-atomic="false"
    >
      <AnimatePresence initial={false}>
        {toasts.map((toast) => {
          const config = VARIANT_CONFIG[toast.variant];
          const Icon = config.icon;
          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.96 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className={`pointer-events-auto relative overflow-hidden rounded-xl border bg-white px-4 py-3 shadow-modal dark:bg-[#151E35] ${config.borderClass}`}
              role="status"
            >
              <div className="flex items-start gap-3">
                <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${config.iconClass}`} />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    {toast.title}
                  </p>
                  {toast.description && (
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {toast.description}
                    </p>
                  )}
                </div>
                <motion.button
                  whileTap={{ scale: 0.88 }}
                  type="button"
                  onClick={() => onDismiss(toast.id)}
                  aria-label="Dismiss notification"
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/[0.08] dark:hover:text-slate-200"
                >
                  <X className="h-3.5 w-3.5" />
                </motion.button>
              </div>

              {/* Subtle GPU-composited auto-dismiss hairline */}
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 1 }}
                animate={{ scaleX: 0 }}
                transition={{
                  duration: TOAST_DURATION_MS / 1000,
                  ease: "linear",
                }}
                style={{ transformOrigin: "left center" }}
                className={`absolute inset-x-0 bottom-0 h-[2px] ${config.barClass}`}
              />
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
