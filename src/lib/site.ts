// All brand values live here. Replace the placeholders with real details.
export const site = {
  name: "Brightlane Digital",
  shortName: "Brightlane",
  tagline: "Websites, automation and free tools that help small businesses grow.",
  url: "https://example.com", // TODO: real domain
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

export type Product = { name: string; tag?: string; description: string; cta: string; featured?: boolean };

// Same product types as the reference site, under our own names.
export const products: Product[] = [
  { name: "FlowCanvas", tag: "Free", featured: true, description: "A free diagram and flowchart maker that runs in the browser. No login needed.", cta: "Start creating" },
  { name: "SearchDesk", tag: "Free", featured: true, description: "A free SEO workspace to track pages, keywords and fixes in one place.", cta: "Open SearchDesk" },
  { name: "SignQR", tag: "New", featured: true, description: "Print-ready QR signs for tables, counters and shop windows in a minute.", cta: "Make a QR sign" },
  { name: "InterviewMate AI", description: "Practise job interviews with an AI interviewer and get instant feedback.", cta: "Try a mock interview" },
  { name: "WhatsApp Bulk Sender", description: "Send approved template messages to customer lists, with opt-out handling.", cta: "See how it works" },
  { name: "Biodata Maker", description: "Create a clean, printable wedding biodata from simple templates.", cta: "Make a biodata" },
];

export const toolCategories = ["PDF", "Image", "SQL", "Developer", "Security", "Text", "Calculators", "Data & CSV", "Web", "Study", "Business", "Daily life"];

export const featuredTools = [
  { name: "JSON formatter", category: "Developer" },
  { name: "Word counter", category: "Text" },
  { name: "Password generator", category: "Security" },
  { name: "QR code generator", category: "Image" },
  { name: "Image compressor", category: "Image" },
  { name: "Merge PDF", category: "PDF" },
  { name: "SQL formatter", category: "SQL" },
  { name: "CSV to JSON", category: "Data & CSV" },
  { name: "EMI calculator", category: "Calculators" },
];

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
