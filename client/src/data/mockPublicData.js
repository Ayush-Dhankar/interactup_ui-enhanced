/**
 * MOCK DATA FOR UI REVIEW ONLY
 * ---------------------------------------------------------------------------
 * Copy, links, section titles, and initiatives below were extracted from
 * publicly visible HTML on https://interactup.in/ on 2026-12-22.
 *
 * Items NOT publicly readable without authentication, runtime Firestore data,
 * or server source code are explicitly flagged as `verified: false` so no
 * production data or backend contract is fabricated.
 */

export const MOCK_META = {
  source: 'mock-ui-review',
  connected: false,
  note: 'UI review mock dataset. Real Firebase Auth/Firestore (interactup_config) and /api/* server contracts are not yet connected.',
}

export const SIDEBAR_NAV_ITEMS = [
  {
    id: 'home',
    label: 'Home Lounge',
    href: '#home',
    icon: 'Home',
    group: 'Explore',
    accent: 'marigold',
    phase: 'Phase 1',
    routeNote: '/',
    verified: true,
  },
  {
    id: 'immersion',
    label: 'Immersion',
    href: '#immersion',
    icon: 'Compass',
    group: 'Explore',
    accent: 'teal',
    phase: 'Phase 2',
    routeNote: '/immersion.html',
    externalHref: 'https://interactup.in/immersion.html',
    verified: true,
  },
  {
    id: 'booth',
    label: 'Speak Booth',
    href: '#booth',
    icon: 'Mic',
    group: 'Practice',
    accent: 'marigold',
    phase: 'Phase 2–3',
    routeNote: '/booth',
    externalHref: 'https://interactup.in/booth',
    verified: true,
  },
  {
    id: 'gallery',
    label: 'Event Gallery',
    href: '#gallery',
    icon: 'Images',
    group: 'Practice',
    accent: 'violet',
    phase: 'Phase 2',
    routeNote: '#gallery',
    verified: true,
  },
  {
    id: 'streak',
    label: 'Streak Arena',
    href: '#streak',
    icon: 'Flame',
    group: 'Practice',
    accent: 'coral',
    phase: 'Phase 2',
    routeNote: '#streak',
    verified: true,
  },
  {
    id: 'matchmaker',
    label: 'Circle Matches',
    href: '#matchmaker',
    icon: 'Sparkles',
    group: 'Practice',
    accent: 'teal',
    phase: 'Phase 2',
    routeNote: '#matchmaker',
    verified: true,
  },
  {
    id: 'announcements',
    label: 'Announcements',
    href: '#announcements',
    icon: 'Megaphone',
    group: 'Community',
    accent: 'marigold',
    phase: 'Phase 2',
    routeNote: '#announcements',
    verified: true,
  },
  {
    id: 'committee',
    label: 'National Core Committee',
    href: '#committee',
    icon: 'Users',
    group: 'Community',
    accent: 'coral',
    phase: 'Phase 2',
    routeNote: '#committee',
    verified: true,
  },
  {
    id: 'startup',
    label: 'Startup Launch',
    href: '#startup',
    icon: 'Rocket',
    group: 'Build',
    accent: 'teal',
    phase: 'Phase 2',
    routeNote: '#startup',
    verified: true,
  },
  {
    id: 'nutrients',
    label: 'Mind Nutrients',
    href: '#nutrients',
    icon: 'Brain',
    group: 'Build',
    accent: 'violet',
    phase: 'Phase 2',
    routeNote: '#nutrients',
    verified: true,
  },
  {
    id: 'impact',
    label: 'Impact & Brand',
    href: '#impact',
    icon: 'Award',
    group: 'Build',
    accent: 'coral',
    phase: 'Phase 2 (modal)',
    routeNote: '#impact-showcase-modal',
    verified: true,
  },
]

export const EXTERNAL_LINKS = {
  whatsappCommunity: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  whatsappGroupAlt: 'https://chat.whatsapp.com/DP8whg5bU2RAB50nalQCEU?mode=ac_t',
  whatsappDirect: 'https://wa.me/918383848516',
  linkedin: 'https://www.linkedin.com/company/interactup/',
  instagram: 'https://www.instagram.com/interactup/',
  formPrimary: 'https://forms.gle/HYiU5XBBmQqhFTzx6',
  formSecondary: 'https://forms.gle/HPDf9FKAobU9k91t7',
}

export const HERO_CONTENT = {
  eyebrow: 'Global & Pan-India Ecosystem · 6,000+ Members · 45+ Campuses',
  headlineLine1: "You don't have to be great to start,",
  headlineHighlight: 'but you have to start to be great.',
  subtitle:
    'A 100% free global public speaking & leadership community built for students across every discipline (Engineering, Medical, Law, Management, Commerce, Arts & Sciences), working professionals, and founders to conquer stage fear, master impromptu speaking and debates, execute live industry projects, and connect worldwide.',
  quickEntries: [
    { label: 'For Students', detail: 'Free Clubs & Debates', accent: 'marigold', target: 'matchmaker' },
    { label: 'For Colleges', detail: 'Campus Chapters', accent: 'teal', target: 'immersion' },
    { label: 'Live Projects', detail: 'Pan-India Execution', accent: 'coral', target: 'home-live-projects-section' },
  ],
  friendshipCallout: 'Do you want to make friends? Connect with genuine, supportive student builders.',
}

export const WORK_PROMISE_PATHWAYS = [
  {
    id: 'students',
    title: 'Students',
    subtitle: 'Leadership, Careers & Real Execution',
    description:
      'Leadership skills, future-ready skills, CV building & interview crack prep, live projects, internships, freelancing opportunities, volunteering opportunities, and resource materials with the latest AI updates.',
    accent: 'marigold',
    icon: 'GraduationCap',
  },
  {
    id: 'professionals',
    title: 'Working Professionals',
    subtitle: 'Domain Circles, Wealth & Meetups',
    description:
      'Online & offline professional networking meetups, domain-specific communities across Engineering, Medical, Law, Management, Finance & Tech, a Saving & Investment Community, plus additional project & freelancing opportunities.',
    accent: 'teal',
    icon: 'Briefcase',
  },
  {
    id: 'builders',
    title: 'Startups & Builders',
    subtitle: 'Funding, Summits & Global Testing Ground',
    description:
      'Funding opportunities, latest ecosystem exposure, startup summits, business exposure & meetups, pitching competitions, plus a testing ground where new ideas are tried & tested internationally and by interested builders.',
    accent: 'violet',
    icon: 'Rocket',
  },
]

export const ECOSYSTEM_STATS = [
  { value: '6,000+', label: 'Community Members', sub: 'Pan-India' },
  { value: '45+', label: 'Campus Chapters', sub: 'Active Reach' },
  { value: 'Live Projects', label: 'Field Execution', sub: 'Audits & Research' },
  { value: 'Global Meets', label: 'International', sub: 'Monthly Cohorts' },
]

export const LIVE_PROJECT_TRACKS = [
  {
    id: 'mystery-audit',
    title: 'Mystery Audit',
    status: 'Past Live Project · Pan-India',
    tagline: 'Pan-India store, branch & customer experience audits',
    description:
      'On-ground customer experience evaluations, branch service-quality checks, and compliance reporting executed seamlessly across multiple Indian cities by trained student & campus observers.',
    cities: ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Pune', 'Kolkata', 'Tier-2/3 Hubs'],
    accent: 'marigold',
    icon: 'SearchCheck',
  },
  {
    id: 'fixed-asset-audit',
    title: 'Fixed Asset Audit',
    status: 'Past Live Project',
    tagline: 'Physical asset verification, tagging & location reconciliation',
    description:
      'Structured field verification across distributed sites, ensuring accurate asset registers, barcode tagging, and reconciliation reports.',
    cities: ['Multi-city Cohorts'],
    accent: 'teal',
    icon: 'Building2',
  },
  {
    id: 'stock-audit',
    title: 'Stock Audit',
    status: 'Past Live Project',
    tagline: 'Warehouse & retail physical inventory verification',
    description:
      'Hands-on inventory counting, variance checks, and audit documentation delivered by disciplined student teams.',
    cities: ['Retail & Warehouse Hubs'],
    accent: 'violet',
    icon: 'PackageCheck',
  },
  {
    id: 'market-research',
    title: 'Pan-India Market & Youth Research',
    status: 'Pan-India Track',
    tagline: 'Primary field surveys, retail checks & youth consumer insights',
    description:
      'Primary research sprints gathering grounded consumer sentiment, campus feedback, and retail intelligence across diverse Indian regions.',
    cities: ['45+ Campus Reach'],
    accent: 'coral',
    icon: 'BarChart3',
  },
  {
    id: 'campus-activation',
    title: 'Campus Activation & Youth Awareness',
    status: 'Pan-India Track',
    tagline: '45+ campus outreach, product launches & brand awareness drives',
    description:
      'End-to-end campus ambassador activations, student sampling, and awareness campaigns executed directly inside partner colleges.',
    cities: ['45+ Campuses'],
    accent: 'marigold',
    icon: 'Megaphone',
  },
  {
    id: 'corporate-collab',
    title: 'Corporate Collaborations & Competitions',
    status: 'Pan-India Track',
    tagline: 'Custom corporate collaborations, case leagues & managed competitions',
    description:
      'Tailored national case competitions, hiring challenges, and brand problem-statements co-hosted with partner organizations.',
    cities: ['National Online & Offline'],
    accent: 'teal',
    icon: 'Handshake',
  },
]

export const HOME_INITIATIVES = [
  {
    title: 'Core Student Community',
    desc: 'Mock interviews, national speaking competitions, and peer learning across every academic stream to build real-world confidence.',
    accent: 'marigold',
    group: 'Speak',
  },
  {
    title: 'InteractUp Professionals',
    desc: 'Cross-industry networking meetups where working professionals and leaders share job opportunities, referrals, transitions, and insights.',
    accent: 'teal',
    group: 'Connect',
  },
  {
    title: 'Fluency & Weekend Sessions',
    desc: 'Weekly certified fluency batches, impromptu debates, and interpersonal skill circles designed to eliminate stage fear—100% free.',
    accent: 'marigold',
    group: 'Speak',
  },
  {
    title: 'Mind Nutrients',
    desc: 'Invite-only peer sessions teaching hard skills including financial valuations, latest AI updates, AI tools, and practical business strategy.',
    accent: 'violet',
    group: 'Build',
  },
  {
    title: 'Live Projects',
    desc: 'Multi-city industry assignments including stock audits, mystery & fixed asset audits, market research, and direct corporate collaborations.',
    accent: 'teal',
    group: 'Build',
  },
  {
    title: 'InspireTalk (Leadership)',
    desc: 'Exclusive speaker sessions where industry leaders, VPs, and founders share candid execution playbooks and career lessons.',
    accent: 'coral',
    group: 'Lead',
  },
  {
    title: 'Theatre Group',
    desc: 'Expressive stage acting, storytelling, and scriptwriting collectives that build vocal projection and natural stage presence.',
    accent: 'marigold',
    group: 'Speak',
  },
  {
    title: 'LinkedIn Personal Branding',
    desc: 'Structured profile optimization, organic LinkedIn reach growth, CV reviews, and collaborative professional visibility.',
    accent: 'violet',
    group: 'Connect',
  },
  {
    title: 'Blueprint Syndicate',
    desc: 'Collaborative innovation syndicate where builders design business models, prototype concepts, and test new ideas live.',
    accent: 'teal',
    group: 'Build',
  },
  {
    title: 'Start-Up Group',
    desc: 'Founder ecosystem connecting early-stage startups with funding expos, venture capital pathways, pitch arenas, and business exposure.',
    accent: 'coral',
    group: 'Build',
  },
  {
    title: 'Connect Circle',
    desc: 'Warm, supportive peer circles where strangers become real friends—helping members beat stress, isolation, and loneliness.',
    accent: 'violet',
    group: 'Connect',
  },
  {
    title: 'InteractUp Social',
    desc: 'Grassroots social welfare drives across schools and local communities delivering education support and civic impact.',
    accent: 'coral',
    group: 'Lead',
  },
  {
    title: 'InteractUp International',
    desc: 'Monthly international youth conferences uniting delegates across countries for global dialogue, summits, and cross-border exchanges.',
    accent: 'teal',
    group: 'Connect',
  },
]

export const CAMPUS_BENEFITS = [
  {
    index: 1,
    tag: 'Skill & Leadership',
    title: 'Campus Competitions',
    desc: 'Structured campus competitions built to cultivate soft skills, leadership, and future-leader readiness for students across every academic discipline.',
    verified: true,
  },
  {
    index: 2,
    tag: 'Campus R&D',
    title: 'Research & Development (R&D) Integration',
    desc: 'InteractUp continuously researches new skill workflows; campus management can collaborate in R&D and deploy proven student-support techniques on campus.',
    verified: true,
  },
  {
    index: 3,
    tag: 'Campus Impact',
    title: 'Campus Live Projects',
    desc: 'Industry live projects brought directly to campus, tailored to campus requirements for measurable student impact and elevated campus visibility.',
    verified: true,
  },
  {
    index: 4,
    tag: 'Career Pathways',
    title: 'Campus Internships',
    desc: 'Curated internship pathways aligned to campus schedules and student specializations across Engineering, Medical, Law, Management, Commerce, and Arts.',
    verified: true,
  },
  {
    index: 5,
    tag: 'Global Delegates',
    title: 'International Delegation Exposure',
    desc: 'InteractUp International hosts monthly meets with global delegates; selected campus students receive exclusive international delegation opportunities.',
    verified: true,
  },
  {
    index: 6,
    tag: 'Flagship Immersions',
    title: 'Campus Immersion Programs',
    desc: 'Multi-day experiential immersion formats connecting campus cohorts with applied market challenges and leadership workshops. (Full card copy: unverified in static HTML excerpt.)',
    verified: false,
  },
]

export const HOME_FAQS = [
  {
    q: 'How can I practice public speaking online for free on InteractUp?',
    a: 'Start immediately inside our free 30-Second Speaker Booth for instant speaking diagnostics, then join weekly Fluency Batches, Turncoat debates, extempore battles, and InteractUp International meets at zero cost.',
  },
  {
    q: 'Can students and working professionals anywhere in the world join?',
    a: 'Yes. Alongside 45+ campus chapters across India, InteractUp International hosts online monthly global meets and open speaking cohorts so participants worldwide can speak, network, and collaborate across time zones.',
  },
  {
    q: 'How does InteractUp help overcome stage fear and speaking anxiety?',
    a: 'InteractUp pairs supportive peer-led Connect Circles with progressive live speaking rounds (JAM, Debate, Mock Press, Storytelling, Theatre) and instant pace and filler-word feedback so hesitant talkers build real stage presence step by step.',
  },
  {
    q: 'How can universities or companies partner with InteractUp?',
    a: 'Universities can launch an official InteractUp College Chapter for competitions, skill research, internships, and international delegations, while companies collaborate on national events, youth engagement, market research, and Pan-India live audits.',
  },
]

export const UNVERIFIED_CONTRACTS = [
  'POST/GET schemas for /api/public-data',
  'POST/GET schemas for /api/portal-data',
  'POST schema for /api/member-action',
  'POST schema for /api/admin-save',
  'POST schema for /api/admin-set-member-password',
  'Firebase project config, Auth providers & Firestore rules (collection: interactup_config)',
  'Campus Benefits card 7/7 (not fully visible in static excerpt)',
  'Active Competitions dynamic feed (populated at runtime from backend/Firestore)',
  'Authenticated Member Portal (7 tabs) & Admin Master (8 forms) internal logic',
]
