import React, { useEffect, useState } from "react";
import { getNewsletterEnabled, subscribeNewsletter } from "../services/api";
import "./NewsletterSignup.css";

// Hidden until the server has a Resend audience configured, so an unconfigured
// site never shows a form that cannot work.
const NewsletterSignup = () => {
  const [enabled, setEnabled] = useState(false);
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState({ status: "idle", message: "" });

  useEffect(() => {
    getNewsletterEnabled().then(setEnabled);
  }, []);

  if (!enabled) return null;

  const onSubmit = async (event) => {
    event.preventDefault();
    setState({ status: "sending", message: "" });
    try {
      await subscribeNewsletter(email.trim(), consent);
      setState({ status: "done", message: "Thank you. Please check your inbox for a welcome email." });
      setEmail("");
      setConsent(false);
    } catch (error) {
      setState({ status: "error", message: error.message });
    }
  };

  return (
    <form className="newsletter" onSubmit={onSubmit}>
      <h3 className="newsletter-title">Get BAI Pune news by email</h3>
      <p className="newsletter-note">Events, awards and activities from the Pune Centre. Unsubscribe any time.</p>
      <div className="newsletter-row">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email address"
          aria-label="Email address"
          autoComplete="email"
        />
        <button type="submit" disabled={state.status === "sending"}>
          {state.status === "sending" ? "Subscribing..." : "Subscribe"}
        </button>
      </div>
      <label className="newsletter-consent">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} required />
        I agree to receive emails from BAI Pune Centre.
      </label>
      <p
        className={`newsletter-status ${state.status === "error" ? "is-error" : ""}`}
        role="status"
        aria-live="polite"
      >
        {state.message}
      </p>
    </form>
  );
};

export default NewsletterSignup;
