import type { LucideIcon } from "lucide-react";
import { GraduationCap, Wrench } from "lucide-react";

export type AboutPill = {
  label: string;
  position: "top-left" | "mid-right" | "lower-left";
};

export type AboutHighlight = {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export type AboutPillar = {
  number: string;
  title: string;
  description: string;
};

export const aboutSection = {
  id: "about",
  eyebrow: "02 / About Me",
  headingLead: "More than just",
  headingAccent: "code.",
  intro:
    "Curiosity drives me. Engineering shapes how I think. Technology gives me the tools to turn ideas into reality.",
  portrait: {
    src: "/images/my-image.png",
    alt: "Portrait of Methul Jayasinghe",
  },
  bioHeading: "Hello, I'm Methul.",
  bio: "I’m Methul Jayasinghe—a First-Class Software Engineering graduate currently studying at the University of Ruhuna. I am interested in software engineering—building clean, reliable web applications, working through system logic, and turning rough ideas into functional products—and I also like learning about electrical hardware, such as embedded systems. Because technology evolves rapidly, I continuously experiment with emerging tools and workflows—adapting quickly and staying sharp in a constantly changing industry.",
  pills: [
    { label: "Engineering Mindset", position: "top-left" },
    { label: "Creative Thinking", position: "mid-right" },
    { label: "Continuous Learning", position: "lower-left" },
  ] satisfies AboutPill[],
  highlights: [
    {
      number: "01",
      title: "Engineering",
      description: "Electrical Engineering Undergraduate",
      icon: Wrench,
    },
    {
      number: "02",
      title: "Education",
      description: "Software Engineering Graduate",
      icon: GraduationCap,
    },
  ] satisfies AboutHighlight[],
  pillars: [
    {
      number: "01.",
      title: "Think",
      description: "I enjoy breaking complex problems into understandable parts.",
    },
    {
      number: "02.",
      title: "Build",
      description: "I turn concepts into practical applications and experiences.",
    },
    {
      number: "03.",
      title: "Explore",
      description: "I'm always experimenting with new tools, technologies and ideas.",
    },
  ] satisfies AboutPillar[],
};
