export type Service = {
  slug: string;
  title: string;
  short: string;
  intent: string;
  deliverables: string[];
  faqs: { q: string; a: string }[];
  group: "Strategy" | "Creative" | "Growth" | "Web" | "Reach";
};

export const services: Service[] = [
  {
    slug: "strategy-consulting",
    title: "Strategy & Consulting",
    short: "Expert business and marketing strategy that turns direction into decisions.",
    intent: "We map your market, audience, and funnel — then hand you a plan you can actually run.",
    deliverables: ["Market and competitor teardown", "Positioning and messaging framework", "Funnel + KPI blueprint", "90-day roadmap"],
    faqs: [
      { q: "How long does a strategy engagement take?", a: "Typically 3 to 5 weeks from kickoff to signed roadmap." },
      { q: "Do you work with early-stage brands?", a: "Yes — half our roster is 0 to 1 brands finding their first repeatable channel." },
    ],
    group: "Strategy",
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    short: "Organic social that builds a real community, not vanity followers.",
    intent: "Monthly content calendars, hooks that stop the scroll, and community management your team will actually enjoy.",
    deliverables: ["Content calendar + hooks", "Post + carousel design", "Community management SOPs", "Monthly analytics review"],
    faqs: [
      { q: "Which platforms do you cover?", a: "Instagram, LinkedIn, YouTube, and X are our defaults; TikTok on request." },
    ],
    group: "Reach",
  },
  {
    slug: "graphics-designing",
    title: "Graphics Designing",
    short: "Creative graphic design that sharpens brand identity across every touchpoint.",
    intent: "From daily social creatives to campaign key visuals — one system, unlimited outputs.",
    deliverables: ["Ad + social creatives", "Pitch and sales decks", "Print and packaging", "Editable master files"],
    faqs: [
      { q: "How many revisions are included?", a: "Two rounds per asset. In practice we rarely need them." },
    ],
    group: "Creative",
  },
  {
    slug: "video-production",
    title: "Video Production",
    short: "Story-first video that carries your brand's voice from set to screen.",
    intent: "Scripting, shoot, edit and delivery — long-form and short-form under one roof.",
    deliverables: ["Scripts + storyboards", "Full-service production", "Edit + color + mix", "Platform-ready cuts"],
    faqs: [
      { q: "Do you shoot outside Pune?", a: "Yes — we regularly travel across India for shoots." },
    ],
    group: "Creative",
  },
  {
    slug: "performance-marketing",
    title: "Performance Marketing",
    short: "Paid campaigns that move numbers you can actually put in a P&L.",
    intent: "Meta, Google, YouTube — built around ROAS, not impressions.",
    deliverables: ["Account structure + tracking", "Creative sprint cycles", "Landing page CRO", "Weekly performance reviews"],
    faqs: [
      { q: "What is the minimum ad spend you work with?", a: "We work best with brands spending ₹2L+ a month on paid." },
    ],
    group: "Growth",
  },
  {
    slug: "website-development",
    title: "Website Development",
    short: "Responsive websites built to match business objectives, not templates.",
    intent: "Design and build on modern stacks — fast to load, easy to update, ready for SEO.",
    deliverables: ["UX + visual design", "Frontend build + CMS", "Analytics + tag setup", "30-day post-launch care"],
    faqs: [
      { q: "Which stack do you build on?", a: "Usually Next.js or Webflow depending on team, content and integrations." },
    ],
    group: "Web",
  },
  {
    slug: "ecommerce-development",
    title: "E-Commerce Development",
    short: "E-commerce storefronts that make selling online feel effortless.",
    intent: "Shopify, WooCommerce or headless — set up right the first time.",
    deliverables: ["Store setup + theming", "Payment + shipping wiring", "Catalog and product ops", "Conversion audit"],
    faqs: [
      { q: "Can you migrate from WooCommerce to Shopify?", a: "Yes — data, SEO and 301 redirects included." },
    ],
    group: "Web",
  },
  {
    slug: "search-engine-optimization",
    title: "Search Engine Optimization",
    short: "SEO that compounds — technical, on-page and off-page in one plan.",
    intent: "Move rankings that matter, close the gaps competitors leave open.",
    deliverables: ["Technical + content audit", "Keyword and topic map", "On-page + link acquisition", "Monthly ranking report"],
    faqs: [
      { q: "How soon will I see results?", a: "Meaningful movement in 90 to 120 days; compounding wins after month six." },
    ],
    group: "Growth",
  },
  {
    slug: "answer-engine-optimization",
    title: "Answer Engine Optimization",
    short: "Get cited by ChatGPT, Perplexity and Google's AI overviews.",
    intent: "Structured content, entity coverage and prompts that make LLMs remember your brand.",
    deliverables: ["AI-visibility audit", "Entity + schema roadmap", "Answer-shaped content briefs", "Monthly LLM mention tracking"],
    faqs: [
      { q: "Is AEO different from SEO?", a: "It overlaps — but the ranking surface, format and signals are different enough to plan separately." },
    ],
    group: "Growth",
  },
  {
    slug: "email-whatsapp-marketing",
    title: "Email & WhatsApp Marketing",
    short: "Personalized messaging that lifts repeat revenue, not spam scores.",
    intent: "Lifecycle flows, broadcasts and segments — copy, design and setup.",
    deliverables: ["ESP + WhatsApp BSP setup", "Flows: welcome, cart, winback", "Weekly broadcast calendar", "List health + deliverability"],
    faqs: [
      { q: "Which tools do you use?", a: "Klaviyo, Mailmodo, WATI or Interakt — we recommend based on your stack." },
    ],
    group: "Reach",
  },
  {
    slug: "platform-listing-optimization",
    title: "Platform Listing & Optimization",
    short: "Higher visibility on Amazon, Flipkart, Meesho and beyond.",
    intent: "Listings, A+ content and ad accounts tuned for marketplace algorithms.",
    deliverables: ["Listing rewrite + imagery", "A+ / EBC content", "Sponsored ads management", "Review + rating strategy"],
    faqs: [
      { q: "Do you handle Amazon Ads?", a: "Yes — Sponsored Products, Brands and Display included." },
    ],
    group: "Growth",
  },
  {
    slug: "media-buying-planning",
    title: "Media Buying & Planning",
    short: "Strategic media planning for campaigns that make noise on purpose.",
    intent: "OOH, digital and influencer buys, negotiated and measured together.",
    deliverables: ["Media plan + rationale", "Vendor negotiation", "Trafficking + QA", "Post-campaign report"],
    faqs: [
      { q: "Do you handle OOH inventory?", a: "Yes — hoardings, transit and mall media across major Indian cities." },
    ],
    group: "Growth",
  },
  {
    slug: "influencer-marketing",
    title: "Influencer Marketing",
    short: "Creator partnerships built for trust, not just reach.",
    intent: "Nano to mega — sourced, briefed, negotiated and measured end-to-end.",
    deliverables: ["Creator shortlist + rationale", "Briefs + contracts", "Content approvals", "Attribution + reporting"],
    faqs: [
      { q: "Do you handle payouts?", a: "Yes — invoicing and TDS handled through our books." },
    ],
    group: "Reach",
  },
  {
    slug: "podcast-marketing",
    title: "Podcast Marketing",
    short: "Podcast production and promotion that grows loyal audiences.",
    intent: "From guest sourcing to distribution, we run the show so you can host it.",
    deliverables: ["Show design + branding", "Recording + edit", "Distribution + shownotes", "Promo cuts for social"],
    faqs: [
      { q: "Do you host too?", a: "We produce; you host. We can also coach founders through their first ten episodes." },
    ],
    group: "Reach",
  },
  {
    slug: "public-relations",
    title: "Public Relations",
    short: "PR that earns credible mentions in publications your buyers actually read.",
    intent: "Story-mining, media lists, pitches and reactive commentary — done right.",
    deliverables: ["Narrative and messaging", "Media list + pitches", "Reactive commentary desk", "Monthly coverage report"],
    faqs: [
      { q: "Can you guarantee coverage?", a: "No credible PR agency can. We do commit to activity, quality and momentum." },
    ],
    group: "Reach",
  },
  {
    slug: "brand-kit-design",
    title: "Brand Kit Design",
    short: "Professional brand kits that keep every touchpoint on-key.",
    intent: "Logo, palette, type, iconography and usage rules — in one shareable system.",
    deliverables: ["Logo suite", "Color + type system", "Templates + guidelines", "Handover training"],
    faqs: [
      { q: "Do you rebuild existing brands?", a: "Often — half our brand work is refresh, not from-scratch identity." },
    ],
    group: "Creative",
  },
];
