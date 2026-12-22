/**
 * Verified public copy extracted directly from https://interactup.in/
 * (HTML, /immersion.html, and app.js) on 2026-12-22.
 *
 * Items depending on backend/Firestore runtime data are NOT fabricated —
 * pages render honest, clearly labeled runtime/curation notices instead.
 */

export const BOOTH_TOPICS = [
  'Why pineapple on pizza is a masterclass in corporate casing strategy',
  'How to explain LinkedIn personal branding to your traditional grandmother',
  'Should standard university degrees be replaced by startup casing chapter matches?',
  'Why making friends at a wellness lounge beats transactional professional networking',
  'How impromptu public speaking conquered my stage fear in less than 3 days',
  'The operations strategy behind running a viral virtual Gen-Z community hub',
  'Why soft skills and emotional wellness are the ultimate modern hard skills',
  'If you had to launch a startup with the peer sitting next to you, what would you co-create?',
  'Why students across every branch should dump transactional card-swapping for authentic wellness chapter circles',
  'How modern theatre and script-reading help builders overcome speaking anxiety',
]

export const FILLER_WORDS = [
  'um',
  'uh',
  'er',
  'ah',
  'like',
  'basically',
  'actually',
  'literally',
  'you know',
  'sort of',
  'kind of',
]

export const MATCHMAKER_STEPS = [
  {
    id: 'profile',
    stepLabel: '01 · Profile',
    question: '1. What is your current profile?',
    options: [
      { id: 'ug', label: 'Undergraduate Student (All Streams & Disciplines)' },
      { id: 'pg', label: 'Postgraduate or Specialized Degree (Any Field)' },
      { id: 'founder', label: 'Early Stage Founder or Entrepreneur' },
      { id: 'pro', label: 'General Corporate Working Professional' },
      { id: 'creative', label: 'Creative Writer, Actor, or Artist' },
    ],
  },
  {
    id: 'priority',
    stepLabel: '02 · Priority',
    question: '2. What is your highest upskilling priority?',
    options: [
      { id: 'speaking', label: 'Impromptu Speaking, Stage Fear & Fluency' },
      { id: 'branding', label: 'Personal Branding & LinkedIn Networks' },
      { id: 'wellness', label: 'Mental Wellness, Support & True Friends' },
      { id: 'casework', label: 'Structured Problem-Solving, Casework & Analytical Skills' },
      { id: 'startup', label: 'Pitching Startups & Raising Venture Funding' },
    ],
  },
  {
    id: 'commitment',
    stepLabel: '03 · Rhythm',
    question: '3. What is your weekly commitment capability?',
    options: [
      { id: 'weekly', label: 'Highly consistent: Active weekly meetings' },
      { id: 'biweekly', label: 'Flexible: Bi-weekly workshops & panels' },
      { id: 'casual', label: 'Casual: Weekend debates & open DMs' },
    ],
  },
]

export const STREAK_ACCOMPLISHMENTS = [
  'Completed weekly Fluency Debate Session',
  'Unlocked verified Streak Rewards Certificate',
  'Solved a corporate case study casing challenge',
  'Shared a wellness milestone in Connect Circle',
  'Pitched a co-created startup idea at Hub',
]

export const ANNOUNCEMENTS_VERIFIED = [
  {
    id: 'fluency-slots',
    tag: 'Active Slots',
    date: 'May 2026',
    title: "Mrs. Shukla's Fluency Chapters: Mon/Wed Slots Open",
    body: 'Mrs. Shweta Shukla has opened 2 remaining slot allocations for the intensive impromptu speaking and operations coaching batches. Batch sizes are strictly capped at 4 people to maximize diagnostics.',
    cta: 'Book Slot Allocation',
    accent: 'primary',
    featured: true,
  },
  {
    id: 'blr-meetup',
    tag: 'Community Update',
    date: 'May 2026',
    title: 'Connect Circle: City Chapter Bangalore Meetup',
    body: 'Announcing the offline Bangalore Chapter mixer for students and professionals across all streams next weekend. Exchange zero-ego referrals, share CV diagnostics, and build real human support chapters.',
    cta: 'Request Invite',
    accent: 'secondary',
    featured: false,
  },
  {
    id: 'milestone-5k',
    tag: 'Global Achievement',
    date: 'May 2026',
    title: 'InteractUp Crosses 5,000 Confident Builders',
    body: 'We are thrilled to celebrate reaching 5,000 active members in our virtual community! Together, we have solved over 400 business casing outlines and helped 300+ students conquer stage anxiety.',
    cta: null,
    accent: 'indigo',
    featured: false,
  },
]

export const COMMITTEE_BENEFITS = [
  {
    tag: 'Onboarding Credential',
    title: 'Official Executive Offer Letter',
    desc: 'Authenticated appointment letter on formal InteractUp corporate stationery certifying your tenure, executive role, and community credentials.',
    foot: 'Issued on formal corporate stationery',
  },
  {
    tag: 'End of Tenure',
    title: 'Certificate of Tenure Completion',
    desc: 'Formal institutional accreditation awarded upon successful conclusion of your official executive tenure with a verifiable verification code.',
    foot: 'Includes verifiable credential code',
  },
  {
    tag: "Founder's Office",
    title: 'Letter of Recommendation (LOR)',
    desc: 'Bespoke executive reference letter signed by Founders & Board of Directors for university admissions, venture grants, and leadership roles. Authored strictly based on your performance, initiative, and appreciation standing during tenure.',
    foot: 'Signed by Founders & Board',
  },
  {
    tag: 'Lifetime Access',
    title: 'InteractUp Executive Alum Guild',
    desc: 'Lifetime VIP access to our closed executive alumni directory, senior corporate mentors, venture capital syndicates, and private alumni mixers worldwide.',
    foot: 'Post-tenure executive network',
  },
  {
    tag: '20-Year Sovereign Board Fund',
    title: 'Board Share & 20-Year Profit Endowment',
    desc: 'Receive annual financial distributions for 20 years post-tenure from the Sovereign Board Fund. Payout allocation is calculated based on net appreciation points, leadership tenure, and zero-infraction standing.',
    foot: 'Long-term board profit distribution',
  },
  {
    tag: 'Annual Contribution Pool',
    title: 'Community Fund',
    desc: 'Every year, a dedicated Community Fund is built across the tenure. All the amount collected in the Community Fund throughout the whole year is distributed at the end of tenure to the members in the exact ratio of their contribution.',
    foot: 'Distributed at end of tenure in contribution ratio',
  },
  {
    tag: 'Milestone Unlocks',
    title: 'Many More Sovereign Privileges',
    desc: 'Classified institutional benefits, founder grants, speaker fellowships, and private global roundtables will be unsealed as milestones are conquered.',
    foot: 'Unlocked continuously as milestones are met',
  },
]

export const IMMERSION_PILLARS = [
  {
    title: 'Applied Simulation',
    desc: 'Move beyond lectures into timed group decision-making and real-world market execution.',
  },
  {
    title: 'Facilitated Debrief',
    desc: 'Structured reflection rounds turning field challenges into lasting communication habits.',
  },
  {
    title: '360° Observation',
    desc: 'Individual tracking across collaboration, leadership presence, and structured articulation.',
  },
  {
    title: 'Faculty Insights',
    desc: 'Designed with Deans, IQAC, and Placement Cells for transparent cohort outcomes.',
  },
]

export const IMMERSION_STAGES = [
  { step: '01', title: 'Personality & Leadership Workshops', tag: 'Foundation' },
  { step: '02', title: 'AdMack', tag: 'Applied Challenge' },
  { step: '03', title: 'Business Pitch', tag: 'High-Accountability Stage' },
  { step: '04', title: 'The Spotlight Arena & Creative Showdown', tag: 'Expression' },
  { step: '05', title: 'The Real Delhi Market Challenge', tag: 'Field Execution' },
  { step: '06', title: 'Curated Mind Games & Applied Arenas', tag: 'Strategy' },
  { step: '07', title: 'Delhi Sightseeing & Iconic Landmarks', tag: 'Cultural Immersion' },
  { step: '08', title: 'Live Music, Jam & Grand Finale', tag: 'Closing Cohort' },
]

export const STARTUP_GUIDELINES = [
  {
    num: '01',
    title: 'MVP Testing',
    desc: 'Launch a functional, simple mockup of your business to the community for candid peer feedback.',
  },
  {
    num: '02',
    title: 'Co-Founder Matchmaking',
    desc: 'Interconnect with peers across engineering, medicine, law, design, and business who complement your operating qualities.',
  },
  {
    num: '03',
    title: 'Venture Pitching',
    desc: 'Share outlines and pitch files inside safe weekend showcases to stress-test clarity and execution.',
  },
]

export const NUTRIENTS_STEPS = [
  {
    num: '01',
    title: 'Form a 6–7 Builder Batch',
    desc: 'Small cross-discipline peer circles keep every weekly discussion focused and high-trust.',
  },
  {
    num: '02',
    title: 'Pick a Modern Framework',
    desc: 'Study practical topics independently — AI workflows, policy & law, healthcare/tech systems, strategy, or valuation.',
  },
  {
    num: '03',
    title: 'Teach It in 10 Minutes',
    desc: 'Refines rapid thought structuring under strict timers and accelerates mastery by teaching others.',
  },
  {
    num: '04',
    title: 'Compound Your Network',
    desc: 'Build lasting, zero-jealousy professional relationships across disciplines and campuses.',
  },
]

export const GALLERY_FILTERS = [
  'All Archive',
  'Leader Talks',
  'Debates & Battles',
  'Reels & Clips',
  'Workshops & Meetups',
]

/**
 * Authentic InteractUp event archive extracted from https://interactup.in/app.js.
 * - All 15 PNG event photographs are stored locally under client/public/assets/gallery/
 * - The 4 MP4 reels (~76 MB combined) stream on demand from https://interactup.in/
 *   to avoid bloating the repository and initial page load.
 */
export const GALLERY_ITEMS = [
  {
    id: 'mock_press_samay',
    type: 'video',
    src: 'https://interactup.in/assets/gallery/mock_press_samay.mp4',
    local: false,
    category: 'videos',
    tag: 'Reels & Clips',
    title: 'Mock Press: Samay Raina Simulation',
    desc: 'A highly entertaining mock press session demonstrating confident humor, body language, and spontaneous speech skills.',
  },
  {
    id: 'mock_press_rahul',
    type: 'video',
    src: 'https://interactup.in/assets/gallery/mock_press_rahul.mp4',
    local: false,
    category: 'videos',
    tag: 'Reels & Clips',
    title: 'Mock Press: Rahul Gandhi Simulation',
    desc: 'An incredible mock press event where student builders roleplay press conferences under extreme cross-examination.',
  },
  {
    id: 'jam_reel_1',
    type: 'video',
    src: 'https://interactup.in/assets/gallery/jam_reel_1.mp4',
    local: false,
    category: 'videos',
    tag: 'Reels & Clips',
    title: 'Reel: JAM 2.0 Speaking Clash',
    desc: 'High-energy visual recap of student builders crushing stage anxiety in 60-second impromptu games.',
  },
  {
    id: 'jam_reel_2',
    type: 'video',
    src: 'https://interactup.in/assets/gallery/jam_reel_2.mp4',
    local: false,
    category: 'videos',
    tag: 'Reels & Clips',
    title: 'Reel 2: JAM 2.0 Speaking Clash',
    desc: 'Fast-paced Just A Minute (JAM) rounds showcasing rapid upskilling and stage presence.',
  },
  {
    id: 'inspire_agam',
    type: 'image',
    src: '/assets/gallery/inspire_agam.png',
    local: true,
    category: 'talks',
    tag: 'Leader Talks',
    title: 'Inspire Talk: Agam Agarwal',
    desc: 'Tech Lead Agam Agarwal shares keys to scaling operations and cracking software mastermind frameworks.',
  },
  {
    id: 'inspire_rajeev',
    type: 'image',
    src: '/assets/gallery/inspire_rajeev.png',
    local: true,
    category: 'talks',
    tag: 'Leader Talks',
    title: 'Inspire Talk: Rajeev Tiwari',
    desc: 'VP-level strategic insights on leading teams, driving execution, and launching soft-skill growth hubs.',
  },
  {
    id: 'cfa_talk',
    type: 'image',
    src: '/assets/gallery/cfa_talk.png',
    local: true,
    category: 'talks',
    tag: 'Leader Talks',
    title: 'Leader Talk: CA & CFA Elite',
    desc: 'An open masterclass exploring operational rigor and structured corporate problem-solving, welcoming learners across every stream.',
  },
  {
    id: 'volvo_talk',
    type: 'image',
    src: '/assets/gallery/volvo_talk.png',
    local: true,
    category: 'talks',
    tag: 'Leader Talks',
    title: 'Leader Talk: HR Lead, Volvo India',
    desc: 'Deep dive into recruitment psychology, resume casing reviews, and building corporate communication value.',
  },
  {
    id: 'paytm_talk',
    type: 'image',
    src: '/assets/gallery/paytm_talk.png',
    local: true,
    category: 'talks',
    tag: 'Leader Talks',
    title: 'Leader Talk: VP, Paytm',
    desc: 'Tech operations, scaling customer products, and starting up as early-stage Gen-Z builders.',
  },
  {
    id: 'darpan_talk',
    type: 'image',
    src: '/assets/gallery/darpan_talk.png',
    local: true,
    category: 'talks',
    tag: 'Leader Talks',
    title: 'Leader Talk: Darpan Vashishtha',
    desc: 'Corporate career blueprints, imposter syndrome elimination, and structured personal branding strategies.',
  },
  {
    id: 'bain_talk',
    type: 'image',
    src: '/assets/gallery/bain_talk.png',
    local: true,
    category: 'talks',
    tag: 'Leader Talks',
    title: 'Leader Talk: VP, Bain & Company',
    desc: 'Case interview frameworks, casing essentials, and operations mastery from a top-tier consulting leader.',
  },
  {
    id: 'speaking_battle_intense',
    type: 'image',
    src: '/assets/gallery/speaking_battle_intense.png',
    local: true,
    category: 'battles',
    tag: 'Debates & Battles',
    title: 'Intense Speaking Battle',
    desc: 'A high-energy impromptu debating tournament designed to help students eliminate speaking anxiety.',
  },
  {
    id: 'speaking_battle',
    type: 'image',
    src: '/assets/gallery/speaking_battle.png',
    local: true,
    category: 'battles',
    tag: 'Debates & Battles',
    title: 'Weekly Speaking Battle',
    desc: "Weekend active showcases where builders practice impromptu debates under Mrs. Shweta Shukla's coaching.",
  },
  {
    id: 'orators_arena',
    type: 'image',
    src: '/assets/gallery/orators_arena.png',
    local: true,
    category: 'battles',
    tag: 'Debates & Battles',
    title: "The Orator's Arena Tournament",
    desc: 'Public speaking battles structured with dynamic topics and peer-evaluated scoring feedback.',
  },
  {
    id: 'turncoat',
    type: 'image',
    src: '/assets/gallery/turncoat.png',
    local: true,
    category: 'battles',
    tag: 'Debates & Battles',
    title: 'Turncoat Debate Challenge',
    desc: 'Impromptu turncoat round practice to boost mental agility and conquer stage fear in 3 days.',
  },
  {
    id: 'hustle_market',
    type: 'image',
    src: '/assets/gallery/hustle_market.png',
    local: true,
    category: 'workshops',
    tag: 'Workshops & Meetups',
    title: 'Hustle & Market Masterclass',
    desc: 'Interactive marketing strategies, brand cases, and collaborative startup ideation check sheets.',
  },
  {
    id: 'cv_review',
    type: 'image',
    src: '/assets/gallery/cv_review.png',
    local: true,
    category: 'workshops',
    tag: 'Workshops & Meetups',
    title: 'CV Review & Mock Interviews',
    desc: 'One-on-one resume feedback directories and casing nutrients to unlock top-tier jobs.',
  },
  {
    id: 'meetup_bangalore',
    type: 'image',
    src: '/assets/gallery/meetup_bangalore.png',
    local: true,
    category: 'workshops',
    tag: 'Workshops & Meetups',
    title: 'Professional Meetup Bangalore',
    desc: 'Offline city networking mixer bringing students and professionals from every academic and career stream together in Bangalore.',
  },
  {
    id: 'startup_scaleup',
    type: 'image',
    src: '/assets/gallery/startup_scaleup.png',
    local: true,
    category: 'workshops',
    tag: 'Workshops & Meetups',
    title: 'StartUp to ScaleUp: Satya Mehta',
    desc: 'Founding operations checklists, minimum viable products, and pitch frameworks for early-stage builders.',
  },
]
