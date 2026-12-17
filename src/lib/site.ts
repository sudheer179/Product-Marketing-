// All brand values live here. Replace the placeholders with real details.
export const site = {
  name: "Brightlane Digital",
  shortName: "Brightlane",
  tagline: "Websites, automation and free tools that help small businesses grow.",
  url: "https://product-marketing-dusky.vercel.app", // change when a custom domain is added
  contactName: "Sudheer",
  email: "sudheerrao179@gmail.com",
  phone: "+1 (832) 685-8639",
  phoneHref: "tel:+18326858639",
  whatsapp: "https://wa.me/18326858639",
  copyrightYear: 2026,
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
];

export type Service = {
  slug: string;
  title: string;
  short: string;
  intro: string;
  icon: string;
  includes: string[];
  goodFor: string;
};

export const services: Service[] = [
  {
    slug: "web-development",
    title: "Websites & web apps",
    short: "Business websites, dashboards and web apps that are fast, clear and easy to update.",
    intro:
      "We plan, design and build websites around one thing: the action you want visitors to take. Every build is mobile first, quick to load and ready for search.",
    icon: "M3 5h18v12H3z M8 21h8 M12 17v4",
    includes: ["Page planning and copy structure", "Custom design and build", "Contact and enquiry forms", "Analytics and search setup", "Hand-over training"],
    goodFor: "New businesses, rebrands and sites that no longer bring in enquiries.",
  },
  {
    slug: "whatsapp-automation",
    title: "WhatsApp & Meta automation",
    short: "Route enquiries to WhatsApp, set up approved templates and hand chats to your team.",
    intro:
      "Most customers would rather message than fill a form. We connect your site and ads to WhatsApp Business so every enquiry lands in one place and gets a fast reply.",
    icon: "M4 20l1.5-4.5A8 8 0 1 1 8.5 19z",
    includes: ["WhatsApp Business setup", "Message templates", "Auto-replies and team handoff", "Click-to-chat on site and ads", "Broadcast lists"],
    goodFor: "Shops, clinics, coaches and service teams who get questions all day.",
  },
  {
    slug: "seo-and-care",
    title: "Website care & technical SEO",
    short: "Speed, crawlability, fixes and monthly care so your site keeps working and ranking.",
    intro:
      "A site that is slow or hard for Google to read loses visitors quietly. We audit, fix and look after it, and report what changed in plain language.",
    icon: "M11 4a7 7 0 1 0 0 14a7 7 0 0 0 0-14z M21 21l-5-5",
    includes: ["Technical SEO audit", "Core Web Vitals and speed fixes", "Redirects and indexing", "Monthly updates and backups", "Plain-language reports"],
    goodFor: "Existing sites that dropped in search or feel slow on mobile.",
  },
  {
    slug: "marketing-growth",
    title: "Marketing & growth",
    short: "Connect campaigns to the right landing pages and measure real enquiries, not clicks.",
    intro:
      "We set up campaigns that point to pages built to convert, then track the enquiries that come through so you know what is worth paying for.",
    icon: "M4 20V10 M10 20V4 M16 20v-7 M22 20H2",
    includes: ["Landing pages", "Google and Meta ads setup", "Conversion tracking", "Monthly performance review", "Email and WhatsApp follow-up"],
    goodFor: "Businesses ready to spend on ads and want to see what it returns.",
  },
];

export type Product = {
  slug: string;
  name: string;
  tag?: string;
  description: string;
  cta: string;
  featured?: boolean;
  liveHref?: string; // set when the product is usable today
  audience: string;
  features: string[];
};

// Same product types as the reference site, under our own names.
// Products without liveHref send visitors to the contact form with the product pre-filled.
export const products: Product[] = [
  { slug: "flowcanvas", name: "FlowCanvas", tag: "Free", featured: true, description: "Create flowcharts, mind maps, UML and architecture diagrams in your browser. No login needed.", cta: "Start creating", liveHref: "/apps/flowcanvas", audience: "Students, product teams and anyone who needs a quick diagram.", features: ["Drag-and-drop shapes and connectors", "Flowcharts, mind maps, UML, ER and network diagrams", "Hundreds of shapes plus ready-made templates", "Export to PNG, SVG, PDF or an editable .drawio file", "Saves automatically in your browser, no login"] },
  { slug: "searchdesk", name: "SearchDesk", tag: "Free", featured: true, description: "A free SEO workspace to track pages, keywords and fixes in one place.", cta: "Open SearchDesk", liveHref: "/apps/searchdesk", audience: "Small business owners and freelancers looking after their own SEO.", features: ["Page-by-page SEO score with 7 checks", "Google search result preview", "Fix tracker with priorities and status", "Printable report, plus export and import"] },
  { slug: "signqr", name: "SignQR", tag: "New", featured: true, description: "Print-ready QR signs for tables, counters and shop windows in a minute.", cta: "Make a QR sign", liveHref: "/apps/signqr", audience: "Restaurants, shops, clinics and event organisers.", features: ["Menu, Google review, Wi-Fi, payment, WhatsApp and website signs", "3 designs in your brand colour", "A4 poster, A5 table sign and 4×6 card sizes", "Print, save as PDF or download the QR as PNG"] },
  { slug: "interviewmate-ai", name: "InterviewMate AI", description: "Practise job interviews with an AI interviewer and get instant feedback.", cta: "Try a mock interview", audience: "Job seekers and students preparing for interviews.", features: ["Role-specific question sets", "Spoken or typed answers", "Feedback on clarity, structure and examples", "Progress over several sessions"] },
  { slug: "whatsapp-bulk-sender", name: "WhatsApp Bulk Sender", description: "Send approved template messages to customer lists, with opt-out handling.", cta: "See how it works", audience: "Businesses that message customers about orders, bookings and offers.", features: ["Uses the official WhatsApp Business Platform", "Approved message templates", "Contact lists from CSV", "Automatic opt-out handling and delivery reports"] },
  { slug: "biodata-maker", name: "Biodata Maker", description: "Create a clean, printable wedding biodata from simple templates.", cta: "Make a biodata", liveHref: "/apps/biodata", audience: "Families preparing a marriage biodata.", features: ["Classic, traditional and modern designs", "Photo upload", "Edit, add or remove any field and section", "Download as a print-ready A4 PDF; nothing stored on our servers"] },
];

export const toolCategories = ["PDF", "Image", "SQL", "Developer", "Security", "Text", "Calculators", "Data & CSV", "Web", "Study", "Business", "Daily life"];

export const process = [
  { step: "01", title: "Define the first job", text: "We agree who the site is for and the one action that matters most, so nothing gets built without a reason." },
  { step: "02", title: "Agree the first release", text: "A short list of pages and features, a fixed price and a date. Extras go on a later list, not into this one." },
  { step: "03", title: "Test the main journey", text: "Before launch we test the path from landing to enquiry on real phones, then measure it after go-live." },
];

export const faqs = [
  { q: "How do I start if I'm not sure what I need?", a: "Fill in the short project brief. It asks about your goal, audience and must-have pages, and we reply with a suggested first release and price." },
  { q: "Can you work on my existing website?", a: "Yes. We start with an audit of speed, mobile layout, redirects and indexing, then fix what matters most first." },
  { q: "Are the free tools really free?", a: "Yes. They run in your browser, need no account and your files are not uploaded to our servers." },
  { q: "How long does a typical website take?", a: "A small business site usually takes 2 to 4 weeks from an agreed brief, depending on how quickly content is ready." },
];
