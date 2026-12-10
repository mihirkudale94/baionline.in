import React from "react";
import contactData from "../../../backend/data/site-content/contact-data.json";

const { office } = contactData;

/* Shown instead of the whole site when VITE_MAINTENANCE_MODE is "true". */
const Maintenance = () => (
  <main style={{ minHeight: "100vh", display: "grid", placeContent: "center", padding: "1.5rem", textAlign: "center" }}>
    <h1>Website under maintenance</h1>
    <p>BAI Pune Centre&rsquo;s website will be back shortly.</p>
    <p>
      Phone:{" "}
      {office.tel.map((num, i) => (
        <React.Fragment key={num}>
          {i > 0 && " / "}
          <a href={`tel:${num.replace(/[^\d+]/g, "")}`}>{num}</a>
        </React.Fragment>
      ))}
      <br />
      Email: <a href={`mailto:${office.email}`}>{office.email}</a>
    </p>
  </main>
);

export default Maintenance;
