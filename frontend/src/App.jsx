import React, { Suspense, lazy, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import AIChatbot from "./components/AIChatbot";
import useDocumentTitle from "./hooks/useDocumentTitle";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Team from "./pages/Team";
import Contact from "./pages/Contact";
import Committees from "./pages/Committees";
import PastPresidents from "./pages/PastPresidents";
import MembersArea from "./pages/MembersArea";
import SocialActivities from "./pages/SocialActivities";
import Activities from "./pages/Activities";

import SponsorsInquiry from "./pages/SponsorsInquiry";
import Links from "./pages/Links";
import NonMembersArea from "./pages/NonMembersArea";
import WheelingDealing from "./pages/WheelingDealing";
import PrivacyPolicy from "./pages/PrivacyPolicy";

// Heavy pages carry large data tables; load them only when visited.
const Services = lazy(() => import("./pages/Services"));
const WBSCAwards = lazy(() => import("./pages/WBSCAwards"));
const Events = lazy(() => import("./pages/Events"));
const Membership = lazy(() => import("./pages/Membership"));

// The server answers 200 for any path, so the not-found page asks search
// engines not to index it.
const NotFound = () => {
  useDocumentTitle("Page Not Found");
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex";
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  return (
    <div className="container" style={{ padding: "8rem 2rem", minHeight: "60vh" }}>
      <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--gold)", textTransform: "uppercase", letterSpacing: "1px" }}>Error 404</span>
      <h1 style={{ fontSize: "2.5rem", fontWeight: 800, color: "var(--navy)", margin: "0.5rem 0 1.5rem 0" }}>Page Not Found</h1>
      <div style={{ width: "50px", height: "3px", background: "var(--gold)", marginBottom: "2rem" }}></div>
      <p style={{ color: "var(--gray-800)", fontSize: "1rem", lineHeight: "1.7", maxWidth: "600px", marginBottom: "2rem" }}>
        The page you are looking for does not exist or has moved.
      </p>
      <Link to="/" className="btn btn-primary" style={{ borderRadius: "30px" }}>Return to Home</Link>
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <a href="#main" className="skip-link">Skip to main content</a>
      <ScrollToTop />
      <div className="app-container" style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Navbar />
        <main id="main" style={{ flex: 1 }}>
          <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/team" element={<Team />} />
            <Route path="/contact" element={<Contact />} />
            
            {/* secondary routes */}
            <Route path="/services" element={<Services />} />
            <Route path="/sponsors-inquiry" element={<SponsorsInquiry />} />
            <Route path="/members-area" element={<MembersArea />} />
            <Route path="/non-members-area" element={<NonMembersArea />} />
            <Route path="/membership" element={<Membership />} />
            <Route path="/wbsc-awards" element={<WBSCAwards />} />
            <Route path="/events" element={<Events />} />
            <Route path="/social-activities" element={<SocialActivities />} />
            <Route path="/activities" element={<Activities />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            
            <Route path="/wd-member" element={<WheelingDealing defaultTab="member" />} />
            <Route path="/wd-non-member" element={<WheelingDealing defaultTab="nonmember" />} />
            <Route path="/wd-display" element={<WheelingDealing defaultTab="listings" />} />
            <Route path="/links" element={<Links />} />
            
            <Route path="/past-presidents" element={<PastPresidents />} />
            <Route path="/committees" element={<Committees />} />
            
            {/* catch-all */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
        </main>
        <Footer />
        <AIChatbot />
      </div>
    </Router>
  );
};

export default App;
