export type SkillCategory = {
  id: string;
  title: string;
  subtitle: string;
  iconName: "brain" | "code" | "layout" | "server" | "database" | "smartphone";
  accent: "purple" | "blue" | "cyan" | "indigo" | "emerald" | "violet";
  skills: {
    name: string;
    note?: string;
  }[];
};

export type ProjectItem = {
  id: string;
  name: string;
  title: string;
  description: string;
  categoryLabel: string;
  aiHighlight?: boolean;
  image: string;
  features: string[];
  techStack: string[];
  /** Actual verified live deployment URL when available; null otherwise. */
  liveUrl: string | null;
  /** Actual verified GitHub repository URL when available; null otherwise. */
  githubUrl: string | null;
};

export type EducationItem = {
  id: string;
  degree: string;
  institution: string;
  period: string;
  status: string;
};

export const PROFILE = {
  initials: "AA",
  name: "Asif Ansari",
  title: "AI Engineer Fresher",
  fullTitle: "AI Engineer Fresher | MCA Graduate",
  typingTitles: [
    "AI Engineer Fresher",
    "MCA Graduate",
    "Full-Stack & AI Builder",
  ],
  heroDescription:
    "Building Intelligent Solutions with AI, Machine Learning and Modern Web Technologies.",
  availabilityBadge: "Open to Entry-Level AI Engineer Roles",
  aboutText:
    "I'm an MCA graduate seeking an entry-level opportunity as an AI Engineer. I am expanding my expertise in Python programming and building foundational knowledge in Machine Learning and Generative AI. I have hands-on experience in full-stack web and mobile application development through projects including CareerAI, ServiceHub, and My Homes.",
  phoneDisplay: "+91 8755159920",
  phoneHref: "tel:+918755159920",
  whatsappHref: "https://wa.me/918755159920",
  email: "asifansari8894@gmail.com",
  emailHref: "mailto:asifansari8894@gmail.com",
  location: "Delhi, India",
  linkedin: "https://www.linkedin.com/in/asif-ansari-3436a51b1/",
  github: "https://github.com/asifansari8755",
  resumePath: "/resume/ASIF-ANSARI-RESUME.pdf",
  resumeDownloadName: "ASIF-ANSARI-RESUME.pdf",
  profileImage: "/images/asif-profile-1080x1080.jpg",
  careerObjective:
    "To launch a focused career in AI and Machine Learning, continuously strengthen Python development competencies, and contribute meaningfully to complex software projects.",
  preferredRoles: "AI Engineer Trainee, Junior AI/ML Engineer",
  languages: "English (Fluent), Hindi (Native)",
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const ABOUT_CARDS = [
  {
    id: "mca",
    title: "MCA | 2024–2026",
    detail: "M.J.P. Rohilkhand University, Bareilly · Completed",
    iconName: "graduation" as const,
  },
  {
    id: "bca",
    title: "BCA | 2021–2024",
    detail: "M.J.P. Rohilkhand University, Bareilly · Completed",
    iconName: "book" as const,
  },
  {
    id: "projects",
    title: "Real-World Projects",
    detail: "CareerAI, ServiceHub & My Homes across web, mobile & AI",
    iconName: "cpu" as const,
  },
  {
    id: "objective",
    title: "Target Role: AI Engineer",
    detail: "AI Engineer Trainee & Junior AI/ML Engineer · Delhi, India",
    iconName: "rocket" as const,
  },
];

/**
 * Technical Skills strictly matching ASIF ANSARI MCA.pdf.
 * No invented proficiency percentages or unverified expert claims.
 */
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    subtitle: "Foundational AI capabilities and Generative AI API integration",
    iconName: "brain",
    accent: "purple",
    skills: [
      { name: "Machine Learning" },
      { name: "Generative AI" },
      { name: "Google Gemini API Integration" },
    ],
  },
  {
    id: "programming",
    title: "Programming",
    subtitle: "Core programming languages for AI, web, and mobile builds",
    iconName: "code",
    accent: "blue",
    skills: [
      { name: "Python", note: "Currently Learning" },
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "Dart" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    subtitle: "Modern, responsive user interfaces and web applications",
    iconName: "layout",
    accent: "cyan",
    skills: [
      { name: "React 19" },
      { name: "Next.js" },
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "Tailwind CSS v4" },
      { name: "Vite" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    subtitle: "Server-side APIs and real-time communication architectures",
    iconName: "server",
    accent: "indigo",
    skills: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "REST APIs" },
      { name: "Socket.IO" },
    ],
  },
  {
    id: "database",
    title: "Database & Storage",
    subtitle: "Relational, document, authentication, and offline storage",
    iconName: "database",
    accent: "emerald",
    skills: [
      { name: "MongoDB" },
      { name: "PostgreSQL" },
      { name: "Prisma ORM" },
      { name: "Firebase Authentication" },
      { name: "Local Data Storage" },
    ],
  },
  {
    id: "mobile-mapping",
    title: "Mobile & Mapping",
    subtitle: "Cross-platform mobile apps and spatial map discovery",
    iconName: "smartphone",
    accent: "violet",
    skills: [
      { name: "Flutter" },
      { name: "Leaflet" },
      { name: "OpenStreetMap" },
    ],
  },
];

/**
 * Key Projects strictly from ASIF ANSARI MCA.pdf.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: "careerai",
    name: "CareerAI",
    title: "AI-Powered Resume & Job Matching Platform",
    description:
      "Full-stack AI career platform integrating Google Gemini AI to evaluate resumes, generate ATS scores, detect missing skills, highlight strengths and weaknesses, and match candidates with jobs via Next.js, Prisma ORM, and PostgreSQL.",
    categoryLabel: "AI & Full-Stack Web",
    aiHighlight: true,
    image: "/images/project-careerai.svg",
    features: [
      "AI Resume Analysis",
      "ATS Score Generation",
      "Missing Skills Detection",
      "Job Matching",
      "Job Applications",
      "Application Status Tracking",
      "Firebase Authentication",
    ],
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Google Gemini AI",
      "Firebase Authentication",
      "Prisma ORM",
      "PostgreSQL (Neon)",
    ],
    liveUrl: "https://careerajob.netlify.app",
    githubUrl: null,
  },
  {
    id: "servicehub",
    name: "ServiceHub",
    title: "Local Service Marketplace Platform",
    description:
      "Full-stack local service marketplace built with React 19, Node.js, Express.js, and MongoDB, featuring real-time Socket.IO messaging, Leaflet & OpenStreetMap provider discovery, dynamic filtering, booking workflows, and admin analytics.",
    categoryLabel: "Full-Stack & Real-Time",
    image: "/images/project-servicehub.svg",
    features: [
      "Service Provider Discovery",
      "Category and City Filtering",
      "Ratings and Reviews",
      "Real-Time Messaging",
      "Booking Workflows",
      "Admin Analytics",
      "Interactive Maps",
    ],
    techStack: [
      "React 19",
      "Vite",
      "Tailwind CSS v4",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "Leaflet",
      "OpenStreetMap",
    ],
    liveUrl: "https://service-hub-alpha-bay.vercel.app",
    githubUrl: null,
  },
  {
    id: "my-homes",
    name: "My Homes",
    title: "Property Discovery Mobile Application",
    description:
      "Cross-platform Flutter & Dart real estate discovery app featuring multi-criteria property filtering, interactive map search, appointment scheduling, wishlists, user authentication, and offline-first local data storage.",
    categoryLabel: "Cross-Platform Mobile",
    image: "/images/project-myhomes.svg",
    features: [
      "Property Search",
      "Multi-Criteria Filtering",
      "User Authentication",
      "Appointment Scheduling",
      "Wishlist",
      "Interactive Map-Based Property Search",
      "Offline-First Local Data Storage",
    ],
    techStack: ["Flutter", "Dart", "Local Storage", "Maps API"],
    liveUrl: null,
    githubUrl: null,
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: "mca",
    degree: "Master of Computer Applications (MCA)",
    institution: "M.J.P. Rohilkhand University, Bareilly",
    period: "2024–2026",
    status: "Completed",
  },
  {
    id: "bca",
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "M.J.P. Rohilkhand University, Bareilly",
    period: "2021–2024",
    status: "Completed",
  },
];
