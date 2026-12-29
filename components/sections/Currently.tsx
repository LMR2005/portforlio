import { ArrowUpRight, CircleDot, MapPin } from "lucide-react";
import { currentlyContent, siteConfig } from "@/data/site";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Currently() {
  return (
    <section id="currently" aria-labelledby="currently-heading" className="relative py-24 sm:py-28 lg:py-36">
      <div className="shell">
        <SectionHeading
          id="currently-heading"
          label={currentlyContent.label}
          title={
            <>
              Always learning. <span className="text-gradient-blue">Always evolving.</span>
            </>
          }
          description={currentlyContent.description}
        />

        <div className="mt-12 grid gap-6 sm:mt-16 lg:grid-cols-12 lg:gap-8">
          {/* Focus list */}
          <div className="lg:col-span-8">
            <Reveal>
              <ol className="overflow-hidden rounded-[20px] border border-line/80 bg-[linear-gradient(165deg,rgba(17,27,43,0.82),rgba(9,16,29,0.68))]">
                {currentlyContent.items.map((item, index) => (
                  <li
                    key={item}
                    className="group relative flex items-center gap-4 border-b border-line/55 px-5 py-5 transition-colors duration-300 last:border-b-0 hover:bg-white/[0.025] sm:gap-6 sm:px-7 sm:py-6"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute top-0 bottom-0 left-0 w-[2px] origin-top scale-y-0 bg-gradient-to-b from-sky to-accent transition-transform duration-500 group-hover:scale-y-100"
                    />
                    <span className="w-7 shrink-0 font-mono text-[10.5px] tracking-[0.16em] text-sky/85">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line/80 bg-white/[0.03] text-dim transition-colors duration-300 group-hover:border-sky/50 group-hover:text-sky">
                      <CircleDot aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-display text-[16.5px] leading-snug font-medium tracking-[-0.015em] text-[#E1E9F4] transition-colors duration-300 group-hover:text-white sm:text-[19px]">
                      {item}
                    </span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>

          {/* Snapshot card */}
          <div className="lg:col-span-4">
            <Reveal delay={0.1} className="h-full">
              <aside className="relative flex h-full flex-col overflow-hidden rounded-[20px] border border-accent/30 bg-[linear-gradient(165deg,rgba(24,42,78,0.85),rgba(9,16,29,0.9))] p-6 shadow-[0_35px_90px_-50px_rgba(37,99,235,0.75)] sm:p-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-16 h-56 w-56 rounded-full bg-sky/18 blur-3xl"
                />
                <div aria-hidden="true" className="bg-grid-layer pointer-events-none absolute inset-0 opacity-60" />

                <span className="relative inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-sky uppercase">
                  <span aria-hidden="true" className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping-soft rounded-full bg-success/70" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
                  </span>
                  Right now
                </span>

                <p className="relative mt-5 font-display text-[1.5rem] leading-[1.15] font-semibold tracking-[-0.035em] text-ink">
                  Student of software, engineering and everything in between.
                </p>

                <dl className="relative mt-7 space-y-4 border-t border-white/10 pt-6 text-[13.5px]">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="font-mono text-[9.5px] tracking-[0.18em] text-dim uppercase">Focus</dt>
                    <dd className="text-right font-medium text-[#DCE6F4]">Software × Electrical</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="font-mono text-[9.5px] tracking-[0.18em] text-dim uppercase">Based in</dt>
                    <dd className="inline-flex items-center gap-1.5 text-right font-medium text-[#DCE6F4]">
                      <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-sky" />
                      {siteConfig.location}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="font-mono text-[9.5px] tracking-[0.18em] text-dim uppercase">Status</dt>
                    <dd className="inline-flex items-center gap-1.5 text-right font-medium text-[#86efac]">
                      Open to opportunities
                    </dd>
                  </div>
                </dl>

                <a
                  href="#contact"
                  className="group relative mt-8 inline-flex h-12 items-center justify-center gap-2 self-stretch rounded-[13px] border border-sky/35 bg-sky/[0.08] px-5 text-[11.5px] font-semibold tracking-[0.16em] text-white uppercase transition-all duration-300 hover:border-sky/70 hover:bg-accent"
                >
                  Start a conversation
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </aside>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
