import Image from "next/image";
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { navItems, siteConfig } from "@/data/site";

const socials = [
  { label: "GitHub", href: siteConfig.github, external: true, Icon: FaGithub },
  { label: "LinkedIn", href: siteConfig.linkedin, external: true, Icon: FaLinkedinIn },
  { label: "Email", href: `mailto:${siteConfig.email}`, external: false, Icon: Mail },
  ...(siteConfig.whatsapp
    ? [{ label: "WhatsApp", href: siteConfig.whatsapp, external: true, Icon: FaWhatsapp }]
    : []),
];

export default function Footer() {
  return (
    <footer className="relative z-10 overflow-hidden border-t border-line/60 bg-[#060B15]/72">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-accent/16 blur-[110px]"
      />

      <div className="shell relative pt-16 pb-24 sm:pt-20 sm:pb-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-5">
            <a href="#home" aria-label="Methul Jayasinghe — back to top" className="focus-ring inline-flex rounded-xl">
              <Image
                src="/brand/logo.png"
                alt="Methul Jayasinghe monogram"
                width={539}
                height={389}
                sizes="96px"
                className="h-[54px] w-auto drop-shadow-[0_0_22px_rgba(56,189,248,0.2)]"
              />
            </a>
            <p className="mt-5 font-display text-[1.55rem] leading-[1.15] font-semibold tracking-[-0.035em] text-ink sm:text-[1.75rem]">
              Quietly building. <span className="text-gradient-blue">Constantly evolving.</span>
            </p>
            <p className="mt-4 max-w-[40ch] text-[14px] leading-[1.8] text-muted">
              Software engineer and Electrical Engineering undergraduate, turning ideas into things that work.
            </p>
          </div>

          {/* Explore */}
          <nav aria-label="Footer" className="lg:col-span-3 lg:col-start-7">
            <h2 className="font-mono text-[10px] tracking-[0.2em] text-sky uppercase">Explore</h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="group inline-flex items-center gap-1.5 text-[14.5px] text-muted transition-colors hover:text-white"
                  >
                    <span
                      aria-hidden="true"
                      className="h-px w-0 bg-sky transition-all duration-300 group-hover:w-3"
                    />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Connect */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-[10px] tracking-[0.2em] text-sky uppercase">Elsewhere</h2>
            <ul className="mt-5 space-y-3">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    {...(social.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group inline-flex items-center gap-2.5 text-[14.5px] text-muted transition-colors hover:text-white"
                  >
                    <social.Icon aria-hidden="true" className="h-4 w-4 text-dim transition-colors group-hover:text-sky" />
                    {social.label}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 text-dim/60 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky"
                    />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 font-mono text-[10.5px] tracking-[0.06em] text-dim">{siteConfig.email}</p>
          </div>
        </div>

        {/* Wordmark */}
        <div aria-hidden="true" className="relative mt-16 overflow-hidden sm:mt-20">
          <p className="text-gradient-wordmark pointer-events-none font-display text-[clamp(1.8rem,9vw,7.25rem)] leading-[0.85] font-semibold tracking-[-0.065em] whitespace-nowrap uppercase select-none">
            Methul Jayasinghe
          </p>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col-reverse items-start justify-between gap-5 border-t border-line/60 pt-6 sm:flex-row sm:items-center">
          <p className="text-[12.5px] leading-relaxed text-dim">{siteConfig.copyright}</p>
          <a
            href="#home"
            className="group inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-muted uppercase transition-colors hover:text-white"
          >
            Back to top
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line/80 bg-white/[0.025] transition-all duration-300 group-hover:border-sky/60 group-hover:bg-accent group-hover:text-white">
              <ArrowUp aria-hidden="true" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
