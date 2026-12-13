import React, { useState, useEffect } from "react";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { motion, AnimatePresence } from "framer-motion";
import { FaTruckLoading, FaSearch, FaUserAlt, FaUserCheck, FaMapMarkerAlt, FaPhone } from "react-icons/fa";
import PageHero from "../components/PageHero";
import contactData from "../../../backend/data/site-content/contact-data.json";
import "./WheelingDealing.css";

const { office } = contactData;

const WheelingDealing = ({ defaultTab = "listings" }) => {
  useDocumentTitle("Wheeling & Dealing");
  const [activeTab, setActiveTab] = useState(defaultTab);

  useEffect(() => {
    setActiveTab(defaultTab);
  }, [defaultTab]);
  
  // Search state for machinery display area
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Mock available machinery data
  const initialListings = [
    { id: 1, equipment: "JCB 3DX Backhoe Loader", rate: "₹1,200 / hr", firm: "Vardan Construction Co.", contact: "98221-50700", city: "Pune", category: "Earthmovers" },
    { id: 2, equipment: "Putzmeister Concrete Pump", rate: "₹15,000 / day", firm: "Techno Equipment Rental", contact: "93121-84000", city: "Delhi", category: "Concrete" },
    { id: 3, equipment: "Tower Crane 5 Ton", rate: "₹1,80,000 / month", firm: "Ascent Builders", contact: "94440-22100", city: "Chennai", category: "Cranes" },
    { id: 4, equipment: "Volvo EC210 Excavator", rate: "₹2,500 / hr", firm: "Mayflower Infrastructure", contact: "98450-12000", city: "Bangalore", category: "Earthmovers" },
    { id: 5, equipment: "Ajax Fiori Concrete Mixer", rate: "₹8,000 / day", firm: "Deepika Infratech Ltd.", contact: "96112-40200", city: "Hyderabad", category: "Concrete" }
  ];

  const categories = ["All", "Earthmovers", "Concrete", "Cranes"];

  const filteredListings = initialListings.filter(item => {
    const matchesSearch = item.equipment.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.firm.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.city.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="wd-page-wrapper">
      <PageHero
        image="/images/events/event_jcb-plant-site-visit.jpg"
        alt="Pune Centre members with excavators, loaders and rollers at the JCB plant"
        tag="Wheeling & Dealing"
        title="Machinery Exchange"
        subtitle="Rent heavy machinery, request specialized subcontracts or hire equipments"
      />

      <section className="wd-tabs-section">
        <div className="container">
          
          {/* Tab Buttons */}
          <div className="wd-tabs-header">
            <button className={`tab-btn ${activeTab === "listings" ? "active" : ""}`} onClick={() => { setActiveTab("listings"); }}>
              <FaTruckLoading /> Equipment Listings
            </button>
            <button className={`tab-btn ${activeTab === "member" ? "active" : ""}`} onClick={() => { setActiveTab("member"); }}>
              <FaUserCheck /> Member Postings
            </button>
            <button className={`tab-btn ${activeTab === "nonmember" ? "active" : ""}`} onClick={() => { setActiveTab("nonmember"); }}>
              <FaUserAlt /> Non-Member Postings
            </button>
          </div>

          <div className="wd-tab-content-wrapper">
            <AnimatePresence mode="wait">
              
              {/* Tab 1: Equipment Listings display */}
              {activeTab === "listings" && (
                <motion.div
                  key="listings"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="listings-panel-content"
                >
                  <p className="panel-desc">Machinery and special equipment posted by BAI builders currently available for rent or lease.</p>
                  
                  {/* Filters bar */}
                  <div className="listings-filters-bar glass-card">
                    <div className="search-input-wrapper">
                      <FaSearch className="search-icon" />
                      <input 
                        type="text" 
                        placeholder="Search by equipment, firm or city..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>

                    <div className="category-tags-list">
                      {categories.map((cat, idx) => (
                        <button 
                          key={idx} 
                          className={`category-tag-btn ${selectedCategory === cat ? "active" : ""}`}
                          onClick={() => setSelectedCategory(cat)}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Listings Grid */}
                  <div className="machinery-grid-list">
                    {filteredListings.length > 0 ? (
                      filteredListings.map((item) => (
                        <div key={item.id} className="machinery-card-box glass-card">
                          <span className="machinery-cat-badge">{item.category}</span>
                          <h3>{item.equipment}</h3>
                          <div className="machinery-rate">{item.rate}</div>
                          
                          <div className="machinery-details-list">
                            <p className="firm-detail"><FaUserCheck /> {item.firm}</p>
                            <p className="city-detail"><FaMapMarkerAlt /> {item.city}</p>
                          </div>

                          <a href={`tel:${item.contact}`} className="machinery-call-btn">
                            <FaPhone /> Call Supplier ({item.contact})
                          </a>
                        </div>
                      ))
                    ) : (
                      <div className="no-listings-fallback">
                        <p>No equipment matching your search filters was found.</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* Posting tabs: online posting is not available, so say so. */}
              {activeTab !== "listings" && (
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="form-panel-content"
                >
                  <div className="form-card-container glass-card text-center">
                    <h2>Post Equipment ({activeTab === "member" ? "BAI Members" : "Non-Members"})</h2>
                    <p className="form-helper-text">
                      Online posting is not available yet. To list or request equipment, please contact the
                      Pune Centre office with {activeTab === "member" ? "your membership number, " : "your name, "}
                      firm name, phone number and the machinery details.
                    </p>
                    <p>
                      <FaPhone />{" "}
                      {office.tel.map((num, i) => (
                        <React.Fragment key={num}>
                          {i > 0 && " / "}
                          <a href={`tel:${num.replace(/[^\d+]/g, "")}`}>{num}</a>
                        </React.Fragment>
                      ))}
                    </p>
                    <a className="btn btn-primary" href={`mailto:${office.email}?subject=Machinery%20listing`}>
                      Email {office.email}
                    </a>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </div>
      </section>
    </div>
  );
};

export default WheelingDealing;
