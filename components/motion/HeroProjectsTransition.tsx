"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

/**
 * Cinematic scroll transition between Hero and Projects.
 * - Fades/moves hero content as the user scrolls away.
 * - Softly disperses the hero portrait layer.
 * - Reveals the Projects heading with depth.
 * No scroll locking. Disabled for reduced-motion users.
 */
export default function HeroProjectsTransition() {
  useEffect(() => {
    if (!registered) {
      gsap.registerPlugin(ScrollTrigger);
      registered = true;
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const hero = document.querySelector<HTMLElement>("#home");
    const work = document.querySelector<HTMLElement>("#work");
    if (!hero || !work) return;

    const heroContent = hero.querySelector<HTMLElement>("[data-hero-content]");
    const heroPortrait = hero.querySelector<HTMLElement>("[data-hero-portrait]");
    const workHeader = work.querySelector<HTMLElement>("[data-work-header]");
    const workBridge = work.querySelector<HTMLElement>("[data-work-bridge]");

    const ctx = gsap.context(() => {
      if (heroContent) {
        gsap.to(heroContent, {
          y: -90,
          opacity: 0,
          scale: 0.985,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top+=20%",
            scrub: 0.8,
          },
        });
      }

      if (heroPortrait) {
        gsap.to(heroPortrait, {
          y: -40,
          opacity: 0.35,
          scale: 1.04,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "center top",
            end: "bottom top",
            scrub: 0.9,
          },
        });
      }

      if (workHeader) {
        gsap.fromTo(
          workHeader,
          { y: 46, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: work,
              start: "top 85%",
              end: "top 45%",
              scrub: 0.7,
            },
          },
        );
      }

      if (workBridge) {
        gsap.fromTo(
          workBridge,
          { opacity: 0.15, scale: 0.98 },
          {
            opacity: 1,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: work,
              start: "top 95%",
              end: "top 55%",
              scrub: 0.8,
            },
          },
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return null;
}
