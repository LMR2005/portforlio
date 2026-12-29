import type { ComponentType, SVGProps } from "react";
import { Code2, Sparkles, Users, Zap } from "lucide-react";
import { interestsContent, type Interest } from "@/data/site";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const interestIcons: Record<Interest["icon"], ComponentType<SVGProps<SVGSVGElement>>> = {
  code: Code2,
  bolt: Zap,
  sparkles: Sparkles,
  users: Users,
};

export default function Interests() {
  return (
    <section id="beyond" aria-labelledby="beyond-heading" className="relative py-24 sm:py-28 lg:py-36">
      <div className="shell">
        <SectionHeading
          id="beyond-heading"
          label={interestsContent.label}
          title={
            <>
              More than <span className="text-gradient-blue">just code.</span>
            </>
          }
          description={interestsContent.description}
        />

        <div className="mt-12 grid gap-4 sm:mt-16 sm:gap-5 md:grid-cols-2 xl:grid-cols-4">
          {interestsContent.interests.map((interest, index) => {
            const Icon = interestIcons[interest.icon];
            return (
              <Reveal key={interest.id} delay={index * 0.07} y={28} amount={0.12} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[20px] border border-line/80 bg-[linear-gradient(170deg,rgba(17,27,43,0.82),rgba(9,16,29,0.7))] p-6 transition-[border-color,transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:border-highlight/45 hover:shadow-[0_30px_80px_-45px_rgba(37,99,235,0.55)] sm:p-7">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-16 -right-16 h-44 w-44 rounded-full bg-accent/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <div className="relative flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-[14px] border border-sky/20 bg-accent/10 text-sky">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.18em] text-dim uppercase">{interest.tag}</span>
                  </div>
                  <h3 className="relative mt-6 font-display text-[1.35rem] leading-tight font-semibold tracking-[-0.02em] text-ink">
                    {interest.title}
                  </h3>
                  <p className="relative mt-3 text-[14px] leading-[1.75] text-muted">{interest.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
