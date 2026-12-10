import React, { useState } from "react";
import { submitForm } from "../services/api";
import contactData from "../../../backend/data/site-content/contact-data.json";
import "./PaymentLinkForm.css";

const FIELDS = [
  ["name", "Full name", "text"],
  ["firm", "Firm name", "text"],
  ["email", "Email", "email"],
  ["phone", "Phone", "tel"]
];

/* Emails the applicant's details to the office first, then shows the payment
   link, so every payment can be matched to a person. */
const PaymentLinkForm = ({ link, plans }) => {
  const [status, setStatus] = useState("idle");

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");
    submitForm("membership_payment", Object.fromEntries(new FormData(e.target)))
      .then(() => setStatus("sent"))
      .catch(() => setStatus("failed"));
  };

  if (status === "sent") {
    return (
      <div className="payment-link-form" role="status">
        <p>Your details have been sent to the office.</p>
        <a href={link} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          Pay by UPI or card
        </a>
      </div>
    );
  }

  return (
    <form className="payment-link-form" onSubmit={handleSubmit}>
      {FIELDS.map(([name, label, type]) => (
        <label key={name}>
          {label}
          <input name={name} type={type} required maxLength={200} />
        </label>
      ))}
      <label>
        Membership category
        <select name="category" required>
          {plans.map((plan) => (
            <option key={plan.name} value={`${plan.name} - Rs ${plan.total}`}>
              {plan.name} - ₹{plan.total}
            </option>
          ))}
        </select>
      </label>
      <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Submit details and pay"}
      </button>
      {status === "failed" && (
        <p role="alert">
          Your details could not be sent. Please call {contactData.office.tel.join(" or ")} before paying.
        </p>
      )}
    </form>
  );
};

export default PaymentLinkForm;
