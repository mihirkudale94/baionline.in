export const SITE = "https://www.baipune.org";
export const DEFAULT_IMAGE = "/images/brand/share-default.jpg";
export const titleFor = (title) => `${title} — BAI Pune Centre`;

// What search results and shared links show for each page, keyed by the title
// each page passes in. A page missing here keeps the descriptions in index.html.
// scripts/prerender-meta.mjs reads this at build time, so crawlers that do not
// run JavaScript (WhatsApp, Facebook, LinkedIn) get the same tags.
export const PAGE_META = {
  "About Us": {
    path: "/about",
    description: "BAI Pune Centre's story: founded in 1941 within Southern Command, Pune, and serving builders and contractors for over eight decades.",
    image: "/images/heritage/jackson-hut-today.webp",
  },
  "BAI Activities": {
    path: "/activities",
    description: "Seminars, summits, site visits and member programmes run by the Builders Association of India, Pune Centre.",
    image: "/images/events/event_pmcea-summit-2026-inauguration.jpg",
  },
  Committees: {
    path: "/committees",
    description: "The committees of BAI Pune Centre and the members who lead them.",
    image: "/images/events/event_office-meeting-1.jpg",
  },
  Contact: {
    path: "/contact",
    description: "Contact BAI Pune Centre: office address, phone numbers, email and an enquiry form.",
  },
  Events: {
    path: "/events",
    description: "Upcoming and past BAI Pune Centre events, including Builders Day 2026, seminars, awards and site visits.",
    image: "/images/events/event_builders-day-2025.jpg",
  },
  Membership: {
    path: "/membership",
    description: "Join the Builders Association of India, Pune Centre: membership categories, benefits and how to apply.",
    image: "/images/events/event_new-life-members-felicitation.jpg",
  },
  "Past Presidents": {
    path: "/past-presidents",
    description: "The past presidents of BAI Pune Centre, and their years of service since 1941.",
    image: "/images/heritage/founding-members-bai.jpg",
  },
  "BAI Services": {
    path: "/services",
    description: "Services for builders and contractors from BAI Pune Centre, and how service providers can list with us.",
  },
  "Social Activities & CSR": {
    path: "/social-activities",
    description: "BAI Pune Centre's social work: disaster relief, felicitation of workers' children and community programmes.",
    image: "/images/events/event_worker-children-felicitation-2025-1.jpg",
  },
  "Sponsors Inquiry": {
    path: "/sponsors-inquiry",
    description: "Sponsor a BAI Pune Centre event or programme and reach Pune's construction community.",
    image: "/images/events/event_maharashtra-state-meeting-2025.jpg",
  },
  "Office Bearers": {
    path: "/team",
    description: "The office bearers of BAI Pune Centre.",
    image: "/images/events/event_office-meeting-2.jpg",
  },
  "WBSC Awards": {
    path: "/wbsc-awards",
    description: "The Well Built Structure Competition (WBSC): categories, eligibility, judging criteria and how to enter.",
    image: "/images/events/event_nirman-ratna-award-2025.jpg",
  },
};
