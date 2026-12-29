import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import AmbientBackground from "@/components/background/AmbientBackground";
import BackToTop from "@/components/layout/BackToTop";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { siteConfig } from "@/data/site";
import { PORTRAIT_INTRO_SCRIPT } from "@/components/hero/portrait-intro";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

const title = "Methul Jayasinghe — Software Engineer & Electrical Engineering Undergraduate";
const description = siteConfig.description;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: title,
    template: "%s · Methul Jayasinghe",
  },
  description,
  applicationName: "Methul Jayasinghe — Portfolio",
  authors: [{ name: siteConfig.name, url: siteConfig.github }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  keywords: [
    "Methul Jayasinghe",
    "Software Engineer",
    "Electrical Engineering Undergraduate",
    "Portfolio",
    "Full-Stack Developer",
    "Next.js",
    "React",
    "TypeScript",
    "Sri Lanka",
    "Olive Table",
    "StarEvents",
    "EduLearn",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Methul Jayasinghe",
    title,
    description,
    images: [
      {
        url: "/opengraph-image.jpg",
        width: 1200,
        height: 630,
        alt: "Methul Jayasinghe — Turning ideas into things that work.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#080d18",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  url: siteConfig.url,
  jobTitle: "Software Engineer & Electrical Engineering Undergraduate",
  email: `mailto:${siteConfig.email}`,
  image: `${siteConfig.url}/images/portrait.jpg`,
  description,
  sameAs: [siteConfig.github, siteConfig.linkedin],
  knowsAbout: [
    "Software Engineering",
    "Electrical Engineering",
    "Web Development",
    "Next.js",
    "React",
    "TypeScript",
    "Supabase",
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetBrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Runs before first paint: flags devices that will run the hero particle
            sculpture so the static portrait stays hidden until the particles assemble. */}
        <script dangerouslySetInnerHTML={{ __html: PORTRAIT_INTRO_SCRIPT }} />
      </head>
      <body className="relative min-h-screen bg-bg font-sans text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:inline-flex focus:h-11 focus:items-center focus:rounded-[12px] focus:bg-accent focus:px-5 focus:text-[12px] focus:font-semibold focus:tracking-[0.14em] focus:text-white focus:uppercase focus:shadow-[0_18px_45px_-12px_rgba(37,99,235,1)]"
        >
          Skip to content
        </a>

        <AmbientBackground />
        <Navbar />

        <main id="main" className="relative z-10">
          {children}
        </main>

        <Footer />
        <BackToTop />

        <script
          type="application/ld+json"
          // Structured data describing the person behind the portfolio.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
