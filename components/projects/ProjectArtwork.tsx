import type { ArtVariant } from "@/data/projects";

/**
 * Original cover artwork for projects that do not have product screenshots yet.
 * These are intentionally abstract identity pieces (not simulated screenshots),
 * built from the site's midnight / electric-blue palette.
 */

function sparkle(cx: number, cy: number, r: number) {
  const k = r * 0.13;
  return [
    `M ${cx} ${cy - r}`,
    `C ${cx + k} ${cy - k} ${cx + k} ${cy - k} ${cx + r} ${cy}`,
    `C ${cx + k} ${cy + k} ${cx + k} ${cy + k} ${cx} ${cy + r}`,
    `C ${cx - k} ${cy + k} ${cx - k} ${cy + k} ${cx - r} ${cy}`,
    `C ${cx - k} ${cy - k} ${cx - k} ${cy - k} ${cx} ${cy - r} Z`,
  ].join(" ");
}

const GRID_X = [100, 200, 300, 400, 500, 600, 700];
const GRID_Y = [100, 200, 300, 400];

function Grid() {
  return (
    <g stroke="#60a5fa" strokeOpacity="0.07" strokeWidth="1">
      {GRID_X.map((x) => (
        <line key={`x-${x}`} x1={x} y1="0" x2={x} y2="500" />
      ))}
      {GRID_Y.map((y) => (
        <line key={`y-${y}`} x1="0" y1={y} x2="800" y2={y} />
      ))}
    </g>
  );
}

function CornerTicks({ color = "#7dd3fc" }: { color?: string }) {
  return (
    <g stroke={color} strokeOpacity="0.55" strokeWidth="1.4" fill="none">
      <path d="M 28 46 V 28 H 46" />
      <path d="M 754 28 H 772 V 46" />
      <path d="M 28 454 V 472 H 46" />
      <path d="M 754 472 H 772 V 454" />
    </g>
  );
}

function LumenNotesArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Lumen Notes cover artwork - a glowing note document"
      className={className}
    >
      <defs>
        <linearGradient id="ln-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0c1c3a" />
          <stop offset="0.55" stopColor="#0a1730" />
          <stop offset="1" stopColor="#070f1e" />
        </linearGradient>
        <radialGradient id="ln-glow" cx="0.68" cy="0.42" r="0.55">
          <stop offset="0" stopColor="#38bdf8" stopOpacity="0.42" />
          <stop offset="0.45" stopColor="#2563eb" stopOpacity="0.2" />
          <stop offset="1" stopColor="#2563eb" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ln-note" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f8fafc" />
          <stop offset="0.45" stopColor="#93c5fd" />
          <stop offset="1" stopColor="#2563eb" />
        </linearGradient>
        <filter id="ln-blur" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="24" />
        </filter>
      </defs>

      <rect width="800" height="500" fill="url(#ln-bg)" />
      <rect width="800" height="500" fill="url(#ln-glow)" />
      <Grid />

      {/* Orbit rings */}
      <g transform="translate(545 210) rotate(-18)" fill="none">
        <ellipse rx="230" ry="82" stroke="#38bdf8" strokeOpacity="0.2" strokeDasharray="3 9" />
        <ellipse rx="176" ry="58" stroke="#60a5fa" strokeOpacity="0.3" />
        <circle cx="-176" cy="0" r="4.5" fill="#7dd3fc" />
        <circle cx="176" cy="0" r="3" fill="#bfdbfe" />
      </g>

      {/* Note icon */}
      <circle cx="545" cy="210" r="96" fill="#38bdf8" opacity="0.45" filter="url(#ln-blur)" />
      <g transform="translate(545 210)">
        <path d="M-62 -82 H34 L72 -44 V82 H-62 Z" fill="url(#ln-note)" fillOpacity="0.12" stroke="#93c5fd" strokeWidth="2.2" />
        <path d="M34 -82 V-44 H72" fill="none" stroke="#bfdbfe" strokeWidth="2.2" />
        <line x1="-38" y1="-28" x2="22" y2="-28" stroke="#dbeafe" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="-38" y1="-2" x2="44" y2="-2" stroke="#93c5fd" strokeWidth="2.2" strokeLinecap="round" opacity="0.9" />
        <line x1="-38" y1="24" x2="44" y2="24" stroke="#60a5fa" strokeWidth="2.2" strokeLinecap="round" opacity="0.8" />
        <line x1="-38" y1="50" x2="10" y2="50" stroke="#60a5fa" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
        <path d="M42 38 L50 56 L58 38 L50 42 Z" fill="#7dd3fc" opacity="0.9" />
        <line x1="50" y1="56" x2="50" y2="66" stroke="#bfdbfe" strokeWidth="1.8" strokeLinecap="round" />
      </g>

      <g fill="#bfdbfe">
        <path d={sparkle(720, 92, 18)} opacity="0.75" />
        <path d={sparkle(390, 330, 13)} opacity="0.6" />
        <circle cx="744" cy="330" r="2.4" opacity="0.7" />
        <circle cx="360" cy="110" r="2" opacity="0.6" />
      </g>

      <text x="56" y="66" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="11.5" letterSpacing="3.2" fill="#7dd3fc">
        PRODUCTIVITY NOTE APP
      </text>
      <line x1="56" y1="86" x2="112" y2="86" stroke="#38bdf8" strokeWidth="1.6" />
      <text x="742" y="66" textAnchor="end" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="11.5" letterSpacing="3" fill="#8996aa">
        PROJECT / 02
      </text>
      <text
        x="50"
        y="404"
        fontFamily="var(--font-space-grotesk), sans-serif"
        fontSize="86"
        fontWeight="600"
        letterSpacing="-4"
        fill="#f1f5f9"
      >
        Lumen Notes
      </text>
      <text x="56" y="446" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="11.5" letterSpacing="2.8" fill="#aab7ca">
        NOTES • ORGANIZE • FOCUS
      </text>
      <CornerTicks />
    </svg>
  );
}

function EduLearnArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="EduLearn cover artwork — stacked isometric learning layers with connected knowledge nodes"
      className={className}
    >
      <defs>
        <linearGradient id="el-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0b1b36" />
          <stop offset="0.55" stopColor="#0a152b" />
          <stop offset="1" stopColor="#070f1e" />
        </linearGradient>
        <radialGradient id="el-glow" cx="0.72" cy="0.42" r="0.58">
          <stop offset="0" stopColor="#2563eb" stopOpacity="0.42" />
          <stop offset="0.5" stopColor="#38bdf8" stopOpacity="0.14" />
          <stop offset="1" stopColor="#2563eb" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="el-card" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7dd3fc" stopOpacity="0.22" />
          <stop offset="1" stopColor="#2563eb" stopOpacity="0.08" />
        </linearGradient>
        <linearGradient id="el-line" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#bae6fd" />
          <stop offset="1" stopColor="#38bdf8" />
        </linearGradient>
        <filter id="el-blur" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="26" />
        </filter>
      </defs>

      <rect width="800" height="500" fill="url(#el-bg)" />
      <rect width="800" height="500" fill="url(#el-glow)" />
      <Grid />

      {/* Knowledge constellation */}
      <g stroke="#60a5fa" strokeOpacity="0.4" strokeWidth="1.2" fill="none">
        <path d="M 512 112 L 590 78 L 668 108 L 726 72" />
        <path d="M 512 112 L 556 64 L 590 78" strokeOpacity="0.25" />
        <path d="M 590 78 L 614 128 L 668 108" strokeOpacity="0.25" />
      </g>
      <g fill="#0b1730" stroke="#7dd3fc" strokeWidth="2">
        <circle cx="512" cy="112" r="6" />
        <circle cx="590" cy="78" r="5" />
        <circle cx="668" cy="108" r="6" />
        <circle cx="726" cy="72" r="4.5" />
        <circle cx="614" cy="128" r="4" />
      </g>
      <circle cx="590" cy="78" r="18" fill="#38bdf8" opacity="0.35" filter="url(#el-blur)" />

      {/* Isometric learning layers */}
      <g>
        <ellipse cx="612" cy="322" rx="170" ry="54" fill="#2563eb" opacity="0.34" filter="url(#el-blur)" />

        {/* Bottom layer */}
        <g transform="translate(478 286)">
          <path d="M 0 52 L 138 0 L 276 52 L 138 104 Z" fill="rgba(37,99,235,0.10)" stroke="#3b82f6" strokeOpacity="0.55" strokeWidth="1.5" />
        </g>
        {/* Middle layer */}
        <g transform="translate(496 244)">
          <path d="M 0 52 L 138 0 L 276 52 L 138 104 Z" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" strokeOpacity="0.7" strokeWidth="1.5" />
          <path d="M 38 52 L 138 14 L 238 52" fill="none" stroke="#7dd3fc" strokeOpacity="0.5" strokeWidth="1.4" />
        </g>
        {/* Top layer */}
        <g transform="translate(514 200)">
          <path d="M 0 52 L 138 0 L 276 52 L 138 104 Z" fill="url(#el-card)" stroke="#7dd3fc" strokeWidth="1.8" />
          {/* bars on the top face, following the isometric axes */}
          <path d="M 56 50 L 132 21" stroke="url(#el-line)" strokeWidth="4" strokeLinecap="round" />
          <path d="M 76 62 L 184 21" stroke="#bae6fd" strokeOpacity="0.55" strokeWidth="4" strokeLinecap="round" />
          <path d="M 120 74 L 176 53" stroke="#60a5fa" strokeOpacity="0.6" strokeWidth="4" strokeLinecap="round" />
          <circle cx="222" cy="60" r="7" fill="#0b1730" stroke="#7dd3fc" strokeWidth="2" />
          <path d="M 218.5 60 L 221 62.5 L 226 57.5" fill="none" stroke="#bae6fd" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>

      {/* Editorial type */}
      <text x="56" y="66" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="11.5" letterSpacing="3.2" fill="#7dd3fc">
        LEARNING MANAGEMENT SYSTEM
      </text>
      <line x1="56" y1="86" x2="112" y2="86" stroke="#38bdf8" strokeWidth="1.6" />
      <text x="742" y="66" textAnchor="end" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="11.5" letterSpacing="3" fill="#8996aa">
        PROJECT / 03
      </text>
      <text
        x="50"
        y="404"
        fontFamily="var(--font-space-grotesk), sans-serif"
        fontSize="86"
        fontWeight="600"
        letterSpacing="-4"
        fill="#f1f5f9"
      >
        EduLearn
      </text>
      <text x="56" y="446" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="11.5" letterSpacing="2.8" fill="#aab7ca">
        COURSES · STUDENTS · PROGRESS
      </text>
      <CornerTicks />
    </svg>
  );
}

function CarRentalArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Car Rental cover artwork — a plotted route with waypoints and sweeping speed arcs"
      className={className}
    >
      <defs>
        <linearGradient id="cr-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0b1c38" />
          <stop offset="0.55" stopColor="#091428" />
          <stop offset="1" stopColor="#060e1b" />
        </linearGradient>
        <radialGradient id="cr-glow" cx="0.72" cy="0.42" r="0.58">
          <stop offset="0" stopColor="#2563eb" stopOpacity="0.46" />
          <stop offset="0.5" stopColor="#38bdf8" stopOpacity="0.16" />
          <stop offset="1" stopColor="#2563eb" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cr-route" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#2563eb" />
          <stop offset="0.55" stopColor="#38bdf8" />
          <stop offset="1" stopColor="#e0f2fe" />
        </linearGradient>
        <filter id="cr-blur" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
      </defs>

      <rect width="800" height="500" fill="url(#cr-bg)" />
      <rect width="800" height="500" fill="url(#cr-glow)" />
      <Grid />

      {/* Speed arcs */}
      <g fill="none" strokeLinecap="round" transform="translate(604 226)">
        <circle r="72" stroke="#38bdf8" strokeOpacity="0.35" strokeWidth="1.6" strokeDasharray="150 700" transform="rotate(-64)" />
        <circle r="116" stroke="#60a5fa" strokeOpacity="0.32" strokeWidth="1.6" strokeDasharray="230 900" transform="rotate(-24)" />
        <circle r="158" stroke="#38bdf8" strokeOpacity="0.2" strokeWidth="1.4" strokeDasharray="4 12" />
        <circle r="204" stroke="#60a5fa" strokeOpacity="0.16" strokeWidth="1.4" strokeDasharray="300 1300" transform="rotate(138)" />
        <circle r="56" stroke="#7dd3fc" strokeOpacity="0.4" strokeWidth="1.4" strokeDasharray="86 500" transform="rotate(-110)" />
      </g>
      <circle cx="686" cy="146" r="34" fill="#38bdf8" opacity="0.4" filter="url(#cr-blur)" />

      {/* Route */}
      <path
        d="M 524 404 C 536 344 574 330 604 296 C 634 262 668 206 706 152"
        fill="none"
        stroke="#38bdf8"
        strokeOpacity="0.28"
        strokeWidth="10"
        strokeLinecap="round"
        filter="url(#cr-blur)"
      />
      <path
        d="M 524 404 C 536 344 574 330 604 296 C 634 262 668 206 706 152"
        fill="none"
        stroke="url(#cr-route)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M 500 446 C 520 366 560 338 592 306 C 626 272 656 226 680 190"
        fill="none"
        stroke="#60a5fa"
        strokeOpacity="0.35"
        strokeWidth="1.4"
        strokeDasharray="3 8"
        strokeLinecap="round"
      />

      {/* Waypoints */}
      <g>
        <circle cx="524" cy="404" r="12" fill="#081326" stroke="#7dd3fc" strokeWidth="2" />
        <circle cx="524" cy="404" r="4" fill="#e0f2fe" />
        <circle cx="604" cy="296" r="8" fill="#081326" stroke="#60a5fa" strokeWidth="1.8" />
        <circle cx="604" cy="296" r="2.8" fill="#bae6fd" />
        <circle cx="706" cy="152" r="14" fill="#0b1730" stroke="#e0f2fe" strokeWidth="2" />
        <circle cx="706" cy="152" r="5" fill="#e0f2fe" />
        {/* heading tick at destination */}
        <path d="M 706 122 L 706 132" stroke="#e0f2fe" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Small travel dots along the route */}
      <g fill="#bae6fd">
        <circle cx="548" cy="358" r="2.6" opacity="0.85" />
        <circle cx="590" cy="314" r="2.2" opacity="0.8" />
        <circle cx="636" cy="250" r="2.4" opacity="0.8" />
        <circle cx="670" cy="204" r="2" opacity="0.7" />
      </g>

      {/* Editorial type */}
      <text x="56" y="66" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="11.5" letterSpacing="3.2" fill="#7dd3fc">
        VEHICLE RENTAL APPLICATION
      </text>
      <line x1="56" y1="86" x2="112" y2="86" stroke="#38bdf8" strokeWidth="1.6" />
      <text x="742" y="66" textAnchor="end" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="11.5" letterSpacing="3" fill="#8996aa">
        PROJECT / 04
      </text>
      <text
        x="50"
        y="404"
        fontFamily="var(--font-space-grotesk), sans-serif"
        fontSize="80"
        fontWeight="600"
        letterSpacing="-3.6"
        fill="#f1f5f9"
      >
        Car Rental
      </text>
      <text x="56" y="446" fontFamily="var(--font-jetbrains-mono), monospace" fontSize="11.5" letterSpacing="2.8" fill="#aab7ca">
        NEXT.JS · TYPESCRIPT · BOOKINGS
      </text>
      <CornerTicks />
    </svg>
  );
}

export default function ProjectArtwork({ variant, className }: { variant: ArtVariant; className?: string }) {
  if (variant === "lumen-notes") return <LumenNotesArt className={className} />;
  if (variant === "edulearn") return <EduLearnArt className={className} />;
  return <CarRentalArt className={className} />;
}
