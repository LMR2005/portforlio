"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ComponentType, SVGProps } from "react";
import { contactContent, siteConfig } from "@/data/site";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { usePrefersReducedMotion } from "@/components/ui/usePrefersReducedMotion";

type Channel = {
  id: string;
  label: string;
  value: string;
  href: string;
  external: boolean;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  hint: string;
};

/** Only real, verified contact channels are listed here. */
const channels: Channel[] = [
  {
    id: "email",
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    external: false,
    Icon: Mail,
    hint: "Best for detailed messages",
  },
  {
    id: "github",
    label: "GitHub",
    value: siteConfig.githubHandle,
    href: siteConfig.github,
    external: true,
    Icon: FaGithub,
    hint: "Code, experiments and repositories",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "Methul Jayasinghe",
    href: siteConfig.linkedin,
    external: true,
    Icon: FaLinkedinIn,
    hint: "Connect professionally",
  },
  ...(siteConfig.whatsapp
    ? [
        {
          id: "whatsapp",
          label: "WhatsApp",
          value: "Message directly",
          href: siteConfig.whatsapp,
          external: true,
          Icon: FaWhatsapp,
          hint: "Quick chats and follow-ups",
        },
      ]
    : []),
];

export default function Contact() {
  const reduceMotion = usePrefersReducedMotion();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard access denied — fall back silently; the mailto link is still available.
    }
  }, []);

  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative py-24 sm:py-28 lg:py-36">
      <div className="shell">
        <SectionHeading
          id="contact-heading"
          label={contactContent.label}
          title={
            <>
              Have something <span className="text-gradient-blue">interesting in mind?</span>
            </>
          }
          description={contactContent.description}
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:mt-16 lg:grid-cols-12 lg:gap-8">
          {/* Primary invitation */}
          <div className="min-w-0 lg:col-span-7">
            <Reveal className="h-full">
              <div className="relative flex h-full flex-col overflow-hidden rounded-[24px] border border-line/80 bg-[linear-gradient(150deg,rgba(22,35,56,0.92),rgba(9,16,29,0.9))] p-7 shadow-[0_40px_110px_-55px_rgba(37,99,235,0.7)] sm:p-9 lg:p-10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-28 -right-20 h-80 w-80 rounded-full bg-accent/25 blur-3xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-sky/12 blur-3xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky/70 to-transparent"
                />

                <div className="relative">
                  <span className="inline-flex items-center gap-2.5 rounded-full border border-success/30 bg-success/[0.08] px-3.5 py-1.5 font-mono text-[9.5px] tracking-[0.18em] text-[#86efac] uppercase">
                    <span aria-hidden="true" className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping-soft rounded-full bg-success/70" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
                    </span>
                    {siteConfig.availability}
                  </span>

                  <h3 className="mt-6 max-w-[15ch] font-display text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[1.04] font-semibold tracking-[-0.04em] text-ink">
                    Let&apos;s build something worth talking about.
                  </h3>

                  <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.8] text-muted">
                    Whether it&apos;s a project, a creative idea, or simply a conversation about technology and
                    engineering — my inbox is always open.
                  </p>

                  <div className="mt-8 flex flex-col gap-3 xs:flex-row xs:flex-wrap xs:items-center">
                    <a
                      href={`mailto:${siteConfig.email}?subject=${encodeURIComponent("Hello Methul")}`}
                      className="group inline-flex h-[54px] items-center justify-center gap-2.5 rounded-[14px] bg-accent px-7 text-[12px] font-semibold tracking-[0.16em] text-white uppercase shadow-[0_22px_55px_-18px_rgba(37,99,235,0.95)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#2f6ff0] active:translate-y-0"
                    >
                      {contactContent.cta}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>

                    <button
                      type="button"
                      onClick={copyEmail}
                      className="group inline-flex h-[54px] cursor-pointer items-center justify-center gap-2.5 rounded-[14px] border border-line bg-white/[0.025] px-5 text-[12px] font-medium tracking-[0.04em] text-[#D6E2F2] transition-all duration-300 hover:-translate-y-0.5 hover:border-sky/55 hover:bg-sky/[0.06]"
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {copied ? (
                          <motion.span
                            key="copied"
                            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                            transition={{ duration: 0.2 }}
                            className="inline-flex items-center gap-2"
                          >
                            <Check aria-hidden="true" className="h-4 w-4 text-success" />
                            <span className="font-mono text-[11px] tracking-[0.06em]">Copied to clipboard</span>
                          </motion.span>
                        ) : (
                          <motion.span
                            key="idle"
                            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                            transition={{ duration: 0.2 }}
                            className="inline-flex items-center gap-2"
                          >
                            <Copy aria-hidden="true" className="h-4 w-4 text-dim" />
                            <span className="font-mono text-[11px] tracking-[0.04em]">Copy email</span>
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </button>
                  </div>

                  <p className="sr-only" role="status" aria-live="polite">
                    {copied ? "Email address copied to clipboard" : ""}
                  </p>
                </div>

                {/* Signature strip */}
                <div className="relative mt-9 flex flex-wrap items-center justify-between gap-3 border-t border-line/60 pt-5">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-dim uppercase">
                    Based in {siteConfig.location}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.18em] text-dim uppercase">
                    Usually replies within a couple of days
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Direct channels */}
          <div className="min-w-0 lg:col-span-5">
            <div className="flex h-full flex-col gap-3.5">
              {channels.map((channel, index) => (
                <Reveal key={channel.id} delay={0.06 + index * 0.06} y={22} className="flex-1">
                  <a
                    href={channel.href}
                    {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex h-full items-center gap-4 rounded-[18px] border border-line/80 bg-[linear-gradient(160deg,rgba(17,27,43,0.82),rgba(9,16,29,0.7))] p-5 transition-[border-color,transform] duration-400 hover:-translate-y-0.5 hover:border-highlight/45 sm:p-5.5"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] border border-sky/25 bg-accent/12 text-sky transition-colors duration-300 group-hover:border-sky/55 group-hover:bg-accent group-hover:text-white">
                      <channel.Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[9.5px] tracking-[0.2em] text-dim uppercase">
                        {channel.label}
                        <span aria-hidden="true" className="h-px w-4 shrink-0 bg-line" />
                        <span className="min-w-0 normal-case tracking-[0.02em] text-dim/80">{channel.hint}</span>
                      </span>
                      <span className="mt-1 block truncate font-display text-[15.5px] font-medium tracking-[-0.01em] text-ink transition-colors group-hover:text-white">
                        {channel.value}
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-dim transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky"
                    />
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
