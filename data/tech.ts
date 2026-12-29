/**
 * Catalog of technologies referenced by the skills section, project stacks
 * and project cards. Labels are shared; brand/generic icons live in
 * components/icons/TechIcon.tsx.
 */

export const techCatalog = {
  html: { label: "HTML5" },
  css: { label: "CSS3" },
  javascript: { label: "JavaScript" },
  typescript: { label: "TypeScript" },
  react: { label: "React" },
  nextjs: { label: "Next.js" },
  tailwindcss: { label: "Tailwind CSS" },
  shadcnui: { label: "shadcn/ui" },
  supabase: { label: "Supabase" },
  rest: { label: "REST APIs" },
  database: { label: "Database Integration" },
  authentication: { label: "Authentication" },
  server: { label: "Server-side Development" },
  python: { label: "Python" },
  java: { label: "Java" },
  c: { label: "C" },
  cpp: { label: "C++" },
  csharp: { label: "C#" },
  php: { label: "PHP" },
  nodejs: { label: "Node.js" },
  express: { label: "Express.js" },
  postgresql: { label: "PostgreSQL" },
  mysql: { label: "MySQL" },
  mongodb: { label: "MongoDB" },
  eef: { label: "Electrical Engineering Fundamentals" },
  circuits: { label: "Circuit Analysis" },
  embedded: { label: "Embedded Systems" },
  microcontrollers: { label: "Microcontrollers" },
  matlab: { label: "MATLAB" },
  figma: { label: "Figma" },
  uiux: { label: "UI/UX Design" },
  graphic: { label: "Graphic Design" },
  presentation: { label: "Presentation Design" },
  git: { label: "Git" },
  github: { label: "GitHub" },
  vscode: { label: "VS Code" },
  linux: { label: "Linux" },
  vps: { label: "VPS Deployment" },
  vercel: { label: "Vercel" },
  devtools: { label: "Development Tools" },
  payhere: { label: "PayHere" },
  payment: { label: "Payment Integration" },
  reactpdf: { label: "React PDF" },
  webdev: { label: "Web Development" },
} as const;

export type TechId = keyof typeof techCatalog;

export function techLabel(id: string): string {
  return techCatalog[id as TechId]?.label ?? id;
}
