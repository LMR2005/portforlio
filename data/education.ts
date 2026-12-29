export type EducationMilestone = {
  id: string;
  milestone: string;
  label: string;
  institution: string;
  field: string;
  status: string;
  statusTone: "graduated" | "current";
  description: string;
  crest: {
    src: string;
    alt: string;
    fallback: string;
    tone?: "dark" | "light";
  };
};

export const educationSection = {
  id: "education",
  eyebrow: "03 / Education Journey",
  headline: ["Two disciplines.", "One evolving engineering mindset."],
} as const;

export const educationMilestones: EducationMilestone[] = [
  {
    id: "electrical-engineering",
    milestone: "Milestone 01",
    label: "Electrical Engineering",
    institution: "University of Ruhuna",
    field: "Electrical Engineering",
    status: "Currently Pursuing",
    statusTone: "current",
    description:
      "Expanding my engineering perspective through electrical systems, engineering principles and the technologies shaping our world.",
    crest: {
      src: "/images/ruhuna.png",
      alt: "University of Ruhuna logo",
      fallback: "UOR",
      tone: "light",
    },
  },
  {
    id: "software-engineering",
    milestone: "Milestone 02",
    label: "Software Engineering",
    institution: "London Metropolitan University",
    field: "Software Engineering",
    status: "Graduated",
    statusTone: "graduated",
    description:
      "Developed a foundation in software engineering, programming, software development and building digital solutions.",
    crest: {
      src: "/images/london-metropolitan.png",
      alt: "London Metropolitan University logo",
      fallback: "LMU",
      tone: "light",
    },
  },
  {
    id: "bandaranayake-college",
    milestone: "Milestone 03",
    label: "School Education",
    institution: "Bandaranayake College, Gampaha",
    field: "Secondary Education",
    status: "Completed",
    statusTone: "graduated",
    description:
      "Built a strong academic foundation and developed the discipline, curiosity, and problem-solving mindset that shaped my path into engineering and technology.",
    crest: {
      src: "/images/bandaranayake-college.png",
      alt: "Bandaranayake College Gampaha logo",
      fallback: "BCG",
      tone: "light",
    },
  },
];
