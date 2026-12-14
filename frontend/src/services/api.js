/* Site copy shared with the backend. These JSON files are the single source:
   backend/data/content.py serves them from the API, and the get*Data helpers
   below fall back to the same files when the API is unreachable. Edit the
   JSON, never a copy here. */
import heroSlides from "../../../backend/data/site-content/hero-slides.json";
import stats from "../../../backend/data/site-content/stats.json";
import leadership from "../../../backend/data/site-content/leadership.json";
import navLinks from "../../../backend/data/site-content/nav-links.json";
import footerData from "../../../backend/data/site-content/footer-data.json";
import aboutContent from "../../../backend/data/site-content/about-content.json";
import contactData from "../../../backend/data/site-content/contact-data.json";
import announcements from "../../../backend/data/site-content/announcements.json";
import events from "../../../backend/data/site-content/events.json";
import newsTicker from "../../../backend/data/site-content/news-ticker.json";
import indianConstruction from "../../../backend/data/site-content/indian-construction.json";
import committeesData from "../../../backend/data/site-content/committees.json";
import executiveCommittee from "../../../backend/data/site-content/executive-committee.json";
import committeeGuidelines from "../../../backend/data/site-content/committee-guidelines.json";
import pastPresidentsData from "../../../backend/data/site-content/past-presidents.json";
import puneOfficeBearersData from "../../../backend/data/site-content/pune-office-bearers.json";
import platinumJubileeData from "../../../backend/data/site-content/platinum-jubilee-2015.json";
import socialActivitiesContent from "../../../backend/data/site-content/social-activities-data.json";

export {
  heroSlides,
  navLinks,
  footerData,
  puneOfficeBearersData,
  platinumJubileeData
};

export const API_BASE = (import.meta.env && import.meta.env.VITE_API_BASE_URL) || (
  typeof window !== "undefined" && /^(localhost|127\.0\.0\.1)$/.test(window.location.hostname)
    ? "http://localhost:8000/api"
    : "/api"
);

// Media the backend serves itself (gallery photos, for instance) comes back as
// an /api/... path. That is already correct in production, where the API and
// the site share an origin, but in dev the API lives on another port and the
// path has to be resolved against it.
const API_ORIGIN = API_BASE.replace(/\/api\/?$/, "");
function resolveMediaUrl(src) {
  return typeof src === "string" && src.startsWith("/api/") ? `${API_ORIGIN}${src}` : src;
}

// Fetch with a hard timeout so an unreachable backend fails fast and the
// UI falls back to bundled data instead of hanging on a spinner.
const FETCH_TIMEOUT_MS = 5000;
function fetchWithTimeout(url, options = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  return fetch(url, { ...options, signal: controller.signal })
    .finally(() => clearTimeout(timer));
}

/* Headline shown over the carousel. This is the first thing a visitor
   reads, so it carries the page's only <h1> and says plainly what the
   Association is. Figures match the About page and the Mother Centre
   banner below the fold — update all three together. */
export const heroIntro = {
  tag: "Estd. 1941 · Pune — The Mother Centre",
  title: "Builders Association of India",
  subtitle:
    "India's apex association of engineering construction contractors and builders — 264+ centres, 25,000+ members, since 1941."
};

/* ------------------------------------------------------------------
   YOUTUBE — drives the video thumbnails in the home page YouTube widget.
   To add a video: paste its 11-character id (the v= part of the watch URL,
   e.g. youtube.com/watch?v=dQw4w9WgXcQ -> "dQw4w9WgXcQ") and a title.
   Thumbnails are pulled from img.youtube.com automatically.
   With an empty list the widget falls back to the channel banner.
   ------------------------------------------------------------------ */
export const youtubeChannel = "https://www.youtube.com/@buildersassociationofindia73";

export const youtubeVideos = [
  { id: "O6J1DaA4Bok", title: "Builders' Day Celebration 2026" },
  { id: "zYVFoAVSFGI", title: "Students' Internship Programme 2026 — Valedictory Function" },
  { id: "wp-cLZq4PI4", title: "BAI Pune Centre: 2025–26 Overview" },
  { id: "s6jdW3DPBS8", title: "WBSC 2026 Launching Ceremony — Chief Guest Mr. Atul Kapole" }
];

/* ------------------------------------------------------------------
   OUR SPONSORS — no longer defined here.

   The home page banner is now driven by paid listings: SponsorsBanner
   reads GET /api/sponsors, which returns only companies whose Razorpay
   payment has been verified server side (backend/routers/sponsors.py).
   A hard-coded array here would have put unpaid names on the banner,
   which is exactly what the paid flow exists to prevent.

   To list a sponsor who paid offline (DD / NEFT / cheque), use the CLI:
       python backend/add_sponsor.py --help
   ------------------------------------------------------------------ */

/* The regular activities of BAI Pune Centre, as rendered in order down the
   /activities page. The navbar links straight to that page and carries no
   submenu, so this list drives the page alone. */
export const activities = [
  {
    slug: "technical-seminars",
    title: "Technical Seminars",
    summary:
      "Regular seminars on construction technology, sustainable practices, statutory compliance and industry standards, led by domain experts and senior practitioners.",
    image: "/images/events/event_maharera-seminar-2025.jpg"
  },
  {
    slug: "site-visits",
    title: "Technical Site Visits",
    summary:
      "Organised visits to major infrastructure projects and research institutions across Pune, giving members first-hand exposure to construction methods and site practice.",
    image: "/images/events/event_jcb-plant-site-visit.jpg"
  },
  {
    slug: "networking-meets",
    title: "Networking Meets",
    summary:
      "Member meets that connect builders, contractors, consultants and developers across the Pune Centre and BAI's nationwide network of centres.",
    image: "/images/events/event_maharashtra-state-meeting-2025.jpg"
  },
  {
    slug: "government-interaction",
    title: "Government Interaction Programmes",
    summary:
      "Structured engagement with civic bodies and government departments — including PMC and state authorities — to represent the industry on policy, tendering and regulatory matters.",
    image: "/images/events/event_government-interaction-programme.webp"
  },
  {
    slug: "training-workshops",
    title: "Training Workshops",
    summary:
      "Skill-building workshops for member firms and their teams, covering site safety, project management, statutory documentation and emerging construction practice.",
    image: "/images/events/event_maharera-seminar-2025-2.jpg"
  },
  {
    slug: "industry-academia",
    title: "Industry–Academia Collaboration",
    summary:
      "Formal engagement with universities and technical institutions — including a Memorandum of Understanding with MIT World Peace University's Department of Civil Engineering and its School of Construction Engineering and Management — to align academic curricula with site practice, open internship and placement routes for students, and build the next generation of construction leaders.",
    image: "/images/events/event_mitwpu-mou-exchange.webp"
  }
];

// Safe API helpers with static fallbacks
export async function getHomeData() {
  try {
    const res = await fetchWithTimeout(`${API_BASE}/home`);
    if (!res.ok) throw new Error("Status " + res.status);
    const data = await res.json();
    return {
      heroSlides: data.hero_slides,
      stats: data.stats,
      leadership: data.leadership,
      navLinks: data.nav_links,
      footerData: data.footer,
      announcements: data.announcements || announcements,
      events: data.events || events,
      newsTicker: data.news_ticker || newsTicker,
      indianConstruction: data.indian_construction || indianConstruction
    };
  } catch (err) {
    console.warn("Using local fallback for Home data:", err);
    return { 
      heroSlides, stats, leadership, navLinks, footerData,
      announcements, events, newsTicker, indianConstruction
    };
  }
}

// Latest uploads from the channel feed; the hard-coded list above is the fallback.
export async function getYoutubeVideos() {
  try {
    const res = await fetchWithTimeout(`${API_BASE}/youtube`);
    if (!res.ok) throw new Error("Status " + res.status);
    const videos = await res.json();
    return Array.isArray(videos) && videos.length > 0 ? videos : youtubeVideos;
  } catch {
    return youtubeVideos;
  }
}

export async function getAboutData() {
  try {
    const res = await fetchWithTimeout(`${API_BASE}/about`);
    if (!res.ok) throw new Error("Status " + res.status);
    return await res.json();
  } catch (err) {
    console.warn("Using local fallback for About data:", err);
    return aboutContent;
  }
}

export async function getTeamData() {
  try {
    const res = await fetchWithTimeout(`${API_BASE}/team`);
    if (!res.ok) throw new Error("Status " + res.status);
    return await res.json();
  } catch (err) {
    console.warn("Using local fallback for Team data:", err);
    return leadership;
  }
}

export async function getContactData() {
  try {
    const res = await fetchWithTimeout(`${API_BASE}/contact`);
    if (!res.ok) throw new Error("Status " + res.status);
    return await res.json();
  } catch (err) {
    console.warn("Using local fallback for Contact data:", err);
    return contactData;
  }
}

export async function getSocialActivitiesData() {
  try {
    const res = await fetchWithTimeout(`${API_BASE}/social-activities`);
    if (!res.ok) throw new Error("Status " + res.status);
    const data = await res.json();
    // The gallery is whatever sits in the backend's photo folder, so its
    // photos are served by the API rather than from the frontend's own images.
    return {
      ...data,
      gallery: (data.gallery || []).map((img) => ({ ...img, src: resolveMediaUrl(img.src) }))
    };
  } catch (err) {
    console.warn("Using local fallback for Social Activities data:", err);
    return socialActivitiesContent;
  }
}

export async function submitForm(formType, data) {
  const res = await fetchWithTimeout(`${API_BASE}/submissions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ form_type: formType, data })
  });
  if (!res.ok) throw new Error("Status " + res.status);
  return res.json();
}

export async function getPuneOfficeBearersData() {
  try {
    const res = await fetchWithTimeout(`${API_BASE}/pune-office-bearers`);
    if (!res.ok) throw new Error("Status " + res.status);
    return await res.json();
  } catch (err) {
    console.warn("Using local fallback for Pune Office Bearers:", err);
    return puneOfficeBearersData;
  }
}

export async function getCommitteesData() {
  try {
    const res = await fetchWithTimeout(`${API_BASE}/committees`);
    if (!res.ok) throw new Error("Status " + res.status);
    return await res.json();
  } catch (err) {
    console.warn("Using local fallback for Committees:", err);
    return committeesData;
  }
}

export async function getExecutiveCommitteeData() {
  try {
    const res = await fetchWithTimeout(`${API_BASE}/executive-committee`);
    if (!res.ok) throw new Error("Status " + res.status);
    return await res.json();
  } catch (err) {
    console.warn("Using local fallback for Executive Committee:", err);
    return executiveCommittee;
  }
}

export async function getCommitteeGuidelines() {
  try {
    const res = await fetchWithTimeout(`${API_BASE}/committee-guidelines`);
    if (!res.ok) throw new Error("Status " + res.status);
    return await res.json();
  } catch (err) {
    console.warn("Using local fallback for Committee Guidelines:", err);
    return committeeGuidelines;
  }
}

export async function getPastPresidentsData() {
  try {
    const res = await fetchWithTimeout(`${API_BASE}/past-presidents`);
    if (!res.ok) throw new Error("Status " + res.status);
    return await res.json();
  } catch (err) {
    console.warn("Using local fallback for Past Presidents:", err);
    return pastPresidentsData;
  }
}

export async function getNewsletterEnabled() {
  try {
    const res = await fetchWithTimeout(`${API_BASE}/newsletter`);
    return res.ok && (await res.json()).enabled === true;
  } catch {
    return false;
  }
}

export async function subscribeNewsletter(email, consent) {
  const res = await fetchWithTimeout(`${API_BASE}/newsletter`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, consent })
  });
  if (!res.ok) {
    const detail = (await res.json().catch(() => ({}))).detail;
    throw new Error(typeof detail === "string" ? detail : "Could not subscribe right now. Please try again later.");
  }
}
