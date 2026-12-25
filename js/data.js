/* =====================================================================
   js/data.js  —  ALL EDITABLE CONTENT LIVES HERE
   ---------------------------------------------------------------------
   You never need to touch index.html to update the site.
   • Anything marked [REPLACE] is a placeholder you must change.
   • Any link/email containing "[REPLACE]" is automatically HIDDEN on the
     site until you fix it (so you never show a broken link).
   • Open the browser console (F12) to see a list of what's left to replace.
   • Prices are INR (₹) suggestions for a beginner. Adjust to your market.
   ===================================================================== */

const SITE_DATA = {

  /* ===================== BASIC SETTINGS — EDIT HERE ===================== */
  settings: {
    brandName: "Suyash Bhasme",
    brandShort: "SB",                 // shown in the logo monogram
    formspreeId: "YOUR_FORM_ID",      // [REPLACE] paste ID from formspree.io (the part after /f/)
    currency: "₹",
    footerNote: "Built by hand with HTML, CSS & JavaScript."
  },

  /* ===================== CONTACT — EDIT HERE ===================== */
  contact: {
    email: "hello@[REPLACE].com",           // [REPLACE] your email
    whatsappNumber: "91XXXXXXXXXX",         // [REPLACE] digits only, with country code (India = 91)
    whatsappMessage: "Hi Suyash, I found your portfolio and I'd like a quote.",
    timezoneLabel: "India (IST)",
    timezone: "Asia/Kolkata",
    workingHours: { start: 10, end: 22 },   // IST hours when you usually reply fast (24h clock)
    replyPromise: "within a few hours",     // shown when you're online
    offlineReply: "by tomorrow morning"     // shown outside working hours
  },

  /* ===================== SOCIAL LINKS — EDIT HERE ===================== */
  // Links with [REPLACE] stay hidden until you put the real URL.
  social: [
    { label: "Instagram", url: "https://instagram.com/[REPLACE]" },
    { label: "LinkedIn",  url: "https://linkedin.com/in/[REPLACE]" },
    { label: "GitHub",    url: "https://github.com/[REPLACE]" },
    { label: "YouTube",   url: "https://youtube.com/@[REPLACE]" }
  ],

  /* ===================== HERO — EDIT HERE ===================== */
  hero: {
    // Wrap words in { } to highlight them in colour.
    headline: "Designs, videos & websites that make your small business look {established}.",
    subline: "I'm Suyash, a freelance designer, video editor and web developer from India. Tell me what you need, get a clear quote within 24 hours, and review a draft before the final payment.",
    primaryButton: "Get a free quote",
    secondaryButton: "See my work",
    trustChips: [
      "Free first quote",
      "Draft before final payment",
      "Revisions included"
    ],
    availability: {
      available: true,                              // true = green badge, false = "booked" badge
      textOn: "Available for new projects",
      textOff: "Fully booked, join the waitlist"
    }
  },

  /* ===================== FIRST-3-CLIENTS OFFER — EDIT HERE ===================== */
  offer: {
    enabled: true,
    title: "First 3 clients get 30% off",
    text: "I'm opening my first three client slots at a launch discount, plus a free mini-audit of your Instagram page or website. In return I only ask for honest feedback, and a short testimonial if you're happy with the result.",
    spotsTotal: 3,
    spotsTaken: 0,                // change to 1, then 2, as you win clients → "2 of 3 spots left"
    cta: "Claim a spot"
  },

  /* ===================== FREE MINI-AUDIT — EDIT HERE ===================== */
  miniAudit: {
    enabled: true,
    title: "Free 48-hour mini-audit",
    text: "Send me your Instagram page, logo or website link. I'll reply with 3 specific, practical improvements within 48 hours. No strings, no sales pitch.",
    cta: "Request my free audit"
  },

  /* ===================== STATS STRIP — EDIT HERE ===================== */
  // Any stat whose value is 0 is hidden automatically.
  // Use "auto:concepts" (counts concept projects) or "auto:buildlog" (counts log entries).
  stats: [
    { label: "Projects completed",     value: 0 },
    { label: "Happy clients",          value: 0 },
    { label: "Concept projects built", value: "auto:concepts" },
    { label: "Weeks shipping in public", value: "auto:buildlog" },
    { label: "Years learning",         value: 1, suffix: "+" }   // [REPLACE] be honest
  ],

  /* ===================== SERVICES — EDIT HERE ===================== */
  // icon options: palette, image, video, code
  services: [
    {
      id: "design",
      icon: "palette",
      title: "Canva Design & Branding",
      description: "Logos, brand colours and fonts, posters and flyers that make your business look consistent and professional.",
      youGet: ["Editable Canva files you own", "Logo + colour and font palette", "Print and social-ready exports"],
      startingAt: 499
    },
    {
      id: "social",
      icon: "image",
      title: "Business Social Posts",
      description: "Scroll-stopping Instagram and Facebook posts made on Canva, ready to publish every week without you opening a design tool.",
      youGet: ["Posts matched to your brand", "Optional captions and hashtags", "Batches of 8, 15 or 30 posts"],
      startingAt: 799
    },
    {
      id: "video",
      icon: "video",
      title: "Short Video Editing",
      description: "Clean, well-paced reels and shorts edited in CapCut: cuts, captions, music and transitions that keep people watching.",
      youGet: ["Vertical 9:16 reels or shorts", "Captions and background music", "Optimised for Instagram and YouTube"],
      startingAt: 399
    },
    {
      id: "web",
      icon: "code",
      title: "Portfolio & Website Development",
      description: "Fast, mobile-friendly one-page sites and portfolios with a contact form and WhatsApp button, so customers can reach you in one tap.",
      youGet: ["Responsive, fast-loading design", "WhatsApp + contact form", "Help going live on a free host"],
      startingAt: 2999
    }
  ],

  /* ===================== PROJECTS — EDIT HERE ===================== */
  // isConcept: true shows a "Concept project" label (honest, and builds trust).
  // When you finish a REAL client job: set isConcept to false and fill in client + real result.
  // image: put a file in assets/images/ and write "assets/images/my-file.jpg",
  //        or leave "" to show a coloured placeholder cover.
  // category must match an id in "categories" below.
  categories: [
    { id: "all",    label: "All" },
    { id: "design", label: "Design" },
    { id: "social", label: "Social posts" },
    { id: "video",  label: "Video" },
    { id: "web",    label: "Websites" }
  ],

  projects: [
    {
      id: "brew-co-brand-kit",
      title: "Brew & Co. Brand Kit",
      category: "design",
      isConcept: true,
      client: "Fictional neighbourhood café",
      summary: "A warm, friendly identity for a café that wants to stand out from chain stores.",
      problem: "Small cafés often use mismatched logos and colours, so they look temporary and are easy to forget.",
      solution: "I created a logo, a 5-colour palette, a font pairing and a one-page brand guide so every menu, sign and post looks like it belongs to the same business.",
      tools: ["Canva", "Colour theory", "Typography"],
      result: "Concept only: no real client yet. The kit shows the level of work you can expect for your own brand.",   // [REPLACE] when real
      link: "",                 // [REPLACE] link to the Canva design or image
      linkLabel: "View design",
      image: "",
      colors: ["#7c4a21", "#ffb347"],
      icon: "palette"
    },
    {
      id: "fitfuel-post-pack",
      title: "FitFuel 30-Day Post Pack",
      category: "social",
      isConcept: true,
      client: "Fictional gym & nutrition coach",
      summary: "A month of Instagram posts built around tips, offers and member wins.",
      problem: "Busy business owners know they should post daily but rarely have the time or a consistent look.",
      solution: "I designed a reusable set of post templates (tips, offers, quotes, announcements) with a consistent grid so a full month of content can be produced quickly.",
      tools: ["Canva", "Content planning", "Hashtag research"],
      result: "Concept only: a 30-post calendar showing how a business can stay consistent without extra effort.",
      link: "",
      linkLabel: "View posts",
      image: "",
      colors: ["#0b8f7d", "#35d6c0"],
      icon: "image"
    },
    {
      id: "bakery-reels",
      title: "Reels for a Local Bakery",
      category: "video",
      isConcept: true,
      client: "Fictional home bakery",
      summary: "Three 20-second reels with captions that turn product shots into hungry customers.",
      problem: "Raw phone clips are shaky, silent and too long, so viewers scroll away within seconds.",
      solution: "I trimmed to the best moments, matched cuts to the beat, added readable captions and a clear call to action at the end.",
      tools: ["CapCut", "Captions", "Sound design basics"],
      result: "Concept only: sample reels to demonstrate pacing, captions and clean exports.",
      link: "",
      linkLabel: "Watch reel",
      image: "",
      colors: ["#c2410c", "#f59e0b"],
      icon: "video"
    },
    {
      id: "tailor-one-pager",
      title: "One-Page Site for a Tailor",
      category: "web",
      isConcept: true,
      client: "Fictional local tailoring shop",
      summary: "A fast, mobile-first page with services, price list and a WhatsApp button.",
      problem: "Many local shops only exist on Google Maps, so customers can't see prices or message them easily.",
      solution: "I built a single responsive page with services, photos, opening hours, a map link and a one-tap WhatsApp button for orders.",
      tools: ["HTML", "CSS", "JavaScript", "Netlify"],
      result: "Concept only: loads in under a second on mobile and gives customers a one-tap way to order.",
      link: "",
      linkLabel: "Open demo",
      image: "",
      colors: ["#3b3f8f", "#818cf8"],
      icon: "code"
    }
  ],

  /* ===================== CURRENTLY BUILDING — EDIT HERE ===================== */
  currentlyBuilding: {
    enabled: true,
    title: "My own brand kit + this portfolio",
    description: "Designing my logo and Canva templates, then polishing this site so every future client project starts from a stronger base.",
    progress: 60,                                   // 0–100
    tech: ["Canva", "HTML", "CSS", "JavaScript"],
    updated: "2026-12-05"                           // [REPLACE] update weekly (YYYY-MM-DD)
  },

  /* ===================== WEEKLY BUILD LOG — EDIT HERE ===================== */
  // Add a new entry at the TOP each week. Newest first.
  buildLog: {
    enabled: true,
    entries: [
      {
        week: "Week 1",
        date: "2026-12-05",                         // [REPLACE]
        title: "Launched this portfolio",
        notes: "Chose my four services, built this site from scratch and wrote my first concept projects."
      }
      // Copy the block above, change the text, and paste it ABOVE this line each week:
      // { week: "Week 2", date: "2026-12-12", title: "...", notes: "..." },
    ]
  },

  /* ===================== PROCESS — EDIT HERE ===================== */
  process: [
    { title: "Tell me what you need", text: "Share your goal, a few examples you like and your deadline via the form or WhatsApp. I reply with a free quote within 24 hours." },
    { title: "Agree scope & timeline", text: "We confirm what's included, the price and the delivery date in writing. A 50% advance locks your slot." },
    { title: "Draft & revisions", text: "You get a first draft quickly. Revisions are included until you're happy, within the agreed scope." },
    { title: "Final files & support", text: "You receive all final files (editable where possible) and I stay available for small fixes for 7 days." }
  ],

  /* ===================== SKILLS & TOOLS — EDIT HERE ===================== */
  // level: 1 = Learning, 2 = Comfortable, 3 = Strong. Be honest, it builds trust.
  // Remove anything you don't actually use.
  skills: [
    { group: "Design",      name: "Canva",       level: 3 },
    { group: "Design",      name: "Branding basics", level: 2 },
    { group: "Video",       name: "CapCut",      level: 2 },
    { group: "Video",       name: "Captions & pacing", level: 2 },
    { group: "Web",         name: "HTML5",       level: 2 },
    { group: "Web",         name: "CSS3",        level: 2 },
    { group: "Web",         name: "JavaScript",  level: 1 },
    { group: "Web",         name: "VS Code",     level: 2 },
    { group: "Web",         name: "Netlify / GitHub Pages", level: 2 }
  ],

  /* ===================== ABOUT — EDIT HERE ===================== */
  about: {
    heading: "A beginner who ships, and shows his work",
    paragraphs: [
      "I'm Suyash, a freelancer from India who builds designs, short videos and simple websites for small businesses.",
      "I'm early in my career and I'd rather be upfront about it: I don't have a long client list yet. What I do have is a habit of finishing things, publishing a build log every week, and treating your project with the care of my own.",
      "[REPLACE] Add 1–2 sentences about why you do this, what you studied or what you're proud of."
    ],
    facts: [
      "Based in India, working remotely worldwide",
      "[REPLACE] Languages: English, Hindi, Marathi",
      "Replies fast during Indian working hours"
    ],
    // Prefer to stay faceless? Leave photo empty and the brand monogram is shown instead.
    photo: "",                          // e.g. "assets/images/suyash.jpg"
    photoAlt: "Portrait of Suyash Bhasme"
  },

  /* ===================== MY PROMISES — EDIT HERE ===================== */
  promises: {
    enabled: true,
    heading: "How I earn your trust",
    subheading: "I'm new, so I make these commitments instead of big claims.",
    items: [
      { title: "See it before you pay in full", text: "You review a draft before the final payment." },
      { title: "Honest timelines", text: "If I can't hit a date, I tell you at the start, not the night before." },
      { title: "Your files are yours", text: "You get the final and editable files when the project is done." },
      { title: "Clear communication", text: "One channel, quick replies and no jargon." },
      { title: "No hidden costs", text: "The quote is the price unless you ask for more work." }
    ]
  },

  /* ===================== TESTIMONIALS — EDIT HERE ===================== */
  // Leave the list EMPTY and the whole section is hidden automatically.
  // When you have a real, permission-approved review, add it like this:
  // { quote: "Suyash delivered earlier than promised.", name: "Client Name", role: "Owner, Shop Name" }
  testimonials: [],

  /* ===================== PRICING — EDIT HERE ===================== */
  pricing: {
    note: "Prices are in INR. International clients: ask for a quote in your currency.",
    customQuote: {
      title: "Need something different?",
      text: "Mix services, a bigger batch or a tight deadline? Tell me what you need and I'll send a custom quote.",
      cta: "Ask for a custom quote"
    },
    tabs: [
      {
        serviceId: "design",
        plans: [
          { name: "Basic",    price: 499,  features: ["1 logo concept", "2 revisions", "PNG + editable Canva link"] },
          { name: "Standard", price: 1499, popular: true, features: ["Logo + colour & font palette", "3 social post templates", "3 revisions", "PNG, PDF and Canva link"] },
          { name: "Premium",  price: 3499, features: ["Full brand kit", "10 social templates", "Business card + flyer", "Priority replies"] }
        ]
      },
      {
        serviceId: "social",
        plans: [
          { name: "Basic",    price: 799,  features: ["8 branded posts", "1 revision round", "Ready-to-post exports"] },
          { name: "Standard", price: 1499, popular: true, features: ["15 branded posts", "Captions + hashtags", "2 revision rounds"] },
          { name: "Premium",  price: 2799, features: ["30 branded posts", "Captions + hashtags", "1-month content calendar", "Priority replies"] }
        ]
      },
      {
        serviceId: "video",
        plans: [
          { name: "Basic",    price: 399,  features: ["1 short video (up to 30s)", "Cuts + music", "1 revision"] },
          { name: "Standard", price: 1499, popular: true, features: ["4 short videos", "Captions on every video", "2 revisions each"] },
          { name: "Premium",  price: 2999, features: ["8 short videos", "Captions + thumbnails", "Priority delivery"] }
        ]
      },
      {
        serviceId: "web",
        plans: [
          { name: "Basic",    price: 2999, features: ["1-page responsive site", "WhatsApp button", "Go-live help"] },
          { name: "Standard", price: 5999, popular: true, features: ["Up to 3 sections/pages", "Contact form", "Basic SEO setup", "Custom domain setup"] },
          { name: "Premium",  price: 9999, features: ["Multi-page site", "Contact form + WhatsApp", "Dark/light mode + animations", "30 days of fixes"] }
        ]
      }
    ]
  },

  /* ===================== QUOTE CALCULATOR — EDIT HERE ===================== */
  // total = first + (quantity - 1) * each + extras   (+ rush %)
  // The estimate is shown as a range (± rangePercent).
  calculator: {
    heading: "Estimate your project",
    subheading: "Pick what you need and get a rough price in seconds. Then send it to me and I'll confirm an exact quote.",
    rushPercent: 30,
    rangePercent: 10,
    services: [
      {
        serviceId: "design", unit: "designs", min: 1, max: 20, default: 1, first: 499, each: 399,
        extras: [
          { label: "Full brand kit (colours, fonts, logo variations)", price: 1200 },
          { label: "Editable Canva template you can reuse", price: 300 }
        ]
      },
      {
        serviceId: "social", unit: "posts", min: 4, max: 60, default: 8, first: 100, each: 100,
        extras: [
          { label: "Captions + hashtags", price: 300 },
          { label: "1-month content calendar", price: 400 }
        ]
      },
      {
        serviceId: "video", unit: "videos", min: 1, max: 20, default: 1, first: 399, each: 349,
        extras: [
          { label: "Captions / subtitles", price: 100, perUnit: true },
          { label: "Thumbnail design", price: 100, perUnit: true },
          { label: "Background music + sound clean-up", price: 100, perUnit: true }
        ]
      },
      {
        serviceId: "web", unit: "pages / sections", min: 1, max: 10, default: 1, first: 2999, each: 1000,
        extras: [
          { label: "Contact form + WhatsApp button", price: 500 },
          { label: "Custom domain & hosting setup", price: 700 },
          { label: "Dark/light mode + animations", price: 500 }
        ]
      }
    ]
  },

  /* ===================== FAQ — EDIT HERE ===================== */
  faq: [
    { q: "How long does a project take?", a: "Most designs take 1–3 days, short videos 2–4 days and a one-page website 5–7 days. I confirm the exact date before we start." },
    { q: "How many revisions are included?", a: "Every package includes revisions (see the package details). Small tweaks are always fine; a complete change of direction is quoted separately." },
    { q: "How does payment work?", a: "50% advance to book your slot and 50% after you approve the draft, before I send the final files. I accept UPI and bank transfer in India, and PayPal or Wise internationally. [REPLACE] edit to match what you accept." },
    { q: "How will we communicate?", a: "Mostly on WhatsApp or email, whichever you prefer. I reply within a few hours during Indian working hours." },
    { q: "You're new. Why should I trust you?", a: "Fair question. That's why I offer a free mini-audit, show concept projects clearly labelled as concepts, publish a weekly build log and let you see a draft before the final payment." },
    { q: "Do you work with international clients?", a: "Yes. I work remotely with clients anywhere and I'm happy to overlap with your time zone for a call or chat." },
    { q: "Do I own the final files?", a: "Yes. Once the project is paid, the final files (and editable files where possible) are yours." }
  ],

  /* ===================== FINAL CTA — EDIT HERE ===================== */
  finalCta: {
    heading: "Ready to look more professional online?",
    text: "Tell me about your project. I'll reply with a free quote and a clear plan."
  }
};
