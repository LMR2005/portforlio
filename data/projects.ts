/**
 * Project data — the single source of truth for the Selected Work section
 * and the case-study modal. Add a new object here and both the grid and the
 * overlay pick it up automatically; no component changes are required.
 *
 * Every field is optional-safe: liveUrl / sourceUrl are only rendered when a
 * real URL is provided, and the media gallery accepts any mix of images and
 * videos in the order listed below.
 */

export type ArtVariant = "lumen-notes" | "edulearn" | "car-rental";

export type ProjectCover =
  | { type: "image"; src: string; alt: string }
  | { type: "art"; variant: ArtVariant };

export type ProjectMedia =
  | {
      type: "image";
      src: string;
      alt: string;
      caption: string;
      width: number;
      height: number;
      /** Render the item across the full gallery width. */
      fullWidth?: boolean;
    }
  | {
      type: "video";
      src: string;
      poster: string;
      alt: string;
      caption: string;
      width: number;
      height: number;
      duration?: string;
    };

export type ProjectChallenge = {
  challenge: string;
  solution: string;
};

export type Project = {
  id: string;
  index: string;
  name: string;
  category: string;
  /** Short, card-sized description. */
  description: string;
  /** Status shown in the case-study header. */
  status: { label: string; tone: "live" | "neutral" };
  /** Labels shown on the project card. */
  tags: string[];
  /** Badges (with icons) shown in the case-study technology stack. */
  stack: string[];
  cover: ProjectCover;
  /** Address / title shown in the browser-frame preview on the project card. */
  previewLabel?: string;
  liveUrl?: string;
  sourceUrl?: string;
  overview: {
    what: string;
    problem: string;
    why: string;
    users: string;
  };
  contribution: string[];
  media: ProjectMedia[];
  challenges: ProjectChallenge[];
};

/* -------------------------------------------------------------------------- */
/*  Olive Table — media captured from the real application screen recording   */
/* -------------------------------------------------------------------------- */
const oliveTableMedia: ProjectMedia[] = [
  {
    type: "video",
    src: "/projects/olive-table/demo.mp4",
    poster: "/projects/olive-table/demo-poster.webp",
    alt: "Screen recording of the Olive Table reservation flow, from choosing a table to PayHere payment and receipt",
    caption: "Full walkthrough — booking, table selection, PayHere sandbox payment and the PDF receipt.",
    width: 1280,
    height: 666,
    duration: "1:24",
  },
  {
    type: "image",
    src: "/projects/olive-table/shot-01-booking.webp",
    alt: "Olive Table reservation landing page with the headline “Make time for something special”",
    caption: "Reservation landing page — the entry point to the booking flow.",
    width: 1600,
    height: 834,
  },
  {
    type: "image",
    src: "/projects/olive-table/shot-02-datetime.webp",
    alt: "Olive Table date, party size and preferred arrival time selection screen",
    caption: "Step 01 — pick a date, party size and preferred arrival time.",
    width: 1600,
    height: 834,
  },
  {
    type: "image",
    src: "/projects/olive-table/shot-03-floorplan.webp",
    alt: "Interactive Olive Table floor plan with table T03 selected for four guests",
    caption: "Step 02 — choose a table directly from the interactive floor plan.",
    width: 1600,
    height: 834,
  },
  {
    type: "image",
    src: "/projects/olive-table/shot-04-floorplan-group.webp",
    alt: "Olive Table floor plan showing joined tables selected for a group of eight guests",
    caption: "Larger groups — joined tables are arranged and priced automatically.",
    width: 1600,
    height: 834,
  },
  {
    type: "image",
    src: "/projects/olive-table/shot-05-payment.webp",
    alt: "Olive Table billing information and PayHere deposit payment step",
    caption: "Step 03 — billing details and the PayHere deposit checkout.",
    width: 1600,
    height: 834,
  },
  {
    type: "image",
    src: "/projects/olive-table/shot-06-receipt.webp",
    alt: "Olive Table reservation confirmation PDF receipt showing payment summary",
    caption: "Confirmation — a downloadable PDF receipt generated after the deposit is verified.",
    width: 1600,
    height: 834,
  },

];

/* -------------------------------------------------------------------------- */
/*  Projects                                                                   */
/* -------------------------------------------------------------------------- */
export const projects: Project[] = [
  {
    id: "olive-table",
    index: "01",
    name: "Olive Table",
    category: "Full-Stack Development",
    description:
      "A restaurant reservation and management platform designed to streamline customer bookings and restaurant operations.",
    status: { label: "Live on Vercel", tone: "live" },
    tags: ["Next.js", "Supabase", "TypeScript", "Payment Integration"],
    stack: ["nextjs", "react", "typescript", "tailwindcss", "supabase", "payhere", "reactpdf"],
    cover: {
      type: "image",
      src: "/projects/olive-table/cover.webp",
      alt: "Olive Table interactive floor plan with a group booking selected and deposit summary",
    },
    previewLabel: "olive-table.vercel.app",
    liveUrl: "https://olive-table-reservation-system.vercel.app",
    sourceUrl: "https://github.com/LMR2005/olive-table-reservation-system",
    overview: {
      what: "The Olive Table is a full-stack restaurant reservation and management platform. Guests check availability for a date and party size, choose specific tables from an interactive floor plan — including joined tables for larger groups — and confirm the booking with a deposit through PayHere. Behind the scenes, restaurant teams manage reservations, tables, customers and billing from role-based dashboards.",
      problem:
        "Small restaurants often run reservations through phone calls, messages and paper logs, which makes real-time availability hard to track and double bookings easy to happen. The Olive Table brings availability, seating, deposits and confirmations into one structured system.",
      why: "It was built as an end-to-end product exercise: to design and ship a real booking journey with payments, role-based access and database-driven availability — from schema design and RPC functions through to deployment.",
      users:
        "Guests booking a table online, and restaurant teams — staff, managers and administrators — who manage reservations, seating, customers and billing every day.",
    },
    contribution: [
      "Designed the Supabase schema (customers, tables, table combinations, reservations, payments, settings) and the SQL functions behind availability checks, reservation creation and payment notifications.",
      "Built the guest booking flow in Next.js: date, time and party-size selection, an interactive floor plan with separate or joined tables, and guest details.",
      "Integrated PayHere checkout with a server-side notification handler so a reservation is only confirmed after the payment is verified.",
      "Implemented staff authentication with role-based access for admins, managers and staff, plus dashboards for reservations, tables, customers and billing.",
      "Added confirmation screens and downloadable PDF receipts generated with @react-pdf/renderer.",
    ],
    media: oliveTableMedia,
    challenges: [
      {
        challenge: "Two guests trying to reserve the same table for the same slot.",
        solution:
          "Availability is resolved in the database: a get_booked_tables function returns taken tables for the selected slot, and create_reservation re-checks availability and links the reservation to its tables in one transaction.",
      },
      {
        challenge: "Trusting a browser redirect to confirm a payment.",
        solution:
          "The redirect never confirms a booking on its own. PayHere sends a server-to-server notification, and process_payhere_notification verifies the signature before moving the reservation from pending_payment to confirmed.",
      },
      {
        challenge: "Seating larger groups without manual coordination.",
        solution:
          "Approved table combinations let adjacent tables be reserved as one joined seating arrangement. The floor plan shows which tables are part of the arrangement and the deposit is calculated from the tables involved.",
      },
      {
        challenge: "Reproducible local setup and a consistent data model.",
        solution:
          "A single Supabase schema script provisions every table, RPC function and sample table layout, while a seed script creates the default admin, manager and staff accounts so the project can be brought up from scratch.",
      },
    ],
  },
  {
    id: "lumen-notes",
    index: "02",
    name: "Lumen Notes",
    category: "Productivity / Note-Taking App",
    description:
      "A clean, focused note-taking application designed to capture ideas quickly and keep knowledge organised in a calm digital workspace.",
    status: { label: "Project overview", tone: "neutral" },
    tags: ["Web App", "UI/UX", "Productivity"],
    stack: ["nextjs", "react", "typescript", "tailwindcss", "supabase"],
    cover: { type: "art", variant: "lumen-notes" },
    previewLabel: "Lumen Notes — capture ideas clearly",
    overview: {
      what: "Lumen Notes is a note-taking web application built for fast capture and clear organisation — a lightweight workspace where ideas, study notes and project thoughts can be written, structured and found again easily.",
      problem:
        "Notes often end up scattered across chats, screenshots and random documents. A focused notes app keeps writing simple while making it easy to organise and revisit what matters.",
      why: "It was built to explore a calm, productivity-first interface and to practise building a practical full-stack app around everyday workflows like creating, editing and organising notes.",
      users: "Students and builders who want a simple place to capture ideas, organise notes and keep track of what they are learning or working on.",
    },
    contribution: [
      "Designed a clean, distraction-free interface focused on fast note capture and readability.",
      "Built the note creation and organisation flow with reusable UI components.",
      "Structured the app so notes are easy to browse, edit and manage across devices.",
    ],
    media: [],
    challenges: [
      {
        challenge: "Keeping the interface minimal while still supporting useful organisation.",
        solution:
          "The layout prioritises writing space and uses simple, predictable controls for organising notes, so the product stays calm without losing functionality.",
      },
      {
        challenge: "Making notes quick to capture without friction.",
        solution:
          "The core actions were kept close to the writing experience, reducing steps between having an idea and saving it.",
      },
    ],
  },
  {
    id: "edulearn",
    index: "03",
    name: "EduLearn",
    category: "Learning Management System",
    description:
      "An online learning management platform designed to support educational content and student management.",
    status: { label: "Project overview", tone: "neutral" },
    tags: ["Web Development", "Database Management", "UI/UX"],
    stack: ["javascript", "html", "css", "database", "uiux"],
    cover: { type: "art", variant: "edulearn" },
    previewLabel: "EduLearn — Learning Management System",
    overview: {
      what: "EduLearn is an online learning management platform that organises educational content and student management in one place — courses, learning materials and student records working together.",
      problem:
        "Teachers and students often juggle separate files, messages and spreadsheets. A focused learning management system brings courses, materials and student information together in a single, approachable web application.",
      why: "It was developed to explore how educational content and student data can be structured in one web application, and to apply UX and database design to a real-world workflow.",
      users: "Educators who manage courses and learners, and students who access learning materials and keep track of their progress.",
    },
    contribution: [
      "Designed the user flows and interface for browsing courses, viewing content and managing student records.",
      "Built the front-end pages and connected them to a structured database for courses, materials and students.",
      "Applied UX and visual design principles so first-time users can find their way around without instructions.",
    ],
    media: [],
    challenges: [
      {
        challenge: "Organising different kinds of learning content consistently.",
        solution:
          "A consistent content model and page structure was defined so every course follows the same predictable layout, making new material easy to add.",
      },
      {
        challenge: "Keeping student and course data manageable.",
        solution:
          "The interface was split into clear views for each type of user, so educators and students each see only what is relevant to them.",
      },
    ],
  },
  {
    id: "car-rental",
    index: "04",
    name: "Car Rental Application",
    category: "Application Development",
    description:
      "A vehicle rental application focused on simplifying rental operations and providing a structured digital experience.",
    status: { label: "Source available on GitHub", tone: "neutral" },
    tags: ["Full-Stack Development", "Database Management", "Application Design"],
    stack: ["nextjs", "react", "typescript", "database", "uiux"],
    cover: { type: "art", variant: "car-rental" },
    previewLabel: "github.com/LMR2005/Car-rental-app",
    sourceUrl: "https://github.com/LMR2005/Car-rental-app",
    overview: {
      what: "A vehicle rental web application built with Next.js, created to help customers rent vehicles from the MR Car Rental organisation and to simplify day-to-day rental operations.",
      problem:
        "Manual rental processes — checking which vehicles are free, recording bookings and keeping customer details — are slow and easy to get wrong. A structured application keeps vehicles, bookings and customers in one place.",
      why: "It was built as a practical full-stack project to strengthen Next.js and TypeScript skills while designing a complete rental workflow from browsing to booking.",
      users: "Customers looking for a vehicle to rent, and rental staff who manage vehicles, bookings and customer records.",
    },
    contribution: [
      "Developed the application with Next.js and TypeScript, from page structure and components to data handling.",
      "Modelled vehicles, bookings and customer details in a database and connected them to the interface.",
      "Designed the rental flow to keep each step clear, from choosing a vehicle to confirming a booking.",
    ],
    media: [],
    challenges: [
      {
        challenge: "Keeping vehicle availability accurate across bookings.",
        solution:
          "Bookings are stored centrally and availability is checked against them before a rental is confirmed, so a vehicle cannot be promised twice.",
      },
      {
        challenge: "Presenting a multi-step rental flow without overwhelming users.",
        solution:
          "The process was broken into clear steps with a consistent layout and feedback at each stage, so users always know what comes next.",
      },
    ],
  },
];

export function getProjectById(id: string): Project | undefined {
  return projects.find((project) => project.id === id);
}
