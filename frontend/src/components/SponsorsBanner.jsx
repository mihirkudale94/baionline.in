import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getSponsors } from "../services/sponsors";
import "./SponsorsBanner.css";

/* Shows only verified paid sponsors from the backend. */
const SponsorsBanner = () => {
  const [sponsors, setSponsors] = useState([]);

  useEffect(() => {
    let active = true;
    getSponsors().then((rows) => {
      if (active && Array.isArray(rows)) setSponsors(rows);
    });
    return () => {
      active = false;
    };
  }, []);

  // The marquee animates by -50%, so the list is rendered twice to loop
  // seamlessly. A short list is repeated further to fill the track.
  const minChips = 6;
  const reps = Math.max(1, Math.ceil(minChips / (sponsors.length || 1)));
  const single = Array.from({ length: reps }, () => sponsors).flat();

  const renderChip = (sponsor, idx) => {
    const inner = (
      <>
        {sponsor.logo && (
          <img src={sponsor.logo} alt="" className="sponsor-chip-logo" loading="lazy" />
        )}
        <span className="sponsor-chip-name">{sponsor.name}</span>
      </>
    );

    return sponsor.url ? (
      <a
        key={idx}
        href={sponsor.url}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className="sponsor-chip"
      >
        {inner}
      </a>
    ) : (
      <div key={idx} className="sponsor-chip">
        {inner}
      </div>
    );
  };

  return (
    <section className="sponsors-banner-section">
      <div className="container">
        <div className="section-header text-center">
          <span className="subtitle">In Association With</span>
          <h2 className="section-title">
            Our <span className="gradient-text">Sponsors</span>
          </h2>
          <div className="section-title-line"></div>
        </div>
      </div>

      {sponsors.length > 0 && (
        <div className="sponsors-banner-track">
          <div className="sponsors-banner-content">
            {single.map(renderChip)}
            {single.map((s, idx) => renderChip(s, `dup-${idx}`))}
          </div>
        </div>
      )}

      <div className="container text-center sponsors-banner-cta">
        <Link to="/sponsors-inquiry#become-a-sponsor" className="sponsor-banner-cta-link">
          Want to feature your company here? <span>Become a Sponsor &rarr;</span>
        </Link>
      </div>
    </section>
  );
};

export default SponsorsBanner;
