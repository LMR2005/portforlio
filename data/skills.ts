export type SkillChip = {
  id: string;
  label?: string;
};

export type SkillCategory = {
  id: string;
  number: string;
  title: string;
  side: "left" | "right";
  order: number;
  skills: SkillChip[];
};

export const skillsSection = {
  id: "skills",
  label: "04 / Technical Skills",
  headingLead: "Tools I use to bring",
  headingAccent: "ideas to life.",
  description:
    "From software development to engineering fundamentals, I enjoy exploring technologies that help transform complex ideas into practical solutions.",
  hubTop: "Methul's",
  hubBottom: "Tech Stack",
  statusLabel: "Always exploring",
  statusText: "Technology never stands still. Neither does my curiosity.",
  statusPills: ["Learning", "Experimenting", "Building"],
} as const;

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    number: "01",
    title: "Programming",
    side: "left",
    order: 1,
    skills: [
      { id: "python" },
      { id: "javascript" },
      { id: "typescript" },
      { id: "csharp", label: "C#" },
    ],
  },
  {
    id: "frontend",
    number: "02",
    title: "Frontend Development",
    side: "right",
    order: 1,
    skills: [
      { id: "html", label: "HTML5" },
      { id: "css", label: "CSS3" },
      { id: "react" },
      { id: "nextjs" },
      { id: "tailwindcss" },
    ],
  },
  {
    id: "backend",
    number: "03",
    title: "Backend Development",
    side: "left",
    order: 2,
    skills: [
      { id: "nodejs", label: "Node.js" },
      { id: "express", label: "Express.js" },
      { id: "supabase" },
    ],
  },
  {
    id: "databases",
    number: "04",
    title: "Databases",
    side: "right",
    order: 2,
    skills: [{ id: "postgresql" }, { id: "mysql", label: "MySQL" }, { id: "mongodb" }],
  },
  {
    id: "tools",
    number: "05",
    title: "Tools & Workflow",
    side: "left",
    order: 3,
    skills: [
      { id: "git" },
      { id: "github" },
      { id: "vscode", label: "VS Code" },
      { id: "linux" },
      { id: "figma" },
    ],
  },
  {
    id: "engineering",
    number: "06",
    title: "Engineering & Technology",
    side: "right",
    order: 3,
    skills: [{ id: "eef", label: "Electrical Engineering Fundamentals" }],
  },
];
