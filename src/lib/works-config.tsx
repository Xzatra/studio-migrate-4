import type { ReactNode } from "react";

/*
 * Shared configuration for the /works listing + /works/$slug detail pages.
 * Real KDM Growth projects — Khuram Shahzad's actual client work.
 * Cards 4–6 use neutral typographic covers until real screenshots are added.
 */

export type WorkCategory =
  "CRM & Automation" | "Funnels & Websites" | "Ads & Lead Gen" | "Training";

export type WorkProject = {
  slug: string;
  name: string;
  /** Short subtitle shown on cards / used for the cover label on typographic covers. */
  subtitle: string;
  image: string;
  alt: string;
  category: WorkCategory;
  description: string;
  // Detail-page content
  client: string;
  year: string;
  industry: string;
  scope: string;
  services: string[];
  challenge: string;
  work: string;
  outcome: string;
  highlights: { title: string; body: string }[];
  fullImage: string;
  detailImage: string;
  /** Qualitative observations only — no fabricated numerical metrics. */
  results: { label: string; value: string }[];
  /** Project duration as published on kdmgrowth.com. */
  timeline?: string;
  /** Public live site, when published by KDM Growth. */
  liveUrl?: string;
  /** Real ad-platform result screenshots from the KDM Growth case study. */
  adsResults?: { src: string; alt: string }[];
  /** Verbatim client review published on kdmgrowth.com. */
  testimonial?: { quote: string[]; name: string; avatar: string };
  /** Real before/after full-page website screenshots from the KDM Growth case study. */
  beforeAfter?: { before: string; after: string };
};

// Filter tabs on /works — presentation filters, not fake interactions.
export const worksFilterTabs: ("All" | WorkCategory)[] = [
  "All",
  "CRM & Automation",
  "Funnels & Websites",
  "Ads & Lead Gen",
  "Training",
];

// Category strip labels (kept for the homepage Featured Projects strip).
export const worksCategories = [
  { label: "CRM & Automation", icon: "Workflow" },
  { label: "Funnels & Websites", icon: "Monitor" },
  { label: "Ads & Lead Gen", icon: "Target" },
  { label: "Training", icon: "GraduationCap" },
];

// Neutral typographic cover for projects without a real screenshot yet.
// Rendered as a data-URI SVG so the card still shows a clean cover.
function typographicCover(label: string, sub: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
    <rect width="800" height="800" fill="#09090B"/>
    <g fill="#27272A">
      <circle cx="400" cy="400" r="220" />
    </g>
    <text x="400" y="392" text-anchor="middle" font-family="Inter, sans-serif" font-size="40" font-weight="600" fill="#FFFFFF" letter-spacing="-1">${label}</text>
    <text x="400" y="430" text-anchor="middle" font-family="Inter, sans-serif" font-size="18" font-weight="400" fill="#A1A1AA">${sub}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// Shared supporting images (reused across detail pages).
const SUPPORT_HALF = "https://framerusercontent.com/images/WxKTgKfcnediuf8YNEHRuBuFY.png";
const SUPPORT_FULL = "https://framerusercontent.com/images/BRDOxqN8qK0pxwtQYv0o2emPDoc.png";
const SUPPORT_SQUARE = "https://framerusercontent.com/images/qNBOdqYBak7ceVHLGpSbzz3mAU.png";

export const worksProjects: WorkProject[] = [
  {
    slug: "mfa-underwriting",
    name: "MFA Underwriting",
    subtitle: "GoHighLevel migration",
    image: "https://framerusercontent.com/images/gndTsdzIVdEAfbNrUWjADjDXuuk.jpg",
    alt: "MFA Underwriting website migrated into a connected GoHighLevel system",
    category: "CRM & Automation",
    description:
      "A fragmented WordPress and WooCommerce site and lead process migrated into a connected GoHighLevel system with CRM, workflows, products and Stripe.",
    client: "MFA Underwriting",
    year: "2025",
    industry: "Multifamily underwriting tool",
    scope: "Web design, automation and CRM setup — WooCommerce-to-GoHighLevel migration",
    services: ["Website", "CRM", "Workflows", "Payments"],
    challenge:
      "MFA Underwriting had a strong product, but the website lacked clear structure, so investors struggled to understand the offering and navigate key information. There was no defined user journey, lead capture was missing or inefficient, and no backend system managed or followed up with enquiries.",
    work: "I migrated the website and product flow into GoHighLevel and connected the CRM, workflows and payment integration so enquiries, products and follow-up live in one place.",
    outcome:
      "Investor enquiries became more organized and easier to manage, automated follow-ups reduced manual workload and improved response time, and the clearer structure helped visitors understand the offering and engage more meaningfully.",
    highlights: [
      {
        title: "Migration approach",
        body: "The existing WooCommerce product flow was moved into GoHighLevel with connected products and Stripe, so purchases flow straight into the CRM without a second manual step.",
      },
      {
        title: "Connected CRM",
        body: "Contacts, opportunities and follow-up now sit inside one CRM, which gives the team a single view of where each investor enquiry is and what happens next.",
      },
      {
        title: "Workflow follow-up",
        body: "Automated workflows handle the routine next steps after an enquiry, so the team spends less time chasing status and more time on the actual conversation.",
      },
    ],
    fullImage: SUPPORT_FULL,
    detailImage: SUPPORT_SQUARE,
    timeline: "8 weeks",
    liveUrl: "https://mfaunderwriting.com/",
    beforeAfter: {
      before:
        "https://vibe.filesafe.space/1795791264450580097/assets/3711966b-4663-4fb2-80a4-56b3708bf1d8.jpg",
      after:
        "https://vibe.filesafe.space/1795791264450580097/assets/670f137f-da88-45ac-9113-f5e1921ebd14.jpg",
    },
    testimonial: {
      name: "Craig Drummond",
      avatar:
        "https://vibe.filesafe.space/1795791264450580097/assets/3bac337b-c563-4542-bead-7ba3f5d83020.png",
      quote: [
        "I had a great experience working with Khuram and the team at KDM Growth.",
        "They migrated my entire platform from WordPress to High Level, including the website, CRM, workflows, products, and Stripe integration. It was a complex project with a lot of moving parts, and as expected, we ran into a few surprises along the way.",
        "What stood out was their patience and flexibility. As the scope evolved, they stayed solution-focused and never rushed the process. Even when the timeline extended, there was zero pressure to wrap things up early. They made it clear they were committed until everything was complete and I was fully satisfied.",
        "That level of ownership is hard to find.",
        "Highly recommend KDM Growth for anyone tackling a complex build or migration.",
      ],
    },
    results: [
      { label: "System", value: "One connected CRM" },
      { label: "Payments", value: "Stripe integrated" },
      { label: "Follow-up", value: "Automated next steps" },
    ],
  },
  {
    slug: "lakeshore-rv-park",
    name: "Lakeshore RV Park",
    subtitle: "Website, funnels and acquisition",
    image: "https://framerusercontent.com/images/MnSNCnBiB0TrnLj3V0MNXzRq2s.jpg",
    alt: "Lakeshore RV Park mobile website, funnels and local search campaign",
    category: "Funnels & Websites",
    description:
      "A conversion-focused mobile website, funnels, Google Ads and local SEO built to turn an informational RV park site into a clear path to booking.",
    client: "Lakeshore RV Park",
    year: "2025",
    industry: "RV park and travel accommodation",
    scope: "Web design, funnels, Google Ads, SEO and automation",
    services: ["Website", "Funnels", "Google Ads", "Local SEO"],
    challenge:
      "The park had a basic, informational website with no clear conversion path, no structured funnel and marketing that was not fully optimized — leading to missed bookings and inefficient ad spend.",
    work: "The whole system was redesigned conversion-first: a mobile-optimized website with dedicated funnels from discovery to booking, Google Ads restructured with better keyword and location targeting, and SEO improvements for local visibility.",
    outcome:
      "Guests navigate easily and take action without confusion. Marketing performance improved with better traffic quality and less wasted spend, giving the park a structured system for consistent bookings.",
    highlights: [
      {
        title: "Mobile-first site",
        body: "The new site was designed for the way guests actually find an RV park — on a phone, looking for availability, sites and amenities.",
      },
      {
        title: "Funnels and search",
        body: "Google Ads and local SEO point the right traffic at dedicated funnels, so the park shows up where people are already searching.",
      },
      {
        title: "Follow-up structure",
        body: "Enquiries drop into a follow-up sequence so no request sits unanswered, even outside office hours.",
      },
    ],
    fullImage: SUPPORT_FULL,
    detailImage: SUPPORT_SQUARE,
    timeline: "6–8 weeks",
    liveUrl: "https://lakeshorervpark.com/",
    beforeAfter: {
      before:
        "https://vibe.filesafe.space/1795791264450580097/assets/359b1c4e-35c7-4c44-a4f6-1fdafc71aa88.jpg",
      after:
        "https://vibe.filesafe.space/1795791264450580097/assets/6fb18334-dccc-45a4-8309-9a0fb833a3d9.jpg",
    },
    adsResults: [
      {
        src: "https://vibe.filesafe.space/1795791264450580097/assets/20844f42-f7b0-4c86-a2af-5eeb2e6f1783.png",
        alt: "Lakeshore RV Park Google Ads performance chart",
      },
      {
        src: "https://vibe.filesafe.space/1795791264450580097/assets/a8b6659c-acf8-4c1b-9646-e8bb4891ea98.png",
        alt: "Lakeshore RV Park Google Ads campaign results",
      },
    ],
    results: [
      { label: "Discovery", value: "Clearer mobile path" },
      { label: "Traffic", value: "Targeted local search" },
      { label: "Enquiries", value: "Consistent follow-up" },
    ],
  },
  {
    slug: "in-home-trainer",
    name: "In Home Trainer",
    subtitle: "Ads, funnels and AI follow-up",
    image: "https://framerusercontent.com/images/f0dzufQ0gHJHWvW20YPPRnzln4.jpg",
    alt: "In Home Trainer Meta Ads, qualification funnel and AI agent for lead follow-up",
    category: "Ads & Lead Gen",
    description:
      "Meta Ads, a qualification funnel, an AI agent and GoHighLevel workflows built to take personal training leads from manual handling into faster structured follow-up.",
    client: "In Home Trainer",
    year: "2025",
    industry: "Health & fitness, personal training",
    scope: "Funnels, Facebook Ads, AI agent, automation and CRM setup",
    services: ["Meta Ads", "Funnels", "AI Agent", "Automation"],
    challenge:
      "In Home Trainer needed a consistent flow of qualified leads, but targeting and conversion structure were missing. Lead handling depended on manual follow-up and a call center, which raised costs and slowed response times.",
    work: "A lead-generation funnel was built to capture and qualify prospects, with Facebook and Instagram campaigns targeting adult children looking for fitness support for their parents. Workflows and an AI agent respond instantly, qualify leads and guide them to book — replacing the call center.",
    outcome:
      "A consistent, scalable lead flow with significantly lower operating costs. The AI agent improved response speed and engagement, lead quality rose with better targeting, and reliance on manual work dropped.",
    highlights: [
      {
        title: "Meta campaigns",
        body: "Ads target the right local audience and route responses into a qualification funnel that filters for fit before a call is booked.",
      },
      {
        title: "AI agent",
        body: "An AI assistant answers common questions and guides leads toward booking, so the first response is instant rather than hours later.",
      },
      {
        title: "GoHighLevel workflows",
        body: "Qualified leads drop into CRM workflows for follow-up, so the team sees the full history of each conversation in one place.",
      },
    ],
    fullImage: SUPPORT_FULL,
    detailImage: SUPPORT_SQUARE,
    timeline: "3 weeks",
    beforeAfter: {
      before:
        "https://vibe.filesafe.space/1795791264450580097/assets/f987433c-a338-430c-b0e5-f77ae9f1ab9d.jpg",
      after:
        "https://vibe.filesafe.space/1795791264450580097/assets/ab604d6d-8307-40e9-9dc0-ec8e981227e9.jpg",
    },
    adsResults: [
      {
        src: "https://vibe.filesafe.space/1795791264450580097/assets/da7f1597-a41a-41f9-be9c-d0657c67e45f.png",
        alt: "In Home Trainer ad campaign performance chart",
      },
      {
        src: "https://vibe.filesafe.space/1795791264450580097/assets/e07b1176-d79d-4da3-b587-ec813da5ab7b.png",
        alt: "In Home Trainer ad campaign lead results",
      },
    ],
    results: [
      { label: "Response", value: "Instant first reply" },
      { label: "Qualification", value: "Funnel-led filtering" },
      { label: "Handoff", value: "Structured CRM flow" },
    ],
  },
  {
    slug: "venice-podcast-studio",
    name: "Venice Podcast Studio",
    subtitle: "Booking and CRM system",
    image:
      "https://vibe.filesafe.space/1795791264450580097/assets/0c0bdde8-28e4-4de7-a7f6-ac9e6e1d724a.jpg",
    alt: "Venice Podcast Studio booking and CRM system with Google Ads and Podyx integration",
    category: "CRM & Automation",
    description:
      "A booking and CRM system for a podcast studio — Google Ads, landing pages, Podyx integration and CRM automation so each enquiry becomes a booked session.",
    client: "Venice Podcast Studio",
    year: "2025",
    industry: "Video podcast studio",
    scope: "Google Ads, landing pages, Podyx integration and CRM automation",
    services: ["Google Ads", "Landing Pages", "Podyx", "Automation"],
    challenge:
      "Paid traffic, landing pages, studio bookings and customer communication operated as separate processes. The studio needed a smoother path from first click to booked session and better visibility into repeat-booking opportunities.",
    work: "Google Search campaigns targeting Los Angeles creators feed dedicated landing pages. Podyx bookings sync to the CRM via Zapier, triggering booking intake, session prep, post-session follow-up, review requests, rebooking and inactive-client nurture.",
    outcome:
      "An organized, scalable acquisition system — paid traffic → landing page → studio booking → CRM → follow-up → rebooking — so the team focuses on the studio while the system handles the repetitive journey.",
    highlights: [
      {
        title: "Landing pages and ads",
        body: "Google Ads drive the right visitors to focused landing pages built around one clear action — booking a studio session.",
      },
      {
        title: "Podyx integration",
        body: "Podyx connects the booking detail straight into the CRM, so scheduling and follow-up stay in sync without a manual transfer.",
      },
      {
        title: "CRM automation",
        body: "Each enquiry is captured, tagged and followed up automatically, so no booking request slips through between sessions.",
      },
    ],
    fullImage: SUPPORT_FULL,
    detailImage: SUPPORT_SQUARE,
    timeline: "1 week",
    liveUrl: "https://go.venicepodcaststudio.com/creators",
    beforeAfter: {
      before:
        "https://vibe.filesafe.space/1795791264450580097/assets/8d8719f2-45a7-4fe4-98da-896fa4ad797f.png",
      after:
        "https://vibe.filesafe.space/1795791264450580097/assets/17d463cd-1ab9-46cd-a945-849ae3569334.png",
    },
    results: [
      { label: "Enquiries", value: "Single CRM record" },
      { label: "Booking", value: "Podyx connected" },
      { label: "Follow-up", value: "Automated" },
    ],
  },
  {
    slug: "amz-gutters",
    name: "AMZ Gutters",
    subtitle: "Local lead journey",
    image:
      "https://vibe.filesafe.space/1795791264450580097/assets/b5e09490-db2e-4d6d-8759-7a1dc8c410b3.jpg",
    alt: "AMZ Gutters local lead journey with website, local SEO, CRM automation and quote follow-up",
    category: "Ads & Lead Gen",
    description:
      "A local lead journey for a home-services company — website, local SEO, CRM automation and quote follow-up so every enquiry gets a timely response.",
    client: "AMZ Gutters",
    year: "2025",
    industry: "Gutter and home services",
    scope: "Website, local SEO, CRM automation and quote follow-up",
    services: ["Website", "Local SEO", "CRM", "Automation"],
    challenge:
      "AMZ Gutters needed more than a website: enquiries, estimates, quotes, follow-up, job scheduling and customer communication all had to work together, or leads would slip through manual follow-up.",
    work: "The website was structured around core services — installation, cleaning, repairs, gutter guards and downspouts — with estimate forms throughout and local SEO for the Connecticut service area. Behind it, the CRM mirrors the real sales and service process.",
    outcome:
      "One connected system for capturing qualified enquiries, consistent follow-up, clearer opportunity tracking, estimate-to-job progression, post-job review requests and re-engaging past leads.",
    highlights: [
      {
        title: "Website and local SEO",
        body: "The site is built around the services people actually search for locally, with SEO tuned so the company shows up for the right nearby queries.",
      },
      {
        title: "CRM capture",
        body: "Every form and call enquiry lands in the CRM as a contact, so nothing is lost between channels.",
      },
      {
        title: "Quote follow-up",
        body: "Automated follow-up keeps quote requests moving, so a lead that comes in after hours still gets a timely response.",
      },
    ],
    fullImage: SUPPORT_FULL,
    detailImage: SUPPORT_SQUARE,
    timeline: "4 weeks",
    liveUrl: "https://amzgutters.com/",
    beforeAfter: {
      before:
        "https://vibe.filesafe.space/1795791264450580097/assets/1710b240-ebd3-4457-b84e-bcedb9568413.png",
      after:
        "https://vibe.filesafe.space/1795791264450580097/assets/c89d90bf-bc9d-4dbc-9626-3e645d8f17bd.png",
    },
    results: [
      { label: "Capture", value: "Every lead recorded" },
      { label: "Local reach", value: "SEO-tuned site" },
      { label: "Quotes", value: "Timely follow-up" },
    ],
  },
  {
    slug: "ghl-growth-success-academy",
    name: "GHL Growth Success Academy",
    subtitle: "Training and client readiness",
    image: typographicCover("GHL Growth Success Academy", "Training"),
    alt: "GHL Growth Success Academy live training, assignments, templates and community",
    category: "Training",
    description:
      "A hands-on training program for turning platform skills into client-ready work — live classes, assignments, templates and community.",
    client: "Own Venture",
    year: "2025",
    industry: "Education and training",
    scope: "Live training, assignments, templates and community",
    services: ["Training", "Assignments", "Templates", "Community"],
    challenge:
      "Learners pick up individual features but struggle to turn them into a full system a real client will accept and use.",
    work: "I run live classes that build a real client-style system week by week, with assignments, templates and community feedback along the way.",
    outcome:
      "Learners leave with a working system and a repeatable process — not just feature knowledge, but the path from first build to client handover.",
    highlights: [
      {
        title: "Live, build-along classes",
        body: "Each week walks through part of a real client-style system, so learners build understanding by doing rather than memorising features.",
      },
      {
        title: "Assignments and feedback",
        body: "Weekly assignments are based on realistic client scenarios, with notes on what to tighten before moving on.",
      },
      {
        title: "Templates and community",
        body: "Reusable templates and a community give learners something to start from and people to ask when a build gets stuck.",
      },
    ],
    fullImage: SUPPORT_FULL,
    detailImage: SUPPORT_SQUARE,
    results: [
      { label: "Outcome", value: "Client-ready systems" },
      { label: "Format", value: "Live weekly classes" },
      { label: "Support", value: "Templates & community" },
    ],
  },
];

export const worksSupportHalfImage = SUPPORT_HALF;

export function WorksCategoryIcon({ name }: { name: string }): ReactNode {
  const common = {
    width: 12,
    height: 12,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  switch (name) {
    case "Workflow":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
          <path d="M10 6.5h7a3 3 0 0 1 3 3V14" />
        </svg>
      );
    case "Monitor":
      return (
        <svg {...common}>
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <path d="M8 21h8" />
          <path d="M12 17v4" />
        </svg>
      );
    case "Target":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      );
    case "GraduationCap":
      return (
        <svg {...common}>
          <path d="M22 9 12 4 2 9l10 5 10-5Z" />
          <path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5" />
        </svg>
      );
    case "Sparkles":
      return (
        <svg {...common}>
          <path d="M9.94 14.34 12 21l2.06-6.66L21 12l-6.94-2.06L12 3l-2.06 6.94L3 12z" />
        </svg>
      );
    case "MonitorSmartphone":
      return (
        <svg {...common}>
          <path d="M18 8V5a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h7" />
          <path d="M11 18H3" />
          <path d="m15 18 2 2 4-4" />
          <rect x="15" y="14" width="7" height="8" rx="1" />
        </svg>
      );
    case "Layers":
      return (
        <svg {...common}>
          <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
          <path d="m2 12 8.58 3.91a2 2 0 0 0 1.66 0L21 12" />
          <path d="m2 17 8.58 3.91a2 2 0 0 0 1.66 0L21 17" />
        </svg>
      );
    case "Compass":
      return (
        <svg {...common}>
          <path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" />
          <circle cx="12" cy="12" r="10" />
        </svg>
      );
    default:
      return null;
  }
}
