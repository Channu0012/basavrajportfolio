export type ThemeMode = "light" | "dark";

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
  kind: "linkedin" | "youtube" | "instagram" | "email" | "phone";
  color: string;
  bgTint: string;
}

export interface StatMetric {
  value: number;
  suffix: string;
  decimals?: number;
  label: string;
  detail: string;
  iconKey: "graduation" | "trending" | "award" | "code";
  color: string;
  bgTint: string;
}

export interface EducationItem {
  id: string;
  period: string;
  degree: string;
  institution: string;
  score: string;
  highlight: string;
  kind: "education" | "internship" | "creator";
  color: string;
  bgTint: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconKey: "code" | "layout" | "brain" | "wrench" | "video" | "users";
  color: string;
  bgTint: string;
  items: string[];
}

export interface ProjectCaseStudy {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  year: string;
  role: string;
  category: "Data & AI" | "Front-End" | "Python & ML";
  badge: string;
  accentColor: string;
  accentTint: string;
  stack: string[];
  metrics: { label: string; value: string }[];
  summary: string;
  problem: string;
  architecture: string[];
  outcome: string;
  codeExcerpt: {
    filename: string;
    language: string;
    code: string;
  };
  interactiveModule: "data-analytics" | "ui-showcase" | "ml-regression";
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: "ai-data" | "dev-ui" | "workshops";
  featured?: boolean;
  credentialId?: string;
  color: string;
  bgTint: string;
}

export interface CreatorChannel {
  id: "basava-career-edu" | "basava-tech";
  name: string;
  handle: string;
  href: string;
  channelId: string;
  subscribers: string;
  badge: string;
  description: string;
  avatar: string;
  topics: string[];
  accentColor: string;
  accentTint: string;
}

export interface CreatorVideoItem {
  id: string;
  youtubeId: string;
  title: string;
  thumbnail: string;
  externalUrl: string;
  channelId: "basava-career-edu" | "basava-tech";
  channelName: string;
}

export const PROFILE = {
  fullName: "Basavaraj Anil Chougale",
  firstName: "Basavaraj",
  lastName: "Chougale",
  headline: "Final-year BCA student, developer & YouTube creator.",
  bio: "I build practical software using Java, Python, HTML/CSS, and Data Analytics with AI—and run two Kannada educational YouTube channels reaching students across Karnataka.",
  location: "Khilegaon, Athani, Belagavi, Karnataka",
  shortLocation: "Belagavi, Karnataka",
  phone: "+91 7899796697",
  email: "chougalebasavaraj1@gmail.com",
  languages: ["Kannada", "English", "Hindi"],
  availability: "Open for entry-level roles",
  resumePdfPath: "/resume/Basavaraj-Anil-Chougale-Resume.pdf",
  portrait: "/images/basavaraj-paper.webp",
  portraitHalo: "/images/basavaraj-screen.webp",
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "LinkedIn",
    handle: "basavaraj-chougale",
    href: "https://www.linkedin.com/in/basavaraj-chougale-29969b326/",
    kind: "linkedin",
    color: "#0A66C2",
    bgTint: "rgba(10, 102, 194, 0.1)",
  },
  {
    label: "Basava Career Edu",
    handle: "@BasavaCareerEdu",
    href: "https://www.youtube.com/@BasavaCareerEdu",
    kind: "youtube",
    color: "#EF4444",
    bgTint: "rgba(239, 68, 68, 0.1)",
  },
  {
    label: "Basava Tech",
    handle: "@basavatech",
    href: "https://youtube.com/@basavatech",
    kind: "youtube",
    color: "#F97316",
    bgTint: "rgba(249, 115, 22, 0.1)",
  },
  {
    label: "Instagram",
    handle: "@basava_storylines",
    href: "https://www.instagram.com/basava_storylines/",
    kind: "instagram",
    color: "#E11D48",
    bgTint: "rgba(225, 29, 72, 0.1)",
  },
];

export const VERIFIED_STATS: StatMetric[] = [
  {
    value: 91.68,
    suffix: "%",
    decimals: 2,
    label: "SSLC Board Score",
    detail: "Basaveshwara High School · 2022",
    iconKey: "graduation",
    color: "#2563EB",
    bgTint: "rgba(37, 99, 235, 0.1)",
  },
  {
    value: 13,
    suffix: "",
    label: "Verified Certificates",
    detail: "IBM, Google, HP LIFE & more",
    iconKey: "award",
    color: "#D97706",
    bgTint: "rgba(217, 119, 6, 0.1)",
  },
  {
    value: 108,
    suffix: "h",
    label: "Web Dev Bootcamps",
    detail: "54h Front-End + 54h Back-End",
    iconKey: "code",
    color: "#7C3AED",
    bgTint: "rgba(124, 58, 237, 0.1)",
  },
  {
    value: 2,
    suffix: "",
    label: "YouTube Channels",
    detail: "Basava Career Edu · Basava Tech",
    iconKey: "trending",
    color: "#EF4444",
    bgTint: "rgba(239, 68, 68, 0.1)",
  },
];

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    id: "edu-bca",
    period: "2024 – 2027",
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "KLE's SSMS BCA College, Athani",
    score: "Final Year",
    highlight:
      "Core focus on Java, Python, front-end web development, data analytics, UI/UX training, and Devengers quiz excellence award.",
    kind: "education",
    color: "#2563EB",
    bgTint: "rgba(37, 99, 235, 0.1)",
  },
  {
    id: "exp-ibm",
    period: "Aug – Sep 2026",
    degree: "Data Analytics with AI Intern (6 Weeks)",
    institution: "IBM SkillsBuild · BharatCares & AICTE",
    score: "ID: IBMACBHDAI0144",
    highlight:
      "Completed an applied 6-week internship focused on data preprocessing, structured analytics, and modern AI workflows.",
    kind: "internship",
    color: "#7C3AED",
    bgTint: "rgba(124, 58, 237, 0.1)",
  },
  {
    id: "exp-creator",
    period: "Active",
    degree: "Founder & Content Creator",
    institution: "Basava Career Edu & Basava Tech (YouTube)",
    score: "Monetized",
    highlight:
      "Built and monetized Basava Career Edu alongside Basava Tech—publishing Kannada programming, UUCMS, scholarship, and tech tutorials across YouTube, Facebook, and Telegram.",
    kind: "creator",
    color: "#10B981",
    bgTint: "rgba(16, 185, 129, 0.1)",
  },
  {
    id: "edu-puc",
    period: "2022 – 2024",
    degree: "PUC — Science",
    institution: "Basavajyothi PU College, Kaddi Sir L O Jamkhandi, Bagalkote Dt",
    score: "77.83%",
    highlight:
      "Strengthened analytical and quantitative fundamentals while starting hands-on video editing and graphic design.",
    kind: "education",
    color: "#0891B2",
    bgTint: "rgba(8, 145, 178, 0.1)",
  },
  {
    id: "edu-sslc",
    period: "2022",
    degree: "SSLC (Class 10)",
    institution: "Basaveshwara High School, Khilegaon, Athani Taluk, Belagavi",
    score: "91.68%",
    highlight:
      "Graduated with distinction and built consistent study and problem-solving discipline.",
    kind: "education",
    color: "#D97706",
    bgTint: "rgba(217, 119, 6, 0.1)",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "sk-prog",
    title: "Programming",
    subtitle: "Core languages & logic",
    iconKey: "code",
    color: "#2563EB",
    bgTint: "rgba(37, 99, 235, 0.1)",
    items: ["Java", "Python", "Problem Solving", "OOP Basics"],
  },
  {
    id: "sk-web",
    title: "Web & UI Design",
    subtitle: "Responsive interfaces",
    iconKey: "layout",
    color: "#0891B2",
    bgTint: "rgba(8, 145, 178, 0.1)",
    items: ["HTML5", "CSS3", "JavaScript (Basic)", "Responsive UI", "UI/UX Principles"],
  },
  {
    id: "sk-data",
    title: "Data & AI",
    subtitle: "Analytics & applied AI",
    iconKey: "brain",
    color: "#7C3AED",
    bgTint: "rgba(124, 58, 237, 0.1)",
    items: ["Data Analytics", "Data Preprocessing", "ML (Basic)", "Generative AI", "Gemini", "ChatGPT"],
  },
  {
    id: "sk-tools",
    title: "Tools & Systems",
    subtitle: "Development workflow",
    iconKey: "wrench",
    color: "#10B981",
    bgTint: "rgba(16, 185, 129, 0.1)",
    items: ["Git", "GitHub", "GitHub Copilot", "VS Code", "Eclipse", "Windows", "Linux"],
  },
  {
    id: "sk-media",
    title: "Content & Media",
    subtitle: "Publishing & growth",
    iconKey: "video",
    color: "#EF4444",
    bgTint: "rgba(239, 68, 68, 0.1)",
    items: ["YouTube SEO", "Video Editing", "Thumbnail Design", "Logo Design", "AI Video Creation"],
  },
  {
    id: "sk-soft",
    title: "Communication",
    subtitle: "Working with people",
    iconKey: "users",
    color: "#D97706",
    bgTint: "rgba(217, 119, 6, 0.1)",
    items: ["Kannada", "English", "Hindi", "Content Planning", "Self-Learning"],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "ibm-data-analytics-ai",
    index: "01",
    title: "IBM Data Analytics with AI",
    subtitle: "6-Week Internship Project · BharatCares, AICTE & IBM",
    year: "2026",
    role: "Intern",
    category: "Data & AI",
    badge: "IBMACBHDAI0144",
    accentColor: "#7C3AED",
    accentTint: "rgba(124, 58, 237, 0.1)",
    stack: ["Python", "Data Analytics", "Preprocessing", "AI"],
    metrics: [
      { label: "Duration", value: "Aug – Sep 2026" },
      { label: "Program", value: "IBM · AICTE · BharatCares" },
      { label: "Credential", value: "IBMACBHDAI0144" },
    ],
    summary:
      "Hands-on 6-week internship project covering missing-value imputation, outlier detection, feature scaling, and clear AI-assisted insight presentation.",
    problem:
      "Raw real-world datasets frequently contain missing entries, extreme spikes, and mixed scales—distorting summaries if visualized before cleaning.",
    architecture: [
      "Audited raw records for missing values, skew, and extreme outliers.",
      "Applied mean imputation, IQR outlier capping, and min-max scaling.",
      "Turned processed metrics into crisp summaries suited for non-technical stakeholders.",
    ],
    outcome:
      "Completed with verified IBM SkillsBuild credential ID IBMACBHDAI0144.",
    codeExcerpt: {
      filename: "preprocess_pipeline.py",
      language: "python",
      code: `def preprocess_series(values: list[float | None], cap_outliers: bool = True) -> dict:
    clean = [v for v in values if v is not None]
    mean_val = sum(clean) / max(len(clean), 1)
    filled = [mean_val if v is None else v for v in values]

    if cap_outliers:
        sorted_vals = sorted(filled)
        q1 = sorted_vals[len(sorted_vals) // 4]
        q3 = sorted_vals[(len(sorted_vals) * 3) // 4]
        iqr = q3 - q1
        lo, hi = q1 - 1.5 * iqr, q3 + 1.5 * iqr
        filled = [min(max(v, lo), hi) for v in filled]

    v_min, v_max = min(filled), max(filled)
    span = max(v_max - v_min, 1e-6)
    normalized = [round((v - v_min) / span, 3) for v in filled]
    return {"processed": filled, "normalized": normalized}`,
    },
    interactiveModule: "data-analytics",
  },
  {
    slug: "redbus-instagram-ui",
    index: "02",
    title: "RedBus & Instagram UI",
    subtitle: "Responsive Front-End Interfaces in HTML & CSS",
    year: "2025",
    role: "Front-End Designer",
    category: "Front-End",
    badge: "HTML · CSS",
    accentColor: "#2563EB",
    accentTint: "rgba(37, 99, 235, 0.1)",
    stack: ["HTML5", "CSS3", "Responsive Grid", "UI/UX"],
    metrics: [
      { label: "Interfaces", value: "RedBus & Instagram" },
      { label: "Focus", value: "Clarity & Mobile Grid" },
      { label: "Training", value: "54h Front-End Course" },
    ],
    summary:
      "Responsive interface studies inspired by RedBus travel search flows and Instagram feeds—focused on cleaner spacing, navigation hierarchy, and mobile usability.",
    problem:
      "Feature-heavy consumer apps often bury primary user actions inside cluttered cards and break down on small phone screens.",
    architecture: [
      "Used semantic HTML5 landmarks separating search actions from secondary feeds.",
      "Built fluid CSS Grid layouts scaling smoothly from 375px mobile frames to desktop.",
      "Improved typography scale, contrast ratios, and button tap sizes.",
    ],
    outcome:
      "Strengthened UI/UX craft alongside Seminarroom's Bengaluru UI/UX Training and 54-hour Front-End Certification.",
    codeExcerpt: {
      filename: "responsive-layout.css",
      language: "css",
      code: `.booking-shell {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
  border-radius: 1rem;
  padding: clamp(1rem, 3vw, 1.75rem);
}

.feed-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.375rem;
}

@media (max-width: 640px) {
  .feed-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}`,
    },
    interactiveModule: "ui-showcase",
  },
  {
    slug: "python-ml-predictor",
    index: "03",
    title: "Python & ML Programs",
    subtitle: "Data Preprocessing & Simple Predictive Models",
    year: "2025 – 2026",
    role: "Python Developer",
    category: "Python & ML",
    badge: "Python · ML",
    accentColor: "#10B981",
    accentTint: "rgba(16, 185, 129, 0.1)",
    stack: ["Python", "ML Basics", "Statistics", "Preprocessing"],
    metrics: [
      { label: "Model", value: "Linear Regression" },
      { label: "Pipeline", value: "Clean · Fit · Check" },
      { label: "Scores", value: "R² & MSE" },
    ],
    summary:
      "Foundational Python scripts implementing data preparation, ordinary least-squares fitting, and live error diagnostics without black-box shortcuts.",
    problem:
      "Using high-level ML wrappers blindly hides how outliers, slope, and noise shape predictions.",
    architecture: [
      "Separated feature lists from target values for clean evaluation.",
      "Implemented slope, intercept, MSE, and R² transparently from formulas.",
      "Paired the Python module with an interactive click-to-plot regression demo.",
    ],
    outcome:
      "Built solid intuition linking BCA coursework to real-world data analytics and AI roles.",
    codeExcerpt: {
      filename: "simple_linear_fit.py",
      language: "python",
      code: `def fit_linear_regression(xs: list[float], ys: list[float]) -> tuple[float, float, float]:
    n = len(xs)
    mx, my = sum(xs) / n, sum(ys) / n
    num = sum((x - mx) * (y - my) for x, y in zip(xs, ys))
    den = sum((x - mx) ** 2 for x in xs) or 1e-9
    slope = num / den
    intercept = my - slope * mx

    ss_res = sum((y - (slope * x + intercept)) ** 2 for x, y in zip(xs, ys))
    ss_tot = sum((y - my) ** 2 for y in ys) or 1e-9
    r2 = 1.0 - (ss_res / ss_tot)
    return round(slope, 3), round(intercept, 3), round(r2, 3)`,
    },
    interactiveModule: "ml-regression",
  },
];

export const CREATOR_CHANNELS: CreatorChannel[] = [
  {
    id: "basava-career-edu",
    name: "Basava Career Edu",
    handle: "@BasavaCareerEdu",
    href: "https://www.youtube.com/@BasavaCareerEdu",
    channelId: "UC1Z3vf_QEQFY4WxLwDVIXAQ",
    subscribers: "1.26K+",
    badge: "Monetized",
    description:
      "Educational tutorials in Kannada covering Python classes, PHP & XAMPP full-stack basics, UUCMS/ABC ID guides, scholarships, and AI tools.",
    avatar: "/images/yt/avatar-basavacareeredu.jpg",
    topics: ["Python Kannada", "PHP & Web", "Scholarships", "AI Tools"],
    accentColor: "#EF4444",
    accentTint: "rgba(239, 68, 68, 0.1)",
  },
  {
    id: "basava-tech",
    name: "Basava Tech",
    handle: "@basavatech",
    href: "https://youtube.com/@basavatech",
    channelId: "UCgHjvZ79k3QOlpNOGy_Leqw",
    subscribers: "1.26K+",
    badge: "New Channel",
    description:
      "Step-by-step technology tutorials in Kannada—simplifying everyday software, mobile tools, developer workflows, and practical tech tips.",
    avatar: "/images/yt/avatar-basavatech.jpg",
    topics: ["Tech Tutorials", "Kannada Guides", "Step-by-Step"],
    accentColor: "#2563EB",
    accentTint: "rgba(37, 99, 235, 0.1)",
  },
];

export const CREATOR_VIDEOS_SEED: CreatorVideoItem[] = [
  {
    id: "s1QUxhlH0Gc",
    youtubeId: "s1QUxhlH0Gc",
    title: "How to Run PHP Program in Notepad Using XAMPP (Kannada)",
    thumbnail: "/images/yt/s1QUxhlH0Gc.jpg",
    externalUrl: "https://youtu.be/s1QUxhlH0Gc",
    channelId: "basava-career-edu",
    channelName: "Basava Career Edu",
  },
  {
    id: "1b0Af53wF3g",
    youtubeId: "1b0Af53wF3g",
    title: "Welcome to Basava Tech — First Video",
    thumbnail: "/images/yt/1b0Af53wF3g.jpg",
    externalUrl: "https://youtu.be/1b0Af53wF3g",
    channelId: "basava-tech",
    channelName: "Basava Tech",
  },
  {
    id: "twQINXooEks",
    youtubeId: "twQINXooEks",
    title: "Python Variables in Kannada A to Z | Class 3",
    thumbnail: "/images/yt/twQINXooEks.jpg",
    externalUrl: "https://youtu.be/twQINXooEks",
    channelId: "basava-career-edu",
    channelName: "Basava Career Edu",
  },
  {
    id: "Tawe_j06QYc",
    youtubeId: "Tawe_j06QYc",
    title: "How to Install Python & VS Code in Kannada | Class 2",
    thumbnail: "/images/yt/Tawe_j06QYc.jpg",
    externalUrl: "https://youtu.be/Tawe_j06QYc",
    channelId: "basava-career-edu",
    channelName: "Basava Career Edu",
  },
  {
    id: "iYZ9lV1Apus",
    youtubeId: "iYZ9lV1Apus",
    title: "Python Programming in Kannada Class 1 & Full Roadmap",
    thumbnail: "/images/yt/iYZ9lV1Apus.jpg",
    externalUrl: "https://youtu.be/iYZ9lV1Apus",
    channelId: "basava-career-edu",
    channelName: "Basava Career Edu",
  },
  {
    id: "TKg7wfv9_Qw",
    youtubeId: "TKg7wfv9_Qw",
    title: "How to Download ABC / APAAR ID Card in Mobile Kannada",
    thumbnail: "/images/yt/TKg7wfv9_Qw.jpg",
    externalUrl: "https://youtu.be/TKg7wfv9_Qw",
    channelId: "basava-career-edu",
    channelName: "Basava Career Edu",
  },
  {
    id: "6Ypj4Kenx0o",
    youtubeId: "6Ypj4Kenx0o",
    title: "How to Check SSP Post Matric Scholarship Status 2026",
    thumbnail: "/images/yt/6Ypj4Kenx0o.jpg",
    externalUrl: "https://youtu.be/6Ypj4Kenx0o",
    channelId: "basava-career-edu",
    channelName: "Basava Career Edu",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "cert-ibm",
    title: "IBM SkillsBuild Data Analytics with AI Internship (6 Weeks)",
    issuer: "BharatCares · AICTE & IBM",
    date: "Aug – Sep 2026",
    category: "ai-data",
    featured: true,
    credentialId: "IBMACBHDAI0144",
    color: "#7C3AED",
    bgTint: "rgba(124, 58, 237, 0.1)",
  },
  {
    id: "cert-gemini",
    title: "Gemini Certified Student",
    issuer: "Google for Education",
    date: "2026",
    category: "ai-data",
    featured: true,
    color: "#2563EB",
    bgTint: "rgba(37, 99, 235, 0.1)",
  },
  {
    id: "cert-hp-strat",
    title: "HP LIFE: Strategic Planning in the AI Age",
    issuer: "HP Foundation",
    date: "Sep 2026",
    category: "ai-data",
    featured: true,
    color: "#0891B2",
    bgTint: "rgba(8, 145, 178, 0.1)",
  },
  {
    id: "cert-hp-ai",
    title: "HP LIFE: AI for Beginners",
    issuer: "HP Foundation",
    date: "Sep 2026",
    category: "ai-data",
    color: "#0891B2",
    bgTint: "rgba(8, 145, 178, 0.1)",
  },
  {
    id: "cert-backend",
    title: "54-Hour Back End Development & GitHub Copilot Workshop",
    issuer: "Seminarroom Education Pvt. Ltd.",
    date: "Aug 2025",
    category: "dev-ui",
    featured: true,
    color: "#10B981",
    bgTint: "rgba(16, 185, 129, 0.1)",
  },
  {
    id: "cert-frontend",
    title: "54-Hour Front End Development Certificate Course",
    issuer: "Seminarroom Education Pvt. Ltd.",
    date: "Mar 2025",
    category: "dev-ui",
    featured: true,
    color: "#2563EB",
    bgTint: "rgba(37, 99, 235, 0.1)",
  },
  {
    id: "cert-genai-sg",
    title: "GenAI Power User Certificate",
    issuer: "Cloud Enabled Pte Ltd, Singapore",
    date: "2025 – 2026",
    category: "ai-data",
    featured: true,
    color: "#7C3AED",
    bgTint: "rgba(124, 58, 237, 0.1)",
  },
  {
    id: "cert-be10x",
    title: "AI Tools & ChatGPT Workshop (Data Analysis & Coding)",
    issuer: "be10x",
    date: "May 2026",
    category: "workshops",
    color: "#D97706",
    bgTint: "rgba(217, 119, 6, 0.1)",
  },
  {
    id: "cert-copilot",
    title: "Workshop on GitHub Copilot",
    issuer: "KLE's SSMS BCA College & Seminarroom Education",
    date: "Aug 2025",
    category: "dev-ui",
    color: "#10B981",
    bgTint: "rgba(16, 185, 129, 0.1)",
  },
  {
    id: "cert-eag",
    title: "3-Hour EAG-AI Live Workshop (Gen-AI Workflows)",
    issuer: "Virality School",
    date: "2025 – 2026",
    category: "workshops",
    color: "#7C3AED",
    bgTint: "rgba(124, 58, 237, 0.1)",
  },
  {
    id: "cert-vijesha",
    title: "Webinar: Powering Data Analytics – Modern Business Insights",
    issuer: "Vijesha IT Services LLP",
    date: "2025 – 2026",
    category: "ai-data",
    color: "#2563EB",
    bgTint: "rgba(37, 99, 235, 0.1)",
  },
  {
    id: "cert-uiux",
    title: "UI/UX Training Program",
    issuer: "Seminarroom Education Pvt. Ltd., Bengaluru",
    date: "Oct 2024",
    category: "dev-ui",
    color: "#E11D48",
    bgTint: "rgba(225, 29, 72, 0.1)",
  },
  {
    id: "cert-investor",
    title: "Investor Awareness Program",
    issuer: "Knowise Learning Academy",
    date: "Feb 2025",
    category: "workshops",
    color: "#D97706",
    bgTint: "rgba(217, 119, 6, 0.1)",
  },
];

export const ACHIEVEMENTS = [
  {
    title: "Monetized YouTube Channel",
    subtitle: "Basava Career Edu",
    detail:
      "Built, scripted, designed, SEO-optimized, and monetized a Kannada educational channel with Facebook & Telegram community reach.",
    color: "#EF4444",
    bgTint: "rgba(239, 68, 68, 0.1)",
  },
  {
    title: "Certificate of Excellence",
    subtitle: "Devengers Tech Quiz",
    detail:
      "Recognized for excellence in the quiz competition organized by Devengers at KLE's SSMS BCA College, Athani.",
    color: "#D97706",
    bgTint: "rgba(217, 119, 6, 0.1)",
  },
  {
    title: "AI Events & Creative Craft",
    subtitle: "Design & Video Editing",
    detail:
      "Participated in an AI learning event alongside practical brand logo design, YouTube thumbnails, and video editing.",
    color: "#7C3AED",
    bgTint: "rgba(124, 58, 237, 0.1)",
  },
] as const;
