export const BASE = '/preview/growthforge-marketing-agency';
export const CONTACT_EMAIL = 'hello@growthforge.agency';

export type AccentKey = 'cyan' | 'violet' | 'blue' | 'fuchsia' | 'emerald' | 'amber';

export const ACCENTS: Record<AccentKey, { text: string; soft: string; border: string; gradient: string; glow: string }> = {
  cyan: { text: 'text-[#00f0ff]', soft: 'bg-[#00f0ff]/10', border: 'hover:border-[#00f0ff]/40', gradient: 'from-cyan-300 to-blue-500', glow: 'bg-[#00f0ff]/10' },
  violet: { text: 'text-[#b026ff]', soft: 'bg-[#b026ff]/10', border: 'hover:border-[#b026ff]/40', gradient: 'from-[#b026ff] to-fuchsia-500', glow: 'bg-[#b026ff]/10' },
  blue: { text: 'text-blue-300', soft: 'bg-blue-400/10', border: 'hover:border-blue-400/40', gradient: 'from-blue-400 to-indigo-500', glow: 'bg-blue-400/10' },
  fuchsia: { text: 'text-fuchsia-300', soft: 'bg-fuchsia-400/10', border: 'hover:border-fuchsia-400/40', gradient: 'from-fuchsia-400 to-pink-500', glow: 'bg-fuchsia-400/10' },
  emerald: { text: 'text-emerald-300', soft: 'bg-emerald-400/10', border: 'hover:border-emerald-400/40', gradient: 'from-emerald-300 to-teal-500', glow: 'bg-emerald-400/10' },
  amber: { text: 'text-amber-300', soft: 'bg-amber-400/10', border: 'hover:border-amber-400/40', gradient: 'from-amber-300 to-orange-500', glow: 'bg-amber-400/10' },
};

/* ------------------------------------------------------------------ */
/*  Services                                                           */
/* ------------------------------------------------------------------ */

export type ServiceIcon = 'compass' | 'layout' | 'search' | 'trending' | 'megaphone' | 'chart';

export type Service = {
  slug: string;
  number: string;
  icon: ServiceIcon;
  accent: AccentKey;
  title: string;
  eyebrow: string;
  short: string;
  description: string;
  timeline: string;
  team: string;
  idealFor: string[];
  deliverables: { title: string; text: string }[];
  outcomes: string[];
  process: { step: string; title: string; text: string }[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: 'brand-strategy',
    number: '01',
    icon: 'compass',
    accent: 'cyan',
    title: 'Brand Strategy',
    eyebrow: 'Positioning · Messaging · Identity direction',
    short: 'A sharper position, a clearer story and a visual direction people remember.',
    description:
      'Before you spend more on reach, make sure the right people understand why you matter. We turn what makes your business different into a position, a message and a brand direction your whole team can use.',
    timeline: '3–5 weeks',
    team: 'Strategist, writer, design director',
    idealFor: [
      'Businesses that have outgrown their original positioning',
      'Teams entering a new market or launching a new offer',
      'Brands with strong delivery but a forgettable story',
    ],
    deliverables: [
      { title: 'Positioning statement', text: 'A clear point of view on who you serve, what you solve and why you are the better choice.' },
      { title: 'Messaging framework', text: 'The core promise, proof points and message hierarchy for your website, sales conversations and campaigns.' },
      { title: 'Brand narrative and voice', text: 'The story you tell and the tone you use, so every touchpoint sounds like the same business.' },
      { title: 'Visual direction', text: 'Art direction, typography, colour and imagery guidance that make the brand feel distinct and coherent.' },
      { title: 'Launch playbook', text: 'A practical guide for rolling the new positioning out across your site, profiles, proposals and content.' },
    ],
    outcomes: [
      'You can explain the business in one sentence without hedging.',
      'Your team stops rewriting the same about-us copy for every pitch.',
      'Design and marketing decisions get faster because there is a clear standard to test against.',
    ],
    process: [
      { step: '01', title: 'Immerse', text: 'Stakeholder interviews, a customer perspective and a review of your current brand, offer and market.' },
      { step: '02', title: 'Sharpen', text: 'We define the positioning, choose the message hierarchy and pressure-test it against real buying decisions.' },
      { step: '03', title: 'Bring it to life', text: 'We translate the strategy into voice, visual direction and messaging your team can use immediately.' },
    ],
    faqs: [
      { q: 'Do we need a full rebrand?', a: 'Not always. Many engagements start with positioning and messaging, then refresh only the identity elements that hold the new story back. If a full rebrand is the right call, the strategy gives us a clear brief to design against.' },
      { q: 'Who needs to be involved?', a: 'Usually the decision-makers closest to customers and sales. We run focused sessions rather than large workshops that are hard to schedule and easy to forget.' },
    ],
  },
  {
    slug: 'web-digital',
    number: '02',
    icon: 'layout',
    accent: 'violet',
    title: 'Web & Digital Experience',
    eyebrow: 'UX · UI · Web development',
    short: 'Websites and digital products designed to turn attention into action.',
    description:
      'Your website is often the first real conversation a prospect has with your business. We design and build fast, accessible, conversion-focused experiences that explain what you do and make the next step obvious.',
    timeline: '5–10 weeks',
    team: 'UX designer, visual designer, front-end developer',
    idealFor: [
      'Companies whose website looks dated or undersells the quality of their work',
      'Teams launching a new product, service or market',
      'Businesses with traffic but a weak conversion path',
    ],
    deliverables: [
      { title: 'UX architecture and wireframes', text: 'A clear sitemap, user journey and page structure built around what visitors need to decide.' },
      { title: 'Conversion-focused UI design', text: 'A distinctive visual system and page designs that make the next action obvious on every screen.' },
      { title: 'Responsive front-end build', text: 'A fast, accessible website built to the design system and tested across modern devices and browsers.' },
      { title: 'CMS and content setup', text: 'Templates and guidance so your team can publish and update content without breaking the layout.' },
      { title: 'Performance and accessibility pass', text: 'Core Web Vitals, semantic markup, keyboard navigation and reduced-motion support checked before launch.' },
      { title: 'Analytics and lead routing', text: 'Conversion tracking and form handling connected so enquiries reach the right person.' },
    ],
    outcomes: [
      'Visitors understand what you do within seconds.',
      'The path from interest to enquiry feels natural on mobile and desktop.',
      'Your team can update the site with confidence after launch.',
    ],
    process: [
      { step: '01', title: 'Map the journey', text: 'We align on audience, messages and the actions each page needs to earn.' },
      { step: '02', title: 'Design the experience', text: 'We move from structure to visual design, testing the system at desktop and mobile sizes.' },
      { step: '03', title: 'Build and integrate', text: 'We develop the site, connect the CMS, forms and analytics, and run quality checks.' },
      { step: '04', title: 'Launch and improve', text: 'We support the release, review real behaviour and prioritise the next improvements.' },
    ],
    faqs: [
      { q: 'Can you work with our existing brand?', a: 'Yes. If your brand is strong, we design within it. If it is holding the experience back, we can recommend a focused refresh or pair the build with brand strategy.' },
      { q: 'What happens after launch?', a: 'You receive a handover session, documentation and a prioritised list of improvements. Ongoing support can be scoped separately if your team wants a long-term partner.' },
    ],
  },
  {
    slug: 'seo-content',
    number: '03',
    icon: 'search',
    accent: 'emerald',
    title: 'SEO & Content',
    eyebrow: 'Technical SEO · Editorial · Topic authority',
    short: 'Useful content and search systems that build authority before the sales call.',
    description:
      'People still look for clear answers from sources they trust. We build a practical SEO and content system around the questions your customers actually ask, so you show up earlier and give them a reason to choose you.',
    timeline: 'Foundation in 4–6 weeks, then compounding monthly',
    team: 'SEO strategist, content strategist, editor',
    idealFor: [
      'Businesses that want demand beyond paid ads and referrals',
      'Teams publishing content without a clear strategy or measure of success',
      'Experts whose knowledge is not yet reflected in search',
    ],
    deliverables: [
      { title: 'Technical SEO audit and fixes', text: 'Crawlability, indexation, site speed, structured data and architecture issues prioritised by impact.' },
      { title: 'Search demand and topic map', text: 'The themes, questions and search intents that matter to your buyers, grouped into a clear plan.' },
      { title: 'Editorial strategy and calendar', text: 'What to publish, for whom, and how each piece connects to a next step.' },
      { title: 'Page optimisation and internal linking', text: 'Titles, headings, content depth and internal links aligned around priority pages.' },
      { title: 'Content briefs and quality guidance', text: 'Clear briefs and editorial standards so every piece is useful, accurate and on-brand.' },
      { title: 'Monthly performance review', text: 'What is gaining traction, what needs improving and where to focus next.' },
    ],
    outcomes: [
      'You know which topics are worth owning and why.',
      'Content stops being a publishing habit and becomes a business asset.',
      'Buyers meet your thinking before the first sales conversation.',
    ],
    process: [
      { step: '01', title: 'Audit', text: 'We review your site, existing content, competitors and search landscape to find the real opportunities.' },
      { step: '02', title: 'Focus', text: 'We choose a small number of priority topics and build the briefs, architecture and calendar around them.' },
      { step: '03', title: 'Publish and improve', text: 'We support production, measure performance and update pages as evidence comes in.' },
    ],
    faqs: [
      { q: 'How long does SEO take?', a: 'Technical fixes can show movement in weeks; content authority usually builds over months. We set expectations around leading indicators like qualified traffic and engagement, not overnight rankings.' },
      { q: 'Do you write the content?', a: 'We can write or edit it, or work with your subject-matter experts and in-house writers using our briefs and editorial standards.' },
    ],
  },
  {
    slug: 'paid-growth',
    number: '04',
    icon: 'trending',
    accent: 'blue',
    title: 'Paid Growth',
    eyebrow: 'Offer clarity · Campaign creative · Media management',
    short: 'Campaign systems built around signal, not vanity metrics.',
    description:
      'Paid media works when the offer, the creative and the follow-up all say the same thing. We help you design campaigns around the actions that actually move your business forward, then test, learn and reinvest with discipline.',
    timeline: '4–6 weeks to launch, then ongoing optimisation',
    team: 'Growth strategist, performance marketer, creative designer',
    idealFor: [
      'Businesses spending on ads without a clear view of what converts',
      'Teams launching a new offer that needs qualified demand quickly',
      'Companies that want a structured testing system before scaling spend',
    ],
    deliverables: [
      { title: 'Offer and funnel review', text: 'A critical look at the promise, landing experience and follow-up that shape campaign performance.' },
      { title: 'Channel and budget plan', text: 'Where to show up, what each channel should do and how budget should be staged.' },
      { title: 'Creative concepts and ad copy', text: 'Clear angles, hooks and visual directions designed to earn attention and qualify interest.' },
      { title: 'Campaign setup and tracking', text: 'Accounts, audiences, conversion events and reporting structured cleanly from day one.' },
      { title: 'Structured test-and-learn plan', text: 'A prioritised queue of creative, offer and audience tests with clear success criteria.' },
      { title: 'Reporting and decision reviews', text: 'Plain-language reporting focused on cost, quality and next actions, not vanity dashboards.' },
    ],
    outcomes: [
      'You can see which campaigns create real opportunities and which only create clicks.',
      'Creative decisions are based on evidence instead of opinion.',
      'Spend scales only when the unit economics make sense.',
    ],
    process: [
      { step: '01', title: 'Diagnose', text: 'We review your offer, funnel, tracking and current campaigns to find the biggest constraint.' },
      { step: '02', title: 'Build', text: 'We set up the campaigns, creative, landing path and measurement plan around one clear objective.' },
      { step: '03', title: 'Test and scale', text: 'We run structured experiments, cut what fails and reinvest in what produces quality demand.' },
    ],
    faqs: [
      { q: 'What budget do we need?', a: 'It depends on your market, offer and goals. We would rather help you start with a sensible test budget than commit to a large spend before the funnel has shown what works.' },
      { q: 'Do you produce the ad creative?', a: 'We develop creative direction, concepts, static design and copy. For large video production we can coordinate with trusted specialists or work with your existing team.' },
    ],
  },
  {
    slug: 'social-presence',
    number: '05',
    icon: 'megaphone',
    accent: 'fuchsia',
    title: 'Social & Brand Presence',
    eyebrow: 'Strategy · Content pillars · Creative systems',
    short: 'A consistent, human presence that gives people a reason to remember you.',
    description:
      'Consistency beats volume. We help you define what your brand stands for on social, build content pillars your team can sustain and create a visual rhythm that feels recognisably yours.',
    timeline: '3–4 weeks to build the system, then monthly support',
    team: 'Social strategist, content designer, copywriter',
    idealFor: [
      'Brands posting regularly without a clear point of view',
      'Teams whose social content looks different every week',
      'Businesses that want a sustainable system instead of a content treadmill',
    ],
    deliverables: [
      { title: 'Social strategy and channel roles', text: 'What each platform is for, who you are speaking to and the part it plays in the wider journey.' },
      { title: 'Content pillars and post formats', text: 'Repeatable themes and formats that make planning easier and the brand more recognisable.' },
      { title: 'Monthly content themes', text: 'A practical calendar of ideas connected to your expertise, offers and point of view.' },
      { title: 'Visual templates and creative guidelines', text: 'Editable templates and simple rules so in-house posts still look and feel like GrowthForge quality.' },
      { title: 'Community and response playbook', text: 'Tone guidance and response principles for comments and messages that protect trust.' },
      { title: 'Performance review and iteration', text: 'A regular look at what earns attention and action, and what to stop doing.' },
    ],
    outcomes: [
      'Your social presence feels consistent instead of improvised.',
      'The team has a content system it can actually maintain.',
      'Audience attention turns into familiarity, trust and enquiries.',
    ],
    process: [
      { step: '01', title: 'Focus', text: 'We clarify the audience, voice and few ideas your brand should be known for.' },
      { step: '02', title: 'Systemise', text: 'We build the pillars, formats, templates and calendar your team needs.' },
      { step: '03', title: 'Sustain', text: 'We support production and review performance so the system keeps improving.' },
    ],
    faqs: [
      { q: 'Do you manage day-to-day posting?', a: 'We can. Most clients start with a strategy and content system, then choose a monthly support level for planning, design and community guidance.' },
      { q: 'Which platforms do you recommend?', a: 'Only the ones where your audience already spends meaningful attention. A concentrated presence on two channels usually beats a thin presence on five.' },
    ],
  },
  {
    slug: 'analytics-growth',
    number: '06',
    icon: 'chart',
    accent: 'amber',
    title: 'Analytics & Growth Planning',
    eyebrow: 'Measurement · Dashboards · Growth roadmap',
    short: 'A practical measurement layer that shows what is working and what to do next.',
    description:
      'You do not need more dashboards. You need a small set of trustworthy measures tied to real business questions. We set up clean tracking, translate the numbers into decisions and turn learning into a practical growth roadmap.',
    timeline: '2–3 weeks to set up, then quarterly planning',
    team: 'Analytics lead, growth strategist',
    idealFor: [
      'Teams with data spread across tools that no one fully trusts',
      'Leaders who want clearer answers about which marketing activities deserve investment',
      'Businesses preparing to scale and needing a simple operating rhythm',
    ],
    deliverables: [
      { title: 'Measurement plan and KPI definitions', text: 'A shared definition of the few metrics that matter and how each connects to business goals.' },
      { title: 'Conversion and event tracking', text: 'Clean, consistent tracking of the actions that indicate real interest and progress.' },
      { title: 'Executive dashboard', text: 'One clear view of performance that helps leaders make decisions without wading through noise.' },
      { title: 'Reporting cadence and templates', text: 'A simple rhythm for weekly checks, monthly reviews and quarterly planning.' },
      { title: 'Growth experiment backlog', text: 'A prioritised list of practical tests with clear hypotheses and success measures.' },
      { title: 'Quarterly planning sessions', text: 'Focused working sessions that turn evidence into the next quarter’s priorities.' },
    ],
    outcomes: [
      'You can answer what is working, what is not and why.',
      'Reporting takes less time and sparks better conversations.',
      'Marketing decisions connect to revenue and customer quality, not just traffic.',
    ],
    process: [
      { step: '01', title: 'Define what matters', text: 'We start with your business model and goals, then agree the few measures that reflect progress.' },
      { step: '02', title: 'Instrument', text: 'We implement tracking and dashboards so the numbers are accurate, consistent and easy to read.' },
      { step: '03', title: 'Interpret and plan', text: 'We turn the data into priorities, experiments and a quarterly growth roadmap.' },
    ],
    faqs: [
      { q: 'Which analytics tools do you use?', a: 'We work with the tools your team already uses where possible, such as GA4, Search Console, CRM reports or a lightweight dashboard. The goal is usefulness, not another subscription.' },
      { q: 'Is this only for large companies?', a: 'No. Growing businesses often benefit most from a simple measurement plan. We right-size the setup to the decisions you actually need to make.' },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find(service => service.slug === slug);
}

/* ------------------------------------------------------------------ */
/*  Work (illustrative concepts)                                       */
/* ------------------------------------------------------------------ */

export type WorkProject = {
  slug: string;
  name: string;
  type: string;
  tagline: string;
  summary: string;
  image: string;
  accent: AccentKey;
  gradient: string;
  services: string[];
  challenge: string;
  approach: string;
  experience: string[];
  demonstrates: string[];
};

export const workProjects: WorkProject[] = [
  {
    slug: 'pixzen',
    name: 'Pixzen',
    type: 'Creative technology',
    tagline: 'A product story that feels immediate.',
    summary: 'A concept direction for a creative technology platform that turns a complex product into a clear, visual story.',
    image: '/growthforge/work-pixzen.webp',
    accent: 'cyan',
    gradient: 'from-cyan-500/70',
    services: ['Brand Strategy', 'Web & Digital Experience', 'Motion'],
    challenge:
      'A technical product with many capabilities often explains itself feature by feature, leaving visitors unsure what it actually helps them do.',
    approach:
      'We led with the outcome, built the narrative around one bold promise and used motion to make abstract capabilities feel tangible and real.',
    experience: [
      'An opening scene that frames the category in plain language',
      'A visual system built around confidence, precision and momentum',
      'Motion cues that guide attention towards one clear next step',
    ],
    demonstrates: [
      'How to simplify a technical story without losing depth',
      'How a clear narrative can make a product demo feel inevitable',
    ],
  },
  {
    slug: 'wander',
    name: 'Wander',
    type: 'Travel experience',
    tagline: 'Turn planning into a sense of place.',
    summary: 'An editorial travel concept that makes discovery feel personal and planning feel effortless.',
    image: '/growthforge/work-wander.webp',
    accent: 'violet',
    gradient: 'from-violet-500/70',
    services: ['Brand Strategy', 'Web & Digital Experience', 'Content'],
    challenge:
      'Travel platforms often compete on inventory and filters, which makes every destination feel like the same list of options.',
    approach:
      'We designed around emotion first: a slower editorial rhythm, destination-led art direction and a planning journey that feels like exploring rather than filtering.',
    experience: [
      'An image-led home experience that establishes a mood before showing a single price',
      'Editorial destination stories that connect places to the kind of trip a traveller wants',
      'A calm, guided path from inspiration to saved ideas and enquiry',
    ],
    demonstrates: [
      'How art direction can become a commercial differentiator',
      'How to reduce choice overload without hiding useful detail',
    ],
  },
  {
    slug: 'agentify',
    name: 'Agentify',
    type: 'AI platform',
    tagline: 'Make a technical promise feel dependable.',
    summary: 'A concept for an AI platform that replaces hype with clarity, proof and a confident invitation to try.',
    image: '/growthforge/work-agentify.webp',
    accent: 'blue',
    gradient: 'from-blue-500/70',
    services: ['Positioning & Messaging', 'Web & Digital Experience'],
    challenge:
      'AI products can all sound the same: ambitious claims, abstract language and little evidence of what the product actually changes for the people using it.',
    approach:
      'We grounded the story in specific use cases, structured the page around clear before-and-after understanding and used restrained motion to signal intelligence rather than spectacle.',
    experience: [
      'A plain-language promise followed immediately by concrete product proof',
      'Use-case sections organised around the jobs a team needs done',
      'A low-friction invitation to try the product with expectations set clearly',
    ],
    demonstrates: [
      'How to stand out in a noisy category by sounding more human, not more technical',
      'How proof and restraint can build trust faster than bold claims',
    ],
  },
  {
    slug: 'future',
    name: 'Future',
    type: 'Automotive future',
    tagline: 'Make the next era feel tangible.',
    summary: 'A cinematic concept for an automotive future that turns innovation into a reveal people can feel.',
    image: '/growthforge/work-future.webp',
    accent: 'fuchsia',
    gradient: 'from-fuchsia-500/70',
    services: ['Campaign Concept', 'Art Direction', 'Motion'],
    challenge:
      'Future-facing vehicle and mobility concepts are difficult to explain with specifications alone. They need to be felt before they can be understood.',
    approach:
      'We treated the launch like a film premiere: a single dramatic reveal, a restrained palette and motion that uncovers detail in a deliberate sequence.',
    experience: [
      'A scroll-driven reveal that turns a static page into a moment of anticipation',
      'A typographic system that feels engineered, quiet and confident',
      'Detail moments that connect design choices to a bigger point of view',
    ],
    demonstrates: [
      'How scroll narrative can build anticipation without hurting clarity',
      'How a restrained palette can make a bold idea feel premium',
    ],
  },
  {
    slug: 'genova',
    name: 'Genova',
    type: 'Digital identity',
    tagline: 'A strong point of view, made visible.',
    summary: 'A concept identity system that turns a distinctive business perspective into a recognisable digital experience.',
    image: '/growthforge/work-genova.webp',
    accent: 'emerald',
    gradient: 'from-emerald-500/70',
    services: ['Brand Strategy', 'Visual Identity', 'Web Design'],
    challenge:
      'A sharp point of view is easy to lose when every touchpoint is designed in isolation.',
    approach:
      'We built a small set of flexible brand elements and let them carry the experience across layout, typography, imagery and interaction.',
    experience: [
      'A modular grid that stays recognisable from a social post to a full landing page',
      'A confident typographic voice paired with a disciplined accent colour',
      'Interaction details that reward attention without slowing the visitor down',
    ],
    demonstrates: [
      'How a compact design system can scale across many touchpoints',
      'How consistency can feel expressive rather than rigid',
    ],
  },
];

export function getWorkProject(slug: string): WorkProject | undefined {
  return workProjects.find(project => project.slug === slug);
}

/* ------------------------------------------------------------------ */
/*  Approach                                                           */
/* ------------------------------------------------------------------ */

export type ApproachPhase = {
  number: string;
  weeks: string;
  title: string;
  summary: string;
  activities: string[];
  deliverables: string[];
};

export const approachPhases: ApproachPhase[] = [
  {
    number: '01',
    weeks: 'Weeks 1–2',
    title: 'Discover',
    summary: 'Find the real problem before choosing a tactic.',
    activities: [
      'Stakeholder and decision-maker conversations',
      'Customer, sales and support perspective review',
      'Digital presence, content and funnel audit',
      'Market and competitor scan',
      'Agree what success should look like and how we will measure it',
    ],
    deliverables: ['Discovery brief', 'Opportunity map', 'Agreed success measures'],
  },
  {
    number: '02',
    weeks: 'Weeks 2–3',
    title: 'Define',
    summary: 'Turn insight into a clear position and a focused plan.',
    activities: [
      'Positioning and messaging workshops',
      'Offer and audience prioritisation',
      'Journey and content architecture',
      'Channel and campaign planning',
      'Roadmap, owners and measurement plan',
    ],
    deliverables: ['Strategy house and positioning', 'Messaging framework', 'Growth roadmap and KPI plan'],
  },
  {
    number: '03',
    weeks: 'Weeks 3–7',
    title: 'Design',
    summary: 'Make the strategy tangible across every touchpoint.',
    activities: [
      'Identity direction and visual system',
      'UX, UI and conversion-focused page design',
      'Website build and integrations',
      'Content, campaign and social creative',
      'Accessibility, performance and QA checks',
    ],
    deliverables: ['Design system', 'Launch-ready website and assets', 'Content and campaign toolkit'],
  },
  {
    number: '04',
    weeks: 'Weeks 7–10 and beyond',
    title: 'Deliver',
    summary: 'Launch, learn and improve with evidence.',
    activities: [
      'Launch planning and release support',
      'Tracking, dashboards and reporting rhythm',
      'Structured growth experiments',
      'Monthly reviews and quarterly planning',
      'Handover and team enablement',
    ],
    deliverables: ['Launch report', 'Measurement dashboard', '90-day growth plan'],
  },
];

export const principles = [
  {
    number: '01',
    title: 'Clarity over cleverness',
    text: 'If a message needs a second explanation, it is not finished. We choose the clearer word, the simpler layout and the stronger point of view.',
  },
  {
    number: '02',
    title: 'Evidence over opinion',
    text: 'We have opinions, but we hold them loosely. Research, visitor behaviour and commercial results get the final vote.',
  },
  {
    number: '03',
    title: 'Systems over stunts',
    text: 'A single campaign can create a spike. A system around positioning, content and measurement creates compounding progress.',
  },
  {
    number: '04',
    title: 'Ownership over handoffs',
    text: 'We stay close from first insight to launch and learning. No throwing work over a fence to a junior team you have never met.',
  },
];

export const engagementModels = [
  {
    title: 'Sprint',
    duration: '1–2 weeks',
    text: 'A focused diagnostic or creative sprint around one question, such as positioning, a landing page or a campaign concept. Best when you need clarity fast.',
    bestFor: 'A single decision or quick win',
  },
  {
    title: 'Project',
    duration: '4–10 weeks',
    text: 'A defined scope with a clear finish line, such as a brand strategy and website launch. One roadmap, one team, regular reviews and a proper handover.',
    bestFor: 'Launches, rebrands and rebuilds',
  },
  {
    title: 'Growth Partner',
    duration: 'Monthly, 6+ months',
    text: 'An ongoing partnership across strategy, content, campaigns and measurement. We meet on a regular rhythm, review the data and decide the next priorities together.',
    bestFor: 'Teams ready to build momentum',
  },
];

export const workingRhythm = [
  { title: 'One shared workspace', text: 'Briefs, designs, feedback and decisions live in one place, so nothing important gets lost in email threads.' },
  { title: 'A weekly working rhythm', text: 'Short, focused check-ins keep decisions moving and give you visibility without unnecessary status meetings.' },
  { title: 'Senior people in the room', text: 'The people who shape the strategy stay involved in the work. You always know who is accountable.' },
  { title: 'No black boxes', text: 'We explain our reasoning, document decisions and leave you with assets and knowledge you own.' },
];

/* ------------------------------------------------------------------ */
/*  Agency                                                             */
/* ------------------------------------------------------------------ */

export const agencyValues = [
  { number: '01', title: 'Clarity is a growth strategy', text: 'When what you do and why it matters is clear, marketing gets easier and more effective.' },
  { number: '02', title: 'Craft is commercial', text: 'Good design is not decoration. It reduces friction, builds trust and makes the value feel obvious.' },
  { number: '03', title: 'Honest partnership', text: 'We will tell you what we think, including when a tactic is not worth your budget or our time.' },
  { number: '04', title: 'Momentum with method', text: 'We move quickly because the process is clear, not because we skip the thinking.' },
  { number: '05', title: 'Small, senior teams', text: 'You work directly with experienced people instead of being passed through layers of account management.' },
  { number: '06', title: 'Leave it better', text: 'Every engagement should leave your team stronger, with assets, systems and know-how you own.' },
];

export const disciplines = [
  { title: 'Strategy & Positioning', text: 'Market and customer insight, brand positioning, messaging, offers and growth planning.', tags: ['Research', 'Positioning', 'Messaging', 'Roadmaps'] },
  { title: 'Brand & Design', text: 'Visual identity direction, art direction, campaign and social creative, and design systems.', tags: ['Identity', 'Art direction', 'Creative', 'Templates'] },
  { title: 'Web & Product', text: 'UX architecture, interface design, front-end development and content tooling.', tags: ['UX / UI', 'Web build', 'CMS', 'Accessibility'] },
  { title: 'Growth & Analytics', text: 'SEO, content systems, paid campaigns, measurement and structured experimentation.', tags: ['SEO', 'Content', 'Paid media', 'Analytics'] },
];

export const audienceSegments = [
  { title: 'Founder-led service businesses', text: 'Ready to move beyond referrals and build a brand that wins better-fit clients.' },
  { title: 'Growing ecommerce brands', text: 'With traffic and products in place, but room to improve conversion and retention.' },
  { title: 'B2B teams', text: 'That need a clearer sales story, stronger authority and a more reliable demand engine.' },
  { title: 'Established local businesses', text: 'Preparing for a modern brand and digital relaunch without losing what made them trusted.' },
];

export const wontDo = [
  'Promise guaranteed rankings, revenue or overnight growth',
  'Lock you into a vague retainer with hidden fees',
  'Hide behind jargon or a 60-slide deck that never becomes action',
  'Keep the knowledge so you have to depend on us forever',
];

/* ------------------------------------------------------------------ */
/*  FAQs                                                               */
/* ------------------------------------------------------------------ */

export const generalFaqs = [
  {
    q: 'How does a project usually start?',
    a: 'Send a short brief through the form on this page. We review it, follow up with any useful questions and arrange a focused introductory call. If the fit is right, you receive a clear proposal with scope, timeline, team and investment before anything begins.',
  },
  {
    q: 'How do you price work?',
    a: 'Most work is scoped as a fixed-price project with clear deliverables, or as a monthly growth partnership for ongoing support. After a short discovery conversation we send a written proposal covering scope, milestones and investment, so there are no surprises.',
  },
  {
    q: 'How long until we see something live?',
    a: 'It depends on the scope. A strategy sprint can take one to two weeks, a brand strategy three to five weeks, and a website five to ten weeks. You see work in progress throughout and approve each stage before we move on.',
  },
  {
    q: 'Can you work alongside our in-house team?',
    a: 'Absolutely. We often embed with internal marketing, design or product teams. We agree who owns what up front, share our working files and run regular reviews so everyone stays aligned.',
  },
  {
    q: 'Do you work with businesses outside your home market?',
    a: 'Yes. GrowthForge works as a remote-first team, collaborating with clients across time zones through shared workspaces and scheduled reviews. We agree communication rhythms that work for both teams.',
  },
  {
    q: 'Do you guarantee results?',
    a: 'No honest agency can guarantee specific rankings, revenue or ad performance. What we do commit to is a clear plan tied to your goals, transparent reporting, careful execution and a shared learning rhythm so we can improve based on real evidence.',
  },
];

/* ------------------------------------------------------------------ */
/*  Legal                                                              */
/* ------------------------------------------------------------------ */

export type LegalSection = { heading: string; paragraphs: string[]; list?: string[] };

export const legalPages: Record<'privacy' | 'terms', { eyebrow: string; title: string; accent: string; description: string; updated: string; sections: LegalSection[] }> = {
  privacy: {
    eyebrow: 'GrowthForge / Legal',
    title: 'Privacy, handled',
    accent: 'with care.',
    description: 'How GrowthForge collects, uses and protects the information you share with us.',
    updated: 'Last updated: December 2026',
    sections: [
      {
        heading: 'Overview',
        paragraphs: [
          'GrowthForge respects your privacy. This policy explains, in plain language, what information we collect when you use this website or contact us, why we use it and the choices you have.',
          'If you have a question about this policy or your information, contact us at hello@growthforge.agency.',
        ],
      },
      {
        heading: 'Information we collect',
        paragraphs: ['We collect information in two ways: information you give us and basic technical information collected automatically.'],
        list: [
          'Enquiry details you submit through our contact form, such as your name, email address, company name, project type, budget range and brief.',
          'Business contact details you share with us during calls, emails or project work.',
          'Basic technical information such as browser type, device type, approximate region and pages visited, where analytics tools are in use.',
        ],
      },
      {
        heading: 'How we use your information',
        paragraphs: ['We use the information you share to respond to your enquiry, understand your project and decide whether there is a good fit.'],
        list: [
          'To reply to your brief and arrange any follow-up conversation',
          'To prepare a proposal, scope of work or agreement',
          'To deliver and improve our services and communicate about active projects',
          'To meet legal, accounting and security obligations',
          'To understand how the website is used so we can improve it',
        ],
      },
      {
        heading: 'How we store and protect information',
        paragraphs: [
          'Enquiries submitted through this website are stored in a secure work queue. Depending on the deployment, data is held in a managed MongoDB Atlas database or in a protected local storage file on the hosting environment.',
          'We apply reasonable technical and organisational safeguards and limit access to people who need it to do their work. No method of transmission or storage is entirely secure, so we cannot promise absolute security.',
        ],
      },
      {
        heading: 'Sharing information',
        paragraphs: ['We do not sell your personal information. We share it only with service providers who help us operate our business or website (for example hosting, database and email providers), with professional advisers where required, or where the law requires it. These providers only receive what they need to perform their service for us.'],
      },
      {
        heading: 'Retention',
        paragraphs: ['We keep enquiry information for as long as needed to respond and maintain a reasonable record of business conversations, then delete or anonymise it unless a longer period is required by law or a contract.'],
      },
      {
        heading: 'Your choices and rights',
        paragraphs: ['Depending on where you live, you may have the right to access, correct, update or delete the personal information we hold about you, or to object to certain uses of it. To make a request, email hello@growthforge.agency. We will respond within a reasonable timeframe and may ask for information to confirm your identity.'],
      },
      {
        heading: 'Cookies and similar technologies',
        paragraphs: ['This website keeps browsing preferences and basic functionality in your browser. If we add analytics or advertising cookies in future, we will update this policy and, where required, ask for your consent before setting non-essential cookies.'],
      },
      {
        heading: 'Changes to this policy',
        paragraphs: ['We may update this policy from time to time to reflect changes in our practices or the law. The updated date at the top of this page shows when it was last revised.'],
      },
    ],
  },
  terms: {
    eyebrow: 'GrowthForge / Legal',
    title: 'Clear terms',
    accent: 'no fine print.',
    description: 'The principles that govern use of this website and how we work with clients.',
    updated: 'Last updated: December 2026',
    sections: [
      {
        heading: 'Using this website',
        paragraphs: ['By browsing this website you agree to these terms. The content is provided for general information about GrowthForge and our services. We aim to keep it accurate and current, but we do not guarantee that every page is complete, error-free or up to date at all times.'],
      },
      {
        heading: 'Illustrative concept work',
        paragraphs: ['Some projects shown on this website are clearly labelled illustrative concepts. They are creative explorations created to demonstrate our thinking and design approach. They are not client engagements, do not represent completed client work and should not be relied on as evidence of specific outcomes.'],
      },
      {
        heading: 'No guaranteed results',
        paragraphs: ['Marketing and design outcomes depend on many factors outside our control, including market conditions, your offer, your team and how the work is implemented. Nothing on this website is a promise or guarantee of specific rankings, traffic, leads, revenue or other results.'],
      },
      {
        heading: 'Engagements and proposals',
        paragraphs: ['Every client relationship is governed by a separate written proposal, statement of work or agreement. Those documents set out scope, deliverables, timelines, fees, payment terms, ownership and responsibilities. If there is a conflict between these website terms and a signed agreement, the signed agreement wins.'],
      },
      {
        heading: 'Intellectual property',
        paragraphs: ['Unless otherwise stated, the content on this website, including text, layouts, graphics, logos and design elements, belongs to GrowthForge or is used with permission. You may view and share links to our pages, but you may not copy, republish or use our content for commercial purposes without our written permission. Client work is licensed according to the relevant agreement.'],
      },
      {
        heading: 'Third-party links and services',
        paragraphs: ['This website may link to external websites or use third-party services. We do not control those third parties and are not responsible for their content, availability or privacy practices.'],
      },
      {
        heading: 'Limitation of liability',
        paragraphs: ['To the fullest extent permitted by law, GrowthForge is not liable for any indirect, incidental or consequential loss arising from your use of this website or reliance on its content. Nothing in these terms limits liability that cannot be limited by law.'],
      },
      {
        heading: 'Governing law',
        paragraphs: ['These website terms are governed by the laws applicable in the jurisdiction identified in your signed proposal or agreement. If no jurisdiction is stated, the laws of the place where GrowthForge is established apply.'],
      },
      {
        heading: 'Contact',
        paragraphs: ['If anything in these terms is unclear, email hello@growthforge.agency and we will be happy to explain it before you engage with us.'],
      },
    ],
  },
};
