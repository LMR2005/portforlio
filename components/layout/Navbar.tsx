"use client";

import Image from "next/image";
import clsx from "clsx";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";
import { navItems, siteConfig } from "@/data/site";
import { usePrefersReducedMotion } from "@/components/ui/usePrefersReducedMotion";

/** Every section that participates in the scroll-spy, in document order. */
const SPY_SECTIONS = ["home", "work", "about", "skills", "beyond", "currently", "contact"] as const;

/** Sections without a dedicated nav item leave the indicator in a neutral state. */
const NAV_FOR_SECTION: Record<(typeof SPY_SECTIONS)[number], string | null> = {
  home: "home",
  work: "work",
  about: "about",
  skills: "skills",
  beyond: null,
  currently: null,
  contact: "contact",
};

const menuListVariants = {
  hidden: { transition: { staggerChildren: 0.03, staggerDirection: -1 as const } },
  show: { transition: { staggerChildren: 0.055, delayChildren: 0.1 } },
};

const menuItemVariants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Navbar() {
  const reduceMotion = usePrefersReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  /* ---------------- scroll state: background + active section ---------------- */
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 18);

      const probe = y + window.innerHeight * 0.36;
      let current: (typeof SPY_SECTIONS)[number] = "home";
      for (const id of SPY_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + y;
        if (top <= probe) current = id;
      }
      if (window.innerHeight + y >= document.documentElement.scrollHeight - 6) current = "contact";
      setActive(NAV_FOR_SECTION[current] ?? "");
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);

  /* ---------------- body scroll lock while the mobile menu is open ---------------- */
  const applyScrollLock = useCallback((locked: boolean) => {
    const body = document.body;
    const header = headerRef.current;
    if (locked) {
      const scrollbar = window.innerWidth - document.documentElement.clientWidth;
      body.style.overflow = "hidden";
      if (scrollbar > 0) {
        body.style.paddingRight = `${scrollbar}px`;
        if (header) header.style.paddingRight = `${scrollbar}px`;
      }
    } else {
      body.style.overflow = "";
      body.style.paddingRight = "";
      if (header) header.style.paddingRight = "";
    }
  }, []);

  useEffect(() => {
    applyScrollLock(menuOpen);
    return () => applyScrollLock(false);
  }, [menuOpen, applyScrollLock]);

  /* ---------------- close the menu on desktop widths ---------------- */
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  /* ---------------- escape + focus trap + initial focus ---------------- */
  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;

      const header = headerRef.current;
      if (!header) return;
      const focusable = Array.from(
        header.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      ).filter((el) => el.offsetParent !== null || el === toggleRef.current);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = document.activeElement;

      if (event.shiftKey && (current === first || !header.contains(current))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (current === last || !header.contains(current))) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const focusTimer = window.setTimeout(() => {
      const firstLink = document.querySelector<HTMLElement>("#mobile-menu a[href]");
      firstLink?.focus({ preventScroll: true });
    }, 140);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [menuOpen]);

  /* ---------------- mobile link navigation (unlock scroll, then glide) ---------------- */
  const handleMobileNav = (event: ReactMouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    setMenuOpen(false);
    applyScrollLock(false);

    window.setTimeout(() => {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    }, 90);
  };

  const solid = scrolled || menuOpen;

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-50">
      {/* Animated bar background (kept on a separate layer so backdrop-filter never
          becomes the containing block for the fixed mobile overlay). */}
      <div
        aria-hidden="true"
        className={clsx(
          "absolute inset-0 border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500",
          solid
            ? "border-line/70 bg-[#080D18]/80 shadow-[0_18px_50px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl"
            : "border-transparent bg-transparent",
        )}
      />

      {/* Mobile navigation overlay */}
      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            key="mobile-menu"
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.28, ease: "easeOut" }}
            className="fixed inset-0 flex flex-col overflow-y-auto bg-[#060B15]/[0.975] backdrop-blur-2xl lg:hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_85%_0%,rgba(37,99,235,0.28),transparent_65%),radial-gradient(ellipse_60%_40%_at_0%_90%,rgba(56,189,248,0.12),transparent_70%)]"
            />
            <div aria-hidden="true" className="bg-grid-layer pointer-events-none absolute inset-0 opacity-70" />

            <motion.nav
              aria-label="Mobile"
              variants={menuListVariants}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="relative mx-auto flex w-full max-w-[640px] flex-1 flex-col px-6 pb-10 pt-[104px] sm:px-10 sm:pt-[118px]"
            >
              <ul className="flex flex-col">
                {navItems.map((item, index) => (
                  <motion.li key={item.id} variants={menuItemVariants} className="border-b border-line/60">
                    <a
                      href={`#${item.id}`}
                      onClick={(event) => handleMobileNav(event, item.id)}
                      aria-current={active === item.id ? "location" : undefined}
                      className="group flex items-center justify-between gap-4 py-4 sm:py-5"
                    >
                      <span className="flex items-baseline gap-4 sm:gap-5">
                        <span className="font-mono text-[11px] tracking-[0.2em] text-sky/80">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={clsx(
                            "font-display text-[2rem] leading-none font-semibold tracking-[-0.035em] transition-colors sm:text-[2.6rem]",
                            active === item.id ? "text-white" : "text-ink/80 group-hover:text-white",
                          )}
                        >
                          {item.label}
                        </span>
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-5 w-5 shrink-0 text-dim transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky"
                      />
                    </a>
                  </motion.li>
                ))}
              </ul>

              <motion.div variants={menuItemVariants} className="mt-8 flex flex-col gap-5">
                <a
                  href="#contact"
                  onClick={(event) => handleMobileNav(event, "contact")}
                  className="group inline-flex h-13 w-full items-center justify-center gap-2.5 rounded-[14px] bg-accent px-6 text-[12.5px] font-semibold tracking-[0.16em] text-white uppercase shadow-[0_18px_45px_-18px_rgba(37,99,235,0.9)] transition hover:bg-[#2f6ff0]"
                >
                  Let&apos;s Connect
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>

                <div className="flex flex-col gap-3 border-t border-line/60 pt-5 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
                  <a href={`mailto:${siteConfig.email}`} className="transition hover:text-white">
                    {siteConfig.email}
                  </a>
                  <span className="inline-flex items-center gap-2 font-mono text-[10.5px] tracking-[0.16em] text-success uppercase">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping-soft rounded-full bg-success/70" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
                    </span>
                    Open to opportunities
                  </span>
                </div>
              </motion.div>
            </motion.nav>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Navigation bar */}
      <div className="shell-wide relative flex h-[72px] items-center justify-between gap-4 lg:h-[86px]">
        <a
          href="#home"
          aria-label="Methul Jayasinghe — back to top"
          className="focus-ring relative -ml-1 flex shrink-0 items-center rounded-xl"
        >
          <Image
            src="/brand/logo.png"
            alt="Methul Jayasinghe — MR Creations monogram"
            width={539}
            height={389}
            priority
            sizes="84px"
            className="h-[46px] w-auto drop-shadow-[0_0_20px_rgba(56,189,248,0.22)] sm:h-[50px] lg:h-[54px]"
          />
        </a>

        <nav
          aria-label="Primary"
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 lg:flex"
        >
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={clsx(
                  "focus-ring group relative py-2 text-[13px] font-medium tracking-[0.01em] transition-colors duration-300",
                  isActive ? "text-white" : "text-muted hover:text-white",
                )}
              >
                <span className="relative z-10">{item.label}</span>
                <span
                  aria-hidden="true"
                  className={clsx(
                    "absolute -bottom-0.5 left-0 h-[2px] rounded-full bg-sky shadow-[0_0_10px_rgba(56,189,248,0.9)] transition-all duration-300",
                    isActive ? "w-full opacity-100" : "w-0 opacity-0 group-hover:w-full group-hover:opacity-40",
                  )}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href="#contact"
            className="group hidden h-11 items-center gap-2 rounded-full bg-accent px-6 text-[11.5px] font-semibold tracking-[0.14em] text-white uppercase shadow-[0_14px_36px_-14px_rgba(37,99,235,0.95)] transition duration-300 hover:bg-[#2f6ff0] hover:shadow-[0_18px_44px_-14px_rgba(37,99,235,1)] lg:inline-flex"
          >
            Let&apos;s Connect
            <ArrowUpRight
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="focus-ring relative flex h-11 w-11 items-center justify-center rounded-[12px] border border-line/80 bg-[#0B1220]/60 text-ink backdrop-blur-md transition-colors hover:border-sky/50 lg:hidden"
          >
            <span aria-hidden="true" className="relative block h-4 w-5">
              <motion.span
                className="absolute top-[3px] left-0 block h-[1.6px] w-5 rounded-full bg-current"
                animate={menuOpen ? { y: 4.2, rotate: 45 } : { y: 0, rotate: 0 }}
                transition={reduceMotion ? { duration: 0 } : { duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.span
                className="absolute bottom-[3px] left-0 block h-[1.6px] w-5 rounded-full bg-current"
                animate={menuOpen ? { y: -4.2, rotate: -45 } : { y: 0, rotate: 0 }}
                transition={reduceMotion ? { duration: 0 } : { duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
