import { ServiceItem, CaseStudy, FAQItem } from './types';

export const MASTER_PORTFOLIO_URL = "https://permormancemarketing-vivek-vahane.vercel.app/";

export const AGENCY_METADATA = {
  name: "GeoAudit",
  domain: "geoaudit.in",
  tagline: "High-Performance Digital Engineering & Management Automation",
  description: "A specialized design and systems studio delivering rapid website structures within 3 to 7 days, automated social media marketing workflows, intelligent voice systems, and modern AI answer discovery optimization (AEO/SEO).",
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-solutions',
    title: 'Rapid Web Solutions',
    description: 'We deliver bespoke, high-performance web applications engineered for speed, utility, and maximum conversion rates. Built and launched in under a week without compromising technical integrity.',
    duration: '3 to 7 Days Delivery',
    iconName: 'Laptop',
    badge: 'Core Service',
    benefits: [
      'Engineered with light-weight, highly-optimized React and Vite stacks.',
      'Designed to load instantly on mobile networks (<1.5s interactive threshold).',
      'Fully hand-coded layouts with elegant, semantic accessibility structures.',
      'Native responsive layout adapting gracefully to ultra-wide and mobile viewports.'
    ],
    pricingEstimate: 'Flexible scope contracts'
  },
  {
    id: 'digital-automation',
    title: 'SMM & Management Automation',
    description: 'Streamline your social operations. We architect back-end automation maps that ingest campaign metrics, queue content delivery across channels, and automate social media response channels instantly.',
    duration: 'Integrated in 5 to 10 Days',
    iconName: 'Settings',
    benefits: [
      'Automated intake systems mapping multi-channel consumer touchpoints.',
      'API-driven auto-responder workflows to capture raw social leads instantly.',
      'Custom graphic preprocessing queues built to eliminate manual asset handling.',
      'Centralized analytical databases displaying transparent ROI indicators.'
    ],
    pricingEstimate: 'Bespoke integration rates'
  },
  {
    id: 'voice-agents',
    title: 'AI Voice & Support Agents',
    description: 'Deploy advanced conversational voice systems trained to mimic brand tone, manage intake logic, schedule diagnostic booking calls, and field tier-one inquiry queries.',
    duration: 'Deploy in 7 to 10 Days',
    iconName: 'Mic',
    benefits: [
      'Low-latency voice streams with conversational response structures.',
      'Seamless calendar and CRM handoffs for warm lead qualifications.',
      'Custom context mapping trained specifically on your brand documentation.',
      'Comprehensive call sentiment analysis dashboard integrations.'
    ],
    pricingEstimate: 'Flat-rate configuration'
  },
  {
    id: 'seo-aeo',
    title: 'SEO & Answer Engine Optimization (AEO)',
    description: 'Traditional SEO lands you on a list. Modern AEO ensures your brand metadata is structured such that language models like ChatGPT, Gemini, and Perplexity actively cite your business in user inquiries.',
    duration: 'Rapid 5-Day Diagnostic',
    iconName: 'Search',
    benefits: [
      'Structured JSON-LD schema design that feeds semantic graph models.',
      'Search engine priority indexing coupled with voice assistant optimization.',
      'Natural-language vector alignment to match digital search intent.',
      'Dynamic keyword authority audits capturing high-intent organic terms.'
    ],
    pricingEstimate: 'Audit-driven pricing'
  },
  {
    id: 'consultancy',
    title: 'Enterprise AI Consultancy',
    description: 'Practical diagnostics targeting manual friction. We design process blueprints that optimize expensive manual work using private model parameters, modern web scrapers, and smart APIs.',
    duration: 'Completed in 3 Days',
    iconName: 'Compass',
    benefits: [
      'Full technical process review mapping time sink workflows.',
      'Recommendations on secure, cost-optimized LLM and API infrastructure.',
      'Complete workflow wireframes mapping potential software-to-database pipelines.',
      'Empowering native internal teams through clean documentation handovers.'
    ],
    pricingEstimate: 'Consultation tier pricing'
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'zenith-saga',
    clientName: 'Zenith Saga',
    domainUrl: 'https://zenithsagastore.com',
    displayUrl: 'zenithsagastore.com',
    industry: 'High-Volume Print on Demand',
    tagline: 'Automating high-scale sticker manufacturing outline pipelines & performance marketing.',
    isCustomSolution: true,
    servicesProvided: ['Web Development', 'Performance Advertising', 'Automated Warehouse Vector Outline Software'],
    imageUrl: '/src/assets/images/zenith_saga_case_1781871964537.jpg',
    metrics: [
      { label: 'Production Overhead', value: '-92% Time Saved' },
      { label: 'Weekly Volume', value: 'Thousands' },
      { label: 'Organic Traffic Boost', value: '2.4x Increase' },
      { label: 'Advertising ROAS', value: 'Verified High ROI' }
    ],
    challenge: 'Zenith Saga needed a modern high-performance web storefront, but their major operation block was manual: designers were manually drawing layout cut contours for thousands of custom sticker sheet requests daily.',
    solution: 'We engineered their primary digital storefront and paired it with a robust performance ads framework. Critically, we developed custom warehouse software that maps and traces complex raster outlines instantly—auto-generating clean vector vector margins and layout sheets ready for immediate print production.',
    automationFeature: {
      title: 'Contour Vector Pipeline',
      description: 'A custom-built canvas processing engine that parses alpha channel transparency maps to generate industrial-grade SVG cutting assets in milliseconds.'
    }
  },
  {
    id: 'varsh-ethnic',
    clientName: 'Varsh Ethnic Wears',
    domainUrl: 'https://varshethnicwears.com',
    displayUrl: 'varshethnicwears.com',
    industry: 'Premium Ethnic Fashion',
    tagline: 'High-conversion storefront optimization coupled with localized acquisition pathways.',
    isCustomSolution: false,
    servicesProvided: ['Storefront Optimization', 'SMM Performance Marketing', 'Responsive Checkout Engineering'],
    imageUrl: '/src/assets/images/vars_ethnic_case_1781871979361.jpg',
    metrics: [
      { label: 'Campaign ROAS', value: '4.8x Average' },
      { label: 'Checkout Duration', value: '1.2s Load Speed' },
      { label: 'Cart Dropouts', value: '-35%' }
    ],
    challenge: 'The brand required an elegant showcase that maintained sharp product rendering while keeping loading latency minimal on standard mobile connections, accompanied by target advertising.',
    solution: 'Built a sleek responsive storefront utilizing modern browser caching architectures. Implemented refined checkout processes alongside strategic acquisition funnels that drove high return on spend.'
  },
  {
    id: 'rentimade',
    clientName: 'Rentimade',
    domainUrl: 'https://rentimade.com',
    displayUrl: 'rentimade.com',
    industry: 'Luxury Apparel Rental',
    tagline: 'Custom calendar reservation workflows and streamlined inquiries architecture.',
    isCustomSolution: true,
    servicesProvided: ['Interactive Custom Web Solutions', 'Reservation Interface UX', 'Automated Lead Routing'],
    imageUrl: '/src/assets/images/rentimade_case_1781871994572.jpg',
    metrics: [
      { label: 'User Booking Friction', value: '-60%' },
      { label: 'Inquiry Conversion', value: '+140% CTR' },
      { label: 'Session Engagement', value: '4.5m Avg Time' }
    ],
    challenge: 'Standard retail setups fails to support renting logic: customers needed customizable date selectors, dynamic duration calculations, and seamless availability checkers.',
    solution: 'Designed and integrated specialized reservation systems that coordinate dates, dynamic rates, and instantly route booking parameters to regional team managers.'
  }
];

export const FAQS: FAQItem[] = [
  {
    category: 'Rapid Execution',
    question: 'How do you guarantee a clean website launch in 3 to 7 days?',
    answer: 'Traditional agencies delay with bloated management. We employ polished, custom layout parameters, production-grade templates, and rapid Vite/React compile scaffolding. This allows us to focus entirely on visual details, brand alignment, and prompt launch protocols right from the start.'
  },
  {
    category: 'AEO Insights',
    question: 'What is AEO (Answer Engine Optimization) and why is it necessary?',
    answer: 'Users are increasingly consulting conversational AI agents like ChatGPT, Perplexity, and Gemini to find answers instead of scrolling down search lists. We structure your technical web data (schemas, indexing outlines, natural Q&As) to ensure model scrapers easily read, value, and cite your systems.'
  },
  {
    category: 'SMM & Automation',
    question: 'How does social media and management automation work?',
    answer: 'We map out your manual processes. We then build custom background nodes and API connections that automatically index and address hot organic inquiries (DMs), qualify incoming customers, and feed your database, saving your staff hours of manual typing.'
  },
  {
    category: 'Collaborations',
    question: 'What is the dynamic behind the Master Portfolio links?',
    answer: 'GeoAudit operates as a premium technical agency. We collaborate with an elite Performance Marketing partner network, ensuring that our rapid web systems are back-tested with verified, high-scale digital marketing analytics.'
  }
];
