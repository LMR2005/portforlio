"use client";

import Image from "next/image";
import { motion, type Variants } from "motion/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import HeroBackdrop from "./HeroBackdrop";
import HeroParticles from "./HeroParticles";
import ParticleHero from "./ParticleHero";
import Typewriter from "./Typewriter";
import { heroContent, siteConfig } from "@/data/site";
import { usePrefersReducedMotion } from "@/components/ui/usePrefersReducedMotion";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.085, delayChildren: 0.08 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } },
};

const portraitReveal: Variants = {
  hidden: { opacity: 0, y: 26, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 1.05, delay: 0.28, ease: [0.22, 1, 0.36, 1] } },
};

const PORTRAIT_ALT = "Particle-rendered 3D portrait of Methul Jayasinghe";

export default function Hero() {
  const reduceMotion = usePrefersReducedMotion();

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#04070f]"
    >
      {/* ------------------------------- Backdrop ------------------------------- */}
      <HeroBackdrop />

      {/* Three.js particle field (WebGL, decorative) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1]">
        <HeroParticles />
      </div>

      {/* -------------------- Desktop: full-bleed particle sculpture -------------------- */}
      <ParticleHero src="/images/my-image.png" alt={PORTRAIT_ALT} maxParticles={28000} mode="image" />

      {/* ---------------------------------- Content ---------------------------------- */}
      <div className="shell-wide relative z-10 flex flex-1 flex-col pt-[104px] pb-5 sm:pt-[124px] lg:justify-center lg:pt-24 lg:pb-24">
        <motion.div
          data-hero-content
          variants={container}
          initial={reduceMotion ? false : "hidden"}
          animate="show"
          className="relative w-full lg:max-w-[700px] xl:max-w-[745px]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 top-8 -z-10 h-[360px] w-[560px] rounded-full bg-[radial-gradient(circle_at_center,rgba(96,165,250,0.28),rgba(37,99,235,0.14)_34%,transparent_72%)] blur-3xl sm:h-[420px] sm:w-[680px]"
          />
          {/* Availability */}
          <motion.p
            variants={fadeUp}
            className="flex items-center gap-3 font-mono text-[10px] tracking-[0.22em] text-[#e4edfa] uppercase sm:text-[11px]"
          >
            <span aria-hidden="true" className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping-soft rounded-full bg-success/70" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success shadow-[0_0_14px_rgba(34,197,94,0.95)]" />
            </span>
            {siteConfig.availability}
          </motion.p>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            className="mt-6 font-display text-[clamp(2.55rem,9vw,4.5rem)] leading-[0.96] font-semibold tracking-[-0.045em] text-[#f5f8ff] md:text-[clamp(3.2rem,5.6vw,4.5rem)] lg:mt-7 lg:text-[clamp(2.9rem,4.9vw,4.55rem)]"
          >
            <span className="block">{heroContent.headingTop}</span>{" "}
            <span className="block">
              {heroContent.headingBottomLead}{" "}
              <span className="hero-accent-word">{heroContent.headingAccent}</span>{" "}
              {heroContent.headingBottomTail}
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-[530px] text-[15.5px] leading-[1.8] text-[#b7c4d8] sm:text-[17px] sm:leading-[1.82]"
          >
            {heroContent.description}
          </motion.p>

          {/* Terminal typewriter */}
          <motion.div
            variants={fadeUp}
            className="mt-6 inline-flex max-w-full items-center gap-3 rounded-[10px] border border-[#243550]/90 bg-[#060e1c]/80 px-4 py-3.5 font-mono text-[14px] leading-none text-[#dce8fa] shadow-[inset_0_1px_0_rgba(148,197,255,0.07),0_16px_36px_-22px_rgba(0,0,0,0.9)] backdrop-blur-md sm:text-[15px] lg:text-base"
          >
            <span aria-hidden="true" className="shrink-0 text-[15px] font-semibold tracking-tight text-[#4d9bff] sm:text-base">
              &gt;_
            </span>
            <span className="flex min-w-0 items-center overflow-hidden whitespace-nowrap">
              <Typewriter phrases={heroContent.typewriter} className="font-medium text-[#e8f1ff]" />
            </span>
            <span className="sr-only">{heroContent.typewriter.join(" ")}</span>
          </motion.div>

          {/* Calls to action */}
          <motion.div variants={fadeUp} className="mt-7 flex flex-wrap items-center gap-2.5 sm:gap-3.5">
            <a
              href={heroContent.primaryCta.href}
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-[10px] bg-[#1f63f5] px-4 text-[11px] font-semibold tracking-[0.12em] text-white uppercase shadow-[0_18px_44px_-16px_rgba(37,99,235,0.95),inset_0_1px_0_rgba(255,255,255,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#2b72ff] hover:shadow-[0_24px_54px_-16px_rgba(37,99,235,1)] active:translate-y-0 sm:h-[50px] sm:gap-2.5 sm:px-6 sm:text-[12px] sm:tracking-[0.15em]"
            >
              {heroContent.primaryCta.label}
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
            <a
              href={heroContent.secondaryCta.href}
              className="group inline-flex h-12 items-center justify-center rounded-[10px] border border-[#2a3b56] bg-[#081221]/70 px-4 text-[11px] font-semibold tracking-[0.12em] text-[#edf4ff] uppercase backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#4b8df8]/70 hover:bg-[#0d1b33]/80 active:translate-y-0 sm:h-[50px] sm:px-6 sm:text-[12px] sm:tracking-[0.15em]"
            >
              {heroContent.secondaryCta.label}
            </a>
          </motion.div>
        </motion.div>

        {/* ------------------- Mobile / tablet portrait (static blue cutout) ------------------- */}
        <motion.div
          variants={portraitReveal}
          initial={reduceMotion ? false : "hidden"}
          animate="show"
          className="relative mt-6 -mx-[clamp(1.25rem,5.5vw,5rem)] -mb-5 h-[36svh] min-h-[270px] w-[calc(100%+clamp(2.5rem,11vw,10rem))] overflow-hidden sm:mt-8 sm:h-[42svh] sm:min-h-[320px] lg:hidden"
        >
          {/* Glow + CSS orbit rings behind the cutout */}
          <div
            aria-hidden="true"
            className="absolute top-[44%] left-[68%] h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.42),rgba(29,78,216,0.14)_46%,transparent_72%)] blur-2xl"
          />
          <span
            aria-hidden="true"
            className="absolute top-[48%] left-[62%] h-[32%] w-[150%] -translate-x-1/2 -translate-y-1/2 -rotate-[22deg] rounded-[50%] border border-[#4b91ff]/40 shadow-[0_0_26px_rgba(37,99,235,0.3)]"
          />
          <span
            aria-hidden="true"
            className="absolute top-[38%] left-[62%] h-[46%] w-[178%] -translate-x-1/2 -translate-y-1/2 rotate-[24deg] rounded-[50%] border border-[#4b91ff]/20"
          />
          <span
            aria-hidden="true"
            className="absolute top-[62%] left-[64%] h-[26%] w-[120%] -translate-x-1/2 -translate-y-1/2 -rotate-[12deg] rounded-[50%] border border-[#4b91ff]/15"
          />

          <Image
            src="/images/my-image.png"
            alt={PORTRAIT_ALT}
            width={1728}
            height={2304}
            priority
            sizes="(max-width: 639px) 60vw, 40vw"
            className="absolute right-[6%] bottom-0 z-[1] h-full w-auto max-w-none object-contain select-none drop-shadow-[0_0_46px_rgba(37,99,235,0.38)] sm:right-[8%]"
          />

          {/* Fade the torso into the section edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-10 bg-gradient-to-b from-transparent to-[#080d18]"
          />

          <a
            href="#work"
            className="absolute bottom-1 left-1/2 z-10 inline-flex -translate-x-1/2 flex-col items-center gap-1 font-mono text-[9.5px] tracking-[0.24em] text-[#c8d6ea]/90 uppercase transition-colors hover:text-white"
          >
            {heroContent.scrollCue}
            <ChevronDown aria-hidden="true" className="h-3.5 w-3.5 animate-nudge text-[#9fb4d0]" />
          </a>
        </motion.div>
      </div>


      {/* ------------------------- Desktop scroll cue (bottom center) ------------------------- */}
      <motion.a
        href="#work"
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
        aria-label={`${heroContent.scrollCue} — jump to selected work`}
        className="group absolute bottom-5 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] tracking-[0.28em] text-[#e2ecf9]/90 uppercase transition-colors duration-300 hover:text-white lg:flex"
      >
        <span className="transition-colors group-hover:text-white">{heroContent.scrollCue}</span>
        <span
          aria-hidden="true"
          className="relative flex h-[34px] w-[22px] items-start justify-center rounded-[12px] border border-[#c7d5e8]/60 pt-[7px] transition-colors duration-300 group-hover:border-[#8fc0ff]"
        >
          <span className="h-[7px] w-[2.5px] animate-scroll-dot rounded-full bg-[#eaf2ff]" />
        </span>
        <ChevronDown
          aria-hidden="true"
          className="h-4 w-4 animate-nudge text-[#b6c8e2] transition-colors duration-300 group-hover:text-white"
        />
      </motion.a>
    </section>
  );
}
