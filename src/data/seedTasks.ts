import type { Task } from "@/types/task";
import { addDaysISO, getTodayISO } from "@/lib/dateUtils";

export function createSampleTasks(): Task[] {
  const today = getTodayISO();
  const now = Date.now();

  return [
    {
      id: "sample-assignment-dsa",
      title: "Complete Data Structures assignment",
      description:
        "Implement binary search tree traversal (inorder, preorder, postorder) and submit the complexity analysis PDF on the portal.",
      subject: "Data Structures & Algorithms",
      dueDate: today,
      priority: "High",
      category: "Assignment",
      status: "Pending",
      createdAt: new Date(now - 1000 * 60 * 60 * 24 * 2).toISOString(),
      updatedAt: new Date(now - 1000 * 60 * 60 * 24 * 2).toISOString(),
      isSample: true,
    },
    {
      id: "sample-aptitude-test",
      title: "Prepare for an aptitude test",
      description:
        "Practice quantitative reasoning sets covering probability, permutations, time & work, and complete one timed mock quiz.",
      subject: "Placement Preparation",
      dueDate: addDaysISO(today, 2),
      priority: "High",
      category: "Exam",
      status: "Pending",
      createdAt: new Date(now - 1000 * 60 * 60 * 20).toISOString(),
      updatedAt: new Date(now - 1000 * 60 * 60 * 20).toISOString(),
      isSample: true,
    },
    {
      id: "sample-eng-math",
      title: "Study engineering mathematics",
      description:
        "Review Laplace transforms, inverse Laplace properties, and solve problems 1–12 from Chapter 4 lecture notes.",
      subject: "Engineering Mathematics II",
      dueDate: today,
      priority: "Medium",
      category: "Study",
      status: "Pending",
      createdAt: new Date(now - 1000 * 60 * 60 * 14).toISOString(),
      updatedAt: new Date(now - 1000 * 60 * 60 * 14).toISOString(),
      isSample: true,
    },
    {
      id: "sample-mini-project",
      title: "Complete a mini project",
      description:
        "Finish responsive UI screens, hook up local state validation, and prepare the 5-slide demo deck for final faculty review.",
      subject: "Web Engineering Lab",
      dueDate: addDaysISO(today, 5),
      priority: "High",
      category: "Project",
      status: "Pending",
      createdAt: new Date(now - 1000 * 60 * 60 * 10).toISOString(),
      updatedAt: new Date(now - 1000 * 60 * 60 * 10).toISOString(),
      isSample: true,
    },
    {
      id: "sample-dbms-notes",
      title: "Revise DBMS normalization notes",
      description:
        "Summarize 1NF, 2NF, 3NF, and BCNF examples with clean functional dependency diagrams before next week's quiz.",
      subject: "Database Management Systems",
      dueDate: addDaysISO(today, -1),
      priority: "Medium",
      category: "Study",
      status: "Pending",
      createdAt: new Date(now - 1000 * 60 * 60 * 48).toISOString(),
      updatedAt: new Date(now - 1000 * 60 * 60 * 48).toISOString(),
      isSample: true,
    },
    {
      id: "sample-lab-journal",
      title: "Organize semester lab journal",
      description:
        "Compile signed experiment sheets from weeks 1–6 and label diagrams for internal assessment verification.",
      subject: "Computer Networks",
      dueDate: addDaysISO(today, -2),
      priority: "Low",
      category: "Personal",
      status: "Completed",
      createdAt: new Date(now - 1000 * 60 * 60 * 72).toISOString(),
      updatedAt: new Date(now - 1000 * 60 * 60 * 18).toISOString(),
      completedAt: new Date(now - 1000 * 60 * 60 * 18).toISOString(),
      isSample: true,
    },
    {
      id: "sample-os-quiz",
      title: "Practice OS scheduling numericals",
      description:
        "Work through Round Robin, SJF, and Priority Scheduling Gantt charts and compute average waiting time.",
      subject: "Operating Systems",
      dueDate: addDaysISO(today, 3),
      priority: "Low",
      category: "Study",
      status: "Completed",
      createdAt: new Date(now - 1000 * 60 * 60 * 30).toISOString(),
      updatedAt: new Date(now - 1000 * 60 * 60 * 6).toISOString(),
      completedAt: new Date(now - 1000 * 60 * 60 * 6).toISOString(),
      isSample: true,
    },
  ];
}

export const MOTIVATIONAL_QUOTES: Array<{ text: string; author: string }> = [
  {
    text: "Small daily progress compounds into extraordinary semester results.",
    author: "Academic Habit Note",
  },
  {
    text: "Focus on progress, not perfection. One finished task builds momentum for the next.",
    author: "StudyFlow Principle",
  },
  {
    text: "Success is the sum of small efforts, repeated day in and day out.",
    author: "Robert Collier",
  },
  {
    text: "Plan your work calmly today so your future self walks into exams with confidence.",
    author: "StudyFlow Principle",
  },
  {
    text: "The secret to getting ahead is getting started.",
    author: "Mark Twain",
  },
  {
    text: "Deep focus for one uninterrupted hour beats four hours of distracted reading.",
    author: "Study Habit Note",
  },
];

export const SUBJECT_SUGGESTIONS = [
  "Data Structures & Algorithms",
  "Engineering Mathematics II",
  "Database Management Systems",
  "Operating Systems",
  "Computer Networks",
  "Web Engineering Lab",
  "Placement Preparation",
  "Artificial Intelligence",
];
