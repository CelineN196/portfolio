// Edit projects here. Copy one { ... } block to add another.
// Leave repo or demo as "" to hide that link.
// image: a file in assets/projects/. Without one, "preview" lines are shown.
const PROJECTS = [
  {
    name: "Ambulance Fee Calculator",
    status: "Completed",
    question: "How much will this ambulance trip cost?",
    summary: "A web calculator that turns pricing rules into a consistent fee estimate.",
    built: "Hotel visit and ambulance estimates, distance-based pricing, working and after-hours rates, editable settings with import and export, and printable estimates. Built with an AI-assisted workflow; I focused on requirements, pricing logic, interface and testing.",
    tech: "HTML, CSS, JavaScript, localStorage",
    repo: "https://github.com/CelineN196/Ambulance-fee-calculator",
    demo: "https://celinen196.github.io/Ambulance-fee-calculator/",
    image: "assets/projects/ambulance.jpg",
    preview: ["Distance", "Time of day", "Itemised estimate"]
  },
  {
    name: "Laboratory Test Price and Lookup",
    status: "In progress",
    question: "Which test is this, and what does it cost?",
    summary: "A searchable clinic service catalogue with prices and quotations.",
    built: "Search by name, code, synonym or abbreviation with typo tolerance, filters, and a downloadable quotation. Related tests are shown only where the source is verified.",
    tech: "Python, Streamlit, RapidFuzz",
    repo: "https://github.com/CelineN196/clinic-price-lookup",
    demo: "",
    image: "assets/projects/lab.jpg",
    preview: ["Search: “lft”", "Liver function", "Matching services and prices"]
  },
  {
    name: "Beige AI Cake Recommender",
    status: "Experimental",
    question: "Can a recommendation fit the mood and the weather?",
    summary: "My exploration beyond healthcare: cake suggestions based on context and preference.",
    built: "A Streamlit app using an XGBoost-based model on mood, weather and preference inputs, with feedback collection.",
    tech: "Python, XGBoost, Streamlit, Supabase",
    repo: "https://github.com/CelineN196/beige-ai",
    demo: "https://beige-ai-by-beigetheconcept.streamlit.app/",
    image: "assets/projects/beige-cake.jpg",
    alt: "Matcha cake artwork from the Beige AI menu",
    preview: []
  },
  {
    name: "Healthcare Data Analytics Dashboard",
    status: "In progress",
    question: "Where do revenue and payments stop matching?",
    summary: "An exploratory analysis project, not yet public. The image is a concept mock-up with made-up data. It will use synthetic or approved data only.",
    built: "Planned focus: revenue and insurance revenue, payment reconciliation, outstanding balances, doctor-level performance, and missing-value checks.",
    tech: "Tableau (learning), data visualisation",
    repo: "", demo: "", image: "assets/projects/dashboard.jpg",
    alt: "Concept mock-up of a payment reconciliation dashboard, sample data",
    preview: ["Billed", "Received", "Outstanding"]
  }
];
