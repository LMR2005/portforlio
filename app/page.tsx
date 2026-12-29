import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Currently from "@/components/sections/Currently";
import Education from "@/components/sections/Education";
import IdentityStatement from "@/components/sections/IdentityStatement";
import Interests from "@/components/sections/Interests";
import Skills from "@/components/sections/Skills";
import Hero from "@/components/hero/Hero";
import HeroProjectsTransition from "@/components/motion/HeroProjectsTransition";
import Projects from "@/components/projects/Projects";
import { getProjects } from "@/lib/projects-store";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const projects = await getProjects();
  return (
    <>
      <Hero />
      <Projects projects={projects} />
      <About />
      <Education />
      <Skills />
      <Interests />
      <Currently />
      <IdentityStatement />
      <Contact />
      <HeroProjectsTransition />
    </>
  );
}
