export type Block = { h?: string; p?: string; list?: string[] };
export type Guide = { slug: string; title: string; summary: string; minutes: number; date: string; body: Block[] };

export const guides: Guide[] = [
  {
    slug: "how-to-write-a-website-brief",
    title: "How to write a website brief (with a worked example)",
    summary: "A one-page brief saves weeks of back-and-forth. Here is what to put in it and what to leave out.",
    minutes: 5,
    date: "2026-12-16",
    body: [
      { p: "A website brief is a short document that tells a designer or developer what the site is for. A good one fits on one page and answers five questions. It doesn't need to be polished, but it should be honest about what you need now and what can wait." },
      { h: "1. What is the one job of the site?", p: "Pick the single action that matters most: a call, a booking, a WhatsApp message, a sale. Every page should help a visitor take that action. If you list five equal goals, none of them gets done well." },
      { h: "2. Who is it for?", p: "Describe your best customer in one sentence, including where they are and what they are trying to solve. \"Busy parents in Houston looking for a weekend tutor\" is far more useful than \"everyone\"." },
      { h: "3. Which pages do you need first?", p: "List the smallest set of pages that lets a visitor understand you and take the main action. Most small businesses launch well with:", list: ["Home", "Services (or one page per main service)", "About", "Contact or booking"] },
      { h: "4. What content do you already have?", p: "Note what exists (logo, photos, prices, reviews) and what is missing. Missing content is the most common reason websites launch late." },
      { h: "5. Budget, timeline and must-haves", p: "Give a budget range and a real deadline, then list anything that's non-negotiable, such as online payments or a specific language. Everything else goes on a 'later' list." },
      { h: "Worked example", list: ["Job: get WhatsApp enquiries for home cleaning", "Audience: working families in Houston suburbs", "Pages: Home, Services & prices, About, Contact", "Content: logo and prices ready; need photos", "Budget: $1,000–$3,000, live within 4 weeks; must-have: WhatsApp button on every page"] },
      { p: "Want help? Our Plan a project form walks you through these questions in about three minutes." },
    ],
  },
  {
    slug: "whatsapp-business-setup-checklist",
    title: "WhatsApp Business setup checklist for small businesses",
    summary: "Ten steps to turn WhatsApp into a reliable enquiry channel without losing messages.",
    minutes: 4,
    date: "2026-12-16",
    body: [
      { p: "Many customers would rather send a message than fill in a form. WhatsApp Business makes that easy, but only if it is set up so that every enquiry gets a fast reply. Work through this checklist once and you'll be set." },
      { h: "Profile basics", list: ["Use a dedicated business number, not a personal one", "Add your logo, address, hours and website", "Write a one-line description that says what you do and where"] },
      { h: "Faster replies", list: ["Set a greeting message for first-time contacts", "Set an away message with your opening hours", "Save quick replies for prices, location and booking questions", "Use labels such as New, Quoted, Booked and Paid to track each chat"] },
      { h: "Connect it to your marketing", list: ["Add a click-to-chat button on every page of your website", "Use the same number in Google Business Profile and ads", "Pre-fill the first message so you know where the lead came from"] },
      { h: "When you outgrow the app", p: "If several people answer chats, or you need to send order updates at scale, move to the WhatsApp Business Platform (API). It supports shared inboxes, approved templates and automation. Always get customer opt-in before sending broadcast messages." },
    ],
  },
  {
    slug: "technical-seo-checklist",
    title: "A plain-English technical SEO checklist",
    summary: "The technical basics that decide whether Google can find, read and rank your pages.",
    minutes: 6,
    date: "2026-12-16",
    body: [
      { p: "Content and links matter, but technical problems can stop good pages from ranking at all. Use this list once a quarter or after any redesign." },
      { h: "Can Google find your pages?", list: ["Submit a sitemap.xml in Google Search Console", "Check robots.txt isn't blocking important pages", "Make sure every page is linked from at least one other page"] },
      { h: "Can Google read them?", list: ["One clear H1 heading per page", "A unique title (under about 60 characters) and meta description", "Descriptive alt text on meaningful images", "Real text, not text inside images"] },
      { h: "Is the site fast and mobile-friendly?", list: ["Compress images and serve WebP where possible", "Check Core Web Vitals in Search Console or PageSpeed Insights", "Test the main pages on a real phone, not only a desktop browser"] },
      { h: "After a redesign or move", list: ["Set 301 redirects from every old URL to its new home", "Check the Pages report in Search Console for new errors", "Update links in Google Business Profile, social profiles and ads"] },
      { p: "Our free Image compressor and Search Console–friendly site builds help with most of these. If your traffic dropped after a change, ask us for an audit." },
    ],
  },
];
