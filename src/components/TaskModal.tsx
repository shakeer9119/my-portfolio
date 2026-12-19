"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUp, X } from "lucide-react";
import type {
  Category,
  Priority,
  Task,
  TaskFormValues,
  TaskStatus,
} from "@/types/task";
import { getTodayISO, isValidISODate } from "@/lib/dateUtils";
import { SUBJECT_SUGGESTIONS } from "@/data/seedTasks";
import { MODAL_BACKDROP, MODAL_PANEL } from "@/lib/motion";

interface TaskModalProps {
  open: boolean;
  editingTask: Task | null;
  presetDate?: string;
  onClose: () => void;
  onSave: (values: TaskFormValues, editingId?: string) => boolean;
}

const PRIORITY_OPTIONS: Array<{
  value: Priority;
  icon: React.ComponentType<{ className?: string }>;
  activeClass: string;
}> = [
  {
    value: "High",
    icon: ArrowUp,
    activeClass:
      "border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-500/50 dark:bg-rose-500/15 dark:text-rose-300",
  },
  {
    value: "Medium",
    icon: ArrowRight,
    activeClass:
      "border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-500/50 dark:bg-amber-500/15 dark:text-amber-300",
  },
  {
    value: "Low",
    icon: ArrowDown,
    activeClass:
      "border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-500/50 dark:bg-emerald-500/15 dark:text-emerald-300",
  },
];

const CATEGORIES: Category[] = [
  "Assignment",
  "Exam",
  "Project",
  "Personal",
  "Study",
];
const STATUSES: TaskStatus[] = ["Pending", "Completed"];

interface FormErrors {
  title?: string;
  subject?: string;
  dueDate?: string;
}

export function TaskModal({
  open,
  editingTask,
  presetDate,
  onClose,
  onSave,
}: TaskModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [subject, setSubject] = useState("");
  const [dueDate, setDueDate] = useState(getTodayISO());
  const [priority, setPriority] = useState<Priority>("Medium");
  const [category, setCategory] = useState<Category>("Assignment");
  const [status, setStatus] = useState<TaskStatus>("Pending");
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submittingRef = useRef(false);
  const titleInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    submittingRef.current = false;
    setIsSubmitting(false);
    setErrors({});

    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description);
      setSubject(editingTask.subject);
      setDueDate(editingTask.dueDate);
      setPriority(editingTask.priority);
      setCategory(editingTask.category);
      setStatus(editingTask.status);
    } else {
      setTitle("");
      setDescription("");
      setSubject("");
      setDueDate(
        presetDate && isValidISODate(presetDate) ? presetDate : getTodayISO()
      );
      setPriority("Medium");
      setCategory("Assignment");
      setStatus("Pending");
    }

    const focusTimer = window.setTimeout(() => {
      titleInputRef.current?.focus();
    }, 60);

    return () => window.clearTimeout(focusTimer);
  }, [open, editingTask, presetDate]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    const trimmedTitle = title.trim();
    const trimmedSubject = subject.trim();

    if (!trimmedTitle) {
      next.title = "Please enter a task title.";
    } else if (trimmedTitle.length < 3) {
      next.title = "Task title should be at least 3 characters.";
    } else if (trimmedTitle.length > 120) {
      next.title = "Task title must be under 120 characters.";
    }

    if (!trimmedSubject) {
      next.subject = "Please enter a subject or course name.";
    } else if (trimmedSubject.length > 80) {
      next.subject = "Subject name must be under 80 characters.";
    }

    if (!dueDate || !isValidISODate(dueDate)) {
      next.dueDate = "Please select a valid due date.";
    } else {
      const year = Number(dueDate.split("-")[0]);
      if (year < 2000 || year > 2100) {
        next.dueDate = "Due date must be between 2000 and 2100.";
      }
    }

    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingRef.current) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);

    const saved = onSave(
      {
        title: title.trim(),
        description: description.trim(),
        subject: subject.trim(),
        dueDate,
        priority,
        category,
        status,
      },
      editingTask?.id
    );

    if (saved) {
      onClose();
    } else {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="task-modal-title"
        >
          <motion.div
            {...MODAL_BACKDROP}
            onClick={onClose}
            className="fixed inset-0 bg-navy-950/65 backdrop-blur-[3px]"
          />

          <motion.div
            {...MODAL_PANEL}
            className="relative z-10 my-auto w-full max-w-xl rounded-2xl border border-slate-200/90 bg-white p-6 shadow-modal dark:border-white/[0.09] dark:bg-[#0F1629] sm:p-7"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4 dark:border-white/[0.07]">
              <div>
                <h2
                  id="task-modal-title"
                  className="font-display text-xl font-bold tracking-[-0.02em] text-slate-900 dark:text-white"
                >
                  {editingTask ? "Edit Task" : "Add New Task"}
                </h2>
                <p className="mt-0.5 text-[13.5px] text-slate-500 dark:text-slate-400">
                  {editingTask
                    ? "Update any detail of your academic task."
                    : "Plan an assignment, exam, project, or study session."}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/[0.07] dark:hover:text-slate-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
              {/* Task Title */}
              <div>
                <label
                  htmlFor="task-title"
                  className="mb-1.5 block text-[13px] font-medium text-slate-700 dark:text-slate-200"
                >
                  Task Title <span className="text-rose-500">*</span>
                </label>
                <input
                  ref={titleInputRef}
                  id="task-title"
                  type="text"
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    if (errors.title) setErrors({ ...errors, title: undefined });
                  }}
                  placeholder="e.g., Complete Data Structures assignment"
                  maxLength={120}
                  aria-invalid={Boolean(errors.title)}
                  aria-describedby={errors.title ? "task-title-error" : undefined}
                  className={`saas-input h-11 w-full px-3.5 ${
                    errors.title ? "!border-rose-400 dark:!border-rose-500" : ""
                  }`}
                />
                {errors.title && (
                  <p
                    id="task-title-error"
                    className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400"
                  >
                    {errors.title}
                  </p>
                )}
              </div>

              {/* Description */}
              <div>
                <label
                  htmlFor="task-description"
                  className="mb-1.5 block text-[13px] font-medium text-slate-700 dark:text-slate-200"
                >
                  Description{" "}
                  <span className="font-normal text-slate-400">(optional)</span>
                </label>
                <textarea
                  id="task-description"
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Key chapters, rubric checklist, submission portal details, or study notes..."
                  maxLength={600}
                  className="saas-input w-full resize-none px-3.5 py-2.5"
                />
                {description.length >= 480 && (
                  <p className="mt-1 text-right font-mono text-[11px] text-slate-400 tabular-nums dark:text-slate-500">
                    {description.length}/600
                  </p>
                )}
              </div>

              {/* Subject & Due Date */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="task-subject"
                    className="mb-1.5 block text-[13px] font-medium text-slate-700 dark:text-slate-200"
                  >
                    Subject / Course <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="task-subject"
                    type="text"
                    list="subject-suggestions"
                    value={subject}
                    onChange={(e) => {
                      setSubject(e.target.value);
                      if (errors.subject)
                        setErrors({ ...errors, subject: undefined });
                    }}
                    placeholder="e.g., Engineering Math II"
                    maxLength={80}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={
                      errors.subject ? "task-subject-error" : undefined
                    }
                    className={`saas-input h-11 w-full px-3.5 ${
                      errors.subject
                        ? "!border-rose-400 dark:!border-rose-500"
                        : ""
                    }`}
                  />
                  <datalist id="subject-suggestions">
                    {SUBJECT_SUGGESTIONS.map((item) => (
                      <option key={item} value={item} />
                    ))}
                  </datalist>
                  {errors.subject && (
                    <p
                      id="task-subject-error"
                      className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400"
                    >
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="task-due-date"
                    className="mb-1.5 block text-[13px] font-medium text-slate-700 dark:text-slate-200"
                  >
                    Due Date <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="task-due-date"
                    type="date"
                    min="2000-01-01"
                    max="2100-12-31"
                    value={dueDate}
                    onChange={(e) => {
                      setDueDate(e.target.value);
                      if (errors.dueDate)
                        setErrors({ ...errors, dueDate: undefined });
                    }}
                    aria-invalid={Boolean(errors.dueDate)}
                    aria-describedby={
                      errors.dueDate ? "task-due-date-error" : undefined
                    }
                    className={`saas-input h-11 w-full px-3.5 tabular-nums ${
                      errors.dueDate
                        ? "!border-rose-400 dark:!border-rose-500"
                        : ""
                    }`}
                  />
                  {errors.dueDate && (
                    <p
                      id="task-due-date-error"
                      className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400"
                    >
                      {errors.dueDate}
                    </p>
                  )}
                </div>
              </div>

              {/* Interactive Priority selector */}
              <div>
                <span className="mb-1.5 block text-[13px] font-medium text-slate-700 dark:text-slate-200">
                  Priority
                </span>
                <div
                  className="grid grid-cols-3 gap-2"
                  role="radiogroup"
                  aria-label="Priority"
                >
                  {PRIORITY_OPTIONS.map((opt) => {
                    const Icon = opt.icon;
                    const active = priority === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setPriority(opt.value)}
                        className={`flex h-10 items-center justify-center gap-1.5 rounded-xl border text-sm font-medium transition-all ${
                          active
                            ? opt.activeClass
                            : "border-slate-200/90 bg-slate-50/75 text-slate-600 hover:border-slate-300 hover:bg-white dark:border-white/[0.08] dark:bg-[#0B1120] dark:text-slate-400 dark:hover:border-white/[0.16] dark:hover:text-slate-200"
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {opt.value}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Category & Status */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="task-category"
                    className="mb-1.5 block text-[13px] font-medium text-slate-700 dark:text-slate-200"
                  >
                    Category
                  </label>
                  <select
                    id="task-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as Category)}
                    className="saas-input h-11 w-full px-3"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="task-status"
                    className="mb-1.5 block text-[13px] font-medium text-slate-700 dark:text-slate-200"
                  >
                    Status
                  </label>
                  <select
                    id="task-status"
                    value={status}
                    onChange={(e) => setStatus(e.target.value as TaskStatus)}
                    className="saas-input h-11 w-full px-3"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-5 dark:border-white/[0.07]">
                <span className="hidden text-xs text-slate-400 sm:inline dark:text-slate-500">
                  Press{" "}
                  <kbd className="rounded border border-slate-200 px-1 py-0.5 font-mono text-[10px] dark:border-white/[0.12]">
                    Esc
                  </kbd>{" "}
                  to cancel
                </span>

                <div className="ml-auto flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={onClose}
                    className="h-10 whitespace-nowrap rounded-xl border border-slate-200/90 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-white/[0.09] dark:bg-[#151E35] dark:text-slate-200 dark:hover:bg-[#1E2944]"
                  >
                    Cancel
                  </button>
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    type="submit"
                    disabled={isSubmitting}
                    className="h-10 whitespace-nowrap rounded-xl bg-lavender-600 px-5 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-lavender-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-lavender-500 dark:hover:bg-lavender-400"
                  >
                    {isSubmitting
                      ? "Saving..."
                      : editingTask
                      ? "Save Changes"
                      : "Create Task"}
                  </motion.button>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
