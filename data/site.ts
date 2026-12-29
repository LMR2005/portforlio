/**
 * Site-wide content for Methul Jayasinghe's portfolio.
 * Everything that is likely to change over time lives here so the UI
 * components stay presentational and easy to maintain.
 */

export const siteConfig = {
  name: "Methul Jayasinghe",
  shortName: "Methul",
  initials: "MJ",
  tagline: "Quietly building. Constantly evolving.",
  role: "Software Engineer & Electrical Engineering Undergraduate",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://methuljayasinghe.com",
  description:
    "Portfolio of Methul Jayasinghe — Software Engineer and Electrical Engineering undergraduate turning ideas into things that work. Explore selected projects, capabilities and get in touch.",
  location: "Sri Lanka",
  email: "methul.jayasinghe2005@gmail.com",
  github: "https://github.com/LMR2005",
  githubHandle: "@LMR2005",
  linkedin: "https://www.linkedin.com/in/methul-jayasinghe-824301344",
  linkedinHandle: "methul-jayasinghe",
  // WhatsApp was not supplied — the contact section renders channels from this list,
  // so adding `whatsapp: "https://wa.me/..."` here is all that is needed to enable it.
  whatsapp: "",
  availability: "Open to interesting opportunities",
  copyright: "© 2026 Methul Jayasinghe. Built with curiosity and code.",
} as const;

export const navItems = [
  { label: "Home", id: "home" },
  { label: "Work", id: "work" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Contact", id: "contact" },
] as const;

export const heroContent = {
  // Display heading is split so the accent word can be highlighted in blue:
  // "Turning ideas / into things that work."
  headingTop: "Turning ideas",
  headingBottomLead: "into",
  headingAccent: "things",
  headingBottomTail: "that work.",
  description:
    "I build digital experiences, explore engineering, and enjoy transforming complex ideas into practical solutions.",
  typewriter: [
    "Software Engineer.",
    "Electrical Engineering Undergraduate.",
    "Developer & Technology Enthusiast.",
    "Problem Solver.",
    "Always Building Something.",
  ],
  primaryCta: { label: "Explore my work", href: "#work" },
  secondaryCta: { label: "Let's connect", href: "#contact" },
  scrollCue: "Scroll to explore",
};

export const identityStatement = {
  lines: ["Turning ideas into things that work.", "Exploring what's possible.", "Building what comes next."],
};

export const aboutContent = {
  label: "02 / About",
  heading: "A little about me.",
  lead: "I'm someone who enjoys understanding how things work and finding ways to make them better.",
  paragraphs: [
    "My journey began with software development, where I discovered the satisfaction of transforming ideas into functional products. My interest in engineering has expanded that perspective, encouraging me to explore technology from both software and physical systems.",
    "I believe in continuous learning, practical experimentation, and building things that create real value.",
  ],
  education: [
    {
      field: "Software Engineering",
      status: "Degree completed",
      state: "complete" as const,
      note: "Where the journey started — designing, building and shipping software end to end.",
    },
    {
      field: "Electrical Engineering",
      status: "Undergraduate studies",
      state: "ongoing" as const,
      note: "Expanding how I think about technology — from software systems to circuits and physical systems.",
    },
  ],
  highlights: [
    { title: "Learning through practical projects", icon: "hammer" },
    { title: "Exploring new technologies", icon: "compass" },
    { title: "Engineering and problem-solving", icon: "cpu" },
    { title: "Collaboration and teamwork", icon: "users" },
  ],
};

export type SkillCategory = {
  id: string;
  title: string;
  summary: string;
  icon: "monitor" | "server" | "terminal" | "pen" | "wrench";
  skills: { id: string }[];
};

export const skillsContent = {
  label: "03 / Capabilities",
  heading: "Tools I use to bring ideas to life.",
  description:
    "A growing collection of technologies, tools, and technical capabilities that I use to design, develop, and deliver solutions.",
  categories: [
    {
      id: "frontend",
      title: "Frontend Development",
      summary: "Interfaces that feel fast, clear and considered.",
      icon: "monitor",
      skills: [
        { id: "html" },
        { id: "css" },
        { id: "javascript" },
        { id: "react" },
        { id: "nextjs" },
        { id: "tailwindcss" },
        { id: "shadcnui" },
      ],
    },
    {
      id: "backend",
      title: "Backend Development",
      summary: "Data, auth and server logic behind the interface.",
      icon: "server",
      skills: [
        { id: "supabase" },
        { id: "rest" },
        { id: "database" },
        { id: "authentication" },
        { id: "server" },
      ],
    },
    {
      id: "programming",
      title: "Programming",
      summary: "Languages I use to think, script and build.",
      icon: "terminal",
      skills: [{ id: "python" }, { id: "javascript" }, { id: "typescript" }],
    },
    {
      id: "design",
      title: "Design",
      summary: "Turning rough ideas into clear, usable visuals.",
      icon: "pen",
      skills: [{ id: "figma" }, { id: "uiux" }, { id: "graphic" }, { id: "presentation" }],
    },
    {
      id: "tools",
      title: "Tools & Infrastructure",
      summary: "The workflow that takes an idea from local to live.",
      icon: "wrench",
      skills: [{ id: "git" }, { id: "github" }, { id: "vps" }, { id: "vercel" }, { id: "devtools" }],
    },
  ] satisfies SkillCategory[],
};

export type Interest = {
  id: string;
  title: string;
  description: string;
  icon: "code" | "bolt" | "sparkles" | "users";
  tag: string;
};

export const interestsContent = {
  label: "05 / Beyond the Screen",
  heading: "More than just code.",
  description:
    "Technology is only one part of what keeps me curious. I'm interested in exploring different disciplines, learning from people, and developing skills beyond the screen.",
  interests: [
    {
      id: "software",
      title: "Software & Technology",
      description: "Exploring software development, emerging technologies, and practical digital solutions.",
      icon: "code",
      tag: "Build",
    },
    {
      id: "electrical",
      title: "Electrical Engineering",
      description:
        "Understanding electrical systems, electronics, and the engineering principles behind modern technology.",
      icon: "bolt",
      tag: "Understand",
    },
    {
      id: "creativity",
      title: "Creativity & Experimentation",
      description: "Experimenting with ideas, design, and new approaches to solving problems.",
      icon: "sparkles",
      tag: "Explore",
    },
    {
      id: "community",
      title: "Collaboration & Community",
      description:
        "Developing teamwork, leadership, communication, and event-organizing skills through collaborative experiences.",
      icon: "users",
      tag: "Connect",
    },
  ] satisfies Interest[],
};

export const currentlyContent = {
  label: "06 / Currently",
  heading: "Always learning. Always evolving.",
  description:
    "The journey doesn't stop when a project is completed. Here are some areas I'm currently exploring and improving.",
  items: [
    "Exploring electrical engineering fundamentals.",
    "Improving software architecture and development practices.",
    "Building practical applications.",
    "Experimenting with emerging technologies.",
    "Developing stronger engineering problem-solving skills.",
  ],
};

export const contactContent = {
  label: "07 / Get in Touch",
  heading: "Have something interesting in mind?",
  description:
    "Whether it's an interesting project, a creative idea, or simply a conversation about technology and engineering, I'd love to hear from you.",
  cta: "Let's talk",
};
