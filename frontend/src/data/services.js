/*
  BAI Services page — the Service Providers Area, laid out and worded as it is
  on baionline.in/services: the banner carousel, the title band, one white
  card, eight numbered entries and the "send me more information" form.

  The write-ups are the association's own text and are kept as published.

  `rera` below is the Pune Centre's RERA desk, which this page carried before.
  It is not rendered now that the page follows the main site; it is kept here
  so the desk can be given its own page without the copy being written again.
*/
export const baiServicesData = {
  title: "Service Providers Area",
  intro:
    "For tapping the business opportunity in the emerging Indian Infrastructure and Real Estate Sector, BAI offers...",
  items: [
    {
      title: "Advertising in ‘Indian Construction’",
      description:
        "The widely circulated monthly bulletin is not only the mouth piece of BAI but a regular and dependable authenticate information provider to the constituents of the Indian construction sector."
    },
    {
      title: "Product Write-ups",
      description:
        "Write-ups of products are carried in the ‘Indian Construction’ bulletin, in a way that it is of interest and information to readers. Most of the times it complements an advertisement of a product in the same issue."
    },
    {
      title: "Exhibitions/Trade fairs",
      description:
        "Exhibitions/Trade fairs are regularly held by BAI in various parts of India."
    },
    {
      title:
        "Conventions/Seminars/Conferences(with a link to page having a list of Conventions/Seminars/Conferences of BAI or its Centres)",
      description:
        "Conventions/Seminars/Conferences are organized regularly by BAI in various parts of India and on specific topics too. These events are many times clubbed with Exhibitions/Tradefairs."
    },
    {
      title: "Construction Industry Referencer",
      description:
        "BAI annually publishes Construction Industry Referencer the official membership directory of BAI containing all details of its members. Being a collector’s volume, advertisements in the Membership Directory get multiple exposures."
    },
    {
      title: "Website",
      description:
        "The newly launched and regularly updated BAI Portal ‘www.baionline.in’ is a much sought after website for the information hosted on it. Advertisements, banners, messages and links on the website get wide exposure."
    },
    {
      title: "One-to-One meetings",
      description:
        "One-to-One meetings with specific groups of members are also arranged by BAI on request by a supplier/manufacturer in various parts of India."
    },
    {
      title: "Research/Survey/Opinion gathering exercise",
      description:
        "BAI will undertake on behalf of manufacturers/service providers"
    }
  ],
  inquiry: {
    title: "Please send me more information as below :",
    fields: [
      { name: "item", label: "I want more detail on item no", type: "text" },
      { name: "name", label: "Name :", type: "text" },
      { name: "company", label: "Company Name :", type: "text" },
      { name: "mobile", label: "Mobile No :", type: "tel" },
      { name: "email", label: "Email :", type: "email" }
    ],
    submitLabel: "Submit",
    successText: "Thank you. Your request has been sent to BAI."
  },
  rera: {
    id: "rera",
    title: "RERA Services",
    eyebrow: "Pune Centre · For members",
    lead: "Registration, compliance and advisory support under the Real Estate (Regulation and Development) Act, 2016 and the MahaRERA rules.",
    intro:
      "BAI Pune Centre assists member builders and promoters through every stage of their obligations under RERA — from registering a new project with MahaRERA to keeping quarterly disclosures current through the project lifecycle. The desk is run with practising legal and technical consultants, and members are given priority scheduling and concessional professional charges.",
    services: [
      {
        icon: "register",
        title: "Project Registration",
        description:
          "Preparation and filing of a new real estate project registration with MahaRERA, including scrutiny of title, sanctioned plans, encumbrance details and the declaration in Form B."
      },
      {
        icon: "agent",
        title: "Agent Registration & Renewal",
        description:
          "Registration of real estate agents, renewal of expiring registrations and updating of agent particulars on the MahaRERA portal."
      },
      {
        icon: "compliance",
        title: "Quarterly Progress Compliance",
        description:
          "Periodic updating of project progress, building and unit status, approvals received and photographs, so that the registered project stays compliant through its declared completion period."
      },
      {
        icon: "certificate",
        title: "Form 1, 2 & 3 Certification",
        description:
          "Coordination of the architect's, engineer's and chartered accountant's certificates required for withdrawal from the designated project account."
      },
      {
        icon: "extension",
        title: "Extension & Correction Applications",
        description:
          "Applications for extension of a project's registration validity and for correction or amendment of details already recorded with the Authority."
      },
      {
        icon: "legal",
        title: "Complaints & Conciliation",
        description:
          "Guidance on complaints filed before the Authority and representation support at the conciliation forum, including drafting of replies and supporting documentation."
      },
      {
        icon: "advisory",
        title: "Advisory & Documentation",
        description:
          "Vetting of agreements for sale, allotment letters and advertising material for RERA conformity, along with opinions on specific compliance questions raised by members."
      },
      {
        icon: "training",
        title: "Awareness Sessions",
        description:
          "Workshops and briefing sessions at the Centre on amendments, circulars and orders issued by MahaRERA that affect members' ongoing projects."
      }
    ],
    documents: [],
    contact: {
      note: "For charges, appointment slots or any specific query on the RERA desk, write to the Centre office with your membership number and project details.",
      email: "baipune1@gmail.com",
      tel: "(020) 2605 9255",
      address:
        "BAI’s Padma Shri B. G. Shirke Activity Centre, Office Nos. 23, 24 & 25, “Sangam,” Phase II, Near Sangam Bridge, Pune – 411001."
    }
  }
};
