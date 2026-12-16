import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { eventsPageData } from "../data/events";
import { FaCalendarAlt, FaMapMarkerAlt, FaAward, FaImages } from "react-icons/fa";
import ImageLightbox from "../components/ImageLightbox";
import useDocumentTitle from "../hooks/useDocumentTitle";
import PageHero from "../components/PageHero";
import HeroCarousel from "../components/HeroCarousel";
import "./Events.css";

// Photos shown before "Load more".
const PHOTO_PAGE = 24;

// Banner photos, newest event first.
const BANNER_SLIDES = [
  { id: "mou-2026", image: "/images/events/event_mitwpu-mou-2026-banner.jpg", alt: "MoU between BAI Pune Centre and MIT World Peace University, July 2026" },
  { id: "cwprs-2026", image: "/images/events/event_cwprs-visit-2026-banner.jpg", alt: "BAI Pune Centre members at the Central Water and Power Research Station, June 2026" },
  { id: "tree-plantation-2026", image: "/images/events/event_tree-plantation-2026-banner.jpg", alt: "BAI Pune Centre members at the Tree Plantation Program 2026" },
  { id: "builders-day-2025", image: "/images/events/event_builders-day-2025.jpg", alt: "Builders' Day Celebration 2025 at BAI Pune Centre" }
];

const Events = () => {
  const data = eventsPageData;
  useDocumentTitle("Events");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxSrc, setLightboxSrc] = useState("");
  const [lightboxAlt, setLightboxAlt] = useState("");
  const [activeAlbum, setActiveAlbum] = useState("all");
  const galleryRef = useRef(null);
  const [limit, setLimit] = useState(PHOTO_PAGE);

  const albumsById = Object.fromEntries(data.albums.map((a) => [a.id, a]));
  const visibleAlbums = activeAlbum === "all" ? data.albums : data.albums.filter((a) => a.id === activeAlbum);
  const totalPhotos = data.albums.reduce((sum, a) => sum + a.photos.length, 0);

  const shownAlbums = [];
  let room = limit;
  for (const album of visibleAlbums) {
    if (room <= 0) break;
    shownAlbums.push({ ...album, shown: album.photos.slice(0, room) });
    room -= album.photos.length;
  }
  const remaining = visibleAlbums.reduce((sum, a) => sum + a.photos.length, 0) - limit;

  useEffect(() => setLimit(PHOTO_PAGE), [activeAlbum]);

  const openLightbox = (src, alt) => {
    setLightboxSrc(src);
    setLightboxAlt(alt);
    setLightboxOpen(true);
  };

  // Filter the gallery to one event and bring it into view. The scroll waits
  // for the re-render, since filtering changes the page height above the link.
  const scrollPending = useRef(false);
  const showAlbum = (id) => {
    if (id === activeAlbum) {
      galleryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    scrollPending.current = true;
    setActiveAlbum(id);
  };

  useEffect(() => {
    if (!scrollPending.current) return;
    scrollPending.current = false;
    galleryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [activeAlbum]);

  return (
    <div className="events-page-wrapper">
      <HeroCarousel slides={BANNER_SLIDES} />
      <PageHero
        tag="BAI Pune Centre"
        title={data.title}
        subtitle={data.subtitle}
      />

      <nav className="page-jump" aria-label="On this page">
        {data.upcoming.length > 0 && <a href="#upcoming">Upcoming</a>}
        <a href="#past">Past events</a>
        <a href="#gallery">Photos</a>
        <a href="#site-visits">Site visits</a>
        <a href="#activities">Activities</a>
      </nav>

      {data.upcoming.filter((ev) => ev.startDate).map((ev) => (
        <script key={ev.title} type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Event",
            name: ev.title,
            startDate: ev.startDate,
            eventStatus: "https://schema.org/EventScheduled",
            eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
            location: { "@type": "Place", name: ev.venue, address: ev.venue },
            image: `https://www.baipune.org${ev.image}`,
            organizer: { "@type": "Organization", name: "Builders Association of India — Pune Centre", url: "https://www.baipune.org/" },
            ...(ev.link && { url: ev.link })
          })}
        </script>
      ))}
      {data.upcoming.length > 0 && (
      <section id="upcoming" className="events-upcoming-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="subtitle">Coming up</span>
            <h2 className="section-title">Upcoming Events</h2>
            <div className="section-title-line"></div>
          </div>
          <div className="events-card-grid">
            {data.upcoming.map((ev, idx) => (
              <motion.div
                key={idx}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="event-card glass-card"
              >
                <img src={ev.image} alt="" className="event-card-img" loading="lazy" decoding="async" />
                <div className="event-card-body">
                  {ev.eyebrow && <p className="event-card-eyebrow">{ev.eyebrow}</p>}
                  <h3>{ev.title}</h3>
                  <div className="event-card-meta"><FaCalendarAlt /> {ev.date}</div>
                  <div className="event-card-meta"><FaMapMarkerAlt /> {ev.venue}</div>
                  {ev.description?.map((p) => <p className="event-card-text" key={p}>{p}</p>)}
                  {ev.highlights && (
                    <>
                      <p className="event-card-text"><strong>✨ Highlights of the Evening:</strong></p>
                      <ul className="event-card-highlights">
                        {ev.highlights.map((h) => <li key={h}>{h}</li>)}
                      </ul>
                    </>
                  )}
                  {ev.closing?.map((p) => <p className="event-card-text" key={p}>{p}</p>)}
                  {ev.link ? (
                    <a href={ev.link} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm event-register-btn">Register</a>
                  ) : (
                    <Link to="/contact" className="btn btn-primary btn-sm event-register-btn">Register</Link>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      )}

      {data.calendar.length > 0 && (
      <section className="events-calendar-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="subtitle">At a glance</span>
            <h2 className="section-title">Event Calendar</h2>
            <div className="section-title-line"></div>
          </div>
          <div className="events-calendar-list">
            {data.calendar.map((month, idx) => (
              <div key={idx} className="events-calendar-month glass-card">
                <h4>{month.month}</h4>
                <ul>
                  {month.items.map((item, iIdx) => <li key={iIdx}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      <section id="past" className="events-past-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="subtitle">Archive</span>
            <h2 className="section-title">Past Events</h2>
            <div className="section-title-line"></div>
          </div>
          <div className="events-timeline-list">
            {data.past.map((ev, idx) => (
              <motion.div
                key={idx}
                transition={{ duration: 0.5 }}
                className="event-timeline-card glass-card"
              >
                <div className="event-timeline-icon"><FaAward /></div>
                <div className="event-timeline-content">
                  <h4>{ev.title}</h4>
                  <div className="event-card-meta"><FaCalendarAlt /> {ev.date} &middot; <FaMapMarkerAlt /> {ev.venue}</div>
                  <div className="event-timeline-links">
                    {ev.album && albumsById[ev.album] && (
                      <button type="button" className="event-timeline-gallery-btn" onClick={() => showAlbum(ev.album)}>
                        <FaImages /> View photos ({albumsById[ev.album].photos.length})
                      </button>
                    )}
                    {(ev.links || []).map((l, lIdx) => (
                      <span key={lIdx} className="event-timeline-link-chip">{l}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="events-gallery-section" ref={galleryRef}>
        <div className="container">
          <div className="section-header text-center">
            <span className="subtitle">Snapshots</span>
            <h2 className="section-title">Photo Gallery</h2>
            <div className="section-title-line"></div>
          </div>

          <div className="events-album-filter">
            <label htmlFor="events-album-select">Browse by event</label>
            <select
              id="events-album-select"
              value={activeAlbum}
              onChange={(e) => setActiveAlbum(e.target.value)}
            >
              <option value="all">All events ({totalPhotos} photos)</option>
              {data.albums.map((album) => (
                <option key={album.id} value={album.id}>
                  {album.title}{album.date ? ` — ${album.date}` : ""}
                </option>
              ))}
            </select>
            {activeAlbum !== "all" && (
              <button type="button" className="events-album-reset" onClick={() => setActiveAlbum("all")}>
                Show all events
              </button>
            )}
          </div>

          {shownAlbums.map((album) => (
            <div key={album.id} className="events-album" id={`album-${album.id}`}>
              <div className="events-album-header">
                <h3>{album.title}</h3>
                <div className="events-album-meta">
                  {album.date && <span><FaCalendarAlt /> {album.date}</span>}
                  {album.venue && <span><FaMapMarkerAlt /> {album.venue}</span>}
                  <span><FaImages /> {album.photos.length} {album.photos.length === 1 ? "photo" : "photos"}</span>
                </div>
              </div>
              <div className="events-gallery-grid">
                {album.shown.map((img, idx) => (
                  <motion.button
                    type="button"
                    key={img.src}
                    className="events-gallery-tile"
                    transition={{ duration: 0.6, delay: Math.min(idx, 6) * 0.05 }}
                    onClick={() => openLightbox(img.src, img.caption)}
                    aria-label={`View photo: ${img.caption}`}
                  >
                    <img
                      src={img.src}
                      alt={img.caption}
                      className="events-gallery-img"
                      loading="lazy"
                      style={img.focal ? { objectPosition: img.focal } : undefined}
                    />
                    <span className="events-gallery-caption">{img.caption}</span>
                  </motion.button>
                ))}
              </div>
            </div>
          ))}
          {remaining > 0 && (
            <div className="text-center">
              <button type="button" className="btn btn-primary" onClick={() => setLimit(limit + PHOTO_PAGE)}>
                Load more photos ({remaining} left)
              </button>
            </div>
          )}
        </div>
      </section>

      <section id="site-visits" className="events-sitevisits-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="subtitle">Learning On Site</span>
            <h2 className="section-title">Technical Site Visits</h2>
            <div className="section-title-line"></div>
            <p className="section-intro">
              Pune Centre regularly organizes technical site visits so members can see advanced construction, safety and civic infrastructure practices first-hand.
            </p>
          </div>
          <div className="sitevisits-grid">
            {data.siteVisits.map((visit, idx) => (
              <motion.div
                key={idx}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="sitevisit-card glass-card"
                onClick={() => openLightbox(visit.image, visit.title)}
              >
                <img src={visit.image} alt="" className="sitevisit-card-img" loading="lazy" decoding="async" />
                <div className="sitevisit-card-body">
                  <h3>{visit.title}</h3>
                  <div className="event-card-meta">
                    {visit.date && <><FaCalendarAlt /> {visit.date} &middot; </>}
                    <FaMapMarkerAlt /> {visit.venue}
                  </div>
                  <p className="sitevisit-desc">{visit.desc}</p>
                  {visit.album && albumsById[visit.album] && (
                    <button
                      type="button"
                      className="event-timeline-gallery-btn"
                      onClick={(e) => { e.stopPropagation(); showAlbum(visit.album); }}
                    >
                      <FaImages /> View photos ({albumsById[visit.album].photos.length})
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="activities" className="events-activities-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="subtitle">Ongoing Programs</span>
            <h2 className="section-title">Regular Activities</h2>
            <div className="section-title-line"></div>
          </div>
          <div className="events-activities-list">
            {data.regularActivities.map((act, idx) => (
              <div key={idx} className="events-activity-chip">{act}</div>
            ))}
          </div>
        </div>
      </section>


      <ImageLightbox
        src={lightboxSrc}
        alt={lightboxAlt}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />
    </div>
  );
};

export default Events;
