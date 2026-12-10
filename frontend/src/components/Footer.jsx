import React from "react";
import { Link } from "react-router-dom";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { footerData } from "../services/api";
import { getSocialIcon, socialLabels } from "./socialIcons";
import "./Footer.css";

const Footer = () => {
  if (!footerData) return null;

  return (
    <footer className="footer-wrapper">
      <div className="footer-gradient-overlay"></div>
      <div className="container footer-content-container">
        {/* Footer Top Grid */}
        <div className="footer-grid">
          {/* Logo column */}
          <div className="footer-col col-info">
            <div className="footer-logo-wrapper">
              <img src={footerData.logo} alt="BAI Logo White" className="footer-logo" />
            </div>
            <ul className="footer-social" aria-label="Social media links">
              {footerData.social?.filter((s) => getSocialIcon(s.platform)).map((soc) => (
                <li key={soc.platform}>
                  <a
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={socialLabels[soc.platform] || soc.platform}
                    title={socialLabels[soc.platform] || soc.platform}
                  >
                    {getSocialIcon(soc.platform)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Registered Office column */}
          <div className="footer-col col-contact">
            <h3 className="footer-col-title">{footerData.office.title.replace(/:$/, "")}</h3>
            <ul className="footer-contact-list">
              <li>
                <FaMapMarkerAlt className="contact-icon" />
                <span className="contact-text">{footerData.office.address}</span>
              </li>
              <li>
                <FaPhoneAlt className="contact-icon" />
                <span className="contact-text">
                  Tel: {Array.isArray(footerData.office.tel) 
                        ? footerData.office.tel.map((num, i) => (
                            <React.Fragment key={i}>
                              <a href={`tel:${num.replace(/[^\d+]/g, '')}`}>{num}</a>
                              {i < footerData.office.tel.length - 1 && ", "}
                            </React.Fragment>
                          ))
                        : <a href={`tel:${footerData.office.tel.replace(/[^\d+]/g, '')}`}>{footerData.office.tel}</a>} <br />
                  Fax: <a href={`tel:${footerData.office.phone.replace(/[^\d+]/g, '')}`}>{footerData.office.phone}</a>
                </span>
              </li>
              <li>
                <FaEnvelope className="contact-icon" />
                <span className="contact-text">
                  <a href={`mailto:${footerData.office.email}`}>{footerData.office.email}</a>
                </span>
              </li>
            </ul>
          </div>

          {/* Quick Links column */}
          <div className="footer-col col-links">
            <h3 className="footer-col-title">Quick Links</h3>
            <ul className="footer-links-list">
              {footerData.quick_links.map((link, idx) => (
                <li key={idx}>
                  <Link to={link.path}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Notifications column */}
          <div className="footer-col col-links">
            <h3 className="footer-col-title">Notifications</h3>
            <ul className="footer-links-list">
              {footerData.notifications.map((link, idx) => (
                <li key={idx}>
                  <Link to={link.path}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Bottom row */}
        <div className="footer-bottom-row">
          <div className="copyright-text">{footerData.copyright}</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
