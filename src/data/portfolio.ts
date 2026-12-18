export type TechKey =
  | "html5"
  | "css3"
  | "tailwind"
  | "javascript"
  | "react"
  | "nextjs"
  | "supabase"
  | "vercel"
  | "git"
  | "github";

export interface SkillItem {
  name: string;
  key: TechKey;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: "blue" | "purple" | "cyan" | "indigo";
  items: SkillItem[];
}

export interface ProjectSlot {
  id: string;
  slotNumber: string;
  title: string;
  statusLabel: string;
  description: string;
  technologies: { name: string; key: TechKey }[];
  githubUrl: string | null;
  liveUrl: string | null;
  variant: "featured" | "secondary-a" | "secondary-b";
}

export interface FocusArea {
  id: string;
  title: string;
  description: string;
  tag: string;
  accent: "blue" | "purple";
  span: "wide" | "normal";
}

export const PORTFOLIO_CONFIG = {
  personal: {
    name: "Shaik Shakeer",
    initials: "SS",
    roleLine: "Aspiring AI & ML Engineer | Frontend Developer | Tech Enthusiast",
    heroBadge: "AI & ML Student | Frontend Developer",
    availabilityBadge: "Open to Learning & Opportunities",
    heroHeading: "Hi, I'm Shaik Shakeer.",
    heroTagline: "Building Digital Experiences with Code & Creativity.",
    heroSupportText:
      "I'm a third-year B.Tech student specializing in Artificial Intelligence and Machine Learning, passionate about frontend development, modern web technologies, and building meaningful digital experiences.",
  },
  about: {
    heading: "A Little About Me",
    paragraphs: [
      "I'm Shaik Shakeer, currently pursuing my third year of B.Tech in Artificial Intelligence and Machine Learning at Annamacharya Institute of Technology and Sciences.",
      "I'm interested in frontend development, modern web technologies, and exploring the possibilities of artificial intelligence and machine learning.",
      "I enjoy learning new technologies and transforming ideas into functional digital experiences.",
    ],
    interests: [
      "Web Development",
      "Artificial Intelligence",
      "Machine Learning",
      "Problem Solving",
      "Continuous Learning",
    ],
  },
  education: {
    heading: "My Academic Journey",
    degree: "Bachelor of Technology (B.Tech)",
    shortDegree: "B.Tech",
    branch: "Artificial Intelligence and Machine Learning",
    shortBranch: "Artificial Intelligence & Machine Learning",
    institution: "Annamacharya Institute of Technology and Sciences",
    currentYear: "Third Year",
    stages: [
      {
        id: "schooling",
        stageLabel: "Stage 01 • Schooling",
        institution: "Sri Chaitanya School",
        qualification: "Secondary School Education",
        percentage: "87%",
        status: "Completed",
        isCurrent: false,
      },
      {
        id: "intermediate",
        stageLabel: "Stage 02 • Intermediate",
        institution: "Sri Chaitanya IAS Academy",
        qualification: "Intermediate",
        percentage: "93%",
        status: "Completed",
        isCurrent: false,
      },
      {
        id: "btech",
        stageLabel: "Stage 03 • Undergraduate",
        institution: "Annamacharya Institute of Technology and Sciences",
        qualification: "Bachelor of Technology (B.Tech)",
        branch: "Artificial Intelligence and Machine Learning",
        status: "Currently Pursuing – Third Year",
        isCurrent: true,
      },
    ],
  },
  links: {
    email: "shakeer9119@gmail.com",
    // Replace null with actual URLs when ready
    github: null as string | null,
    githubPlaceholder: "github.com/shaik-shakeer (Placeholder)",
    linkedin: null as string | null,
    linkedinPlaceholder: "linkedin.com/in/shaik-shakeer (Placeholder)",
    resumeUrl: null as string | null,
  },
  navigation: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ],
  skills: [
    {
      id: "frontend",
      title: "Frontend Development",
      subtitle: "Modern interfaces, responsive layouts & interactive web apps",
      accent: "blue",
      items: [
        { name: "HTML5", key: "html5" },
        { name: "CSS3", key: "css3" },
        { name: "Tailwind CSS", key: "tailwind" },
        { name: "JavaScript", key: "javascript" },
        { name: "React.js", key: "react" },
        { name: "Next.js", key: "nextjs" },
      ],
    },
    {
      id: "backend",
      title: "Backend & Database",
      subtitle: "Authentication, Postgres data layer & API integration",
      accent: "purple",
      items: [{ name: "Supabase", key: "supabase" }],
    },
    {
      id: "deployment",
      title: "Deployment",
      subtitle: "Zero-config CI/CD previews & edge web hosting",
      accent: "cyan",
      items: [{ name: "Vercel", key: "vercel" }],
    },
    {
      id: "tools",
      title: "Development Tools",
      subtitle: "Version control, branching workflows & collaboration",
      accent: "indigo",
      items: [
        { name: "Git", key: "git" },
        { name: "GitHub", key: "github" },
      ],
    },
  ] as SkillCategory[],
  projects: [
    {
      id: "project-slot-01",
      slotNumber: "01",
      title: "Featured Project Placeholder",
      statusLabel: "Placeholder Slot • Upcoming",
      description:
        "Reserved showcase slot for a flagship web or AI & ML application. Ready to be populated with project details, repository link, and live deployment once published.",
      technologies: [
        { name: "Next.js", key: "nextjs" },
        { name: "React.js", key: "react" },
        { name: "Tailwind CSS", key: "tailwind" },
        { name: "Supabase", key: "supabase" },
      ],
      githubUrl: null,
      liveUrl: null,
      variant: "featured",
    },
    {
      id: "project-slot-02",
      slotNumber: "02",
      title: "Project Placeholder II",
      statusLabel: "Placeholder Slot • Upcoming",
      description:
        "Dedicated Bento card prepared for an upcoming frontend engineering build. Update src/data/portfolio.ts to attach a real title, description, thumbnail, and live links.",
      technologies: [
        { name: "React.js", key: "react" },
        { name: "JavaScript", key: "javascript" },
        { name: "Tailwind CSS", key: "tailwind" },
      ],
      githubUrl: null,
      liveUrl: null,
      variant: "secondary-a",
    },
    {
      id: "project-slot-03",
      slotNumber: "03",
      title: "Project Placeholder III",
      statusLabel: "Placeholder Slot • Upcoming",
      description:
        "Dedicated Bento card prepared for an upcoming AI & ML or modern web experiment. Easily configurable with source repository and Vercel preview URL.",
      technologies: [
        { name: "Next.js", key: "nextjs" },
        { name: "Vercel", key: "vercel" },
        { name: "GitHub", key: "github" },
      ],
      githubUrl: null,
      liveUrl: null,
      variant: "secondary-b",
    },
  ] as ProjectSlot[],
  focusAreas: [
    {
      id: "modern-frontend",
      title: "Modern Frontend Development",
      description:
        "Crafting accessible, component-driven interfaces with clean architecture, semantic markup, and smooth motion.",
      tag: "UI Engineering",
      accent: "blue",
      span: "wide",
    },
    {
      id: "ai-ml",
      title: "AI & Machine Learning",
      description:
        "Studying core algorithms, model concepts, and practical ways intelligence enhances software experiences.",
      tag: "Core Specialization",
      accent: "purple",
      span: "normal",
    },
    {
      id: "responsive-apps",
      title: "Building Responsive Web Applications",
      description:
        "Designing fluid Bento and grid layouts that adapt naturally from compact mobile screens to wide desktops.",
      tag: "Cross-Device",
      accent: "blue",
      span: "normal",
    },
    {
      id: "js-frameworks",
      title: "Exploring Modern JavaScript Frameworks",
      description:
        "Deepening knowledge of React.js, Next.js App Router patterns, state management, and performance.",
      tag: "Ecosystem",
      accent: "purple",
      span: "normal",
    },
    {
      id: "ui-ux",
      title: "Improving UI/UX Design Skills",
      description:
        "Refining visual hierarchy, typography pairing, contrast, micro-interactions, and thoughtful user flows.",
      tag: "Design Craft",
      accent: "blue",
      span: "wide",
    },
  ] as FocusArea[],
};
