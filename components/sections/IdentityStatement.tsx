import { identityStatement } from "@/data/site";
import Reveal from "@/components/ui/Reveal";

/**
 * Editorial pause between the "Currently" list and the contact section —
 * the site's point of view, set large.
 */
export default function IdentityStatement() {
  return (
    <section aria-label="Personal statement" className="relative py-10 sm:py-14">
      <div className="shell">
        <div className="hairline" />
        <div className="relative overflow-hidden py-16 text-center sm:py-20 lg:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 h-[320px] w-[min(760px,100%)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.24),transparent_68%)] blur-2xl"
          />

          <div className="relative flex flex-col items-center gap-1.5">
            <Reveal>
              <span className="mb-6 inline-flex items-center gap-3 font-mono text-[10px] tracking-[0.24em] text-sky/85 uppercase">
                <span aria-hidden="true" className="h-px w-6 bg-sky/50" />
                Guiding principle
                <span aria-hidden="true" className="h-px w-6 bg-sky/50" />
              </span>
            </Reveal>

            <Reveal delay={0.06}>
              <p className="font-display text-[clamp(1.85rem,5.2vw,4.05rem)] leading-[1.08] font-semibold tracking-[-0.045em] text-ink">
                {identityStatement.lines[0]}
              </p>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="text-gradient-blue font-display text-[clamp(1.85rem,5.2vw,4.05rem)] leading-[1.08] font-semibold tracking-[-0.045em]">
                {identityStatement.lines[1]}
              </p>
            </Reveal>
            <Reveal delay={0.22}>
              <p className="font-display text-[clamp(1.85rem,5.2vw,4.05rem)] leading-[1.08] font-semibold tracking-[-0.045em] text-[#C8D7EB]">
                {identityStatement.lines[2]}
              </p>
            </Reveal>
          </div>
        </div>
        <div className="hairline" />
      </div>
    </section>
  );
}
