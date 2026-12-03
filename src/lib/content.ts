/**
 * Site content, DRAFT v6 (the trimmed homepage, Sep 21 2026).
 *
 * v5 said each point four times in four card shapes: 1,527 visible words.
 * v6 says each thing once. Nothing here is new prose for its own sake; every
 * sentence is a cut-down of an approved v5 sentence, and every number was
 * already on the live page. Voice rules unchanged: plain language, no em
 * dashes, "tool" or "system" and never "AI" outside the company name, never
 * gender a staff role, we not I.
 *
 * What moved off the homepage and where it went is listed in
 * artifacts/homepage-trim-2026-09-21/CUTS.md.
 */

import { HOME_TESTIMONIALS, type Testimonial } from "./testimonials";

export const SITE_NAME = "Syntegrity";
export const SITE_URL = "https://syntegrityai.com";
export const CONTACT_EMAIL = "alec@syntegrityai.com";
export const SECOND_EMAIL = "jusheen@syntegrityai.com";
export const CALENDLY = "https://calendar.google.com/calendar/appointments/schedules/AcZssZ2EhSWv0sK0A-wxIwqYyxY1PNaylVsLlqA0iuChFY_gt4MTRVIgYVMiZd9TlUm-ahpEsRUMiSbo";
export const CONTACT_EMAIL_JUSHEEN = "jusheen@syntegrityai.com";

// Shown on /privacy and /terms. Bump this whenever either page changes in
// substance, not for typo fixes.
export const LEGAL_UPDATED = "November 15, 2026";
export const CASE_STUDY_URL = "https://syntegrityai.com/case-studies/front-desk-knowledge-base";
export const LINKEDIN_URL = "https://www.linkedin.com/company/stephensai";

export const SITE_TAGLINE = "Less busywork for clinics, pharmacies, dental and eye care practices";

export const SITE_DESCRIPTION =
  "We find where your practice loses hours to work done by hand, then build software that does it, around the tools you already use. Get started with a free discovery call.";

export const NAV_LINKS = [
  { label: "Knowledge base", href: "/#knowledge-base" },
  { label: "Case study", href: "/#proof" },
  { label: "How we work", href: "/#how" },
  { label: "FAQ", href: "/faq" },
];

export const HERO = {
  kicker: "For independent healthcare clinics",
  headline: {
    lead: "Your clinic runs on a few people who",
    accent: "remember everything.",
  },
  /**
   * The 200 hours moved up here, onto the first screen, and came OUT of the
   * proof section. It is said once, and the word estimate is in the sentence
   * rather than in a footnote. 200 is final.
   */
  proof: {
    lead: "About 200 hours a year back at one Kansas clinic's front desk.",
    caveat: "An estimate, from the clinic's own numbers.",
  },
  /** The plain statement, at reading size, the moment the pin lets go. */
  statement:
    "We put what they know into a knowledge base the whole office can search, built from your own documents.",
  statementSub:
    "When they're busy or out, the answers go with them. We take the repetitive jobs off their plate too.",
  primaryCta: { label: "Talk to us", href: CALENDLY },
};

export const QUOTE = {
  kicker: "Case Study · Wichita Family Vision",
  title: {
    lead: "Every question used to go through one person.",
    accent: "Now anyone working at the front desk finds the answer in seconds.",
  },
  problem:
    "\u201cWhich doctor can see this patient?\u201d \u201cDo we collect for this or bill it?\u201d Questions like these came up all day, and each one meant putting a patient on hold and pulling the office manager away from their own work.",
  text: "This is highly valuable, both in the short term and long term. It's already saving a lot of time.",
  who: "Jill Romines",
  role: "Front Office Manager",
  since: "In daily use since August 2026.",
  /** The payoff, from portfolio.md (200 hours is final; always with its label). */
  payoff: [
    { n: "About 200 hours", l: "a year back at the front desk" },
    { n: "About $4,500", l: "a year in front desk pay" },
  ],
  payoffNote: "Estimated from the clinic's own numbers.",
  status: "Live in production",
};

/**
 * The one demonstration on the page: the live front desk app answering a real
 * question. Trimmed from v5 (the window chrome, the nav pills and two of the
 * chips are gone) because they were words on screen that carried no argument.
 */
export const DEMO = {
  /**
   * The lead-in names the link out loud: the sticky note in the hero
   * illustration asks this exact question, and this is the answer.
   */
  kicker: "What we built",
  title: "The note on the desk, answered.",
  lead: "Refraction: collect or bill? Here is what the front desk sees now.",
  app: "Front Desk",
  heading: "What's happening on the call?",
  query: "vision plan, medical complaint",
  chips: ["Red eye call", "Price of an exam"],
  resultTitle: "Refraction: collect or bill?",
  resultTag: "Protocol",
  resultBody:
    "The vision plan covers the refraction only when the visit bills as a routine exam.",
  resultRule:
    "If the visit bills medical, the refraction is not covered. Collect at checkout.",
  resultMeta: "Last edited by the office manager",
  tools: [
    { label: "Which doctor can see this patient", icon: "doctor" },
    { label: "This year's price", icon: "price" },
    { label: "Collect or bill", icon: "bill" },
    { label: "How urgent is the call", icon: "pulse" },
  ],
  caption:
    "The live app, with the clinic's prices and rules left out. Staff type what's happening and get the protocol, with the exception called out.",
} as const;

export const PROOF_LINKS = {
  full: { label: "Read the full case study", href: CASE_STUDY_URL },
  more: "More, one page each:",
  items: [
    { label: "Time off and payroll", href: "/case-studies/time-off-and-payroll" },
    { label: "Vendor bills", href: "/case-studies/vendor-bills" },
  ],
};

export const HOW = {
  title: "How a project goes.",
  steps: [
    { n: "01", title: "A short call", body: "Tell us the job that eats your week." },
    { n: "02", title: "We watch the job", body: "A screen share with whoever does it today, then a flat price in writing." },
    { n: "03", title: "Build with your staff", body: "From your own documents. About two weeks." },
    { n: "04", title: "Yours to keep", body: "Your office manager edits it. Export it whenever you want." },
  ],
};

/**
 * The patient-data answer, in plain sight at reading size. The wording is the
 * approved one (no by default, yes when the job needs it, in your own cloud
 * account under a BAA), cut down from the v5 FAQ answer. The legal detail sits
 * beneath it, quieter but never hidden.
 */
export const PATIENT = {
  // Alec, 2026-09-29: simplified to a slim strip after Services (headline/fine
  // stay for the frozen /preview/lower-* pages only).
  label: "Patient data",
  points: [
    "We sign a BAA before we start.",
    "Most of what we build never touches patient data.",
    "When it does, we have the infrastructure to protect your data.",
  ],
  headline:
    "We sign a BAA before we start. Most of what we build never sees patient information.",
  fine: "The front desk answers hold your rules, prices and protocols, not your charts. When a job does need patient data, like billing or claims, it runs in an account in your practice's name that we set up and you own, never on our servers.",
};

// Alec, 2026-09-29: "Meet the founders"; never mention Japan, Korea or time zones.
export const FOUNDERS_SECTION = {
  title: "Meet the founders",
  note: "Every system is built by the two of us, from the first call to the monthly check-in.",
};

/** `nameLatin` is for pages in another script (the Korean page shows 김주신, then Ju Sheen Kim). */
export type Founder = { name: string; nameLatin?: string; role: string; image: string; bio: string };

export const FOUNDERS: Founder[] = [
  {
    name: "Alec Stephens",
    role: "Co-founder",
    image: "/images/headshot.png",
    // Alec's own line, 2026-09-29
    bio: "Alec has worked side by side with business owners for 5+ years across multiple industries to build the systems they now use every day.",
  },
  {
    name: "Jusheen Kim",
    role: "Co-founder",
    image: "/images/headshot-jusheen.png",
    bio: "Studied computer science at UC Berkeley, then was a lead software engineer at J.P. Morgan.",
  },
];

// Rewritten 16 Nov 2026 (Alec: "so outdated"). The old set only described the knowledge base.
// Every fact below is already stated elsewhere on the site (services, price card, /claimstride,
// /stride-agents). Grouped by topic; FAQ stays as the flat list for the FAQPage structured data.
export const FAQ_SECTION = {
  kicker: "Common questions",
  title: "Questions clinics ask before they start.",
  summary:
    "Straight answers on patient data, our guarantee, and what happens after you say yes.",
};

export type FaqItem = { q: string; a: string };
export type FaqGroup = { id: string; title: string; items: FaqItem[] };

export const FAQ_GROUPS: FaqGroup[] = [
  {
    id: "start",
    title: "Getting started",
    items: [
      {
        q: "What does Syntegrity do?",
        a: "We find where your practice loses time and money, then build the fix around the tools you already use. Today that means claims follow-up, agents that do the clicking inside your practice software, front desk answers, bills into QuickBooks, and time off and payroll.",
      },
      {
        q: "What happens on the first call?",
        a: "It is free and takes about 30 minutes. You tell us what slows your practice down, and we find where you can get the best results. Afterwards we send you our analysis, the Opportunity Map, which is yours to keep whatever you decide next.",
      },
      {
        q: "How long until our staff are using it?",
        a: "About 30 days for one build. Your team is involved early on, so by launch it fits the way they already work.",
      },
      {
        q: "Is this only for eye care?",
        a: "No. We build for independent healthcare practices and pharmacies. Our systems run today in an eye clinic in Kansas and a dental practice in California.",
      },
    ],
  },
  {
    id: "data",
    title: "Patient data",
    items: [
      {
        q: "Does any patient information go into this?",
        a: "Only when the job calls for it, and we sign a BAA before we start either way. Most of what we build never touches patient data. Front desk answers, for example, hold your rules, prices and protocols, not your charts.",
      },
      {
        q: "Where does patient data live when a job needs it?",
        a: "On systems set up for your practice alone, under a signed BAA. ClaimStride runs on a private server for your practice, and only your own people can sign in. A Stride Agent works on a computer set up for your practice, and no patient screen is opened before the BAA is signed.",
      },
    ],
  },
  {
    id: "claims",
    title: "Claims follow-up",
    items: [
      {
        q: "What is ClaimStride?",
        a: "It checks each unpaid claim with its insurer, so your billing specialist sees where every claim stands and what to do next. It works from the claims report your practice software already produces. It is in early access now.",
      },
      {
        q: "Which practice software does it work with?",
        a: "It works from Compulink and Dentrix reports today. If you use something else, tell us on the free call and we will look at the report your system produces.",
      },
      {
        q: "What does ClaimStride cost?",
        a: "$1,199 for a first run: you send the claims report you already run, we check your unpaid claims with their insurers, up to 300 lookups, and walk your billing specialist through where each one stands. After that it is $599 a month per location with 300 lookups included, and more are 35 cents each. Setup is quoted after your first run, because it depends on your practice software.",
      },
    ],
  },
  {
    id: "agents",
    title: "Stride Agents",
    items: [
      {
        q: "What is a Stride Agent?",
        a: "Some jobs only exist as clicks inside your practice software. Your doctor texts the job, and a Stride Agent does it on screen the way a person would.",
      },
      {
        q: "Does an agent ever act without asking?",
        a: "No. A text from your doctor starts every run, and the agent confirms what it is about to do once before it begins. When it finishes, it texts back what it did.",
      },
    ],
  },
  {
    id: "terms",
    title: "Guarantee and terms",
    items: [
      {
        q: "What if it doesn't do what you said?",
        a: "Then you don't pay for it. What we will build is agreed in writing before we start, and if it doesn't do what we agreed, you get your money back.",
      },
      {
        q: "What is the monthly fee for, and are we locked in?",
        a: "The monthly fee is our guarantee that everything we build keeps doing its job, and if it stops, we fix it. There is no long-term contract. You can cancel any time and your content stays yours.",
      },
    ],
  },
  {
    id: "team",
    title: "Your team and your systems",
    items: [
      {
        q: "Does it matter what practice software we use?",
        a: "Usually not. Most of what we build sits alongside your practice software, not inside it, so it works with whatever you have. If a job does need to connect to your system, we scope that with you on the first call.",
      },
      {
        q: "Does our IT company have to do anything?",
        a: "Usually not. Most of what we build opens in a browser, with nothing to install and no change to your server. If a job needs more than that, we tell you before we start.",
      },
      {
        q: "Do we have to write anything ourselves?",
        a: "No. You share the documents you already have, as they are. We read through them, work out what is current and what is stale, and check our work with your office manager before it goes live.",
      },
      {
        q: "Who keeps it up to date after launch?",
        a: "We keep every build running under the monthly fee. Your front desk answers are yours to edit: your office manager changes them in place, and every change is saved and can be undone.",
      },
    ],
  },
];

export const FAQ: FaqItem[] = FAQ_GROUPS.flatMap((g) => g.items);

export const CONTACT = {
  kicker: "Book a call",
  title: "Bring one thing your clinic does by hand.",
  body: "Tell us about the job, and we'll tell you whether we can fix it and roughly what it would take.",
  bookLabel: "Talk to us",
};

/* ════════════════════════════════════════════════════════════════════════
   DRAFT v7 homepage (Sep 28 2026). Healthcare first, not only the knowledge
   base. Orgo-style clarity: a short headline, the real tools moving calmly in
   one window, a still logo row, the free time audit as the one ask, the price
   card on the page. Numbers: the combined 260 to 300 hours is the WFV figure
   approved 2026-09-25 (portfolio.md), always with its "estimated" label.
   ════════════════════════════════════════════════════════════════════════ */

export const V7_NAV = [
  { label: "Services", href: "/#work" },
  { label: "ClaimStride", href: "/claimstride" },
  { label: "Work with us", href: "/#how" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Founders", href: "/#about" },
  { label: "FAQ", href: "/faq" },
];

// Alec, 2026-09-29: "Get started" everywhere; never "time audit" on the site.
export const V7_CTA = { label: "Get started", short: "Get started", href: CALENDLY };

export const V7_HERO = {
  kicker: "For independent healthcare practices and pharmacies",
  headline: { lead: "Less busywork.", accent: "More time for patients." },
  /** Word for word from the Medari partners-page line sent to Curtis 2026-09-25 (Alec, 2026-09-28). */
  sub: "We diagnose where practices can save time and increase profit, then build the solutions that get them there.",
  secondary: { label: "See our services", href: "/#work" },
  proof: "About 260 to 300 hours a year back at one Kansas eye clinic, from two builds.",
  proofCaveat: "Estimated from the clinic's own numbers.",
};

/** Hero label for visitors from the Medari partner link: Curtis's list is mostly pharmacy owners (26 Nov 2026). */
export const V7_HERO_KICKER_MEDARI = "For independent pharmacies and healthcare practices";

/** The window in the hero: three real tools, drawn with names and prices left out. */
export const V7_WINDOW = {
  caption:
    "Based on our systems in production. Names and amounts are examples.",
  tabs: [
    {
      id: "answers",
      label: "Front desk answers",
      short: "Answers",
      query: "vision plan, medical complaint",
      title: "Refraction: collect or bill?",
      body: "The vision plan covers the refraction only when the visit bills as a routine exam.",
      rule: "If the visit bills medical, collect at checkout.",
      meta: "Last edited by the office manager",
    },
    {
      id: "bills",
      label: "Vendor bills",
      short: "Bills",
      title: "This week's bills",
      rows: [
        { vendor: "Lens lab", amount: "$1,284.60", to: "Lab fees" },
        { vendor: "Frame supplier", amount: "$642.00", to: "Optical inventory" },
        { vendor: "Office supplies", amount: "$89.47", to: "Supplies" },
        { vendor: "Internet service", amount: "$129.99", to: "Utilities" },
      ],
      done: "4 bills in QuickBooks, filed and ready to pay",
    },
    {
      id: "timeoff",
      label: "Time off",
      short: "Time off",
      title: "Time off request",
      who: "Front desk",
      when: "Friday, half day",
      balance: "32 hours left this year",
      steps: ["Approved", "On the calendar", "In this week's payroll report"],
    },
  ],
} as const;

export const V7_LOGOS = {
  label: "Partners",
  items: [
    { name: "Wichita Family Vision", src: "/logos/wfv.png", w: 232, h: 96, size: 46 },
    { name: "Workthentic", src: "/logos/workthentic.png", w: 209, h: 96, size: 44 },
    { name: "Kamata Koumuten", src: "/logos/kamata.png", w: 543, h: 96, size: 32 },
    { name: "Medari Advisors", src: "/logos/medari.png", w: 239, h: 96, size: 44 },
    { name: "Stedi", src: "/logos/stedi.png", w: 269, h: 96, size: 28 },
    { name: "Tri-Valley Dental Care", src: "/logos/trivalley.png", w: 723, h: 96, size: 26 },
  ],
};

export const V7_WORK = {
  kicker: "Services",
  title: "Your staff can focus on patients. We handle the rest.",
  items: [
    {
      // First on purpose (Alec + Ju Sheen, 2026-11-11): claims is the flagship. `board` is this
      // item's own preview window; the other items keep the shared `previews` in their order.
      title: "Claims follow-up",
      body: "Each unpaid claim is checked with its insurer, so your billing specialist sees where it stands and what to do next. It works from the claims report your practice software already produces. Now in early access.",
      link: { label: "See ClaimStride", href: "/claimstride" },
      board: {
        bar: "Unpaid claims · checked with insurers today",
        rows: [
          { what: "Eye exam · medical plan", status: "Denied", next: "Add the referral and send it again.", hot: true },
          { what: "Glasses · vision plan", status: "In process", next: "Nothing to do. Look again next week.", hot: false },
          { what: "Office visit · medical plan", status: "Not on file", next: "Send the claim again.", hot: false },
          { what: "Contact lens fitting · second plan", status: "Waiting", next: "The first plan pays first. No action yet.", hot: false },
        ],
        nextLabel: "Next",
        meta: "Example claims. Each one shows where it stands and the next step.",
      },
    },
    {
      // Second on purpose (Alec, 2026-11-11): Stride Agents, the family name beside ClaimStride.
      // `agent` is this item's own preview: the doctor's text thread beside a made-up screen.
      // Never name the practice software here.
      title: "Stride Agents",
      body: "Some jobs only exist as clicks inside your practice software. Your doctor texts the job, a Stride Agent confirms once, then does it on screen the way a person would.",
      link: { label: "See Stride Agents", href: "/stride-agents" },
      agent: {
        thread: [
          { me: true, t: "Sign off Nov 2 to 6" },
          { me: false, t: "I'll sign the finished exams for Nov 2 to Nov 6 as you. Reply yes to start." },
          { me: true, t: "Yes" },
          { me: false, t: "Done. 67 exams signed." },
        ],
        bar: "Practice software · made-up screen",
        rows: [
          { d: "Exam · Nov 2", st: "Signed", now: false },
          { d: "Exam · Nov 3", st: "Sign", now: true },
        ],
        meta: "A text starts the run. The agent does the clicks.",
      },
    },
    {
      title: "Front desk answers",
      body: "Every rule, price and exception in one place staff can search, kept current by your office manager. Systems live in production from Kansas to California.",
      link: { label: "Case study", href: CASE_STUDY_URL },
    },
    {
      title: "Bills into QuickBooks",
      body: "Invoices read, filed and entered straight into QuickBooks through our own app, approved by Intuit. Your bookkeeper checks them instead of typing them.",
      link: { label: "Case study", href: "/case-studies/vendor-bills" },
    },
    {
      title: "Time off and payroll",
      body: "For practices still on paper slips or a spreadsheet: requests, approvals, the calendar and the payroll report in one place.",
      link: { label: "Case study", href: "/case-studies/time-off-and-payroll" },
    },
    {
      title: "Systems built around your practice",
      body: "Whatever your office needs, we build it, from setting up AI workflows for everyday admin work to complete, HIPAA compliant systems that connect to your EHR and work with patient records. We stay on to keep things running as your practice changes.",
    },
  ],
};

/** The band under the hero that points at ClaimStride (2026-11-11). English homepage only. */
export const V7_CLAIMS_BAND = { ask: "Behind on unpaid claims?", label: "See ClaimStride", href: "/claimstride" };

export const V7_HOW = {
  kicker: "Work with us",
  title: "Simple on purpose.",
  // Alec, 2026-09-29: three steps, no numbers. Discover is his line; Deliver and
  // Optimize are Charlie's finish of his drafts. `n` is an id only (never rendered).
  steps: [
    {
      n: "01",
      title: "Discover",
      body: "This part is free. We work together to find where we can get your practice the best results, and you get to keep our analysis regardless of the next steps.",
      shows: "See the Opportunity Map",
    },
    {
      n: "02",
      title: "Deliver",
      body: "We take the results from our analysis and build the solutions that give your team hours back, around the tools you already use. A flat price, in writing.",
      shows: "See the build",
    },
    {
      n: "03",
      title: "Optimize",
      body: "Once it's live, we keep it running and keep making it better, month to month. It stays yours.",
      shows: "See it running",
    },
  ],
};

// Alec, 2026-09-29: new card ($4,500 / $7,500 / $20,000 + $399 / $699 / $1,499), tiers renamed
// Foundation / Growth / Partner, one-line headline. `slug` tags each tier's booking link.
export const V7_PRICING = {
  kicker: "Pricing",
  title: "A plan for every practice.",
  tiers: [
    {
      name: "Foundation",
      slug: "foundation",
      price: "$4,500",
      monthly: "then $399 a month",
      lead: "Your biggest pain point, solved.",
      body: "We find the one problem costing your practice the most time and fix it, live in about 30 days.",
    },
    {
      name: "Growth",
      slug: "growth",
      price: "$7,500",
      monthly: "then $699 a month",
      lead: "Your two biggest problems, solved.",
      body: "Two builds, plus your team trained on Claude or ChatGPT to handle the paperwork that slows them down.",
      note: "What we'd suggest for most practices.",
    },
    {
      name: "Partner",
      slug: "partner",
      price: "$20,000",
      monthly: "then $1,499 a month",
      lead: "A technology team, without the hires.",
      body: "Everything in Growth, plus custom software wherever it pays for itself and working time with both of us every month.",
    },
  ],
  // Alec, 2026-09-29. "Deliver" is anchored to the written agreement, the same
  // standard the terms warrant ("performs as described in the proposal").
  guarantee: {
    lead: "If we don't deliver,",
    accent: "you get your money back.",
    sub: "Guaranteed. What we'll build is agreed in writing before we start, and if it doesn't do what we agreed, you don't pay for it.",
  },
  fine: "The monthly fee is our guarantee: everything we build keeps doing its job, and if it stops, we fix it. No long-term contract. Cancel any time and your content stays yours.",
};

// Alec, 2026-09-29: matches Discover ("This part is free") and Get started.
export const V7_CONTACT = {
  kicker: "Discover",
  title: "Let's find your biggest win. The first step is free.",
  titleLead: "Let's find your biggest win.",
  titleAccent: "The first step is free.",
  body: "Tell us what slows your practice down. We'll find where you can get the best results and send you our analysis, the Opportunity Map, yours to keep regardless of the next steps.",
  bookLabel: "Get started",
  bookNote: "We'd love to talk with you.",
};

/* ════════════════════════════════════════════════════════════════════════
   The home page and the site chrome, by language (2026-10-12, for /kr).
   The constants above stay the English source. HOME_EN gathers the ones the
   home page renders, plus the words that used to sit inside the section
   components (the app windows, the step labels, the form), so the same
   components can render HOME_KO from content.ko.ts. HomeCopy is HOME_EN's
   shape, so a Korean line that goes missing fails the build.
   ════════════════════════════════════════════════════════════════════════ */

export const HOME_EN = {
  cta: V7_CTA,
  hero: {
    kicker: V7_HERO.kicker,
    headline: V7_HERO.headline,
    sub: V7_HERO.sub,
    secondary: V7_HERO.secondary,
  },
  /** The product window in the hero: example content, said so in the caption. */
  heroWindow: {
    ariaLabel:
      "Front desk results: about 5 hours back since Monday, 20 questions answered without the office manager, 12 bills entered in QuickBooks, 3 time off requests approved. A search for 'patient running late' opens the policy.",
    query: "patient running late",
    brand: "Front Desk",
    brandInitials: "FD",
    navFront: "Front desk",
    navFrontItems: [["Home", ""], ["Answers", "35"], ["Prices", "41"], ["Doctors", "4"], ["Insurance", "12"]],
    navOffice: "Office",
    navOfficeItems: ["Bills", "Time off", "Payroll report"],
    me: "Office manager",
    meInitials: "OM",
    title: "Front desk results",
    meta: "Updated as it happens",
    stats: [
      { n: "About 5 hours", l: "back since Monday" },
      { n: "20", l: "questions answered without the office manager" },
      { n: "12", l: "bills entered in QuickBooks" },
      { n: "3", l: "time off requests approved" },
    ],
    today: "Today",
    feed: [
      { t: "9:14", what: "Patient running late", out: "Answered" },
      { t: "9:31", what: "Medical supply invoice, $1,284.60", out: "In QuickBooks" },
      { t: "10:02", what: "Friday, half day", out: "Approved" },
    ],
    billsBar: "QuickBooks · bills entered today",
    bills: [["Medical supplies", "$1,284.60"], ["Janitorial service", "$642.00"], ["Office supplies", "$89.47"]],
    popQ: "Patient is late. Can we still see them?",
    popRows: [["Under 15 min", "Check them in."], ["Over 15 min", "Offer the next open slot."]],
    popFoot: "Found in one search. Nobody walked over to ask.",
    caption: "Based on our systems in production. Names and amounts are examples.",
  },
  logosLabel: V7_LOGOS.label,
  work: {
    kicker: V7_WORK.kicker,
    title: V7_WORK.title,
    tablistLabel: "Services",
    items: V7_WORK.items,
    /** What each service window shows, in the order of `items`. */
    previews: {
      answers: {
        query: "patient running late",
        question: "Patient is late. Can we still see them?",
        cases: [
          { k: "Under 15 minutes", v: "Check them in and tell the doctor's assistant." },
          { k: "Over 15 minutes", v: "Offer the next open slot today, or rebook." },
        ],
        meta: "Policy · updated by the office manager",
      },
      bills: {
        bar: "QuickBooks · bills entered today",
        rows: [
          ["Medical supplies", "Supplies", "$1,284.60"],
          ["Janitorial service", "Cleaning", "$642.00"],
          ["Office supplies", "Office Supplies", "$89.47"],
          ["Internet service", "Utilities", "$129.99"],
        ],
        meta: "Filed into the right vendor folders. Nothing entered twice.",
      },
      timeoff: {
        title: "Time off request",
        rows: [["Who", "Front desk"], ["When", "Friday, half day"], ["Balance", "32 hours left this year"]],
        steps: ["Approved from a phone", "On the office calendar", "In this pay period's payroll report"],
      },
      systems: {
        nodes: [
          { k: "Your EHR", v: "Patient records" },
          { k: "Your AWS account", v: "Covered by a BAA" },
          { k: "Your team", v: "The work, done" },
        ],
        meta: "Patient data stays in an account in your practice's name, never on our servers.",
      },
    },
  },
  patient: { label: PATIENT.label, points: PATIENT.points },
  proof: {
    kicker: QUOTE.kicker,
    title: QUOTE.title,
    problem: QUOTE.problem,
    text: QUOTE.text,
    /** A translated page shows the quote's original words under it. */
    original: null as { label: string; text: string } | null,
    who: QUOTE.who,
    role: QUOTE.role,
    payoff: QUOTE.payoff,
    payoffNote: QUOTE.payoffNote,
    status: QUOTE.status,
    links: PROOF_LINKS,
  },
  how: {
    kicker: V7_HOW.kicker,
    title: V7_HOW.title,
    steps: V7_HOW.steps,
    tablistLabel: "Working with us, step by step",
    start: "Start here",
    shownBelow: "Shown below",
    /** The three step windows. Example content; statuses stay honest. */
    windows: {
      map: {
        bar: ["Opportunity Map", "Discovery"],
        title: "Where your practice loses the most",
        meta: "Ranked, with what we'd do about each",
        rows: [
          { where: "Insurance claims left unpaid", fix: "Every claim tracked and followed up until it's paid" },
          { where: "Unfinished treatment and overdue recalls", fix: "Patients reminded and booked back in" },
          { where: "Phones and questions that stop the front desk", fix: "Answers your whole team can find in seconds" },
          { where: "Bills and forms typed in by hand", fix: "Read, entered and ready for review" },
        ],
      },
      build: {
        bar: ["Your build", "Delivery"],
        title: "What we're building for you",
        meta: "From the Opportunity Map, one fix at a time",
        rows: [
          { what: "Front desk answers", state: "Live", good: true },
          { what: "Bills into QuickBooks", state: "Testing with your team", good: false },
          { what: "Treatment follow-up", state: "Building", good: false },
          { what: "Claims follow-up", state: "Next", good: false },
        ],
        foot: "Runs next to your practice software, not inside it.",
      },
      month: {
        bar: ["This month", "Month to month"],
        title: "Kept running, and getting better",
        meta: "What changed since last month",
        rows: [
          { what: "New insurance rules added", state: "Done", good: true },
          { what: "Follow-up timing adjusted to your schedule", state: "Done", good: true },
          { what: "Monthly report sent to the owner", state: "Sent", good: true },
          { what: "Monthly check-in with your office manager", state: "Booked", good: false },
        ],
        foot: "Your team can still change anything themselves.",
      },
    },
    satellites: {
      discover: { k: "Sent after the call", t: "Yours to keep, regardless of the next steps." },
      /** Shows the first pricing tier's name and price. */
      deliver: { k: "Flat price, in writing" },
      optimize: { k: "Month to month", t: "Everything keeps doing its job. If it stops, we fix it." },
    },
  },
  pricing: V7_PRICING,
  /** The quote belt after the price (Alec, 2026-10-13). The quotes come from testimonials.ts, generated from the vault's quote book. */
  inTheirWords: {
    kicker: "In their words",
    title: { lead: "From the people who use", accent: "what we build." },
    beltLabel: "Quotes from people we have built for",
    /** Label for a quote's own words under its translation; none on the English page. */
    originalLabel: null as string | null,
    items: HOME_TESTIMONIALS as QuoteCard[],
  },
  founders: {
    kicker: "Who we are",
    title: FOUNDERS_SECTION.title,
    note: FOUNDERS_SECTION.note,
    people: FOUNDERS,
  },
  contact: {
    kicker: V7_CONTACT.kicker,
    titleLead: V7_CONTACT.titleLead,
    titleAccent: V7_CONTACT.titleAccent,
    body: V7_CONTACT.body,
    bookLabel: V7_CONTACT.bookLabel,
    bookNote: V7_CONTACT.bookNote as string,
    bookHref: CALENDLY,
    ariaLabel: "Contact",
    emails: [CONTACT_EMAIL, SECOND_EMAIL],
  },
  form: {
    /** Sent with the message; "ko" also sends a copy to Jusheen (api/contact). */
    locale: "en",
    name: "Name",
    namePlaceholder: "Your name",
    email: "Email",
    emailPlaceholder: "you@company.com",
    message: "Message",
    messagePlaceholder: "What takes up the most time in your week?",
    send: "Send",
    sending: "Sending...",
    sentTitle: "Message sent.",
    sentBody: "We'll get back to you by the next business morning.",
    sendAnother: "Send another message",
    /** The API's error messages are English: show them only on an English page. */
    showServerError: true,
    errorFallback: "Something went wrong.",
    errorEmail: CONTACT_EMAIL,
    errorLead: "You can also email us at ",
    errorTail: ".",
  },
};

export type HomeCopy = typeof HOME_EN;

/** A card on the quote belt. `original` holds the person's own English words when `text` is a translation. */
export type QuoteCard = Testimonial & { original?: string };

/** The header, footer and skip link, which live in the root layout and pick a language by path. */
export const CHROME_EN = {
  lang: "en",
  home: "/",
  homeLabel: "Syntegrity, home",
  skip: "Skip to main content",
  nav: V7_NAV,
  cta: V7_CTA,
  navLabel: "Main navigation",
  mobileNavLabel: "Mobile navigation",
  menuLabel: "Site menu",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  close: "Close",
  footer: {
    label: "Site footer",
    navLabel: "Footer navigation",
    caseStudy: "Case study",
    workWithUs: { label: "Work with us", href: "/#how" },
    portfolio: "Alec's portfolio",
    email: { label: "Email", href: `mailto:${CONTACT_EMAIL}` },
    llc: "Syntegrity LLC is a Kansas limited liability company based in Wichita, Kansas.",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
  },
};

export type ChromeCopy = typeof CHROME_EN;
