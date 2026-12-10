import React, { useState } from "react";
import "./PhoneFold.css";

/* On phones, shows the start of a long section with a "Show more" button.
   Wider screens show everything. */
const PhoneFold = ({ label, children }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className={`phone-fold ${open ? "open" : ""}`}>
      <div className="phone-fold-body">{children}</div>
      <button type="button" className="phone-fold-btn" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? "Show less" : `Show more: ${label}`}
      </button>
    </div>
  );
};

export default PhoneFold;
