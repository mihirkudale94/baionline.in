/* ------------------------------------------------------------------
   WELL BUILT STRUCTURE COMPETITION
   Sources, in order of precedence:
     1. "Invitation for participation for WBSC 2026 (30th in series)" —
        the Centre's official circular signed by Sunil Mate (Chairman,
        WBSC 2026) and Ajay R. Gujar (Chairman, BAI Pune Centre).
     2. "Entry Form WBSC 2026 (30th in series)" — the prescribed form,
        which also carries the WBSC 2027 & 2028 advance-reservation form.
     3. "WBSC Booklet 2026" (38pp) — used only where the circulars are
        silent (e.g. the 100-mark split, the archive and Nirman Ratna).

   The circulars supersede the booklet on categories (16, not 11) and on
   eligibility — the booklet's "within 250 km of Pune" / nearby-centres
   restriction is gone, replaced by dedicated "Outside Pune / Mumbai"
   categories and an online-presentation rule for sites beyond 300 km.
   Do not edit these figures, names or category titles without checking
   the circulars — they are the Centre's own published record.

   Edition numbering: 1997-98 was the 1st in series, so 2024-25 = 28th,
   2025-26 = 29th and 2026 = 30th. The cover reads "30th in Series".
   ------------------------------------------------------------------ */
export const wbscAwardsData = {
  title: "Well Built Structure Competition 2026",
  officialName: "BAI – SHIRKE “Well Built Structure Competition – 2026”",
  edition: "30th in Series",
  since: "Since 1997",
  tagline: "Quality • Speed • Economy • Safety & Welfare",
  logo: "/images/wbsc/wbsc-logo.png",
  trophy: "/images/wbsc/wbsc-trophy.png",
  openEntriesNote: "Advance registration is also open for WBSC 2027–28 and WBSC 2028–29",
  about: [
    "A few decades ago it was felt that the Association should give due recognition to good quality works being done by fellow contractors, constructors and builders. This would help not only to enhance the image of the construction industry but also be a source of inspiration to all fellow contractors for improvement and betterment of their work. With this primary intention BAI Pune Centre instituted these awards and declared this competition in the year 1997.",
    "The awards have gained reputation and standing only because of the meticulous evaluation of works by an Independent Panel of Juries to decide award winning work. A team of leading consultants, architects and engineers form the panel of juries. They first check all the entries and, after presentation at the BAI Office, the Panel of Juries physically visits each site checking the works and assessing the project from various aspects of construction methods and techniques utilised."
  ],
  /* The five aspects the entry is judged on (booklet pp8, 11). */
  criteria: ["Quality", "Speed", "Economy", "Safety", "Welfare"],
  whyParticipate: [
    { title: "Independent Jury Evaluation", desc: "A panel of eminent civil engineers, structural designers, architects, project managers, green building and construction safety consultants assesses every entry." },
    { title: "Prestigious Trophy & Certificate", desc: "Winners receive the WBSC trophy and a certificate at the grand WBSC 2026 Award Ceremony." },
    { title: "Recognition Since 1997", desc: "Three decades of standing make the WBSC one of Pune's most respected construction quality benchmarks." },
    { title: "Rigorous, Documented Assessment", desc: "100 marks per project — 20 for the presentation and 80 for the site visit — scored on standard assessment sheets." },
    { title: "Weightage for Green Building", desc: "Implementation of Green Building concepts in the construction process is given more weightage during evaluation." },
    { title: "Showcase Your Site Practices", desc: "Workmanship, innovative techniques, site management, health and hygiene of workmen and training programmes are all considered." }
  ],
  /* The 16 official 2026 categories, verbatim from the invitation
     circular, grouped for the tab UI. "Masters Category" is not a 17th
     entry category — it is the conversion rule in mastersCategoryNote. */
  categoryCount: 16,
  categoryGroups: [
    {
      group: "Residential",
      categories: [
        "Residential (Bungalow / Row Houses / Farm House)",
        "Residential (Standalone – Single Plot Buildings)",
        "Residential (Standalone – Single Plot Redevelopment)",
        "Residential (Multi Building Project)"
      ]
    },
    {
      group: "Commercial",
      categories: [
        "Commercial (Malls, Shopping Centre, Offices, Hostels / combination of this use)",
        "Commercial (Institutional / Hospitals / Recreational Centre / IT Parks)"
      ]
    },
    {
      group: "Outside Pune / Mumbai",
      categories: [
        "Outside Pune / Mumbai Structure (Residential Bungalow, Standalone Building)",
        "Outside Pune / Mumbai Structure (Commercial)"
      ]
    },
    {
      group: "Industrial & Infrastructure",
      categories: [
        "Industrial (Any Type, Any Size)",
        "Infrastructure (Bridges, Flyovers, Underpass)",
        "Infrastructure (ESR, GSR, STP, ETP etc.)",
        "Infrastructure (Road projects of different types, Viaduct / Aqueduct)"
      ]
    },
    {
      group: "Government & Public Works",
      categories: [
        "Government (State & Central), Semi-Govt., Public Works (Residential / Housing / Offices)",
        "Government (State & Central), Semi-Govt., Public Works (Commercial, Public Buildings, Multi-use Buildings, Special Buildings)"
      ]
    },
    {
      group: "Specialised",
      categories: [
        "Landscapes (Garden, Open Space Development, Public Parks) — minimum 80% of area in softscape",
        "Work up to Bare Shell (includes RCC, Masonry and Plaster works)"
      ]
    }
  ],
  mastersCategoryNote: "Participants and organisations that have secured WBSC awards five (5) times or more are automatically converted to, and compete under, the “Masters Category” for all subsequent competitions.",
  eligibility: [
    "Entries are invited from any person or organisation engaged in construction — any individual, company, firm, joint venture, turnkey contractor, promoter or developer engaged in construction activity may participate.",
    "The applicant must have had a major role in the execution of the project.",
    "A project entered in a previous competition shall not be considered.",
    "Work must be nearing completion and shall have commenced preferably not before March 2024.",
    "For the Government category, the applicant must be a registered contractor — Government works are executed under special circumstances of rates, specifications, location, time, decisions, changes and accounts."
  ],
  eligibilityNote: "Please indicate the category on the entry form. One project may be proposed for two categories by filling in two separate entry forms and paying two entry fees.",
  evaluationCriteria: [
    "100 marks per project — 20 for the presentation, 80 for the site visit",
    "Quality, Speed, Economy, Safety and Welfare achieved on site",
    "Documents and records maintained right from the beginning",
    "Workmanship and innovative construction techniques",
    "Site management and monitoring methods",
    "Health and hygiene of workmen at site",
    "Training and motivational programmes conducted",
    "Implementation of Green Building concepts (given more weightage)"
  ],
  evaluationNote: "Evaluation is done through standard assessment sheets by each Jury member separately and is kept confidential. This data is not available for review or discussion. Selecting an entry for the citation is not binding on the Panel of Juries — a minimum number of entries is necessary for the citation of an award in a category, and if no suitable entry is found the award may be cancelled. The decision of the Panel of Juries is final.",
  entryTerms: [
    { label: "Entry fee", value: "₹25,000 + GST @ 18% per entry (and other taxes as applicable), payable with the application" },
    { label: "Entry form", value: "Free of cost — use a photocopy, or complete the soft copy and submit a printout" },
    { label: "Cheque in favour of", value: "Builders Association of India – Pune Centre" },
    { label: "Presentation", value: "Maximum 30 minutes to the Panel of Juries, including PowerPoint and video" },
    { label: "Submission", value: "A copy of the presentation must reach the BAI Office at least 10 days before the presentation date" },
    { label: "Video format", value: "AVI only, maximum 10 minutes" },
    { label: "Sites beyond 300 km", value: "Sites more than 300 km from Pune Centre present online — 45 minutes of video plus 30 minutes of presentation" },
    { label: "Invalid entries", value: "Returned, and the entry fee refunded" }
  ],
  /* Tentative programme, verbatim from the invitation circular. */
  schedule: {
    note: "Tentative programme. Dates for the presentations, site visits and award ceremony will be conveyed in advance to the contact person named on the entry form.",
    milestones: [
      { date: "1 June 2026", description: "Issue & Submission of Entry Forms", confirmed: true },
      { date: "To be announced", description: "Presentations by the Participants at the BAI Office", confirmed: false },
      { date: "To be announced", description: "Site Visits by the Panel of Juries", confirmed: false },
      { date: "To be announced", description: "WBSC 2026 Award Ceremony", confirmed: false }
    ]
  },
  /* Advance reservation scheme introduced with the 2026 circular. */
  advanceRegistration: {
    title: "Advance Registration for WBSC 2027–28 & 2028–29",
    body: "BAI Well Built Structure Competition also accepts advance registrations from interested participants for forthcoming editions, including WBSC 2027–28 and WBSC 2028–29.",
    points: [
      "Reserve your entry by submitting the prescribed application along with a refundable booking fee.",
      "If you choose not to submit an entry for the reserved year, the booking fee is refunded, subject to the terms and conditions prescribed by the Organizing Committee.",
      "Acceptance of advance reservations is at the sole discretion of the WBSC Organizing Committee.",
      "The advance-reservation form is part of the WBSC 2026 Entry Form download — complete the WBSC 2027 & 2028 section and state the year you wish to reserve."
    ]
  },
  /* Field checklist drawn from the prescribed entry form, so applicants
     can assemble their papers before opening the document. */
  entryChecklist: [
    {
      heading: "About the applicant",
      items: [
        "Category applied for",
        "Name and designation of the applicant",
        "Name of the firm / company and full address",
        "Telephone numbers — residence, office and site",
        "E-mail ID",
        "Memberships of construction-related associations other than BAI",
        "Contact person, with site, office and personal numbers and e-mail"
      ]
    },
    {
      heading: "About the project",
      items: [
        "Name of the project, and address with site map and landmark",
        "Name of the client / owner and the project cost",
        "The applicant's role and scope, and the cost of the applicant's works",
        "Time limit of the project and date of commencement",
        "Scheduled completion date, and actual date of virtual completion",
        "Cost of the project completed till date",
        "Approvals, NOCs and certificates from PMC, PH Dept., CFO, MoEF, GRIHA etc. (attach copies)"
      ]
    },
    {
      heading: "Attachments & sign-off",
      items: [
        "Supporting photographs, documents, certificates and other appropriate data",
        "The entry form and supporting documents, well bound or filed",
        "Applicant's signature, name and company stamp",
        "Cheque for the entry fee in favour of Builders Association of India – Pune Centre"
      ]
    }
  ],
  process: [
    { title: "Submit Entry", desc: "Complete the entry form with all mandatory information and submit it with supporting photographs, documents and certificates, well bound or filed, along with the entry fee." },
    { title: "Scrutiny by Juries", desc: "The Juries scrutinise the entries as they are received and confirm the category of each entry." },
    { title: "Project Presentation", desc: "Applicants present the project to the Panel of Juries in not more than 30 minutes, including PowerPoint and video." },
    { title: "Shortlisting", desc: "Entries are short listed after the presentation for the site visit stage." },
    { title: "Jury Site Visit", desc: "The Panel of Juries physically visits every shortlisted site, assessing construction methods, records, site management and welfare measures." },
    { title: "Award Ceremony", desc: "Awards are declared and distributed at the grand WBSC 2026 Award Ceremony, in the form of a trophy and a certificate." }
  ],
  presentationGuidelines: [
    "A project presentation of not more than 30 minutes before the Panel of Juries, including the PowerPoint and video, if any.",
    "Where possible, provide a video recording of the project (max 10 minutes, AVI format only) to supplement the PowerPoint.",
    "A copy of the presentation must be submitted to the BAI Office at least 10 days before the presentation date, and is retained by BAI Pune Centre for evaluation, presentation and promotional purposes.",
    "Sites more than 300 km from Pune Centre present online — a 45 minute video presentation plus 30 minutes of presentation.",
    "Photographs of project execution from excavation to finish.",
    "Labour camp and safety measures taken for the project.",
    "New methodology / techniques adopted for time and economy constraints.",
    "Methods for selection of construction materials and quality.",
    "Other data is presented during the site visit of the Panel of Juries."
  ],
  downloads: [
    {
      key: "invitation",
      label: "Invitation for Participation (WBSC 2026 - 30th in series)",
      desc: "Official invitation document for participation in the 30th WBSC 2026 competition.",
      file: "/documents/WBSC-2026-Invitation-for-Participation.docx",
      format: "DOCX",
      size: "159 KB",
      status: "available"
    },
    {
      key: "booklet",
      label: "WBSC 2026 Official Booklet",
      desc: "Complete 38-page official WBSC 2026 booklet with guidelines, categories, jury panel and award records.",
      file: "/documents/WBSC-2026-Booklet-Official.pdf",
      format: "PDF",
      size: "35.5 MB",
      status: "available"
    }
  ],
  /* Signatories on the WBSC 2026 invitation circular. */
  signatories: [
    { name: "Ajay R. Gujar", role: "Chairman, BAI Pune Centre" }
  ],
  /* Removed: the six "testimonials" previously here were invented quotes
     attributed to named individuals. Nothing goes back in this array
     unless BAI Pune Centre supplies real, attributable quotes. */
  testimonials: [],
  contactEmail: "baipune1@gmail.com"
};

/* BAI – Padmashree B. G. Shirke Lifetime Achievement Award (booklet p37).
   Declared for exemplary services to BAI, the construction industry,
   society and the educational field. A citation with memento and a purse
   of ₹1,11,000 is presented. Sponsored by M/s B G Shirke Construction
   Technology Pvt. Ltd., Pune. */
export const nirmanRatnaData = {
  title: "Nirman Ratna",
  subtitle: "BAI – Padmashree B. G. Shirke Lifetime Achievement Award",
  about: "Associated with the Well Built Structure Competition Awards, BAI Pune Centre also declared the BAI – P B G S Lifetime Achievement Award \"Nirman Ratna\" for exemplary services to BAI and the construction industry, society and the educational field. A citation, along with a memento and a purse of One Lac Eleven Thousand, is presented. The award is sponsored by M/s B G Shirke Construction Technology Pvt. Ltd., Pune.",
  awardees: [
    { year: "2025-26", name: "Shri. Rohidas Haribhau More (Dadasaheb)" },
    { year: "2024-25", name: "Er. R. R. Dhoot" },
    { year: "2023-24", name: "Er. J. P. Shroff" },
    { year: "2022-23", name: "Er. D. S. Shirole" },
    { year: "2021-22", name: "Er. R. B. Suryavanshi" },
    { year: "2019-20", name: "Er. M. B. Nambiar" },
    { year: "2018-19", name: "Er. V. G. Jana" },
    { year: "2017-18", name: "Shri. G. H. Ajwani" },
    { year: "2016-17", name: "Shri. D. L. Desai (Shankarbhai)" },
    { year: "2015-16", name: "Er. P. R. Mundle" },
    { year: "2014-15", name: "Er. Burjor F. Bode" },
    { year: "2013-14", name: "Er. Kumar Pritamdas Gera" },
    { year: "2012-13", name: "Er. Kishan P. Baney" },
    { year: "2011-12", name: "Er. Shrikant Vinayak Gadgil" },
    { year: "2010-11", name: "Shri Dore Sarvepulle Vajram" },
    { year: "2009-10", name: "Padmashree Baburaoji Shirke" }
  ]
};

/* Ceremony photographs, keyed to the edition they were shot at so the
   archive accordion can pull its own year's strip without a second list.
   `year` matches the `year` field in wbscArchiveData.years. Captions are
   deliberately neutral about who is on stage — fill in names only where
   the Centre can confirm them. `heroSlides` are the frames shown in the
   banner band until the 2026 artwork is ready — currently the WBSC 2025
   ceremony, credited in `heroCredit` so the dated photograph is never
   passed off as this year's. */
export const wbscGalleryData = {
  heading: "Moments from the Awards Ceremony",
  subtitle: "WBSC 2019 — 23rd in Series",
  note: "Photographs from the BAI–Shirke Well Built Structure Competition award ceremony held on December 20, 2019. Pictures from the WBSC 2026 ceremony will be added after the event.",
  heroSlides: [
    { id: "nirman-ratna", image: "/images/events/event_nirman-ratna-award-2025.jpg", alt: "The BAI – Padmashri B. G. Shirke Life Time Achievement citation presented at the Well Built Structure Competition 2025 ceremony" },
    { id: "winners", image: "/images/events/event_wbsc-2025-awards-1.jpg", alt: "Award winners holding their trophies at the Well Built Structure Competition 2025 ceremony" }
  ],
  heroCredit: "Pictured: the WBSC 2025 award ceremony",
  photos: [
    { src: "/images/wbsc/2019/wbsc-2019-10.webp", year: "2019-20", caption: "All WBSC 2019 winners with the BAI Pune Centre office bearers and dignitaries" },
    { src: "/images/wbsc/2019/wbsc-2019-01.webp", year: "2019-20", caption: "Trophy and certificate presented to a category winner at the BAI–Shirke Awards 2019" },
    { src: "/images/wbsc/2019/wbsc-2019-03.webp", year: "2019-20", caption: "A winning firm's representative receives the WBSC 2019 trophy" },
    { src: "/images/wbsc/2019/wbsc-2019-04.webp", year: "2019-20", caption: "The team of a winning firm receives the trophy and certificate" },
    { src: "/images/wbsc/2019/wbsc-2019-02.webp", year: "2019-20", caption: "Award presentation on stage, WBSC 2019 — 23rd in Series" },
    { src: "/images/wbsc/2019/wbsc-2019-05.webp", year: "2019-20", caption: "Certificate and trophy handed over before the BAI Pune Centre office bearers" },
    { src: "/images/wbsc/2019/wbsc-2019-06.webp", year: "2019-20", caption: "Category winners felicitated at the WBSC 2019 ceremony" },
    { src: "/images/wbsc/2019/wbsc-2019-07.webp", year: "2019-20", caption: "Presentation of the WBSC certificate to a winning firm" },
    { src: "/images/wbsc/2019/wbsc-2019-08.webp", year: "2019-20", caption: "A winning entry felicitated at the awards ceremony" },
    { src: "/images/wbsc/2019/wbsc-2019-09.webp", year: "2019-20", caption: "Trophy and certificate presented to a WBSC 2019 category winner" }
  ]
};

/* Year-wise WBSC record, 1997-98 to 2025-26 (booklet pp13-15 and pp16-28).
   `winners` carries the firm and the category exactly as printed; the
   booklet does not record project names, so there is no project field.
   2025-26 has no winners list in the booklet — only the office bearers
   and chief guest for that edition are published. */
export const wbscArchiveData = {
  history: "The Well Built Structure Competition was instituted by BAI Pune Centre in 1997 to give due recognition to good quality work by fellow contractors, constructors and builders. From a handful of entries in its first year it has grown into an eleven-category, jury-evaluated competition covering residential, commercial, industrial, infrastructure, government, roads and landscape projects. The record below is reproduced from the Centre's own WBSC 2026 booklet.",
  years: [
    {
      year: "2025-26",
      editionLabel: "29th in Series",
      chiefGuest: "Shri. R. Radhakrishnan, Past President All India – BAI",
      guestOfHonour: "Dr Rajendra Dahale (IPS), Spl. Inspector General of Police, Crime Investigation Department (CID)",
      convenor: "Manoj Deshmukh",
      chairman: "Sunil Mate",
      highlight: "The winners' list for this edition is not published in the WBSC 2026 booklet.",
      winners: []
    },
    {
      year: "2024-25",
      editionLabel: "28th in Series",
      chiefGuest: "Shri. Annasahebji Chavan, Additional Commissioner (Revenue)",
      guestOfHonour: "Shri. Avinashji Patil, Director, Town Planning – Govt of Maharashtra; Shri. Anandji Gupta, Vice President BAI West Zone; Shri. Anilji Sonawane, State Chairman BAI Maharashtra",
      convenor: "Siddharth Shah",
      chairman: "Dhairyshil Khairepatil",
      highlight: "Twenty awards across residential, commercial, industrial, infrastructure, government, roads and landscape categories.",
      winners: [
        { firm: "Shree Om Construction", category: "Residential (Bungalow, Row Houses)" },
        { firm: "Shivalay Construction", category: "Residential (Bungalow, Row Houses)" },
        { firm: "Kamakshie Constructions", category: "Residential (Standalone)" },
        { firm: "Nirman Developers", category: "Residential (Standalone)" },
        { firm: "Pride Builder's LLP", category: "Residential (Multi Building Project)" },
        { firm: "Bhate & Raje Construction Co. Pvt. Ltd.", category: "Commercial (Institutional / Hospitals / Recreational Centre / IT Parks)" },
        { firm: "Tejus Infratech LLP", category: "Commercial (Malls / Shopping Centre / Offices / Hostels)" },
        { firm: "Kangralkar Infrastructure", category: "Outside Pune (Commercial)" },
        { firm: "SCON Projects Pvt. Ltd.", category: "Industrial (Any Type, Any Size) – 1" },
        { firm: "Ratilal Bhagwandas Const. Comp.", category: "Industrial (Any Type, Any Size)" },
        { firm: "SCON Projects Pvt. Ltd.", category: "Industrial (Any Type, Any Size) – 2" },
        { firm: "T And T Infra Ltd", category: "Infrastructure (Bridges, Flyovers)" },
        { firm: "T And T Infra Ltd", category: "Infrastructure (ESR, GSR, STP, ETP etc.)" },
        { firm: "Vascon Engineers Ltd.", category: "Government (State, Central, Semi-Govt.)" },
        { firm: "S. S. Sathe Infra Pvt. Ltd.", category: "Government (State, Central, Semi-Govt.)" },
        { firm: "A P Associates", category: "Government (State, Central, Semi-Govt.)" },
        { firm: "Sumedha Infra Projects Pvt. Ltd.", category: "Infrastructure (Roads Projects)" },
        { firm: "Millennium Engineers & Contractors Ltd.", category: "Work up to Bare Shell" },
        { firm: "SUGAM Constructions", category: "Landscapes (Garden, Open Space)" },
        { firm: "Design Building Workshop, Pune", category: "Landscapes (Garden)" }
      ]
    },
    {
      year: "2023-24",
      editionLabel: "27th in Series",
      chiefGuest: "Shri. Ajit Gulabchand, Past President All India BAI",
      guestOfHonour: "Shri. Sunil Mundada, Vice President BAI; Shri. Sachin Deshmukh, State Chairman BAI Maharashtra",
      convenor: "Sunil Mate",
      chairman: "Harpreet Singh Anand",
      highlight: "Entries from outside Pune and a dedicated landscape category feature in this edition.",
      winners: [
        { firm: "GRIT – Environmental", category: "Residential (Bungalow, Row Houses)" },
        { firm: "Pride Builders LLP", category: "Residential (Housing Complex)" },
        { firm: "Nirman Developers", category: "Residential (Affordable Housing)" },
        { firm: "(K Raheja) Cavalcade Properties Pvt Ltd.", category: "Residential" },
        { firm: "Pride Builders LLP", category: "Commercial (Malls, Office, Institutional, Hotel, Theatre)" },
        { firm: "Phoenix Group – Hyderabad", category: "Commercial" },
        { firm: "Uddhav S. Gawade", category: "Outside Pune – Commercial" },
        { firm: "P C M C", category: "Industrial (Any Size, Any Type)" },
        { firm: "Scon Projects Pvt. Ltd.", category: "Industrial" },
        { firm: "Rohan Builders (India) Pvt Ltd.", category: "Infrastructure" },
        { firm: "A. S. Desai Infrastructure Pvt. Ltd.", category: "Infrastructure" },
        { firm: "Harsh Construction Pvt Ltd.", category: "Government" },
        { firm: "Millennium Engineers & Contractors Ltd.", category: "Work up to Bare Shell" },
        { firm: "Across Nodes Transit Solution", category: "BBP" },
        { firm: "Vruksha Landscapes", category: "Landscapes (Horticulture work etc.)" }
      ]
    },
    {
      year: "2022-23",
      editionLabel: "26th in Series",
      chiefGuest: "Shri. Rajendra Athawale, Vice President BAI West Zone",
      guestOfHonour: "Shri. Dattatray Mule, State Chairman BAI Maharashtra",
      convenor: "Sunil Mate",
      chairman: "Ashok Atkekar",
      highlight: "Twelve awards, including the first landscape award of the modern category structure.",
      winners: [
        { firm: "SCON Projects Pvt. Ltd.", category: "Residential (Bungalow, Row Houses, Standalone Building)" },
        { firm: "Rohan Builders (India) Pvt Ltd.", category: "Residential (Housing Complex)" },
        { firm: "B. G. Shirke Construction Technology Pvt. Ltd.", category: "Residential" },
        { firm: "Ratnarup Projects Pvt. Ltd.", category: "Commercial (Malls, Office, Institutional, Hotel, Hospital, Theatre)" },
        { firm: "Ratilal Bhagwandas Construction Company", category: "Industrial Construction Projects" },
        { firm: "Suroj Buildcon Pvt. Ltd.", category: "Industrial Construction Projects" },
        { firm: "T and T Infra Ltd.", category: "Infrastructure (Bridges, Flyovers, ESR, Metro Stations)" },
        { firm: "Ajwani Infrastructure Pvt. Ltd.", category: "Infrastructure" },
        { firm: "B G Shirke Construction Technology Pvt Ltd", category: "Government (State & Central), Semi-Govt., Public Works" },
        { firm: "Shubham EPC Private Ltd.", category: "Government" },
        { firm: "Millennium Engineers & Contractors Pvt Ltd.", category: "Work up to Bare Shell (includes RCC, Masonry and Plaster works)" },
        { firm: "Sugam Construction", category: "Landscapes (Horticulture work etc.)" }
      ]
    },
    {
      year: "2021-22",
      editionLabel: "25th in Series — Silver Jubilee",
      chiefGuest: "Shri. R. N. Gupta, President All India BAI",
      guestOfHonour: "Shri. Atul Gadgil, Director (Works), Metro Rail Corporation Ltd.",
      convenor: "",
      chairman: "Jai Pinjani",
      highlight: "The Silver Jubilee edition, marking twenty-five years of the competition.",
      winners: [
        { firm: "Gera Developments Pvt. Ltd.", category: "Residential (Bungalow, Row Houses)" },
        { firm: "Vilas Javdekar Eco Shelters Pvt. Ltd.", category: "Residential (Housing Complex)" },
        { firm: "Pride Builder's LLP", category: "Residential (Affordable Housing)" },
        { firm: "City Corporation Limited", category: "Commercial (Malls, Office, Institutional, Hotel, Hospital, Theatre)" },
        { firm: "SCON Projects Pvt. Ltd.", category: "Industrial (Any Size, Any Type)" },
        { firm: "T and T Infra Ltd.", category: "Infrastructure" },
        { firm: "Raj Path Infracon Private Limited", category: "Government" },
        { firm: "Millennium Engineers & Contractors Ltd.", category: "Work up to Bare Shell" }
      ]
    },
    {
      year: "2020-21",
      editionLabel: "24th in Series",
      chiefGuest: "",
      guestOfHonour: "",
      convenor: "",
      chairman: "Manoj Deshmukh",
      highlight: "No chief guest is recorded for this edition in the booklet.",
      winners: [
        { firm: "Pride Builders LLP", category: "Residential (Standalone Bldg)" },
        { firm: "Pride Builders LLP", category: "Residential (Housing Complex)" },
        { firm: "B. G. Shirke Construction Technology Pvt. Ltd", category: "Residential (Affordable Housing)" },
        { firm: "Ratnarup Projects Pvt. Ltd.", category: "Commercial" },
        { firm: "Bhate & Raje Construction Co. Pvt. Ltd.", category: "Industrial" },
        { firm: "T and T Infra Ltd.", category: "Infrastructure" },
        { firm: "Vruksha Landscapes", category: "Infrastructure" },
        { firm: "SCON Projects Pvt. Ltd.", category: "Government" },
        { firm: "Millennium Engineers & Contractors Ltd", category: "Work up to Bare Shell" }
      ]
    },
    {
      year: "2019-20",
      editionLabel: "23rd in Series",
      chiefGuest: "Shri. Prataprao G. Pawar, Chairman, Sakal Papers Pvt. Ltd.",
      guestOfHonour: "Shri. Sachin Chandra, President All India BAI; Shri. Vikram Kumar (IAS), Commissioner PMRDA Pune",
      convenor: "Jai Pinjani",
      chairman: "Pradeep Garge",
      highlight: "The R1/R2/R3 residential sub-categories are used for the first time in this edition.",
      winners: [
        { firm: "Gera Developments Pvt. Ltd.", category: "Residential (R1) — Bungalow, Row Houses, Standalone Buildings" },
        { firm: "B. G Shirke Construction Technology Pvt. Ltd", category: "Residential (R2) — Housing Complex" },
        { firm: "B. G Shirke Construction Technology Pvt. Ltd", category: "Residential (R3) — Affordable Housing" },
        { firm: "Nyati Engineers & Consultants", category: "Commercial — Malls, Office, Institution, Hotel, Hospital, Theater" },
        { firm: "SCON Project Pvt Ltd.", category: "Industrial — Any Size, Any Type" },
        { firm: "J. Kumar Infraprojects Ltd.", category: "Infrastructure — Bridge, Flyover, ESR etc." },
        { firm: "S. J. Contracts Pvt. Ltd.", category: "Work up to Bare Shell" },
        { firm: "K. R. Traders", category: "Government, Semi Government, Public Work" },
        { firm: "S. T. Biradar", category: "Work up to Bare Shell" }
      ]
    },
    {
      year: "2018-19",
      editionLabel: "22nd in Series",
      chiefGuest: "Shri. A. Puhazhendi, President All India BAI",
      guestOfHonour: "Shri Pratap B. Salunkhe, Vice President BAI West Zone",
      convenor: "Nandkumar Jethani",
      chairman: "Jagannath Jadhav",
      highlight: "",
      winners: [
        { firm: "Vaichal Construction Pvt. Ltd.", category: "Residential (Bungalow, Row Houses, Standalone Buildings)" },
        { firm: "Pride Builder's LLP", category: "Residential (Housing Complex)" },
        { firm: "Kamakshie Constructions", category: "Commercial" },
        { firm: "RMK Infrastructure Pvt. Ltd.", category: "Industrial" },
        { firm: "RMK Infrastructure Pvt. Ltd.", category: "Infrastructure" },
        { firm: "S J Contracts Pvt. Ltd.", category: "Well Equipped, Well Mechanized" },
        { firm: "V M Matere Infrastructures (I) Pvt. Ltd.", category: "Government" },
        { firm: "Millennium Engineers & Contractors Pvt. Ltd.", category: "Work up to Cold Shell (RCC, Masonry and Plaster Works)" }
      ]
    },
    {
      year: "2017-18",
      editionLabel: "21st in Series",
      chiefGuest: "Mr. Kiran Gitte, Metropolitan Commissioner & Chief Executive Officer (CEO) of Pune Metro (PMRDA)",
      guestOfHonour: "Mr. V V Gaikwad, (Retd) Secretary, Water Resources, Govt of Maharashtra",
      convenor: "Sunil Mate",
      chairman: "Siddharth Shah",
      highlight: "The Young Entrepreneurs award category features in this edition.",
      winners: [
        { firm: "Ana Constructors", category: "Residential (Bungalow, Row Houses, Standalone Buildings)" },
        { firm: "Mohor Housing LLP", category: "Residential (Housing Complex)" },
        { firm: "B G Shirke Construction Technology Pvt. Ltd.", category: "Residential (Affordable Housing)" },
        { firm: "S J Contracts Pvt. Ltd.", category: "Commercial (Malls, Office, Institution, Hotel, Hospital, Theatre)" },
        { firm: "Precast India Infrastructures Pvt. Ltd.", category: "Industrial (Any Size, Any Type)" },
        { firm: "J Kumar Infra Project Ltd.", category: "Infrastructure (Bridges, Flyovers, ESR etc.)" },
        { firm: "Shubham Civil Projects Pvt. Ltd.", category: "Government (Semi-Govt, Public Work)" },
        { firm: "S J Contracts Pvt. Ltd.", category: "Well Equipped, Well Mechanized Site" },
        { firm: "Gargate & Sons", category: "Jury's Recommendation Award" },
        { firm: "Mr. Saurabh Jangle", category: "Young Entrepreneurs Award" },
        { firm: "Mr. Kapilesh Ajit Bhate", category: "Certificate of Commendation (Young Entrepreneurs)" }
      ]
    },
    {
      year: "2016-17",
      editionLabel: "20th in Series",
      chiefGuest: "Shri. Abhai Sinha, Director General (CPWD)",
      guestOfHonour: "Shri L. Moorthy, President All India BAI",
      convenor: "Manoj Deshmukh",
      chairman: "Mahesh Mirani",
      highlight: "",
      winners: [
        { firm: "Paranjape Schemes Construction Ltd.", category: "Residential — Single Building" },
        { firm: "P Square Builders LLP", category: "Residential — Multiple Building" },
        { firm: "B. G. Shirke Construction & Technology Pvt. Ltd.", category: "Residential (Affordable Housing / Semi Urban)" },
        { firm: "Ratnarup Projects Pvt. Ltd.", category: "Commercial" },
        { firm: "Precast India Infrastructures Pvt. Ltd.", category: "Industrial" },
        { firm: "J. Kumar Infra Projects Ltd.", category: "Infrastructure" },
        { firm: "Shubham Civil Projects Pvt. Ltd.", category: "Government" },
        { firm: "S J Contracts Pvt. Ltd.", category: "Well Equipped, Well Mechanized Site" },
        { firm: "Precast India Infrastructures Pvt. Ltd.", category: "Jury's Recommendation" }
      ]
    },
    {
      year: "2015-16",
      editionLabel: "19th in Series",
      chiefGuest: "Dr. E. Sreedharan, Principal Adviser / DMRC & LMRC",
      guestOfHonour: "Mr. Lalchand Sharma, President All India BAI",
      convenor: "Jagannath S Jadhav",
      coConvenor: "Manoj Deshmukh",
      chairman: "R B Suryawanshi",
      highlight: "",
      winners: [
        { firm: "Ana Constructions", category: "Residential (Bungalow)" },
        { firm: "Lunkad Realty", category: "Residential (Apartment)" },
        { firm: "Bhate & Raje Construction Company Pvt. Ltd.", category: "Commercial — Institutional, Hotel, Hospital, Cinema" },
        { firm: "Ratilal Bhagwandas Construction Company Pvt. Ltd.", category: "Industrial" },
        { firm: "J Kumar Infra Projects Ltd.", category: "Infrastructure" },
        { firm: "B. G. Shirke Construction Technology Pvt. Ltd.", category: "Government" },
        { firm: "Bhate & Raje Construction Company Pvt. Ltd.", category: "Well Equipped / Well Mechanised" },
        { firm: "Nyati Builders", category: "Young Entrepreneur" },
        { firm: "Sobha Ltd. (Pune)", category: "Jury's Recommendation Award" },
        { firm: "V M Matere Infrastructure (I) Pvt. Ltd.", category: "Jury's Recommendation Award" }
      ]
    },
    {
      year: "2014-15",
      editionLabel: "18th in Series",
      chiefGuest: "Dr. P R Swarup, Director General CIDC",
      guestOfHonour: "Mr. Sushanta Kumar Basu, President All India BAI",
      convenor: "Nandkumar Jethani",
      coConvenor: "Sanjay Vaichal",
      chairman: "C S Parhar",
      highlight: "",
      winners: [
        { firm: "Architectonics Design Consultancy Pvt Ltd", category: "Residential (Bungalow, Single Unit)" },
        { firm: "Pride Purple Group", category: "Residential (Apartment, Complex)" },
        { firm: "Ratnarup Projects Pvt. Ltd.", category: "Commercial (Malls, Office)" },
        { firm: "Kangralkar Associates", category: "Commercial (Institution, Hotel, Hospital)" },
        { firm: "Ratilal Bhagwandas", category: "Industrial" },
        { firm: "Patel Construction Company", category: "Infrastructure" },
        { firm: "Bhate & Raje Construction Pvt. Ltd.", category: "Well Equipped & Mechanised Site" },
        { firm: "PVM Construction Pvt. Ltd.", category: "Government" },
        { firm: "Mr. Amit Avinash Bhosale", category: "Young Entrepreneur" },
        { firm: "Mr. Nilesh Chavan", category: "Young Entrepreneur" },
        { firm: "Naman Associates", category: "Juries Recommendation Award" }
      ]
    },
    {
      year: "2013-14",
      editionLabel: "17th in Series",
      chiefGuest: "Maj Gen R K Mattu vsm, Chief Engineer, Head Quarters, Southern Command",
      guestOfHonour: "Mr. B D Yamgar, Chief Engineer, Maharashtra Jeevan Pradhikarn, PMCS",
      convenor: "Neelkanth S Joshi",
      coConvenor: "Nandkumar Jethani",
      chairman: "Jaideep Raje",
      highlight: "Awards this year were split between the BAI–Shirke and BAI–Universal award streams.",
      winners: [
        { firm: "City Corporation Limited", category: "Residential, Apartment, Complex (BAI–Shirke Award)" },
        { firm: "Lunkad Realty", category: "Commercial, Offices, Malls etc. (BAI–Universal Award)" },
        { firm: "Adwitya Projects", category: "Commercial, Institutional, Hotel, Hospital, Cinema (BAI–Universal Award)" },
        { firm: "Bhate & Raje Construction Co. Pvt. Ltd.", category: "Industrial (BAI–Shirke Award)" },
        { firm: "B G Shirke Construction Technology Pvt. Ltd.", category: "Infrastructure (BAI–Shirke Award)" },
        { firm: "Horizon Construction", category: "Government (BAI–Shirke Award)" },
        { firm: "S J Contracts Pvt. Ltd.", category: "Well Equipped / Well Mechanised (BAI–Universal Award)" },
        { firm: "Gokhale Constructions", category: "Young Entrepreneur (BAI–Universal Award)" },
        { firm: "Sobha Developers Ltd.", category: "Jury's Recommendation (BAI–Universal Award)" },
        { firm: "Deep Enterprises", category: "Residential, Bungalow, Single Unit — Certificate of Commendation (BAI–Universal Award)" }
      ]
    },
    {
      year: "2012-13",
      editionLabel: "16th in Series",
      chiefGuest: "B. Seenaiah, President, All India BAI",
      guestOfHonour: "",
      convenor: "Neelkanth S Joshi",
      coConvenor: "Nandkumar Jethani",
      chairman: "Subhash Deshpande",
      highlight: "Pune Municipal Corporation received a Commendation Award (Trophy) in the Government category.",
      winners: [
        { firm: "Paranjape Schemes Construction Ltd.", category: "Residential" },
        { firm: "Adwitya Projects (I) P. Ltd.", category: "Commercial (I Position)" },
        { firm: "Narendra Bakale Constructions", category: "Commercial (II Position)" },
        { firm: "SCON Projects P. Ltd.", category: "Industrial" },
        { firm: "Devi Construction Company", category: "Well Equipped / Well Mechanised" },
        { firm: "Tricon Infra Buildtech Pvt. Ltd.", category: "Young Entrepreneur" },
        { firm: "Om Engineers and Builders", category: "Jury's Recommendation" },
        { firm: "Pune Municipal Corporation", category: "Government, Semi-Govt., Public Works — Commendation Award (Trophy)" },
        { firm: "Ajwani Infrastructure P. Ltd.", category: "Infrastructure — Certificate of Commendation" }
      ]
    },
    {
      year: "2011-12",
      editionLabel: "15th in Series",
      chiefGuest: "Dr. Prem C Jain, Chairman – Indian Green Building Council",
      guestOfHonour: "",
      convenor: "Subhash Deshpande",
      chairman: "Subhash Deshpande",
      highlight: "",
      winners: [
        { firm: "Annachhatre & Gokhale Constructions", category: "Residential Complexes" },
        { firm: "Bhate & Raje Construction Company Pvt. Ltd.", category: "Large Industrial Project" },
        { firm: "Patel Construction Company", category: "Infrastructure Projects" },
        { firm: "Vascon Engineers Ltd.", category: "Well Mechanized Project" },
        { firm: "Lunkad Realty", category: "Interior Works" },
        { firm: "S T Biradar Engineers & Contractors Pvt. Ltd.", category: "Juries' Recommendation Award" },
        { firm: "Lunkad Realty", category: "Best out of Best" }
      ]
    },
    {
      year: "2010-11",
      editionLabel: "14th in Series",
      chiefGuest: "Mr. Bhagwan Deokar, President, All India BAI",
      guestOfHonour: "",
      convenor: "Nandkumar Jethani",
      chairman: "Neelkanth S Joshi",
      highlight: "",
      winners: [
        { firm: "Rohan Builders (I) Pvt Ltd.", category: "Residential — Group Housing Scheme" },
        { firm: "Vaichal Constructions Pvt. Ltd.", category: "Industrial (Small)" },
        { firm: "Ratilal Bhagwandas Construction Co. Pvt. Ltd.", category: "Industrial (Large)" },
        { firm: "Ghalsasi Constructions Pvt. Ltd.", category: "Commercial — Institutional" },
        { firm: "T & T Group, Civil Engineers & Contractors", category: "Infrastructure" },
        { firm: "Millennium Engineers & Contractors Pvt. Ltd", category: "Well Equipped & Mechanised Site" },
        { firm: "Sobha Developers Ltd.", category: "Best of The Best" },
        { firm: "Lunkad Realty", category: "Juries Recommendation Award" }
      ]
    },
    {
      year: "2009-10",
      editionLabel: "13th in Series",
      chiefGuest: "Mr. A K Yussouf, President, All India BAI",
      guestOfHonour: "",
      convenor: "Neelkanth S Joshi",
      coConvenor: "Raman T Changede",
      chairman: "Neelkanth S Joshi",
      highlight: "",
      winners: [
        { firm: "R. B. Chaphalkar Homes Pvt Ltd", category: "Residential — Housing Scheme (II Position)" },
        { firm: "Millennium Engineers & Contractors Pvt Ltd", category: "Residential — Bungalow and Row Houses (II Position)" },
        { firm: "Devi Constructions Company", category: "Industrial (I Position)" },
        { firm: "Akruti Projects", category: "Industrial (II Position)" },
        { firm: "Aditya Constructions", category: "Industrial (Certificate of Special Appreciation)" },
        { firm: "Mohanlal Mathrani Construction Pvt. Ltd.", category: "Infrastructure (Certificate of Special Appreciation)" },
        { firm: "Lunkad Realty", category: "Commercial (I Position)" },
        { firm: "Ratilal Bhagwandas Construction Co. Pvt. Ltd.", category: "Commercial (II Position)" },
        { firm: "Akruti Projects", category: "Commercial (Certificate of Special Appreciation)" },
        { firm: "Shobha Bhopatkar", category: "Landscape" },
        { firm: "Vascon Engineers Ltd.", category: "Well Equipped & Mechanised Site" },
        { firm: "Rohan Builders (India) Pvt. Ltd.", category: "Well Equipped & Mechanised Site" },
        { firm: "Bakale Constructions", category: "Juries Recommendation Award" }
      ]
    },
    {
      year: "2008-09",
      editionLabel: "12th in Series",
      chiefGuest: "Maj. Gen. S S Sengupta vsm, Chief Engineer Head Quarters – Southern Command",
      guestOfHonour: "Mr. Ashok Khurana, Chief Engineer, CPWD (West Zone)",
      convenor: "Neelkanth S Joshi",
      coConvenor: "Raman T Changede",
      chairman: "R B Krishnani",
      highlight: "",
      winners: [
        { firm: "Ana Constructions", category: "Residential — Housing Scheme (Certificate of Special Appreciation)" },
        { firm: "Lunkad Realty", category: "Residential — Housing Scheme (I Position)" },
        { firm: "Bhate & Raje Construction Co Pvt Ltd", category: "Residential — Bungalow and Row Houses (I Position)" },
        { firm: "Shree Sai Erectors", category: "Industrial — Small Scale (Certificate of Special Appreciation)" },
        { firm: "Ratilal Bhagwandas Construction Co. Pvt. Ltd.", category: "Industrial — Small Scale (I Position)" },
        { firm: "Devi Constructions Company", category: "Industrial — Large Scale (I Position)" },
        { firm: "Tejaswini Constructions", category: "Infrastructure (I Position)" },
        { firm: "M. B. Chitale Constructions", category: "Commercial (I Position)" },
        { firm: "Bhate & Raje Construction Co Pvt Ltd", category: "Well Equipped & Mechanised Site (I Position)" },
        { firm: "Millennium Engineers & Contractors Pvt. Ltd.", category: "Juries Recommendation Award" },
        { firm: "Sobha Developers Ltd.", category: "Best of The Best" }
      ]
    },
    {
      year: "2007-08",
      editionLabel: "11th in Series",
      chiefGuest: "Mr. P R Mundle, President, All India BAI",
      guestOfHonour: "Mr. Ashok Sinha, Chief Engineer – MES Pune Zone",
      convenor: "Neelkanth S Joshi",
      coConvenor: "Ashok Atkekar",
      chairman: "Sanjay Vaichal",
      highlight: "",
      winners: [
        { firm: "Kumar Properties", category: "Residential (I Position)" },
        { firm: "Amit Enterprises", category: "Residential (II Position)" },
        { firm: "Madhav Limaye & Associates", category: "Residential (II Position)" },
        { firm: "S. J. Construction", category: "Commercial (I Position)" },
        { firm: "Sobha Developers Ltd.", category: "Commercial (II Position)" },
        { firm: "I.V.R.C.L Infrastructures & Project Ltd.", category: "Infrastructure (II Position)" },
        { firm: "S. J. Constructions", category: "Industrial (II Position)" },
        { firm: "Bhate & Raje Constructions Pvt Ltd", category: "Well Equipped & Well Mechanized Site" },
        { firm: "Devi Construction Co. Pvt. Ltd.", category: "Best of The Best" },
        { firm: "Vascon Engineers Pvt. Ltd.", category: "Juries Recommendation Award" }
      ]
    },
    {
      year: "2006-07",
      editionLabel: "10th in Series",
      chiefGuest: "Maj. Gen. Brajesh Kumar, Chief Engineer – Head Quarters Southern Command",
      guestOfHonour: "Mr. C. Raghava Reddy, President All India BAI; Mr. Bikramjit Ahluwalia, Vice President BAI (North Zone)",
      convenor: "Neelkanth S Joshi",
      coConvenor: "Ashok Atkekar",
      chairman: "",
      highlight: "",
      winners: [
        { firm: "Devi Constructions Company", category: "Commercial Buildings (II Position)" },
        { firm: "Vascon Engineers Pvt Ltd.", category: "Commercial Buildings (II Position)" },
        { firm: "Omega Promoters Pvt Ltd.", category: "Residential Buildings (Appreciation Award)" },
        { firm: "Lunkad Realty", category: "Residential Buildings (I Position)" },
        { firm: "Madhav Limaye Associates", category: "Residential Buildings (II Position)" },
        { firm: "Ivrcl Infrastructure & Project Ltd.", category: "Infrastructure (I Position)" },
        { firm: "Prachi Construction Company", category: "Infrastructure (Appreciation Award)" },
        { firm: "Associated Constructions", category: "Industrial Buildings (Appreciation Award)" },
        { firm: "Rohan Builders (India) Pvt Ltd.", category: "BAI – Universal Well Equipped & Mechanised Project Award" },
        { firm: "Ivrcl Infrastructure & Project Ltd.", category: "BAI – Universal Well Equipped & Mechanised Project Award" },
        { firm: "Rohan Builders (India) Pvt Ltd.", category: "BAI – Birla Super Best of The Best Structures Award" }
      ]
    },
    {
      year: "2005-06",
      editionLabel: "9th in Series",
      chiefGuest: "Mr. Dilip Band, Commissioner PCMC",
      guestOfHonour: "Mr. B N Dikshit, President All India BAI; Mr. Naresh Grover, Vice President (West Zone)",
      convenor: "Ashok Atkekar",
      chairman: "",
      highlight: "",
      winners: [
        { firm: "Kamdar Constructions", category: "Residential (I Position)" },
        { firm: "Rohan Builders", category: "Residential (II Position)" },
        { firm: "Vascon Engineers Pvt. Ltd.", category: "Commercial (I Position)" },
        { firm: "Sobha Space Private Ltd.", category: "Commercial (II Position)" },
        { firm: "Bhate & Raje Constructions Co. Pvt. Ltd.", category: "Industrial (I Position)" },
        { firm: "Ratilal Bhagwandas Pvt. Ltd.", category: "Industrial (II Position)" },
        { firm: "S.M.S. Pvt Ltd", category: "Infrastructure (I Position)" },
        { firm: "Vaichal Constructions Pvt Ltd.", category: "Jury's Recommendation Award" },
        { firm: "Devi Constructions Company", category: "BAI – Birla Super Best of the Best Award" }
      ]
    },
    {
      year: "2004-05",
      editionLabel: "8th in Series",
      chiefGuest: "Mr. Nitin Kareer, Commissioner PMC",
      guestOfHonour: "Mr. J B Sharma, Chief Engineer MES Pune Zone",
      convenor: "Ashok Atkekar",
      chairman: "",
      highlight: "",
      winners: [
        { firm: "V. Y. Javdekar Const. Pvt Ltd.", category: "Residential (I Position)" },
        { firm: "Kamdar Construction", category: "Residential (II Position)" },
        { firm: "Millennium Engineers & Contractor Pvt Ltd.", category: "Commercial (I Position)" },
        { firm: "Nyati Builders Pvt Ltd.", category: "Commercial (II Position)" },
        { firm: "S.M.S. Pvt. Ltd.", category: "Infrastructure (I Position)" },
        { firm: "Petron Civil Engg Pvt. Ltd.", category: "Infrastructure (II Position)" },
        { firm: "Ratilal Bhagwandas", category: "Institutional (I Position)" },
        { firm: "Om Engineers Builders", category: "Jury's Recommendation Award" },
        { firm: "B. J. Samson Constructions", category: "Special Project" },
        { firm: "Vascon Engineers Pvt Ltd.", category: "BAI – Birla Super Best of The Best Award" }
      ]
    },
    {
      year: "2003-04",
      editionLabel: "7th in Series",
      chiefGuest: "Mr. Prataraoji Pawar, Director SAKAL",
      guestOfHonour: "Mr. Kumar Gera",
      convenor: "Ashok Atkekar",
      chairman: "",
      highlight: "",
      winners: [
        { firm: "Petron Civil Engineering Co.", category: "Infrastructures" },
        { firm: "Ratilal Bhagwandas Construction Co.", category: "Industrial Buildings" },
        { firm: "Kakkad Constructions & Engineering Co.", category: "Industrial Buildings" },
        { firm: "Lunkad Housing Corporation", category: "Residential Buildings (I Position)" },
        { firm: "Vascon Engineers Pvt Ltd.", category: "Residential Buildings (I Position)" },
        { firm: "R. B. Chaphalkar Constructions Co.", category: "Residential Buildings (II Position)" },
        { firm: "Devi Construction", category: "Commercial Buildings (II Position)" },
        { firm: "M. B. Chitale Constructions", category: "Commercial Buildings (II Position)" },
        { firm: "Suresh Athavale", category: "Residential Buildings (Juries' Recommendation Award)" },
        { firm: "Bhate & Raje Construction Co. Pvt. Ltd", category: "Commercial Buildings (Best Structure Award)" }
      ]
    },
    {
      year: "2002-03",
      editionLabel: "6th in Series",
      chiefGuest: "Mr. Bramh Datt, President All India BAI",
      guestOfHonour: "Maj. Gen. Gautam Datt, Chief Engineer Head Quarters, Southern Command",
      convenor: "Ashok Atkekar",
      chairman: "",
      highlight: "",
      winners: [
        { firm: "Millennium Engg & Constr P Ltd", category: "Special Structure" },
        { firm: "R. B. Chaphalkar Construction Co.", category: "Residential Apartment" },
        { firm: "R. S. Construction", category: "Residential Apartment" },
        { firm: "Lunkad Housing Corporation", category: "Group Housing – Residential" },
        { firm: "Gawade Construction", category: "Group Housing – Residential" },
        { firm: "Rohan Builders I Pvt Ltd.", category: "Industrial" },
        { firm: "Bhate & Raje Constr. Co P Ltd.", category: "Industrial" },
        { firm: "Ratilal Bhagwandas Constr. Co.", category: "Industrial" },
        { firm: "Khivsara Construction", category: "Industrial" },
        { firm: "Rohan Builders I Pvt Ltd.", category: "Institutional" },
        { firm: "Petron Civil Engg Pvt Ltd.", category: "Special Purpose Structure" },
        { firm: "Mr. R. B. Krishnani", category: "Special Purpose Structure" },
        { firm: "Bhate & Raje Constr Co Pvt Ltd.", category: "Residential – Bungalow" },
        { firm: "Om Engineers & Builders", category: "Commercial" }
      ]
    },
    {
      year: "2001-02",
      editionLabel: "5th in Series",
      chiefGuest: "Mr. Bhagwan J. Deokar, Vice President BAI (West Zone)",
      guestOfHonour: "Mr. P M Harshe, Trustee BAI Hqrs.",
      convenor: "Neelkanth S Joshi",
      coConvenor: "Ashok Atkekar",
      chairman: "",
      highlight: "The first year for which chief guest records are published in the booklet.",
      winners: [
        { firm: "Ameya Developers Pvt Ltd.", category: "Special Structure – Bridge at Dharamatar" },
        { firm: "R B Krishnani", category: "Special Structure – Design, Construction & Testing of RCC ESR of 22.5 lacs Ltr." },
        { firm: "Raja Bahadur Mills Ltd", category: "Commercial" },
        { firm: "Shonan Engineering Works Ltd", category: "Specialized Structure – Designing & Construction RCC / ESR" },
        { firm: "H N Bhat & Co.", category: "Specialized Structure – Sewage Treatment Plant" },
        { firm: "Rohan Construction Co.", category: "Residential Building – Bungalow / Row House" },
        { firm: "R B Chaphalkar Const. Co.", category: "Residential Building – Bungalow / Row House" },
        { firm: "Nyati Engineering & Consultants", category: "Residential Building – Ownership Scheme" },
        { firm: "Associated Civil Engg. Services", category: "Residential Building – Ownership Scheme" },
        { firm: "Choice Group & J P Venture", category: "Residential Building – Ownership Scheme" },
        { firm: "Nyati Engineering & Consultants", category: "Institutional / Public Building" },
        { firm: "Kalbhor Associates, Baramati", category: "Institutional" },
        { firm: "Sanjay Vaichal", category: "Institutional" }
      ]
    },
    {
      year: "2000-01",
      editionLabel: "4th in Series",
      chiefGuest: "",
      guestOfHonour: "",
      convenor: "Neelkanth S Joshi",
      coConvenor: "Ashok Atkekar",
      chairman: "",
      highlight: "",
      winners: [
        { firm: "Vascons Engineers Ltd.", category: "Residential Bungalow" },
        { firm: "Nyati Engineers", category: "Residential Complex" },
        { firm: "Ishwar Construction", category: "Commercial Building" },
        { firm: "D.S.K. Developers Ltd.", category: "Industrial Building" },
        { firm: "Rohan Builders (I) Pvt. Ltd.", category: "Bldg. for Software Industries" },
        { firm: "Style Interiors, Decorators & Civil Contractors", category: "Major renovation & reconstruction of McDonald's family restaurant" }
      ]
    },
    {
      year: "1999-2000",
      editionLabel: "3rd in Series",
      chiefGuest: "",
      guestOfHonour: "",
      convenor: "Neelkanth S Joshi",
      coConvenor: "Ashok Atkekar",
      chairman: "",
      highlight: "",
      winners: [
        { firm: "Ameya Developers Pvt. Ltd.", category: "Bridges" },
        { firm: "Sanjay V. Vaichal", category: "Industrial Building" },
        { firm: "Ishwar Construction — Parmar Trade Centre", category: "Commercial Building" },
        { firm: "D.S.K. Developers Ltd. — Toyota Showroom", category: "Industrial Building" },
        { firm: "Rohan Builders (I) Pvt. Ltd.", category: "Bldg. for Software Industries" }
      ]
    },
    {
      year: "1998-99",
      editionLabel: "2nd in Series",
      chiefGuest: "",
      guestOfHonour: "",
      convenor: "Neelkanth S Joshi",
      coConvenor: "Ashok Atkekar",
      chairman: "",
      highlight: "",
      winners: [
        { firm: "R. B. Krishnani", category: "Elevated water reservoir" },
        { firm: "Ashoka Buildcon", category: "Private Building" },
        { firm: "Suresh Construction", category: "Public Building" },
        { firm: "Bharucha Motiwala", category: "HDFC Building" },
        { firm: "Shah Construction", category: "Residential Complex" },
        { firm: "Om Construction", category: "Certificate for Different Structure (Temple) — innovative FRP form work" },
        { firm: "Adept Construction", category: "Certificate — Public Building" }
      ]
    },
    {
      year: "1997-98",
      editionLabel: "1st in Series",
      chiefGuest: "",
      guestOfHonour: "",
      convenor: "Neelkanth S Joshi",
      coConvenor: "",
      chairman: "",
      highlight: "The inaugural edition of the competition.",
      winners: [
        { firm: "Ashoka Buildcon", category: "Hospital Building for Ruby Hall, Bund Garden Road" }
      ]
    }
  ],
  note: "Reproduced from the BAI Pune Centre WBSC 2026 booklet. The booklet does not record project names against winners, and does not publish a winners list for the 2025-26 edition."
};
