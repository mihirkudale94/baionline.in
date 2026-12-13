export const membershipPageData = {
  title: "Membership Application",
  subtitle: "Join the All-India Association of Engineering Construction Contractors & Builders",
  headOffice: {
    name: "Builders Association of India",
    tagline: "All-India Association of Engineering Construction Contractors & Builders",
    address: "G-1/G-20, 7th Floor, Commerce Centre, J. Dadajee Road, Tardeo, Mumbai 400034",
    phones: "022-2351 4802 · 022-2352 0507 · 022-2352 1328",
    email: "baihq.mumbai@gmail.com",
    website: "www.baionline.in",
    gstin: "27AAATB0212F1ZI",
    established: "Estd. 1941",
    network: "264+ Centres across India"
  },
  // Every Centre printed on the Head Office application form letterhead.
  centres: [
    "Adilabad", "Adityapur", "Adoor", "Agra", "Agra Cantt.", "Ahmedabad",
    "Ahmedabad West", "Ahmednagar", "Aligarh", "Allahabad", "Alleppy", "Aluva",
    "Ambikapur", "Amravati", "Amaravathi", "Amaravathi Capital", "Amaravathi Rural", "Anakapalle",
    "Anantnag", "Anantapur", "Andaman & Nicobar", "Angamali", "Aurangabad", "Avadi",
    "Baghpat", "Bangalore", "Baramati", "Bareilly", "Baroda", "Beed",
    "Bharuch", "Bhopal", "Bhubaneswar", "Bilaspur", "Butibori", "Calicut",
    "Chandigarh", "Changanacherry", "Chengai", "Chennai", "Chettinadu", "Chikkmagalur",
    "Chitradurga", "Coimbatore", "Danapur", "Delhi", "Delhi East Shahadra", "Delhi North",
    "Delhi South", "Delhi West", "Dhanbad", "Dharapuram", "Dhule", "Dehradun",
    "Dindigul", "Durgapur", "Durg-Bhillai", "Erode", "Ettumanoor", "Faridabad",
    "Gautam Buddha Nagar", "Gandhinagar", "Ghaziabad", "Goa", "Greater Hyderabad", "Greater Jaipur",
    "Greater Noida", "Guntur", "Gurgaon", "Guwahati", "Haldia", "Hapur",
    "Hasan", "Hosur", "Hyderabad", "Ichalkaranji", "Idukki", "Indore",
    "Jabalpur", "Jagdalpur", "Jaipur", "Jalgaon", "Jaisalmer", "Jammu",
    "Jamshedpur", "Jangaon", "Jayankondam", "Jodhpur", "Kalpakkam", "Kallakurichi",
    "Kamareddy", "Kanchipuram", "Kanker", "Kannur", "Kanpur", "Kanpur–South",
    "Kanyakumari", "Karaikal", "Karimnagar", "Karnal", "Karnavati", "Karur",
    "Kavali", "Khammam", "Kochi", "Kodaikanal", "Kodungullar", "Kokapet",
    "Kolhapur", "Kolkata", "Kollam", "Kottayam", "Kovilpatti", "Kumbakonam",
    "Kundli", "Latur", "L.B. Nagar", "Loni", "Lucknow", "Madhuranthakam",
    "Madurai", "Mahaboobnagar", "Malappuram", "Malegaon", "Mangalore", "Mandya",
    "Mayiladuthurai", "Medachal", "Medak", "Meerut", "Meerut Cantt.", "Modinagar",
    "Mohali", "Moradabad", "Moradabad Nor. Rly.", "Mumbai", "Muvattupuzha", "Muzaffarnagar",
    "Mysore", "Nagapattnam", "Nagpur", "Nalgonda", "Namakkal", "Nanded",
    "Nandurbar", "Nasik", "Nellore", "Neyveli", "Nilgiri", "Nizamabad",
    "NTR", "Ongole", "Palakkad", "Palani", "Pandharpur", "Panipat",
    "Parbhani", "Pathanamthitta", "Patna", "Perambalur", "Perumbavoor", "Phaltan",
    "Pink City Jaipur", "Pondicherry", "Ponneri", "Poonamallee", "Por-Ramangamdi", "Pudukkottai",
    "Pune", "Raichur", "Raigad", "Raipur", "Rajahmundry", "Rajapalayam",
    "Rajkot", "Rajnandgaon", "Ramanathapuram", "Ranchi", "Ranga Reddy", "Ravulapalem",
    "Sahibabad", "Salem", "Sangamner", "Sangli", "Satara", "Secunderabad",
    "Shahda", "Shimala", "Shimoga", "Siddipet", "Silchar", "Siliguri",
    "Sitapur", "Solapur", "South-East Delhi", "Srinagar", "Surat", "Tambaram",
    "Tanuku", "Tenkasi", "Tezpur", "Thanjavur", "Theni", "Thiruporur",
    "Thiruthuraipoondi", "Thiruvalla", "Thiruvannamalai", "Thiruvarur", "Thripunithura", "Thrissur",
    "Tiruchirapalli", "Tirunelveli", "Tirupati", "Tirupur", "Tiruvallur", "Thiruvananthapuram",
    "Tuticorin", "Udumalpet", "Udupi", "Ulhasnagar", "Vaddeswaram SABCA", "Vellore",
    "Vijayawada", "Vikarabad", "Villupuram", "Visakhapatnam", "Vizag Steel City", "Wai",
    "Warangal", "Western U.P. Electrical", "Yadadri", "YSR Kadapa"
  ],
  applicationForm: {
    label: "Membership Application Form",
    file: "/documents/Membership-Application-Form-HQ-2026.pdf",
    size: "65 KB",
    pages: "2 Pages",
    note: "Issued by BAI Head Office, Mumbai. Complete it in BLOCK LETTERS, strike out whatever does not apply, and affix the rubber stamp of the company."
  },
  feeStructure: {
    note: "Subscription amounts and the GST shown are exactly as printed in the membership subscription table on the Head Office application form.",
    plans: [
      {
        id: "annual",
        name: "Annual Membership",
        total: "4,087",
        cycle: "per year",
        breakup: [
          { label: "Entrance Fee", value: "100" },
          { label: "Annual Subscription", value: "3,194" },
          { label: "Indian Construction Subscription", value: "200" },
          { label: "GST", value: "593" }
        ]
      },
      {
        id: "patron",
        name: "Patron Membership",
        total: "29,700",
        cycle: "one time",
        breakup: [
          { label: "One Time Subscription", value: "25,000" },
          { label: "Indian Construction Subscription", value: "200" },
          { label: "GST", value: "4,500" }
        ]
      },
      {
        id: "affiliated",
        name: "Affiliated Association Patron",
        total: "35,400",
        cycle: "one time",
        breakup: [
          { label: "One Time Subscription", value: "30,000" },
          { label: "GST", value: "5,400" }
        ]
      },
      {
        id: "corporate",
        name: "Corporate Membership",
        total: "3,65,800",
        cycle: "one time + annual",
        breakup: [
          { label: "One Time Subscription", value: "3,00,000" },
          { label: "Annual Subscription", value: "10,000" },
          { label: "GST", value: "55,800" }
        ]
      }
    ]
  },
  eligibility: {
    intro: "Membership is open to organisations and professionals connected with the building profession, trade and construction industry:",
    trades: [
      "Construction Contractor",
      "Real Estate Developer",
      "Engineer",
      "Consultant",
      "Architect",
      "Interior Decorator",
      "Engineering Colleges / Polytechnics",
      "Service Provider",
      "Manufacturer, dealer or hirer in construction material and equipment",
      "Repairs & Rehabilitation Contractor"
    ]
  },
  declaration: {
    title: "Declaration & Undertaking",
    intro: "The completed form is addressed to the Executive Secretary at Head Office and carries the following undertaking:",
    points: [
      "A request to enrol the applicant as an Annual, Patron, Corporate or Affiliated Association member of Builders Association of India.",
      "Confirmation that the applicant is connected with the building profession, trade and construction industry in the categories ticked on the form.",
      "Confirmation that the applicant has read the Rules and Regulations of the Association and agrees to abide by them — the Rules are supplied by Head Office on request.",
      "Details of the amount remitted towards the new membership subscription, with the Demand Draft or NEFT/RTGS reference number and date."
    ]
  },
  payment: {
    title: "Payment & Submission",
    beneficiary: "BUILDERS ASSOCIATION OF INDIA",
    modes: "Demand Draft / NEFT / RTGS drawn in favour of the beneficiary name above.",
    addressee: "The Executive Secretary, Builders Association of India",
    address: "G-1/G-20, 7th Floor, Commerce Centre, J. Dadajee Road, Tardeo, Mumbai 400034",
    gstin: "27AAATB0212F1ZI",
    notes: [
      "Enclose the Demand Draft or the NEFT/RTGS reference number and date on the form itself.",
      "The Rules and Regulations of the Association are provided by Head Office on request."
    ]
  },
  importantNotes: [
    "The membership application should be recommended by a Centre — Pune applicants may route it through BAI Pune Centre.",
    "Admission is subject to the approval of the Managing Committee of Builders Association of India.",
    "Applicants are further certified in their respective category. Such certification is available on payment of certain charges, details of which can be had on request."
  ],
  howToJoin: [
    { title: "Download the Form", desc: "Download the official two-page application form issued by Head Office." },
    { title: "Complete All Parts", desc: "Fill every part in BLOCK LETTERS and strike out whatever does not apply." },
    { title: "Proposer & Seconder", desc: "Have the application proposed and seconded by existing BAI members." },
    { title: "Pay Subscription", desc: "Remit the subscription for your category and note the reference on the form." },
    { title: "Submit Through a Centre", desc: "Route the form via BAI Pune Centre, which recommends it to Head Office." },
    { title: "Approval & Membership No.", desc: "Head Office records the receipt, the Managing Committee accepts the application at its meeting, and your membership number is allotted." }
  ],
};
