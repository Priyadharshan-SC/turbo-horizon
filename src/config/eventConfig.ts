export interface NavLinkItem {
  label: string;
  href: string;
}

export interface MissionMetric {
  code: string;
  value: string;
  label: string;
  detail: string;
}

export interface TrackItem {
  id: string;
  code: string;
  domain: 'AI & DATA' | 'HARDWARE & VISION' | 'SYSTEMS & SECURITY';
  title: string;
  subtitle: string;
  description: string;
  telemetryTag: string;
  image: string;
  imageAlt: string;
  accentSpec: string;
  capabilities: string[];
  missionScope: string;
}

export interface TimelineReleaseItem {
  id: 'hardware' | 'software';
  code: string;
  category: string;
  windowHighlight: string;
  detail: string;
  daysBeforeEvent: number;
  releaseOverrideIso: string | null;
  buttonLabel: string;
}

export interface TimelinePhaseItem {
  id: string;
  code: string;
  phase: 'PRE-EVENT' | 'HACKATHON';
  title: string;
  timing: string;
  highlightBadge?: string;
  criticalNote?: string;
  summary?: string;
  points: string[];
}

export interface EquipmentCategory {
  id: string;
  panelId: 'compute-power' | 'hardware-iot' | 'personal-essentials';
  categoryCode: string;
  title: string;
  items: {
    id: string;
    label: string;
    note?: string;
    mandatory?: boolean;
  }[];
}

export interface FAQItem {
  id: string;
  code: string;
  question: string;
  answer: string;
}

export interface SocialLinkItem {
  label: string;
  url: string;
}

export const eventConfig = {
  // Core Identity
  brandName: 'TURBO HORIZON 1.0',
  protocolName: 'GOTHAM PROTOCOL',
  tagline: 'THE NEXT GENERATION OF INNOVATORS',
  hostInstitution: 'KPR Institute of Engineering and Technology',
  hostShort: 'KPRIET',

  // Configurable Event Schedule & Links
  eventYear: 2027,
  eventDateLabel: 'January 7',
  eventStartIso: null as string | null,
  durationHours: 6,
  durationLabel: '06 HOURS',

  // Centralized Registration URL & QR Image configuration
  registrationUrl: 'https://forms.gle/QuuzfRWD3ozsdpG76' as string | null,
  registrationQrImage: '/assets/registration-qr.png' as string | null,

  // Verified social links only. Keep empty until real URLs are provided.
  socialLinks: [] as SocialLinkItem[],

  // Venue Details
  venue: {
    name: 'KPR Institute of Engineering and Technology',
    addressLines: [
      'Avinashi – Coimbatore Road,',
      'Arasur, Uthupalayam,',
      'Tamil Nadu – 641407, India.',
    ],
    fullAddress:
      'Avinashi – Coimbatore Road, Arasur, Uthupalayam, Tamil Nadu – 641407, India',
    coordinates: '11.0834° N, 77.1402° E',
    sectorCode: 'SECTOR ARASUR // CBE-641407',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=KPR+Institute+of+Engineering+and+Technology+Avinashi+Coimbatore+Road+Arasur+Uthupalayam+Tamil+Nadu+641407',
    image: '/assets/venue-campus.jpg',
    imageAlt:
      'Atmospheric architectural night perspective representing KPR Institute of Engineering and Technology innovation complex',
  },

  // Hero Content & Telemetry
  hero: {
    topLabel: 'KPR INSTITUTE OF ENGINEERING AND TECHNOLOGY PRESENTS',
    quote: '"THE FUTURE DOESN\'T BUILD ITSELF. YOU DO."',
    subHeading: 'A 6-HOUR INNOVATION HACKATHON',
    description:
      'Bring your squad. Decode real-world challenges. Build solutions that matter.',
    primaryCta: 'ENTER THE MISSION',
    secondaryCta: 'EXPLORE THE CHALLENGE',
    scrollPrompt: 'SCROLL TO ENTER GOTHAM',
    backgroundImage: '/assets/hero-skyline.jpg',
    stats: [
      '06 HOURS',
      '06 INNOVATION TRACKS',
      '02 EVALUATION ROUNDS',
      '₹15,000 TOTAL PRIZE POOL',
    ],
    statusPanel: [
      { label: 'OPERATION STATUS', value: 'REGISTRATION INFORMATION' },
      { label: 'LOCATION', value: 'KPR INSTITUTE OF ENGINEERING AND TECHNOLOGY' },
      { label: 'MISSION CLASS', value: 'STUDENT INNOVATION' },
      { label: 'DURATION', value: '06 HOURS' },
    ],
  },

  // Navigation Links
  navbarLinks: [
    { label: 'OVERVIEW', href: '#overview' },
    { label: 'MISSIONS', href: '#missions' },
    { label: 'TIMELINE', href: '#timeline' },
    { label: 'REWARDS', href: '#rewards' },
    { label: 'VENUE', href: '#venue' },
  ] as NavLinkItem[],

  footerLinks: [
    { label: 'Overview', href: '#overview' },
    { label: 'Tracks', href: '#missions' },
    { label: 'Timeline', href: '#timeline' },
    { label: 'Rewards', href: '#rewards' },
    { label: 'Venue', href: '#venue' },
    { label: 'FAQs', href: '#faq' },
  ] as NavLinkItem[],

  // Section 02: Mission Briefing Metrics
  briefingPanels: [
    {
      code: 'PANEL 01',
      value: '06 HOURS',
      label: 'MISSION DURATION',
      detail: 'Non-stop innovation sprint.',
    },
    {
      code: 'PANEL 02',
      value: '02–04 OPERATIVES',
      label: 'SQUAD STRENGTH',
      detail: 'Minimum two and maximum four members per team.',
    },
    {
      code: 'PANEL 03',
      value: '06 TECHNOLOGY DIVISIONS',
      label: 'CORE SECTORS',
      detail: 'Explore six innovation tracks.',
    },
    {
      code: 'PANEL 04',
      value: '₹15,000 REWARD POOL',
      label: 'TOTAL BOUNTY',
      detail: 'Cash prizes for the top two teams.',
    },
  ] as MissionMetric[],

  // Section 03: Six Innovation Divisions
  tracks: [
    {
      id: 'generative-ai',
      code: 'DIV // 01',
      domain: 'AI & DATA',
      title: 'GENERATIVE AI',
      subtitle: 'SYNTHESIS & REASONING CORE',
      description:
        'Build intelligent systems that generate, reason, assist and transform how people interact with technology.',
      telemetryTag: 'LLM / MULTIMODAL / AGENTS',
      image: '/assets/track-genai.jpg',
      imageAlt:
        'Glowing golden-amber artificial intelligence neural intelligence core in a dark obsidian chamber',
      accentSpec: 'CORE-01',
      capabilities: [
        'Autonomous multi-step reasoning & workflow agents',
        'Domain-grounded RAG & real-time knowledge synthesis',
        'Multimodal interfaces bridging text, code & voice',
      ],
      missionScope:
        'Engineer responsive intelligence tools that accelerate decision-making and creativity.',
    },
    {
      id: 'machine-deep-learning',
      code: 'DIV // 02',
      domain: 'AI & DATA',
      title: 'MACHINE & DEEP LEARNING',
      subtitle: 'PREDICTIVE NEURAL TOPOLOGY',
      description:
        'Discover hidden patterns, train predictive models and turn data into intelligent decisions.',
      telemetryTag: 'TENSORS / INFERENCE / ANALYTICS',
      image: '/assets/track-ml.jpg',
      imageAlt:
        'Multi-layered neural network architecture with dark crystalline nodes and golden data streams',
      accentSpec: 'CORE-02',
      capabilities: [
        'Time-series forecasting & anomaly detection models',
        'Structured predictive pipelines & feature engineering',
        'Lightweight edge-optimized neural model inference',
      ],
      missionScope:
        'Transform raw real-world telemetry into verifiable, actionable predictions.',
    },
    {
      id: 'computer-vision',
      code: 'DIV // 03',
      domain: 'HARDWARE & VISION',
      title: 'COMPUTER VISION',
      subtitle: 'OPTICAL SPATIAL PERCEPTION',
      description:
        'Give machines the ability to interpret images, understand environments and recognize the world.',
      telemetryTag: 'DETECTION / LIDAR / SEGMENTATION',
      image: '/assets/track-cv.jpg',
      imageAlt:
        'Tactical computer vision optical depth scanner highlighting urban structural geometry with golden bounding lines',
      accentSpec: 'CORE-03',
      capabilities: [
        'Real-time object detection, tracking & pose estimation',
        'Optical inspection, OCR & spatial defect recognition',
        'Scene understanding for safety & navigation systems',
      ],
      missionScope:
        'Equip software and edge devices with fast, accurate visual awareness.',
    },
    {
      id: 'internet-of-things',
      code: 'DIV // 04',
      domain: 'HARDWARE & VISION',
      title: 'INTERNET OF THINGS',
      subtitle: 'CONNECTED EDGE TELEMETRY',
      description:
        'Connect devices, sensors and physical environments to create intelligent connected systems.',
      telemetryTag: 'MICROCONTROLLERS / SENSORS / MESH',
      image: '/assets/track-iot-bg.jpg',
      imageAlt:
        'Close-up of dark precision circuit board with illuminated golden traces and connected IoT sensor nodes',
      accentSpec: 'CORE-04',
      capabilities: [
        'Sensor-to-cloud telemetry & live monitoring dashboards',
        'Microcontroller actuation & low-power mesh networks',
        'Physical-digital twins for campus, health & energy ops',
      ],
      missionScope:
        'Bridge real hardware sensors with software intelligence in live field prototypes.',
    },
    {
      id: 'smart-automation',
      code: 'DIV // 05',
      domain: 'SYSTEMS & SECURITY',
      title: 'SMART AUTOMATION',
      subtitle: 'KINETIC WORKFLOW ORCHESTRATION',
      description:
        'Design intelligent workflows that eliminate repetitive tasks and improve operational efficiency.',
      telemetryTag: 'ROBOTICS / PIPELINES / CONTROL',
      image: '/assets/track-automation.jpg',
      imageAlt:
        'Matte-black precision robotic automation arm aligned by golden optical targeting lasers',
      accentSpec: 'CORE-05',
      capabilities: [
        'End-to-end process orchestration & robotic triggers',
        'Adaptive scheduling, dispatch & operational routing',
        'Autonomous monitoring with zero-manual bottlenecks',
      ],
      missionScope:
        'Replace manual friction with reliable, closed-loop automated execution.',
    },
    {
      id: 'cyber-security',
      code: 'DIV // 06',
      domain: 'SYSTEMS & SECURITY',
      title: 'CYBER SECURITY',
      subtitle: 'RESILIENT DEFENSE PERIMETER',
      description:
        'Protect digital infrastructure, identify vulnerabilities and build resilient security systems.',
      telemetryTag: 'CRYPTOGRAPHY / THREAT INTEL / DEFENSE',
      image: '/assets/track-cybersec.jpg',
      imageAlt:
        'Geometric dark obsidian cryptographic shield with golden encryption lattice lines',
      accentSpec: 'CORE-06',
      capabilities: [
        'Real-time threat detection & network anomaly defense',
        'Vulnerability analysis, phishing & intrusion prevention',
        'Zero-trust access control & encrypted data pipelines',
      ],
      missionScope:
        'Harden critical digital systems against emerging cyber threats.',
    },
  ] as TrackItem[],

  // Section 04: Operation Timeline
  timeline: {
    phaseA: {
      code: 'PRE-EVENT INTELLIGENCE',
      title: 'ADVANCE STATEMENT RELEASE SCHEDULE',
      description:
        'Problem statements are released in advance so teams arrive with a working initial build.',
      releases: [
        {
          id: 'hardware',
          code: 'INTEL // HW-14D',
          category: 'HARDWARE PROJECTS',
          windowHighlight: '2 WEEKS BEFORE JANUARY 7',
          detail: 'Problem statements released 2 weeks before January 7.',
          daysBeforeEvent: 14,
          releaseOverrideIso: null,
          buttonLabel: 'VIEW HARDWARE STATEMENT',
        },
        {
          id: 'software',
          code: 'INTEL // SW-07D',
          category: 'SOFTWARE PROJECTS',
          windowHighlight: '1 WEEK BEFORE JANUARY 7',
          detail: 'Problem statements released 1 week before January 7.',
          daysBeforeEvent: 7,
          releaseOverrideIso: null,
          buttonLabel: 'VIEW SOFTWARE STATEMENT',
        },
      ] as TimelineReleaseItem[],
    },
    executionWarning: {
      heading: 'IMPORTANT: YOUR PROJECT MUST BE BUILT BEFORE THE HACKATHON.',
      support:
        'Teams are required to develop their initial working implementation in advance, based on the problem statements provided by the organizers.',
      emphasis: 'ROUND 1 IS FOR PROJECT EVALUATION, NOT PROJECT DEVELOPMENT.',
    },
    workflowSteps: [
      {
        step: '01',
        stage: 'BEFORE THE HACKATHON',
        summary: 'Build your initial working project.',
        tone: 'default' as const,
      },
      {
        step: '02',
        stage: 'ROUND 1',
        summary: 'Evaluation and feedback only.',
        tone: 'warning' as const,
      },
      {
        step: '03',
        stage: 'AT THE VENUE AFTER ROUND 1',
        summary: 'Improve, modify and enhance your existing project.',
        tone: 'default' as const,
      },
      {
        step: '04',
        stage: 'ROUND 2',
        summary: 'Final evaluation of the improved implementation.',
        tone: 'highlight' as const,
      },
    ],
    phaseB: [
      {
        id: 'round-1',
        code: 'PHASE 1',
        phase: 'HACKATHON',
        title: 'PHASE 1 — ROUND 1: INITIAL PROJECT EVALUATION',
        timing: 'ON ARRIVAL AT VENUE',
        highlightBadge: 'EVALUATION & FEEDBACK ONLY',
        criticalNote:
          'YOU MUST NOT START BUILDING YOUR PROJECT DURING ROUND 1.',
        points: [
          'Arrive with an already developed working project.',
          'Evaluators assess your idea, innovation and problem-solving approach.',
          'Demonstrate your existing implementation and functionality.',
          'Receive feedback, suggestions and improvement instructions from the evaluation panel.',
        ],
      },
      {
        id: 'improvement-phase',
        code: 'PHASE 2',
        phase: 'HACKATHON',
        title: 'PHASE 2 — ON-SITE IMPROVEMENT',
        timing: 'AFTER ROUND 1',
        highlightBadge: 'MODIFY & ENHANCE',
        summary: 'After Round 1:',
        points: [
          'Analyze the evaluator feedback.',
          'Modify your existing project.',
          'Implement the suggested improvements.',
          'Fix issues and enhance functionality.',
          'Prepare the improved version for final evaluation.',
        ],
      },
      {
        id: 'round-2',
        code: 'PHASE 3',
        phase: 'HACKATHON',
        title: 'PHASE 3 — ROUND 2: FINAL EVALUATION',
        timing: 'FINAL DEMONSTRATION',
        highlightBadge: 'FINAL MISSION ASSESSMENT',
        points: [
          'Demonstrate the improvements made after Round 1.',
          'Show how evaluator suggestions were implemented.',
          'Present improved functionality and technical execution.',
          'Demonstrate creativity, innovation and overall solution quality.',
        ],
      },
    ] as TimelinePhaseItem[],
    technicalNotice:
      '"BUILD BEFORE YOU ARRIVE. GET EVALUATED IN ROUND 1. IMPROVE WITH FEEDBACK. PRESENT YOUR BEST IN ROUND 2."',
  },

  // Section 05: Rewards
  rewards: {
    firstPlace: {
      rank: 'FIRST PLACE',
      code: 'TIER 01 // APEX BOUNTY',
      amount: 10000,
      formatted: '₹10,000',
      subtitle: 'Top-performing squad across final technical and innovation evaluation.',
    },
    secondPlace: {
      rank: 'SECOND PLACE',
      code: 'TIER 02 // VANGUARD BOUNTY',
      amount: 5000,
      formatted: '₹5,000',
      subtitle: 'Runner-up squad recognized for execution, resilience, and refinement.',
    },
    totalPool: {
      label: 'TOTAL PRIZE POOL',
      amount: 15000,
      formatted: '₹15,000',
    },
  },

  // Section 06: Registration Protocol
  registration: {
    fee: '₹500 per individual.',
    teamSize: {
      min: 2,
      max: 4,
      label: 'Minimum 2 members. Maximum 4 members.',
    },
    rules: [
      'Every participant must register individually.',
      'Every participant must pay ₹500 individually.',
      'Team formation links will be shared with team leaders after registration closes.',
      'Organizers will share the problem statements and detailed guidelines.',
      'Projects must be based on organizer-provided problem statements.',
    ],
    perks: [
      'Complimentary lunch.',
      'Two refreshment breaks.',
      'Participation certificates for registered attendees.',
    ],
    ctaLabel: 'REGISTER AS AN OPERATIVE',
  },

  // Section 07: Equipment Checklist
  equipmentCategories: [
    {
      id: 'personal-electronics',
      panelId: 'compute-power',
      categoryCode: 'CAT-A',
      title: 'PERSONAL ELECTRONICS',
      items: [
        { id: 'laptop', label: 'Laptop' },
        { id: 'laptop-charger', label: 'Laptop charger' },
        { id: 'mouse', label: 'Mouse / mousepad' },
        {
          id: 'ides',
          label: 'Required software and IDEs pre-installed',
          note: 'Avoid setup delays during the 6-hour sprint',
        },
        { id: 'power-bank', label: 'Power bank if required' },
      ],
    },
    {
      id: 'power-connectivity',
      panelId: 'compute-power',
      categoryCode: 'CAT-B',
      title: 'POWER AND CONNECTIVITY',
      items: [
        {
          id: 'extension-cord',
          label: 'Extension cord or power junction box if required',
        },
        { id: 'cables', label: 'Necessary cables' },
        { id: 'accessories', label: 'Accessories' },
      ],
    },
    {
      id: 'hardware-iot',
      panelId: 'hardware-iot',
      categoryCode: 'CAT-C',
      title: 'HARDWARE / IoT',
      items: [
        { id: 'microcontrollers', label: 'Microcontrollers' },
        { id: 'sensors', label: 'Sensors' },
        { id: 'modules', label: 'Modules' },
        { id: 'breadboards', label: 'Breadboards' },
        { id: 'connecting-wires', label: 'Connecting wires' },
        {
          id: 'all-hardware',
          label: 'All required hardware components',
          note: 'Hardware teams must bring their own kit',
        },
      ],
    },
    {
      id: 'personal-essentials',
      panelId: 'personal-essentials',
      categoryCode: 'CAT-D',
      title: 'PERSONAL ESSENTIALS',
      items: [
        { id: 'college-id', label: 'College ID card (mandatory)', mandatory: true },
        { id: 'water-bottle', label: 'Water bottle' },
        { id: 'personal-items', label: 'Essential personal items' },
      ],
    },
  ] as EquipmentCategory[],

  // Section 09: FAQs
  faqs: [
    {
      id: 'faq-team-size',
      code: 'Q-01',
      question: 'How many participants can form a team?',
      answer: 'Minimum 2 and maximum 4 members.',
    },
    {
      id: 'faq-registration-type',
      code: 'Q-02',
      question: 'Is registration individual or team-based?',
      answer: 'Every participant must register and pay individually.',
    },
    {
      id: 'faq-fee',
      code: 'Q-03',
      question: 'What is the registration fee?',
      answer: '₹500 per individual.',
    },
    {
      id: 'faq-problem-statements',
      code: 'Q-04',
      question: 'Will problem statements be provided in advance?',
      answer:
        'Yes. Hardware statements are released two weeks before January 7, and software statements one week before January 7.',
    },
    {
      id: 'faq-start-at-venue',
      code: 'Q-05',
      question: 'Can we start building our project at the venue?',
      answer: 'No. An initial working implementation must be ready before Round 1.',
    },
    {
      id: 'faq-round-1',
      code: 'Q-06',
      question: 'What happens during Round 1?',
      answer: 'The evaluation panel assesses the existing project and provides feedback.',
    },
    {
      id: 'faq-between-rounds',
      code: 'Q-07',
      question: 'What happens between evaluation rounds?',
      answer:
        'Teams implement the suggested changes and improve their projects.',
    },
    {
      id: 'faq-food',
      code: 'Q-08',
      question: 'Will lunch and refreshments be provided?',
      answer: 'Yes. Lunch and two refreshment breaks are included.',
    },
    {
      id: 'faq-certificates',
      code: 'Q-09',
      question: 'Will participants receive certificates?',
      answer: 'Yes. Registered attendees receive participation certificates.',
    },
    {
      id: 'faq-hardware',
      code: 'Q-10',
      question: 'Should hardware teams bring their own components?',
      answer: 'Yes. Teams must bring all necessary components and accessories.',
    },
  ] as FAQItem[],

  // Section 10: Final CTA
  finalCta: {
    headingLine1: 'THE NIGHT IS DARK.',
    headingLine2: "YOUR IDEAS SHOULDN'T BE.",
    supportingText:
      'One city. Six innovation divisions. Two evaluation rounds. Six hours to build something extraordinary.',
    ctaLabel: 'JOIN TURBO HORIZON 1.0',
    secondaryText: 'BUILT BY INNOVATORS. POWERED BY POSSIBILITY.',
    backgroundImage: '/assets/cta-skyline.jpg',
  },
};
