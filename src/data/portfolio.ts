export const siteInfo = {
  firstName: "Parth",
  lastName: "Goyal",
  name: "Parth Goyal",
  title: "Parth Goyal Portfolio",
  role: "Digital Marketer",
  tagline: "Digital Marketer • SEO Specialist • E-commerce & Performance Marketer",
  email: "goyalparth502@gmail.com",
  phone: "+91 9997540562",
  phoneHref: "tel:+919997540562",
  whatsapp: "https://wa.me/919997540562",
  location: "Kamla Nagar, Agra, Uttar Pradesh, India",
  shortLocation: "Kamla Nagar, Agra",
  fullAddress: "23/ph-2 Meenakshi Puram, Karmyogi Enclave, Kamla Nagar, Agra",
};

export interface HeroStat {
  label: string;
  value: number | null;
  suffix?: string;
  isText?: boolean;
}

export const heroStats: HeroStat[] = [
  { label: "Years Experience", value: 4, suffix: "+" },
  { label: "Organizations & Ventures", value: 4, suffix: "" },
  { label: "SEO & Performance Specialist", value: null, isText: true },
  { label: "E-commerce & Lead Gen", value: null, isText: true },
];

export interface ServiceItem {
  category: string;
  icon: "SearchCheck" | "Target" | "ShoppingBag" | "BarChart3";
  description: string;
  items: string[];
}

export const services: ServiceItem[] = [
  {
    category: "SEO & Technical Audits",
    icon: "SearchCheck",
    description:
      "Improve search visibility, fix technical bottlenecks, and rank for high-intent keywords.",
    items: [
      "On-Page & Off-Page SEO",
      "Technical SEO Audits, Indexing & Page Speed",
      "Keyword Research & Content Optimization",
    ],
  },
  {
    category: "Performance Marketing & Paid Ads",
    icon: "Target",
    description:
      "Multi-platform paid campaigns engineered to generate qualified leads and maximize ROI.",
    items: [
      "Meta Ads (Facebook & Instagram)",
      "Google Ads & PPC Campaign Management",
      "LinkedIn Outreach & Lead Generation",
    ],
  },
  {
    category: "E-commerce & Marketplace Growth",
    icon: "ShoppingBag",
    description:
      "End-to-end marketplace optimization and storefront management that drives online sales.",
    items: [
      "Amazon Seller Central & Flipkart Seller Hub",
      "WooCommerce, WordPress & Elementor",
      "Product Listings, Keywords & Conversion Focus",
    ],
  },
  {
    category: "Social Media & Analytics Reporting",
    icon: "BarChart3",
    description:
      "Consistent multi-platform brand presence backed by automated weekly performance dashboards.",
    items: [
      "Instagram, Facebook & LinkedIn SMO",
      "Google Analytics, Search Console, SEMrush & Ahrefs",
      "Weekly Excel & Google Sheets Dashboards",
    ],
  },
];

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  points: string[];
}

export const experiences: ExperienceItem[] = [
  {
    role: "E-commerce / Digital Marketing Executive",
    company: "Telestone International Pvt. Ltd.",
    period: "Jan 2025 – Present",
    points: [
      "Spearheading e-commerce and digital marketing initiatives to drive online sales and brand visibility.",
      "Managing product listings, keyword research, analytics, and campaign performance across marketplaces and the company website.",
      "Collaborating with design, tech, and logistics teams to ensure a smooth customer experience and order fulfillment.",
      "Managed Meta Ads campaigns to generate leads and improve ROI.",
      "Managed social media marketing across Instagram, Facebook, and LinkedIn.",
      "Created weekly reports and campaign performance dashboards using Excel.",
    ],
  },
  {
    role: "Founder & Digital Marketer",
    company: "Self-Owned Online Business",
    period: "July 2023 – Oct 2024",
    points: [
      "Developed and executed SEO and digital marketing strategies to grow website traffic and increase sales.",
      "Conducted keyword research, on-page, and off-page SEO to improve search visibility and ranking.",
      "Managed social media presence, content creation, and customer engagement to boost brand recognition and conversions.",
      "Used Google Analytics and Search Console for performance tracking and optimization.",
    ],
  },
  {
    role: "Marketing Executive",
    company: "MCEI (Mittal Computer Education Industry)",
    period: "Nov 2022 – July 2023",
    points: [
      "Directed digital marketing campaigns, including SEO, social media, content marketing, and email marketing, to drive brand visibility and customer acquisition.",
      "Analyzed market trends, customer insights, and competitor activities to adapt strategies and stay ahead in the industry.",
      "Maintained marketing reports and performance tracking sheets.",
      "Planned and executed SMO strategies across Instagram, Facebook, and LinkedIn.",
      "Managed paid advertising campaigns and monitored campaign analytics.",
    ],
  },
  {
    role: "SEO Executive",
    company: "Muffliet",
    period: "Nov 2021 – Oct 2022",
    points: [
      "Executed on-page SEO optimizations, including meta tags, internal linking, and content updates, to improve rankings and user experience.",
      "Analyzed website traffic, performance, and keyword rankings using tools like Google Analytics, SEMrush, and Ahrefs, providing actionable insights for ongoing improvements.",
      "Improved keyword rankings through on-page and off-page SEO strategies.",
      "Conducted technical SEO analysis including site audits, indexing issues, broken links, and page speed optimization.",
    ],
  },
];

export interface CaseStudyItem {
  name: string;
  subtitle: string;
  initials: string;
  services: string[];
  problem: string;
  solution: string;
  outcome: string;
}

export const projects: CaseStudyItem[] = [
  {
    name: "Telestone International Pvt. Ltd.",
    subtitle: "Jan 2025 – Present • E-commerce & Paid Growth",
    initials: "TI",
    services: ["E-commerce Marketing", "Meta Ads", "Excel Reporting"],
    problem:
      "Needed unified e-commerce and multi-platform digital marketing execution across marketplaces and the company website to scale online sales.",
    solution:
      "Spearheaded marketplace product listings, keyword research, Meta Ads lead campaigns, Instagram/Facebook/LinkedIn marketing, and weekly Excel dashboards while collaborating with design, tech, and logistics teams.",
    outcome:
      "Improved lead ROI on Meta Ads, streamlined cross-team order fulfillment experience, and clear weekly visibility into marketplace & web performance.",
  },
  {
    name: "Self-Owned Online Business",
    subtitle: "July 2023 – Oct 2024 • Founder & Digital Marketer",
    initials: "SB",
    services: ["SEO Strategy", "Social Media", "Google Analytics"],
    problem:
      "Required a complete organic growth engine and social media presence from scratch to attract relevant buyers and drive consistent online sales.",
    solution:
      "Developed and executed keyword research, on-page and off-page SEO, content creation, and customer engagement backed by Google Analytics and Search Console tracking.",
    outcome:
      "Achieved steady improvements in search rankings, organic website traffic, brand recognition, and direct online conversions.",
  },
  {
    name: "MCEI (Mittal Computer Education Industry)",
    subtitle: "Nov 2022 – July 2023 • Multi-Channel Marketing",
    initials: "MC",
    services: ["SEO & SMO", "Paid Advertising", "Email & Content"],
    problem:
      "Needed stronger brand visibility and consistent customer acquisition through coordinated organic and paid digital channels.",
    solution:
      "Directed SEO, social media (Instagram, Facebook, LinkedIn), content, email marketing, and paid ad campaigns guided by competitor and market trend analysis.",
    outcome:
      "Expanded multi-platform brand reach and delivered structured marketing performance tracking sheets for ongoing campaign optimization.",
  },
  {
    name: "Muffliet",
    subtitle: "Nov 2021 – Oct 2022 • Technical & On-Page SEO",
    initials: "MF",
    services: ["Technical SEO", "SEMrush & Ahrefs", "On-Page & Off-Page"],
    problem:
      "Faced technical SEO bottlenecks including indexing issues, broken links, and page speed gaps limiting organic keyword rankings.",
    solution:
      "Conducted comprehensive technical site audits, optimized meta tags, internal linking, and content updates, and tracked rankings with Google Analytics, SEMrush, and Ahrefs.",
    outcome:
      "Improved keyword rankings, healthier search indexing, faster page experience, and actionable data-driven insights for continuous growth.",
  },
];

export const technicalSkills: string[] = [
  "Social Media Optimization (SMO)",
  "SEO Tools (SEMrush, Ahrefs, Search Console)",
  "Keyword Research & Content Optimization",
  "On-Page & Off-Page SEO",
  "Technical SEO Audits",
  "PPC Campaign Management",
  "Social Media Management",
  "Analytical & Project Management Skills",
  "Graphic Designing (Canva)",
  "Microsoft Excel",
  "Data Analysis & Reporting",
];

export interface ToolGroup {
  category: string;
  items: string[];
}

export const toolsAndPlatforms: ToolGroup[] = [
  {
    category: "Google Tools",
    items: ["Google Analytics", "Google Search Console", "Google Ads"],
  },
  {
    category: "SEO & Marketing",
    items: ["SEMrush", "Ahrefs", "Moz"],
  },
  {
    category: "Social & Ads",
    items: ["Meta Ads Manager", "Facebook Business Suite"],
  },
  {
    category: "E-commerce",
    items: ["WooCommerce", "Amazon Seller Central", "Flipkart Seller Hub"],
  },
  {
    category: "CMS & Design",
    items: ["WordPress", "Canva", "Elementor"],
  },
  {
    category: "Analytics & Automation",
    items: ["Microsoft Excel", "Google Sheets", "ChatGPT (Content & Automation)"],
  },
];

export const softSkills: string[] = [
  "Strategic Thinking & Decision Making",
  "Team Leadership & Collaboration",
  "Communication & Presentation Skills",
  "Time Management & Multitasking",
  "Problem Solving & Analytical Mindset",
  "Creativity in Campaign Design",
  "Adaptability & Quick Learning",
];

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  badge?: string;
}

export const education: EducationItem[] = [
  {
    degree: "Master of Business Administration (MBA)",
    institution: "Dr. MPS Group of Institutions College of Business Studies",
    period: "Expected Graduation: 2026",
    badge: "Postgraduate",
  },
  {
    degree: "Bachelor of Business Administration (BBA)",
    institution: "Dr. MPS Group of Institutions College of Business Studies",
    period: "2021 – 2024",
    badge: "Undergraduate",
  },
  {
    degree: "Senior Secondary (12th Grade, Commerce)",
    institution: "Andrews Senior Secondary School",
    period: "2021",
    badge: "Commerce",
  },
  {
    degree: "High School (10th Grade)",
    institution: "Andrews Senior Secondary School",
    period: "2019",
    badge: "Secondary",
  },
];

export const aboutHighlights: string[] = [
  "Technical, On-Page & Off-Page SEO",
  "Meta Ads & PPC Campaigns",
  "Social Media Optimization (SMO)",
  "E-commerce & Marketplace Growth",
  "LinkedIn Outreach & Lead Generation",
  "Google Analytics & Search Console",
  "Excel & Google Sheets Automation",
  "Multi-Platform Campaign Reporting",
];

export interface BrandTile {
  name: string;
  tag: string;
}

export const brandsAndPlatforms: BrandTile[] = [
  { name: "Telestone International", tag: "E-commerce & Marketing" },
  { name: "MCEI", tag: "Marketing Executive" },
  { name: "Muffliet", tag: "SEO Executive" },
  { name: "Amazon Seller Central", tag: "Marketplace" },
  { name: "Flipkart Seller Hub", tag: "Marketplace" },
  { name: "Meta Ads Manager", tag: "Paid Social" },
  { name: "SEMrush & Ahrefs", tag: "SEO Intelligence" },
  { name: "Google Analytics & Ads", tag: "Analytics & PPC" },
  { name: "WooCommerce & WordPress", tag: "Storefront & CMS" },
];

export interface StatItem {
  label: string;
  value: number | null;
  suffix: string;
  isText: boolean;
  display: string | null;
}

export const stats: StatItem[] = [
  { label: "Years Experience", value: 4, suffix: "+", isText: false, display: null },
  { label: "Roles & Ventures", value: 4, suffix: "", isText: false, display: null },
  { label: "Marketing Tools & Platforms", value: 15, suffix: "+", isText: false, display: null },
  { label: "Campaign & Reporting Focus", value: null, suffix: "", isText: true, display: "ROI" },
];

export const deliverables: string[] = [
  "Technical, On-Page & Off-Page SEO",
  "Meta Ads & Google PPC Campaigns",
  "Amazon, Flipkart & WooCommerce Growth",
  "Instagram, Facebook & LinkedIn SMO",
  "LinkedIn Outreach & Lead Generation",
  "Weekly Excel & Google Sheets Dashboards",
  "Keyword Research, Audits & Content Strategy",
];

export interface StrengthHighlight {
  title: string;
  detail: string;
  category: string;
  initials: string;
}

export const coreStrengths: StrengthHighlight[] = [
  {
    title: "Data-Driven Performance",
    detail:
      "Every SEO audit, Meta Ads campaign, and marketplace listing is tracked in Google Analytics, Search Console, SEMrush, and weekly Excel dashboards for transparent ROI.",
    category: "Analytics & Reporting",
    initials: "DR",
  },
  {
    title: "Founder & Team Perspective",
    detail:
      "Having built and marketed a self-owned online business alongside collaborating with design, tech, and logistics teams, I bridge marketing strategy with real business execution.",
    category: "Leadership & Ownership",
    initials: "FO",
  },
  {
    title: "Multi-Platform Versatility",
    detail:
      "From Technical SEO and WordPress/WooCommerce to Amazon Seller Central, Flipkart Seller Hub, Meta Ads, and LinkedIn outreach — all growth channels work together seamlessly.",
    category: "Full-Funnel Growth",
    initials: "MP",
  },
];

export interface ProcessStep {
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    title: "Audit",
    description: "Analyzing site health, market trends, competitors, and audience insights.",
  },
  {
    title: "Research",
    description: "Deep keyword research using SEMrush, Ahrefs, Moz, and Search Console.",
  },
  {
    title: "Technical SEO",
    description: "Fixing indexing issues, broken links, meta tags, internal linking, and speed.",
  },
  {
    title: "Content & SMO",
    description: "Designing visuals in Canva and growing Instagram, Facebook & LinkedIn.",
  },
  {
    title: "Paid Ads",
    description: "Launching and scaling ROI-focused Meta Ads and Google PPC campaigns.",
  },
  {
    title: "E-commerce",
    description: "Optimizing listings across Amazon, Flipkart, and WooCommerce stores.",
  },
  {
    title: "Reporting",
    description: "Weekly Excel & Google Sheets dashboards with actionable next steps.",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export interface WhyChooseMeItem {
  title: string;
  description: string;
  icon: "Layers" | "Target" | "SearchCheck" | "Globe" | "MessageCircle" | "ShieldCheck";
}

export const whyChooseMe: WhyChooseMeItem[] = [
  {
    title: "Full-Funnel Digital Execution",
    description:
      "Combining Technical SEO, Meta Ads, SMO, email marketing, and e-commerce under one cohesive growth strategy.",
    icon: "Layers",
  },
  {
    title: "ROI & Lead-Focused Mindset",
    description:
      "Every campaign and optimization is measured against qualified leads, online sales, and measurable return on ad spend.",
    icon: "Target",
  },
  {
    title: "Deep Technical SEO Expertise",
    description:
      "Hands-on technical audits covering indexing, broken links, page speed, and keyword rankings using SEMrush, Ahrefs, and Search Console.",
    icon: "SearchCheck",
  },
  {
    title: "Marketplace & Storefront Mastery",
    description:
      "Proven experience managing product listings and sales growth across Amazon Seller Central, Flipkart Seller Hub, and WooCommerce.",
    icon: "Globe",
  },
  {
    title: "Automated Dashboards & Reporting",
    description:
      "Clear weekly performance reports and automated workflows built in Microsoft Excel and Google Sheets so you always know what works.",
    icon: "MessageCircle",
  },
  {
    title: "Seamless Cross-Team Collaboration",
    description:
      "Experienced working directly with design, tech, and logistics teams to deliver smooth customer experiences from click to fulfillment.",
    icon: "ShieldCheck",
  },
];

export interface SolutionTier {
  name: string;
  tagline: string;
  features: string[];
  highlighted: boolean;
}

export const solutions: SolutionTier[] = [
  {
    name: "SEO & Visibility Foundation",
    tagline: "For businesses looking to fix technical issues and climb search rankings.",
    features: [
      "Complete technical SEO site audit",
      "Keyword research & on-page optimization",
      "Meta tags, internal linking & speed fixes",
      "Google Analytics & Search Console setup",
    ],
    highlighted: false,
  },
  {
    name: "Performance & Lead Growth",
    tagline: "For brands ready to scale qualified leads with paid ads and multi-platform SMO.",
    features: [
      "Everything in SEO Foundation",
      "Meta Ads & Google PPC campaign management",
      "Instagram, Facebook & LinkedIn SMO",
      "LinkedIn outreach & lead generation",
      "Weekly Excel & Google Sheets dashboards",
    ],
    highlighted: true,
  },
  {
    name: "Full E-commerce & Brand Scale",
    tagline: "For online stores and brands scaling across marketplaces and web.",
    features: [
      "Everything in Performance & Lead Growth",
      "Amazon Seller Central & Flipkart Seller Hub",
      "WooCommerce, WordPress & Elementor updates",
      "Canva campaign creatives & content automation",
      "Ongoing competitor tracking & optimization",
    ],
    highlighted: false,
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: "What digital marketing services do you specialize in?",
    answer:
      "I specialize in Technical, On-Page & Off-Page SEO, Meta Ads, Google PPC campaigns, Social Media Optimization (Instagram, Facebook, LinkedIn), LinkedIn outreach, e-commerce marketplace growth (Amazon, Flipkart, WooCommerce), and Excel/Google Sheets performance reporting.",
  },
  {
    question: "Which SEO and analytics tools do you use?",
    answer:
      "I work daily with Google Analytics, Google Search Console, Google Ads, SEMrush, Ahrefs, Moz, Meta Ads Manager, Facebook Business Suite, Microsoft Excel, Google Sheets, WordPress, Elementor, Canva, and ChatGPT for content and workflow automation.",
  },
  {
    question: "Can you manage e-commerce listings on Amazon, Flipkart, and WooCommerce?",
    answer:
      "Yes. I manage product listings, keyword research, storefront optimization, analytics, and paid campaigns across Amazon Seller Central, Flipkart Seller Hub, and WooCommerce websites.",
  },
  {
    question: "How do you report campaign results and ROI?",
    answer:
      "I create clear weekly reports and automated campaign performance dashboards using Microsoft Excel and Google Sheets, tracking traffic, rankings, leads, conversions, and ad spend ROI.",
  },
  {
    question: "Are you available for full-time roles, consulting, or remote projects?",
    answer:
      "Yes — based in Kamla Nagar, Agra, I work seamlessly with both local and remote teams across India and internationally for digital marketing projects, consulting, and growth partnerships.",
  },
  {
    question: "How can we get started on a project or campaign?",
    answer:
      "Reach out via the contact form, email goyalparth502@gmail.com, or message directly on WhatsApp (+91 9997540562). We'll start with an audit of your current digital presence and build a clear growth roadmap.",
  },
];
