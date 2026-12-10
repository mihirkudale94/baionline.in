import React from "react";
import PageHero from "../components/PageHero";
import useDocumentTitle from "../hooks/useDocumentTitle";
import "./PrivacyPolicy.css";

/*
  BAI Pune Centre's privacy notice for this website. It describes what the site
  actually does: update it, and the date, whenever a form, payment, analytics
  tool or outside service is added or removed.
*/

const LAST_UPDATED = "December 10, 2026";

// [what, when and why]
const DATA = [
  ["Enquiry details", "name, phone number, email, address, firm, designation, membership number and your message, when you send a contact, non-member or sponsorship enquiry. Used to reply to you."],
  ["Payment details", "name, contact details and payment reference, when online payment is available. Used to record your membership or sponsorship. Card and bank details are handled by Razorpay and do not reach us."],
  ["Chat messages", "what you type into the Ask BAI assistant, with your last few questions. Used only to answer you. Please do not type personal or confidential information there."],
  ["Technical data", "your IP address, browser type and the time of requests, recorded by our hosting provider. Used to run the website, keep it secure and limit spam."]
];

const SERVICES = [
  ["Vercel", "hosts the website and keeps server logs."],
  ["Groq", "an AI service that receives your chat messages to write the replies."],
  ["Google", "provides the map on the Contact page, video thumbnails on the home page, Gmail to deliver your enquiries to the office and, where enabled, the reCAPTCHA spam check. Google may set its own cookies."],
  ["Razorpay", "processes online payments when they are available."]
];

/* The Cloud Partners strip that closes the Head Office page. */
const CLOUD_PARTNERS = [
  {
    name: "ORGATEC India 2026",
    url: "https://orgatec-india.com/",
    logo: "/images/partners/ORGATEC_India_2026_logo.jpg"
  },
  {
    name: "UTECH India",
    url: "https://ifpuexpo.com/",
    logo: "/images/partners/UTECH_India_logo.jpg"
  },
  {
    name: "IFAT India",
    url: "https://ifat-india.com/en/",
    logo: "/images/partners/IFAT_India_logo.jpg"
  }
];

const PrivacyPolicy = () => {
  useDocumentTitle("Privacy Policy");

  return (
    <div className="privacy-page">
      <PageHero
        tag="Legal"
        title="Privacy Policy"
        subtitle={`Last updated: ${LAST_UPDATED}`}
      />

      <section className="legal-section">
        <div className="container legal-layout">
          <article className="legal-content">
            <p>
              This notice explains what personal data Builders Association of India, Pune Centre
              (&ldquo;we&rdquo;) collects through baipune.org, why, and what you can ask us to do with
              it, including under India&rsquo;s Digital Personal Data Protection Act, 2023.
            </p>

            <h2>What we collect and why</h2>
            <ul className="legal-list">
              {DATA.map(([item, detail]) => (
                <li key={item}><strong>{item}:</strong> {detail}</li>
              ))}
            </ul>
            <p>We do not sell your personal data or use it for advertising.</p>

            <h2>Services that handle your data</h2>
            <ul className="legal-list">
              {SERVICES.map(([name, detail]) => (
                <li key={name}><strong>{name}:</strong> {detail}</li>
              ))}
            </ul>
            <p>
              These services may process data outside India. We may also disclose data where the law
              requires it.
            </p>

            <h2>Cookies</h2>
            <p>
              We do not use analytics or advertising cookies. Services built into some pages, such as
              Google Maps, may set their own cookies, which you can block in your browser.
            </p>

            <h2>How long we keep it</h2>
            <p>
              We keep personal data only as long as needed to handle your enquiry, membership or
              payment, or as long as the law requires, and then delete it.
            </p>

            <h2>Your rights</h2>
            <p>You can ask us to:</p>
            <ul className="legal-list">
              <li>tell you what personal data we hold about you and who we have shared it with;</li>
              <li>correct, complete, update or erase it;</li>
              <li>stop using it, by withdrawing your consent;</li>
              <li>record a person who may exercise these rights if you die or are unable to.</li>
            </ul>
            <p>
              To do any of these, email <a href="mailto:baipune1@gmail.com">baipune1@gmail.com</a>.
              Withdrawing consent does not affect what was done before you withdrew it.
            </p>

            <h2>Complaints</h2>
            <p>
              Send complaints to the same email address or to the office below. We will respond within
              90 days. If you are not satisfied, you may complain to the Data Protection Board of India.
            </p>

            <h2>Children</h2>
            <p>
              This website is not meant for anyone under 18 to send us personal data. A parent or
              guardian who believes a child has done so can ask us to delete it.
            </p>

            <h2>Changes</h2>
            <p>We will post any change on this page and update the date at the top.</p>

            <h2>Contact Us</h2>
            <p>If you have any questions about this Privacy Policy, You can contact us:</p>
            <ul className="legal-list legal-contact-list">
              <li>
                By email: <a href="mailto:baipune1@gmail.com">baipune1@gmail.com</a>
              </li>
              <li>
                By phone number: <a href="tel:+912026059255">(020) 2605 9255</a> or{" "}
                <a href="tel:+912026057441">(020) 2605 7441</a>
              </li>
              <li>
                By address: BAI&rsquo;s Padma Shri B. G. Shirke Activity Centre, Office Nos. 23, 24 &amp;
                25, &ldquo;Sangam,&rdquo; Phase II, Near Sangam Bridge, Pune &ndash; 411001
              </li>
            </ul>
          </article>

          <aside className="partners-strip">
            <h2 className="partners-title">Cloud Partners</h2>
            <ul className="partners-list">
              {CLOUD_PARTNERS.map((partner) => (
                <li key={partner.name}>
                  <a href={partner.url} target="_blank" rel="noreferrer">
                    <img src={partner.logo} alt={partner.name} loading="lazy" />
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
