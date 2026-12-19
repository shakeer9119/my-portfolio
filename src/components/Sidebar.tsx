"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  CalendarDays,
  CheckSquare,
  LayoutDashboard,
  Moon,
  Plus,
  Settings,
  Sun,
  X,
} from "lucide-react";
import type { NavSection, ThemeMode } from "@/types/task";

interface SidebarProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  onAddTask: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  pendingCount: number;
  overdueCount: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const NAV_ITEMS: Array<{
  id: NavSection;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    id: "dashboard",
    label: "Dashboard",
    shortLabel: "Home",
    icon: LayoutDashboard,
  },
  {
    id: "tasks",
    label: "My Tasks",
    shortLabel: "Tasks",
    icon: CheckSquare,
  },
  {
    id: "calendar",
    label: "Calendar",
    shortLabel: "Calendar",
    icon: CalendarDays,
  },
  {
    id: "analytics",
    label: "Analytics",
    shortLabel: "Stats",
    icon: BarChart3,
  },
  {
    id: "settings",
    label: "Settings",
    shortLabel: "Settings",
    icon: Settings,
  },
];

export function BrandMark() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-gradient-to-br from-lavender-400 via-lavender-500 to-indigo-600 shadow-sm ring-1 ring-inset ring-white/20">
        <svg
          viewBox="0 0 24 24"
          className="h-[18px] w-[18px] text-white"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M5 7.5L12 4l7 3.5-7 3.5L5 7.5Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M5 12l7 3.5 7-3.5"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.82"
          />
          <path
            d="M5 16.5L12 20l7-3.5"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.56"
          />
        </svg>
      </div>
      <span className="font-display text-[17px] font-bold tracking-[-0.02em] text-white whitespace-nowrap">
        StudyFlow
      </span>
    </div>
  );
}

function SidebarContent({
  activeSection,
  onSelectSection,
  onAddTask,
  theme,
  onToggleTheme,
  pendingCount,
  overdueCount,
  onCloseMobile,
  isMobile,
}: SidebarProps & { isMobile?: boolean }) {
  return (
    <div className="flex h-full flex-col bg-[#0B1120] px-3.5 py-5 text-slate-200 dark:bg-[#0B1120]">
      {/* Brand header */}
      <div className="flex items-center justify-between px-2.5">
        <BrandMark />
        {isMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/[0.08] hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Primary Action */}
      <div className="mt-6 px-0.5">
        <button
          type="button"
          onClick={() => {
            onAddTask();
            if (isMobile) onCloseMobile();
          }}
          className="group flex h-10 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-lavender-500 px-4 text-sm font-semibold text-white shadow-sm ring-1 ring-inset ring-white/15 transition-all duration-150 hover:bg-lavender-400 active:scale-[0.985]"
        >
          <Plus className="h-4 w-4 stroke-[2.25] transition-transform duration-150 group-hover:rotate-90" />
          Add New Task
        </button>
      </div>

      {/* Navigation */}
      <div className="mt-7 flex-1">
        <p className="mb-2 px-3 text-[11px] font-medium tracking-wide text-slate-500">
          Workspace
        </p>
        <nav className="space-y-0.5" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectSection(item.id);
                  if (isMobile) onCloseMobile();
                }}
                aria-current={active ? "page" : undefined}
                className={`relative flex h-10 w-full items-center justify-between rounded-xl px-3 text-[14px] font-medium transition-colors duration-150 ${
                  active
                    ? "text-white"
                    : "text-slate-400 hover:bg-white/[0.05] hover:text-slate-100"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={
                      isMobile ? "sidebar-active-mobile" : "sidebar-active-nav"
                    }
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-xl bg-white/[0.1] ring-1 ring-inset ring-white/[0.08]"
                    aria-hidden="true"
                  />
                )}

                <span className="relative z-10 flex items-center gap-3 whitespace-nowrap">
                  <Icon
                    className={`h-[18px] w-[18px] shrink-0 transition-colors ${
                      active ? "text-lavender-300" : "text-slate-400"
                    }`}
                  />
                  {item.label}
                </span>

                {item.id === "tasks" && pendingCount > 0 && (
                  <span
                    className={`relative z-10 font-mono text-xs font-medium tabular-nums ${
                      active ? "text-lavender-200" : "text-slate-500"
                    }`}
                    title={`${pendingCount} pending tasks`}
                  >
                    {pendingCount}
                  </span>
                )}

                {item.id === "dashboard" && overdueCount > 0 && (
                  <span
                    className="relative z-10 rounded-md bg-rose-500/20 px-1.5 py-0.5 font-mono text-[11px] font-semibold leading-none text-rose-300 tabular-nums"
                    title={`${overdueCount} overdue tasks`}
                  >
                    {overdueCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer theme switch */}
      <div className="mt-4 border-t border-white/[0.07] pt-3.5">
        <button
          type="button"
          onClick={onToggleTheme}
          title={
            theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
          }
          className="flex h-10 w-full items-center justify-between rounded-xl px-3 text-sm font-medium text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white"
        >
          <span className="flex items-center gap-3 whitespace-nowrap">
            {theme === "dark" ? (
              <Sun className="h-[17px] w-[17px] text-amber-300" />
            ) : (
              <Moon className="h-[17px] w-[17px] text-lavender-300" />
            )}
            {theme === "dark" ? "Light Mode" : "Dark Mode"}
          </span>
          <span className="font-mono text-[11px] text-slate-500">
            {theme === "dark" ? "On" : "Off"}
          </span>
        </button>

        <p className="mt-2.5 px-3 text-[11px] text-slate-500">
          Stored privately on this device
        </p>
      </div>
    </div>
  );
}

export function Sidebar(props: SidebarProps) {
  React.useEffect(() => {
    if (!props.mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") props.onCloseMobile();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [props.mobileOpen, props.onCloseMobile]);

  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside className="hidden w-[256px] shrink-0 border-r border-slate-900/10 dark:border-white/[0.06] lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block">
        <SidebarContent {...props} />
      </aside>

      {/* Mobile slide-over drawer */}
      <AnimatePresence>
        {props.mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={props.onCloseMobile}
              className="fixed inset-0 bg-navy-950/65 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={{ x: -272 }}
              animate={{ x: 0 }}
              exit={{ x: -272 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-y-0 left-0 w-[264px] max-w-[82vw] shadow-modal"
            >
              <SidebarContent {...props} isMobile />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
