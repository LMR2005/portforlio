import Image from "next/image";

/**
 * Hero backdrop: blue space top blending into the mountain/landscape image
 * at the bottom. The image is anchored to the bottom so only its lower
 * (mountain) area shows; the top fades into the site's blue background.
 */

const PARTICLES = (() => {
  let seed = 0x6a09e667;
  const rand = () => {
    seed = (seed + 0x6d2b79f5) >>> 0;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return Array.from({ length: 46 }, () => ({
    x: rand() * 1440,
    y: rand() * 900,
    r: 0.6 + rand() * 1.8,
    o: 0.12 + rand() * 0.4,
  }));
})();
export default function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#020814]">
      {/* Blue base */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_46%_54%_at_73%_42%,rgba(30,88,235,0.34),rgba(15,44,138,0.14)_46%,transparent_72%),linear-gradient(180deg,#00050f_0%,#020a18_38%,#021231_100%)]" />

      {/* Mountain image anchored to the bottom */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-bg.jpeg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_72%]"
        />
      </div>

      {/* Blend the image into the blue top (hide black upper area) */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#020a18_0%,#020a18_14%,rgba(2,10,24,0.88)_28%,rgba(2,10,24,0.42)_44%,rgba(2,10,24,0.10)_60%,rgba(2,8,20,0.18)_78%,rgba(2,8,20,0.55)_100%)]" />
      {/* Side readability */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,8,20,0.62)_0%,rgba(2,8,20,0.24)_34%,rgba(2,8,20,0.08)_58%,rgba(2,8,20,0.30)_100%)]" />
      {/* Blue glow behind portrait area */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_46%_54%_at_73%_45%,rgba(30,88,235,0.2),rgba(15,44,138,0.06)_46%,transparent_72%)]" />

      {/* Scattered particles */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <g fill="#cfe8ff">
          {PARTICLES.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={p.r} opacity={p.o} />
          ))}
        </g>
        <g fill="#7dd3fc">
          <circle cx="180" cy="160" r="2.2" opacity="0.35" />
          <circle cx="420" cy="520" r="1.8" opacity="0.28" />
          <circle cx="860" cy="180" r="2" opacity="0.24" />
          <circle cx="1180" cy="620" r="2.4" opacity="0.2" />
          <circle cx="640" cy="760" r="1.8" opacity="0.18" />
        </g>

        {/* Maths / electrical / software symbols */}
        <g stroke="#7dd3fc" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none">
          <g transform="translate(118 170)" opacity="0.22"><path d="M34 0 H4 L20 18 L4 36 H34" /><path d="M8 8 H28 M8 28 H28" opacity="0.5" /></g>
          <g transform="translate(1325 170)" opacity="0.2"><path d="M2 6 H38 M12 6 V36 M28 6 V30 C28 34 30 36 34 36" /></g>
          <g transform="translate(260 640)" opacity="0.16"><path d="M18 2 C10 2 10 10 12 20 L16 44 C18 54 18 62 10 62 M6 30 H22" /></g>
          <g transform="translate(1210 640)" opacity="0.18"><path d="M0 18 C10 18 10 2 20 2 C30 2 30 34 40 34 C50 34 50 18 60 18" /><path d="M0 18 H60" opacity="0.25" /></g>
          <g transform="translate(86 420)" opacity="0.2"><path d="M0 12 H14 L18 2 L26 22 L34 2 L42 22 L50 2 L54 12 H68" /><circle cx="0" cy="12" r="2" fill="#7dd3fc" fillOpacity="0.35" stroke="none" /><circle cx="68" cy="12" r="2" fill="#7dd3fc" fillOpacity="0.35" stroke="none" /></g>
          <g transform="translate(1240 420)" opacity="0.2"><path d="M0 16 H22 M30 2 V30 M38 2 V30 M38 16 H60" /><circle cx="0" cy="16" r="2" fill="#7dd3fc" fillOpacity="0.35" stroke="none" /><circle cx="60" cy="16" r="2" fill="#7dd3fc" fillOpacity="0.35" stroke="none" /></g>
          <g transform="translate(430 120)" opacity="0.16"><path d="M0 14 H10 C10 4 20 4 20 14 C20 4 30 4 30 14 C30 4 40 4 40 14 C40 4 50 4 50 14 H60" /></g>
          <g transform="translate(1360 560)" opacity="0.16"><path d="M18 0 V18 M6 18 H30 M10 24 H26 M14 30 H22" /></g>
          <g transform="translate(180 520)" opacity="0.16"><circle cx="14" cy="14" r="12" /><path d="M14 8 V20 M8 14 H20" /></g>
          <g transform="translate(1160 120)" opacity="0.22"><path d="M18 4 L4 18 L18 32 M38 4 L52 18 L38 32 M28 2 L24 34" /></g>
          <g transform="translate(340 300)" opacity="0.16"><path d="M14 2 C8 2 8 8 8 12 C8 16 4 18 2 18 C4 18 8 20 8 24 C8 28 8 34 14 34 M30 2 C36 2 36 8 36 12 C36 16 40 18 42 18 C40 18 36 20 36 24 C36 28 36 34 30 34" /></g>
        </g>
        <g fill="#7dd3fc" fillOpacity="0.9" fontFamily="ui-monospace, monospace">
          <text x="980" y="714" fontSize="14" opacity="0.14" letterSpacing="3">01 10 01</text>
          <text x="980" y="732" fontSize="14" opacity="0.14" letterSpacing="3">10 01 10</text>
          <text x="560" y="774" fontSize="13" opacity="0.14">f(x) = y</text>
        </g>
      </svg>

      {/* Bottom fade into next section - soft blend, keeps continuity */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#080d18]/70 via-[#080d18]/10 to-transparent" />
    </div>
  );
}
