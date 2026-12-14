import { useEffect } from "react";

const SITE = "https://www.baipune.org";
const DEFAULT_IMAGE = "/images/brand/logo-bg.png";

// What search results and shared links show for each page, keyed by the title
// each page passes in. A page missing here keeps the descriptions in index.html.
const PAGE_META = {
  "About Us": {
    description: "BAI Pune Centre's story: founded in 1941 within Southern Command, Pune, and serving builders and contractors for over eight decades.",
    image: "/images/heritage/jackson-hut-today.webp",
  },
  "BAI Activities": {
    description: "Seminars, summits, site visits and member programmes run by the Builders Association of India, Pune Centre.",
    image: "/images/events/event_pmcea-summit-2026-inauguration.jpg",
  },
  Committees: {
    description: "The committees of BAI Pune Centre and the members who lead them.",
    image: "/images/events/event_office-meeting-1.jpg",
  },
  Contact: {
    description: "Contact BAI Pune Centre: office address, phone numbers, email and an enquiry form.",
  },
  Events: {
    description: "Upcoming and past BAI Pune Centre events, including Builders Day 2026, seminars, awards and site visits.",
    image: "/images/events/event_builders-day-2025.jpg",
  },
  Membership: {
    description: "Join the Builders Association of India, Pune Centre: membership categories, benefits and how to apply.",
    image: "/images/events/event_new-life-members-felicitation.jpg",
  },
  "Past Presidents": {
    description: "The past presidents of BAI Pune Centre, and their years of service since 1941.",
    image: "/images/heritage/founding-members-bai.jpg",
  },
  "BAI Services": {
    description: "Services for builders and contractors from BAI Pune Centre, and how service providers can list with us.",
  },
  "Social Activities & CSR": {
    description: "BAI Pune Centre's social work: disaster relief, felicitation of workers' children and community programmes.",
    image: "/images/events/event_worker-children-felicitation-2025-1.jpg",
  },
  "Sponsors Inquiry": {
    description: "Sponsor a BAI Pune Centre event or programme and reach Pune's construction community.",
    image: "/images/events/event_maharashtra-state-meeting-2025.jpg",
  },
  "Office Bearers": {
    description: "The office bearers of BAI Pune Centre.",
    image: "/images/events/event_office-meeting-2.jpg",
  },
  "WBSC Awards": {
    description: "The Well Built Structure Competition (WBSC): categories, eligibility, judging criteria and how to enter.",
    image: "/images/events/event_nirman-ratna-award-2025.jpg",
  },
};

function setMeta(selector, attr, value) {
  const el = document.head.querySelector(selector);
  if (!el) return () => {};
  const previous = el.getAttribute(attr);
  el.setAttribute(attr, value);
  return () => el.setAttribute(attr, previous);
}

// Sets the tab title, canonical URL, description and share tags for the page; all are restored on leave.
export default function useDocumentTitle(title) {
  useEffect(() => {
    const previous = document.title;
    const full = title ? `${title} — BAI Pune Centre` : previous;
    const url = SITE + window.location.pathname;
    const meta = PAGE_META[title] || {};
    document.title = full;
    const undo = [
      setMeta('link[rel="canonical"]', "href", url),
      setMeta('meta[property="og:title"]', "content", full),
      setMeta('meta[name="twitter:title"]', "content", full),
      setMeta('meta[property="og:url"]', "content", url),
      setMeta('meta[property="og:image"]', "content", SITE + (meta.image || DEFAULT_IMAGE)),
      setMeta('meta[name="twitter:image"]', "content", SITE + (meta.image || DEFAULT_IMAGE)),
    ];
    if (meta.description) {
      undo.push(
        setMeta('meta[name="description"]', "content", meta.description),
        setMeta('meta[property="og:description"]', "content", meta.description),
      );
    }
    return () => {
      document.title = previous;
      undo.forEach((restore) => restore());
    };
  }, [title]);
}
