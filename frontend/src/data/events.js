export const eventsPageData = {
  title: "Events",
  subtitle: "Knowledge • Networking • Growth",
  /* Add confirmed events here ({ title, date, venue, image, link? });
     link replaces the default Register target (/contact); the card shows the
     whole image, uncropped. The Upcoming section stays hidden while this is empty. */
  upcoming: [
    {
      title: "Builders Day 2026 — “Constructing Excellence, Protecting Lives”",
      date: "23rd December 2026 · Registration from 6.00 PM",
      venue: "Sheraton Grand, Pune",
      image: "/images/events/event_builders-day-2026.webp",
      eyebrow: "🏗️ SAVE THE DATE | BUILDERS DAY 2026✨",
      description: [
        "The Builders Association of India – Pune Centre proudly invites you to celebrate Builders Day 2026 under the theme “Constructing Excellence, Protecting Lives”.",
        "An evening dedicated to recognising excellence, celebrating the contribution of the construction fraternity, and honouring distinguished achievements."
      ],
      highlights: [
        "🏆 NIRMAN RATNA – BAI Padmashree BG Shirke Lifetime Achievement Award",
        "📘 BAI Engineering Diary 2027 – Official release"
      ],
      closing: [
        "Join us as we come together to celebrate the spirit of construction, recognise exemplary contributions, and strengthen our industry fraternity.",
        "Mark your calendars. We look forward to welcoming you. 💐",
        "Kindly convey your attendance using the Register link."
      ],
      startDate: "2026-12-23T18:00:00+05:30", // ISO date for search-engine Event markup
      link: "https://docs.google.com/forms/d/e/1FAIpQLSejVll-5XUTb6mMIxJIXGj8vTkrHAYEqcWsRH-csVLZFRTPZg/viewform"
    }
  ],
  /* Archive list. `album` is the id of the matching entry in `albums` below;
     the Past Events card then links straight to that event's photos. */
  past: [
    { title: "BAI Pune Centre at Central Bank of India's Mega Retail Credit Outreach Campaign", date: "July 2026", venue: "Regional Office, Pune", album: "central-bank-2026" },
    { title: "MoU Signing & Round Table with MIT World Peace University — Building Future Construction Leaders", date: "14th July 2026", venue: "MIT World Peace University, Kothrud, Pune", album: "mitwpu-2026" },
    { title: "Launch Ceremony — Well Built Structure Competition 2026 (30th in Series)", date: "24th June 2026", venue: "Pune", album: "wbsc-2026-launch" },
    { title: "Technical Site Visit — Central Water and Power Research Station (CWPRS)", date: "June 2026", venue: "CWPRS, Khadakwasla, Pune", album: "cwprs-2026" },
    { title: "Tree Plantation Program 2026", date: "June 2026", venue: "Pune", album: "tree-plantation-2026" },
    { title: "Installation Ceremony of Office Bearers, BAI Pune Centre (2026–27)", date: "2026", venue: "Pune", album: "installation-2026-27" },
    { title: "Meeting with the Executive Engineer, MSRDC", date: "April 2026", venue: "Pune", album: "msrdc-2026" },
    { title: "Students' Internship Programme 2026 — Valedictory Function", date: "17th March 2026", venue: "Pune", album: "sip-valedictory-2026" },
    { title: "BAI Sports League 2026", date: "21st February 2026", venue: "United Sports Center, Kakkanad, Kochi" },
    { title: "Courtesy Visit to Pune Municipal Corporation", date: "February 2026", venue: "Pune Municipal Corporation, Pune", album: "pmc-2026" },
    { title: "BAI's 32nd All India Builders Convention", date: "7th–9th January 2026", venue: "Dr. Shyama Prasad Mukherjee Indoor Stadium, Goa, India" },
    { title: "Technical Site Visit — Cable-Stayed Bridge Project at Tapola", date: "January 2026", venue: "Tapola, Maharashtra", album: "tapola-bridge-2026" },
    { title: "Students' Internship Programme — Induction Program", date: "23rd December 2025", venue: "AISSMS College of Engineering, Pune", album: "sip-induction-2025" },
    { title: "Builders' Day Celebration 2025", date: "15th December 2025", venue: "Pune", album: "builders-day-2025" },
    { title: "3rd MC-GC Meeting", date: "20th–21st November 2025", venue: "CIAL Convention Centre, Kochi" },
    { title: "Satkar Samarambh — Felicitation of Meritorious Children of Construction Workers", date: "14th November 2025", venue: "Pune", album: "labour-children-2025" },
    { title: "Well Built Structure Competition 2025 — Awards (29th in Series)", date: "2025", venue: "Pune", album: "wbsc-2025" },
    { title: "Engineers' Day Celebration 2025", date: "September 2025", venue: "Pune", album: "engineers-day-2025" },
    { title: "All Maharashtra Dharna Andolan by Government Contractors", date: "19th August 2025", venue: "Collector Office, Pune", album: "dharna-andolan-2025" },
    { title: "Tree Plantation Program with Pune Municipal Corporation", date: "9th August 2025", venue: "Pune", album: "tree-plantation-2025" },
    { title: "Seminar on Self-Redevelopment and MahaRERA 2025 Updates", date: "13th June 2025", venue: "Pune", album: "maharera-seminar-2025" },
    { title: "BAI Maharashtra 1st State Meeting 2025–26", date: "25th April 2025", venue: "Pune", album: "state-meeting-2025" },
    { title: "Installation Ceremony of Office Bearers, BAI Pune Centre (2025–26)", date: "25th April 2025", venue: "Pune", album: "installation-2025-26" },
    { title: "Well Built Structure Competition 2024 — Awards (28th in Series)", date: "21st December 2024", venue: "Pune", album: "wbsc-2024" }
  ],
  siteVisits: [
    {
      title: "Central Water and Power Research Station (CWPRS)",
      date: "June 2026",
      venue: "Khadakwasla, Pune",
      image: "/images/events/event_industrial-facility-visit-1.jpg",
      album: "cwprs-2026",
      desc: "A technical visit to CWPRS to understand hydraulic model studies and their application to dam, canal and river-training structures."
    },
    {
      title: "Cable-Stayed Bridge Project at Tapola",
      date: "January 2026",
      venue: "Tapola, Maharashtra",
      image: "/images/events/event_bridge-site-visit-1.jpg",
      album: "tapola-bridge-2026",
      desc: "Members toured the cable-stayed bridge project at Tapola, executed by M/s. T & T Infra Limited, to study formwork, cable-stay tensioning and staged-construction sequencing."
    },
    {
      title: "JCB Plant at Tathawade",
      date: "",
      venue: "Tathawade, Pune",
      image: "/images/events/event_jcb-plant-site-visit.jpg",
      album: "jcb-plant",
      desc: "A study visit to the JCB Design Centre and plant, with a briefing on the company's earth-moving equipment range."
    },
    {
      title: "Coca-Cola Project at Lote, Chiplun",
      date: "",
      venue: "Lote, Chiplun",
      image: "/images/events/event_coca-cola-lote-site-visit.jpg",
      album: "coca-cola-lote",
      desc: "Members visited the Coca-Cola project at Lote, Chiplun, to see a large industrial plant and its site safety practice."
    }
  ],
  regularActivities: [
    "Technical Seminars",
    "Industrial Visits",
    "Networking Meets",
    "Government Interaction Programs",
    "Student Internship Programs",
    "Training Workshops",
    "Annual Convention",
    "Leadership Meetings"
  ],
  /* Event-wise photo albums, newest first; albums without a known date sit at
     the end. Titles follow the captions in the Centre's "BAI Photo Prints"
     booklet (09-08-2026); dates come from the banners and backdrops visible in
     the photos. `focal` sets object-position for a tile when the subject is
     off-centre. */
  albums: [
    {
      id: "independence-day",
      title: "Independence Day Celebrations",
      date: "15th August 2026",
      venue: "BAI Pune Centre",
      photos: [
        { src: "/images/events/event_independence-day-2026-flag-hoisting.jpg", caption: "Independence Day 2026 — Flag Hoisting at BAI Pune Centre", focal: "center 25%" },
        { src: "/images/events/event_independence-day-2026-1.jpg", caption: "Members Gathered at the Pune Centre Office on Independence Day 2026" },
        { src: "/images/events/event_independence-day-2026-2.jpg", caption: "Address to Members, Independence Day 2026" },
        { src: "/images/events/event_independence-day-2026-3.jpg", caption: "Independence Day Get-Together at the Pune Centre Office" },
        { src: "/images/events/event_independence-day-flag-hoisting.jpg", caption: "Flag Hoisting Program — Independence Day Celebration" }
      ]
    },
    {
      id: "central-bank-2026",
      title: "Central Bank of India's Mega Retail Credit Outreach Campaign",
      date: "July 2026",
      venue: "Regional Office, Pune",
      photos: [
        { src: "/images/events/event_central-bank-outreach-campaign.jpg", caption: "BAI Pune Centre at Central Bank of India's Mega Retail Credit Outreach Campaign" }
      ]
    },
    {
      id: "mitwpu-2026",
      title: "MoU Signing & Round Table with MIT World Peace University",
      date: "14th July 2026",
      venue: "MIT World Peace University, Kothrud, Pune",
      photos: [
        { src: "/images/events/event_mitwpu-mou-signing-group.jpg", caption: "MoU Signed between BAI Pune Centre and MIT World Peace University" },
        { src: "/images/events/event_mitwpu-mou-signing.jpg", caption: "Signing of the Memorandum of Understanding" },
        { src: "/images/events/event_mitwpu-roundtable-discussion.jpg", caption: "Round Table Discussion — Building Future Construction Leaders" },
        { src: "/images/events/event_mitwpu-roundtable-1.jpg", caption: "Members and Faculty at the MIT-WPU Round Table" },
        { src: "/images/events/event_mitwpu-roundtable-2.jpg", caption: "Round Table in Session at MIT World Peace University" },
        { src: "/images/events/event_mitwpu-roundtable-3.jpg", caption: "Industry and Academia Representatives in Discussion" },
        { src: "/images/events/event_mitwpu-publication-handover.jpg", caption: "Presentation of BAI Publications to MIT World Peace University" },
        { src: "/images/events/event_mitwpu-felicitation.jpg", caption: "Felicitation of Guests at the MIT-WPU Round Table" }
      ]
    },
    {
      id: "wbsc-2026-launch",
      title: "Launch Ceremony — WBSC 2026 (30th in Series)",
      date: "24th June 2026",
      venue: "Pune",
      photos: [
        { src: "/images/events/event_wbsc-2026-launch-1.jpg", caption: "Release of the WBSC 2026 Booklet at the Launch Ceremony" },
        { src: "/images/events/event_wbsc-2026-launch-2.jpg", caption: "Launch Ceremony — WBSC 2026. Chief Guest: Er. Atul Kapole, Executive Director, MKVDC, Pune" },
        { src: "/images/events/event_wbsc-2026-launch-3.jpg", caption: "Address by the Chief Guest, Er. Atul Kapole", focal: "center 30%" },
        { src: "/images/events/event_wbsc-2026-launch-4.jpg", caption: "Felicitation at the WBSC 2026 Launch Ceremony" },
        { src: "/images/events/event_wbsc-2026-launch-5.jpg", caption: "Members and Guests at the Launch Ceremony" },
        { src: "/images/events/event_wbsc-2026-launch-6.jpg", caption: "Guests in Conversation at the WBSC 2026 Launch", focal: "center 35%" },
        { src: "/images/events/event_wbsc-2026-launch-16.jpg", caption: "Chief Guest Er. Atul Kapole Addressing the Gathering", focal: "center 30%" },
        { src: "/images/events/event_wbsc-2026-launch-7.jpg", caption: "Launching Ceremony Sponsor — Skywin Formwork" },
        { src: "/images/events/event_wbsc-2026-launch-11.jpg", caption: "Audience at the WBSC 2026 Launch Ceremony" },
        { src: "/images/events/event_wbsc-2026-launch-8.jpg", caption: "Address at the WBSC 2026 Launch Ceremony", focal: "center 30%" },
        { src: "/images/events/event_wbsc-2026-launch-9.jpg", caption: "Address at the WBSC 2026 Launch Ceremony", focal: "center 30%" },
        { src: "/images/events/event_wbsc-2026-launch-10.jpg", caption: "Address at the WBSC 2026 Launch Ceremony", focal: "center 30%" },
        { src: "/images/events/event_wbsc-2026-launch-12.jpg", caption: "Address at the WBSC 2026 Launch Ceremony", focal: "center 30%" },
        { src: "/images/events/event_wbsc-2026-launch-13.jpg", caption: "Address at the WBSC 2026 Launch Ceremony", focal: "center 30%" },
        { src: "/images/events/event_wbsc-2026-launch-14.jpg", caption: "Address at the WBSC 2026 Launch Ceremony", focal: "center 30%" },
        { src: "/images/events/event_wbsc-2026-launch-15.jpg", caption: "Address at the WBSC 2026 Launch Ceremony", focal: "center 30%" },
        { src: "/images/events/event_wbsc-2026-launch-21.jpg", caption: "Address at the WBSC 2026 Launch Ceremony", focal: "center 30%" },
        { src: "/images/events/event_wbsc-2026-launch-17.jpg", caption: "Felicitation at the WBSC 2026 Launch Ceremony" },
        { src: "/images/events/event_wbsc-2026-launch-18.jpg", caption: "Felicitation at the WBSC 2026 Launch Ceremony" },
        { src: "/images/events/event_wbsc-2026-launch-19.jpg", caption: "Felicitation at the WBSC 2026 Launch Ceremony" },
        { src: "/images/events/event_wbsc-2026-launch-20.jpg", caption: "Felicitation at the WBSC 2026 Launch Ceremony" }
      ]
    },
    {
      id: "cwprs-2026",
      title: "Technical Site Visit — CWPRS, Pune",
      date: "June 2026",
      venue: "Central Water and Power Research Station, Khadakwasla, Pune",
      photos: [
        { src: "/images/events/event_industrial-facility-visit-1.jpg", caption: "Technical Site Visit — CWPRS, Pune, 2026" },
        { src: "/images/events/event_cwprs-site-visit-2026-group.jpg", caption: "Members Outside the Central Water and Power Research Station" },
        { src: "/images/events/event_cwprs-site-visit.jpg", caption: "Members in Discussion at CWPRS" },
        { src: "/images/events/event_industrial-facility-visit-2.jpg", caption: "Members During the CWPRS Visit" }
      ]
    },
    {
      id: "tree-plantation-2026",
      title: "Tree Plantation Program 2026",
      date: "June 2026",
      venue: "Pune",
      photos: [
        { src: "/images/events/event_tree-plantation-2026-1.jpg", caption: "Tree Plantation Program 2026" },
        { src: "/images/events/event_tree-plantation-2026-2.jpg", caption: "Members Planting a Sapling — Tree Plantation Program 2026" }
      ]
    },
    {
      id: "installation-2026-27",
      title: "Installation Ceremony — BAI Pune Centre (2026–27)",
      date: "2026",
      venue: "Pune",
      photos: [
        { src: "/images/events/event_installation-2026-27-1.jpg", caption: "Installation Ceremony, BAI Pune Centre (2026–27)", focal: "center 30%" },
        { src: "/images/events/event_installation-2026-27-2.jpg", caption: "Badge Presentation at the Installation Ceremony (2026–27)", focal: "center 30%" },
        { src: "/images/events/event_installation-2026-27-3.jpg", caption: "Felicitation at the Installation Ceremony (2026–27)" },
        { src: "/images/events/event_installation-2026-27-4.jpg", caption: "Felicitation of Office Bearers (2026–27)" },
        { src: "/images/events/event_installation-2026-27-5.jpg", caption: "Felicitation at the Installation Ceremony, BAI Pune Centre" }
      ]
    },
    {
      id: "msrdc-2026",
      title: "Meeting with the Executive Engineer, MSRDC",
      date: "April 2026",
      venue: "Pune",
      photos: [
        { src: "/images/events/event_msrdc-meeting-2026-1.jpg", caption: "BAI Pune Centre Delegation with the Executive Engineer, MSRDC" },
        { src: "/images/events/event_msrdc-meeting-2026-2.jpg", caption: "Meeting with MSRDC Officials" },
        { src: "/images/events/event_msrdc-meeting-2026-3.jpg", caption: "Discussion with MSRDC Officials" }
      ]
    },
    {
      id: "sip-valedictory-2026",
      title: "Students' Internship Programme 2026 — Valedictory Function",
      date: "17th March 2026",
      venue: "Pune",
      photos: [
        { src: "/images/events/event_sip-valedictory-2026-1.jpg", caption: "Interns with Their Certificates" },
        { src: "/images/events/event_sip-valedictory-2026-2.jpg", caption: "Office Bearers and Students at the Valedictory Function" },
        { src: "/images/events/event_sip-valedictory-2026-3.jpg", caption: "Presentation of Internship Certificates" },
        { src: "/images/events/event_sip-valedictory-2026-4.jpg", caption: "Students and Members at the Valedictory Function" },
        { src: "/images/events/event_sip-valedictory-2026-5.jpg", caption: "Certificate Presentation to an Intern" },
        { src: "/images/events/event_sip-valedictory-2026-6.jpg", caption: "Release of a Publication at the Valedictory Function" },
        { src: "/images/events/event_sip-valedictory-2026-7.jpg", caption: "Group Photograph — Students' Internship Programme 2026" },
        { src: "/images/events/event_sip-valedictory-2026-8.jpg", caption: "Students Registering for the Valedictory Function" },
        { src: "/images/events/event_sip-valedictory-2026-9.jpg", caption: "Welcoming Guests to the Valedictory Function" },
        { src: "/images/events/event_sip-valedictory-2026-10.jpg", caption: "Address at the Valedictory Function", focal: "center 25%" },
        { src: "/images/events/event_sip-valedictory-2026-11.jpg", caption: "Address at the Valedictory Function", focal: "center 25%" },
        { src: "/images/events/event_sip-valedictory-2026-12.jpg", caption: "Address at the Valedictory Function", focal: "center 25%" },
        { src: "/images/events/event_sip-valedictory-2026-13.jpg", caption: "Address at the Valedictory Function", focal: "center 25%" },
        { src: "/images/events/event_sip-valedictory-2026-14.jpg", caption: "Address at the Valedictory Function", focal: "center 25%" },
        { src: "/images/events/event_sip-valedictory-2026-15.jpg", caption: "Address at the Valedictory Function", focal: "center 25%" },
        { src: "/images/events/event_sip-valedictory-2026-16.jpg", caption: "Address at the Valedictory Function", focal: "center 25%" },
        { src: "/images/events/event_sip-valedictory-2026-17.jpg", caption: "Address by an Intern at the Valedictory Function", focal: "center 25%" },
        { src: "/images/events/event_sip-valedictory-2026-18.jpg", caption: "Address by an Intern at the Valedictory Function", focal: "center 25%" },
        { src: "/images/events/event_sip-valedictory-2026-19.jpg", caption: "Address at the Valedictory Function", focal: "center 25%" },
        { src: "/images/events/event_sip-valedictory-2026-22.jpg", caption: "Address at the Valedictory Function", focal: "center 25%" },
        { src: "/images/events/event_sip-valedictory-2026-20.jpg", caption: "Certificate Presentation to an Intern" },
        { src: "/images/events/event_sip-valedictory-2026-21.jpg", caption: "Certificate Presentation to an Intern" },
        { src: "/images/events/event_sip-valedictory-2026-23.jpg", caption: "Interns at Lunch After the Valedictory Function" },
        { src: "/images/events/event_sip-valedictory-2026-24.webp", caption: "Interns at Lunch After the Valedictory Function" }
      ]
    },
    {
      id: "pmc-2026",
      title: "Courtesy Visit to Pune Municipal Corporation",
      date: "February 2026",
      venue: "Pune Municipal Corporation, Pune",
      photos: [
        { src: "/images/events/event_pmc-courtesy-visit-1.jpg", caption: "Courtesy Visit to Pune Municipal Corporation" },
        { src: "/images/events/event_pmc-courtesy-visit-2.jpg", caption: "Meeting with PMC Officials" },
        { src: "/images/events/event_pmc-courtesy-visit-4.jpg", caption: "Greeting PMC Officials During the Courtesy Visit" },
        { src: "/images/events/event_pmc-courtesy-visit-5.jpg", caption: "Presentation to PMC Officials During the Courtesy Visit" },
        { src: "/images/events/event_pmc-courtesy-visit-3.jpg", caption: "BAI Pune Centre Delegation at Pune Municipal Corporation" }
      ]
    },
    {
      id: "tapola-bridge-2026",
      title: "Technical Site Visit — Cable-Stayed Bridge Project at Tapola",
      date: "January 2026",
      venue: "Tapola, Maharashtra (by M/s. T & T Infra Limited)",
      photos: [
        { src: "/images/events/event_bridge-site-visit-1.jpg", caption: "Cable-Stayed Bridge Project at Tapola, Maharashtra" },
        { src: "/images/events/event_bridge-site-visit-2.jpg", caption: "Members Being Briefed at the Bridge Site" },
        { src: "/images/events/event_bridge-site-visit-3.jpg", caption: "Members on the Boat to the Tapola Bridge Site" },
        { src: "/images/events/event_bridge-site-visit-4.jpg", caption: "Members During the Tapola Site Visit" }
      ]
    },
    {
      id: "sip-induction-2025",
      title: "Students' Internship Programme — Induction Program",
      date: "23rd December 2025",
      venue: "AISSMS College of Engineering, Pune",
      photos: [
        { src: "/images/events/event_sip-induction-2025-1.jpg", caption: "Presentation to a Student at the Internship Induction Program" },
        { src: "/images/events/event_sip-induction-2025-2.jpg", caption: "Students and Members at the Induction Program" },
        { src: "/images/events/event_sip-induction-2025-3.jpg", caption: "Internship Induction Program, Organised with the Department of Civil Engineering, AISSMS COE" },
        { src: "/images/events/event_sip-induction-2025-4.jpg", caption: "Felicitation at the Internship Induction Program" }
      ]
    },
    {
      id: "builders-day-2025",
      title: "Builders' Day Celebration 2025",
      date: "15th December 2025",
      venue: "Pune",
      photos: [
        { src: "/images/events/event_builders-day-2025.jpg", caption: "Builders' Day Celebration 2025" },
        { src: "/images/events/event_builders-day-2025-group.jpg", caption: "Office Bearers and Guests — Builders' Day Celebration 2025" },
        { src: "/images/events/event_builders-day-2025-chief-guest.jpg", caption: "Chief Guest: Dr. Sunil Bhirud, Vice Chancellor, COEP Technological University", focal: "center 25%" },
        { src: "/images/events/event_builders-day-2025-guest-of-honour.jpg", caption: "Guest of Honour: Mr. Anubhav Kapoor, General Counsel & Senior Vice President, COSA", focal: "center 25%" },
        { src: "/images/events/event_builders-day-2025-felicitation-1.jpg", caption: "Felicitation at the Builders' Day Celebration" },
        { src: "/images/events/event_builders-day-2025-felicitation-2.jpg", caption: "Felicitation at the Builders' Day Celebration" },
        { src: "/images/events/event_builders-day-2025-felicitation-3.jpg", caption: "Felicitation at the Builders' Day Celebration" },
        { src: "/images/events/event_builders-day-2025-felicitation-4.jpg", caption: "Felicitation at the Builders' Day Celebration" },
        { src: "/images/events/event_builders-day-2025-felicitation-5.jpg", caption: "Felicitation at the Builders' Day Celebration" },
        { src: "/images/events/event_new-life-members-felicitation.jpg", caption: "Felicitation of New BAI Pune (Life) Members" },
        { src: "/images/events/event_new-life-members-felicitation-2.jpg", caption: "Felicitation of New BAI Pune (Life) Members" }
      ]
    },
    {
      id: "labour-children-2025",
      title: "Satkar Samarambh — Labour Children Felicitation Program 2025",
      date: "14th November 2025",
      venue: "Pune",
      photos: [
        { src: "/images/events/event_worker-children-felicitation-2025-1.jpg", caption: "Felicitation of Meritorious Children of Construction Workers" },
        { src: "/images/events/event_worker-children-felicitation-2025-2.jpg", caption: "Felicitation Ceremony — Address by Chief Guest" },
        { src: "/images/events/event_worker-children-felicitation-2025-4.jpg", caption: "A Meritorious Student Receives a Certificate" }
      ]
    },
    {
      id: "wbsc-2025",
      title: "Well Built Structure Competition 2025 — Awards (29th in Series)",
      date: "2025",
      venue: "Pune",
      photos: [
        { src: "/images/events/event_wbsc-2025-awards-1.jpg", caption: "Award Winners — Well Built Structure Competition 2025" },
        { src: "/images/events/event_wbsc-2025-awards-2.jpg", caption: "Award Winners with Office Bearers — WBSC 2025" },
        { src: "/images/events/event_nirman-ratna-award-2025.jpg", caption: "BAI – Padma Shri B.G. Shirke Life Time Achievement Award, Nirman Ratna 2025" },
        { src: "/images/events/event_wbsc-2025-jury.jpg", caption: "Panel of Juries — WBSC 2025" },
        { src: "/images/events/event_wbsc-2025-awards-3.jpg", caption: "Guests at the WBSC 2025 Awards Function" }
      ]
    },
    {
      id: "engineers-day-2025",
      title: "Engineers' Day Celebration 2025",
      date: "September 2025",
      venue: "Pune",
      photos: [
        { src: "/images/events/event_engineers-day-2025-1.jpg", caption: "Engineers' Day Celebration 2025" },
        { src: "/images/events/event_engineers-day-2025-2.jpg", caption: "Felicitation of Engineers — Engineers' Day 2025" }
      ]
    },
    {
      id: "dharna-andolan-2025",
      title: "All Maharashtra Dharna Andolan by Government Contractors",
      date: "19th August 2025",
      venue: "Collector Office, Pune",
      photos: [
        { src: "/images/events/event_dharna-andolan-2025-1.jpg", caption: "All Maharashtra Dharna Andolan by Government Contractors" },
        { src: "/images/events/event_dharna-andolan-2025-2.jpg", caption: "Contractors' Demonstration over Pending Government Bills" }
      ]
    },
    {
      id: "tree-plantation-2025",
      title: "Tree Plantation Program with Pune Municipal Corporation",
      date: "9th August 2025",
      venue: "Pune",
      photos: [
        { src: "/images/events/event_tree-plantation-2025-1.jpg", caption: "Tree Plantation Program — BAI Pune Centre with Pune Municipal Corporation" },
        { src: "/images/events/event_tree-plantation-2025-2.jpg", caption: "Planting Saplings at the Tree Plantation Program" }
      ]
    },
    {
      id: "maharera-seminar-2025",
      title: "Seminar on Self-Redevelopment and MahaRERA 2025 Updates",
      date: "13th June 2025",
      venue: "Pune",
      photos: [
        { src: "/images/events/event_maharera-seminar-2025.jpg", caption: "Half Day Seminar on Real Estate Development and Self-Redevelopment Projects" },
        { src: "/images/events/event_maharera-seminar-2025-2.jpg", caption: "Panel Discussion — MahaRERA 2025 Updates for All Stakeholders" }
      ]
    },
    {
      id: "state-meeting-2025",
      title: "BAI Maharashtra 1st State Meeting 2025–26",
      date: "25th April 2025",
      venue: "Pune",
      photos: [
        { src: "/images/events/event_maharashtra-state-meeting-2025.jpg", caption: "BAI Maharashtra 1st State Meeting for the Year 2025–26 at Pune" },
        { src: "/images/events/event_maharashtra-state-meeting-2025-2.jpg", caption: "Delegates at the 1st State Meeting 2025–26" },
        { src: "/images/events/event_state-chairman-installation-2025.jpg", caption: "Installation of State Chairman, BAI Maharashtra State 2025–26" }
      ]
    },
    {
      id: "installation-2025-26",
      title: "Installation Ceremony of Office Bearers, BAI Pune Centre (2025–26)",
      date: "25th April 2025",
      venue: "Pune",
      photos: [
        { src: "/images/events/event_pune-centre-installation-2025-1.jpg", caption: "Installation Ceremony of Office Bearers of BAI Pune Centre (2025–26)" },
        { src: "/images/events/event_pune-centre-installation-2025-2.jpg", caption: "Felicitation of the Chief Guest (President, BAI) at the Installation Ceremony" },
        { src: "/images/events/event_pune-centre-installation-2025-3.jpg", caption: "Online Address by Shri Girish Mahajan, Cabinet Minister, Govt. of Maharashtra" }
      ]
    },
    {
      id: "wbsc-2024",
      title: "Well Built Structure Competition 2024 — Awards (28th in Series)",
      date: "21st December 2024",
      venue: "Pune",
      photos: [
        { src: "/images/events/event_wbsc-2024-awards-1.jpg", caption: "BAI – Shirke Well Built Structure Competition 2024" },
        { src: "/images/events/event_wbsc-2024-awards-2.jpg", caption: "Award Winners — WBSC 2024" },
        { src: "/images/events/event_nirman-ratna-award-2024.jpg", caption: "BAI – Padma Shri B.G. Shirke Life Time Achievement Award, Nirman Ratna" },
        { src: "/images/events/event_engineering-diary-2025-release.jpg", caption: "Release of BAI Pune Centre's Engineering Diary 2025" }
      ]
    },
    {
      id: "wbsc-2019",
      title: "Well Built Structure Competition 2019 — BAI-Shirke Awards (23rd in Series)",
      date: "December 2019",
      venue: "Pune",
      photos: [
        { src: "/images/events/event_wbsc-2019-awards-1.jpg", caption: "BAI-Shirke Award Presentation — WBSC 2019" },
        { src: "/images/events/event_wbsc-2019-awards-2.jpg", caption: "BAI-Shirke Award Presentation — WBSC 2019" },
        { src: "/images/events/event_wbsc-2019-awards-3.jpg", caption: "BAI-Shirke Award Presentation — WBSC 2019" },
        { src: "/images/events/event_wbsc-2019-awards-4.jpg", caption: "BAI-Shirke Award Presentation — WBSC 2019" },
        { src: "/images/events/event_wbsc-2019-awards-5.jpg", caption: "BAI-Shirke Award Presentation — WBSC 2019" },
        { src: "/images/events/event_wbsc-2019-awards-7.jpg", caption: "BAI-Shirke Award Presentation — WBSC 2019" },
        { src: "/images/events/event_wbsc-2019-awards-8.jpg", caption: "BAI-Shirke Award Presentation — WBSC 2019" },
        { src: "/images/events/event_wbsc-2019-awards-9.jpg", caption: "BAI-Shirke Award Presentation — WBSC 2019" },
        { src: "/images/events/event_wbsc-2019-awards-10.jpg", caption: "BAI-Shirke Award Presentation — WBSC 2019" },
        { src: "/images/events/event_wbsc-2019-awards-6.jpg", caption: "Award Winners with the Jury and Office Bearers — WBSC 2019" }
      ]
    },
    {
      id: "pisarve-toilet-blocks",
      title: "Inauguration & Handover of Toilet Blocks for Girl Students at Pisarve",
      date: "",
      venue: "Pisarve",
      photos: [
        { src: "/images/events/event_pisarve-toilet-blocks-1.jpg", caption: "Inauguration of the Newly Constructed Toilet Blocks for Girl Students" },
        { src: "/images/events/event_pisarve-toilet-blocks-2.jpg", caption: "Handover Ceremony of the Toilet Blocks at Pisarve" }
      ]
    },
    {
      id: "chenab-bridge-talk",
      title: "Technical Talk on Chenab Bridge Project",
      date: "",
      venue: "Pune",
      photos: [
        { src: "/images/events/event_chenab-bridge-technical-talk.jpg", caption: "Lamp Lighting at the Technical Talk on Chenab Bridge Project" },
        { src: "/images/events/event_chenab-bridge-technical-talk-2.jpg", caption: "Speakers and Members — Technical Talk on Chenab Bridge Project" }
      ]
    },
    {
      id: "jcb-plant",
      title: "Technical Site Visit — JCB Plant at Tathawade, Pune",
      date: "",
      venue: "Tathawade, Pune",
      photos: [
        { src: "/images/events/event_jcb-plant-site-visit.jpg", caption: "Members at the JCB Design Centre, Tathawade" },
        { src: "/images/events/event_jcb-plant-training-session.jpg", caption: "Briefing Session at the JCB Plant" }
      ]
    },
    {
      id: "coca-cola-lote",
      title: "Technical Site Visit — Coca-Cola Project at Lote, Chiplun",
      date: "",
      venue: "Lote, Chiplun",
      photos: [
        { src: "/images/events/event_coca-cola-lote-site-visit.jpg", caption: "Technical Site Visit — Coca-Cola Project at Lote, Chiplun" }
      ]
    },
    {
      id: "office-meetings",
      title: "Committee Meetings at the Pune Centre Office",
      date: "",
      venue: "BAI Pune Centre Office",
      photos: [
        { src: "/images/events/event_office-meeting-1.jpg", caption: "Committee Meeting at BAI Pune Centre Office" },
        { src: "/images/events/event_office-meeting-2.jpg", caption: "Members' Discussion at Pune Centre Office" },
        { src: "/images/events/event_committee-meeting-office.jpg", caption: "Committee Meeting, Pune Centre Office" }
      ]
    }
  ],
  /* { month, items: [...] }; the calendar section stays hidden while empty. */
  calendar: []
};
