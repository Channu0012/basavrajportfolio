export type WorldMode = "paper" | "screen";

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
  kind: "linkedin" | "instagram" | "youtube";
}

export interface StatMetric {
  value: number;
  suffix: string;
  decimals?: number;
  label: string;
  detail: string;
}

export interface ChapterMilestone {
  id: string;
  year: string;
  label: string;
  title: string;
  institution: string;
  summary: string;
  badge: string;
}

export interface CapabilityGroup {
  id: string;
  index: string;
  domain: string;
  headline: string;
  description: string;
  tools: string[];
  linkedProjectSlug: string;
  linkedLabel: string;
}

export interface ProjectCaseStudy {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  year: string;
  role: string;
  badge: string;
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
}

export interface CreatorVideoItem {
  id: string;
  youtubeId: string;
  title: string;
  thumbnail: string;
  externalUrl: string;
  channel: string;
}

export const PROFILE = {
  fullName: "Basavaraj Anil Chougale",
  firstName: "Basavaraj",
  lastName: "Chougale",
  roleHeadline: "BCA Student, Developer & Creator",
  tagline:
    "Final-year BCA student working with Java, Python, front-end development, and data analytics with AI. Founder of the monetized YouTube channel Basava Career Edu.",
  location: "Khilegaon, Athani, Belagavi, Karnataka",
  shortLocation: "Belagavi, Karnataka",
  timezone: "Asia/Kolkata",
  phone: "+91 7899796697",
  email: "chougalebasavaraj1@gmail.com",
  languages: ["Kannada", "English", "Hindi"],
  resumePdfPath: "/resume/Basavaraj-Anil-Chougale-Resume.pdf",
  portraitPaper: "/images/basavaraj-paper.webp",
  portraitScreen: "/images/basavaraj-screen.webp",
  manifestoWords: [
    "I",
    "study",
    "software",
    "engineering",
    "and",
    "data",
    "analytics—",
    "and",
    "run",
    "a",
    "monetized",
    "YouTube",
    "channel",
    "teaching",
    "students",
    "across",
    "Karnataka.",
    "Building",
    "useful",
    "tools",
    "and",
    "explaining",
    "them",
    "clearly",
    "are",
    "the",
    "same",
    "craft.",
  ],
  telemetry: [
    { label: "Education", value: "BCA · KLE's SSMS College, Athani (2024–2027)" },
    { label: "Internship", value: "IBM SkillsBuild · Data Analytics with AI" },
    { label: "Channel", value: "Basava Career Edu · YouTube (Monetized)" },
    { label: "Languages", value: "Kannada · English · Hindi" },
  ],
} as const;

export const VERIFIED_STATS: StatMetric[] = [
  {
    value: 91.68,
    suffix: "%",
    decimals: 2,
    label: "SSLC",
    detail: "Basaveshwara High School · 2022",
  },
  {
    value: 77.83,
    suffix: "%",
    decimals: 2,
    label: "PUC Science",
    detail: "Basavajyothi PU College · 2024",
  },
  {
    value: 13,
    suffix: "",
    label: "Certifications",
    detail: "IBM, Google, HP LIFE, Seminarroom",
  },
  {
    value: 108,
    suffix: "h",
    label: "Dev Training",
    detail: "54h Front-End + 54h Back-End",
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "LinkedIn",
    handle: "basavaraj-chougale",
    href: "https://www.linkedin.com/in/basavaraj-chougale-29969b326/",
    kind: "linkedin",
  },
  {
    label: "YouTube",
    handle: "@BasavaCareerEdu",
    href: "https://www.youtube.com/@BasavaCareerEdu",
    kind: "youtube",
  },
  {
    label: "Instagram",
    handle: "@basava_storylines",
    href: "https://www.instagram.com/basava_storylines/",
    kind: "instagram",
  },
];

export const CHAPTERS_TIMELINE: ChapterMilestone[] = [
  {
    id: "ch-sslc",
    year: "2022",
    label: "SSLC",
    title: "Secondary School Leaving Certificate",
    institution: "Basaveshwara High School, Khilegaon, Athani Taluk, Belagavi",
    summary:
      "Graduated with 91.68%, building strong habits in mathematics, science, and structured problem solving.",
    badge: "91.68%",
  },
  {
    id: "ch-puc",
    year: "2022 – 2024",
    label: "PUC",
    title: "Pre-University Science",
    institution: "Basavajyothi PU College, Kaddi Sir L O Jamkhandi, Bagalkote Dt",
    summary:
      "Completed Science stream coursework with 77.83% while learning video editing, thumbnails, and graphic design.",
    badge: "77.83%",
  },
  {
    id: "ch-bca",
    year: "2024 – 2027",
    label: "Degree",
    title: "Bachelor of Computer Applications (BCA)",
    institution: "KLE's SSMS BCA College, Athani",
    summary:
      "Final-year student focused on Java, Python, responsive front-end development, Git workflows, and UI/UX fundamentals.",
    badge: "Final Year",
  },
  {
    id: "ch-creator",
    year: "Ongoing",
    label: "Creator",
    title: "Basava Career Edu",
    institution: "YouTube, Facebook & Telegram",
    summary:
      "Founded and manage a monetized educational YouTube channel covering Python roadmaps, UUCMS guides, scholarships, and student tech.",
    badge: "Monetized",
  },
  {
    id: "ch-ibm",
    year: "Aug – Sep 2026",
    label: "Internship",
    title: "IBM SkillsBuild · Data Analytics with AI",
    institution: "BharatCares, in association with AICTE & IBM",
    summary:
      "Completed a 6-week applied internship in data preprocessing, exploratory analysis, and AI-assisted workflows.",
    badge: "IBMACBHDAI0144",
  },
];

export const CAPABILITIES: CapabilityGroup[] = [
  {
    id: "cap-dev",
    index: "01",
    domain: "Software & Web",
    headline: "Java, Python & responsive front-end.",
    description:
      "Core programming in Java and Python alongside semantic HTML, modern CSS, JavaScript basics, Git, GitHub, and Copilot.",
    tools: ["Java", "Python", "HTML5", "CSS3", "JavaScript", "Git", "VS Code"],
    linkedProjectSlug: "redbus-instagram-ui",
    linkedLabel: "View UI Work",
  },
  {
    id: "cap-data",
    index: "02",
    domain: "Data & AI",
    headline: "Data cleaning, analytics & AI tools.",
    description:
      "Hands-on IBM SkillsBuild training in data preprocessing, basic machine learning, Gemini, ChatGPT, and practical AI workflows.",
    tools: ["Data Analytics", "Preprocessing", "ML Basics", "Gemini", "ChatGPT"],
    linkedProjectSlug: "ibm-data-analytics-ai",
    linkedLabel: "View IBM Work",
  },
  {
    id: "cap-creator",
    index: "03",
    domain: "Content & Media",
    headline: "Educational video & visual design.",
    description:
      "Scriptwriting, editing, thumbnail and logo design, YouTube SEO, and audience growth across YouTube, Facebook, Telegram, and Instagram.",
    tools: ["YouTube SEO", "Thumbnails", "Logo Design", "Video Editing", "AI Media"],
    linkedProjectSlug: "python-ml-predictor",
    linkedLabel: "View Python Lab",
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "ibm-data-analytics-ai",
    index: "01",
    title: "IBM Data Analytics with AI",
    subtitle: "6-Week Internship · BharatCares, AICTE & IBM",
    year: "2026",
    role: "Intern",
    badge: "ID · IBMACBHDAI0144",
    stack: ["Python", "Data Analytics", "Preprocessing", "AI"],
    metrics: [
      { label: "Duration", value: "Aug – Sep 2026 (6 Weeks)" },
      { label: "Partners", value: "IBM · AICTE · BharatCares" },
      { label: "Credential", value: "IBMACBHDAI0144" },
    ],
    summary:
      "Six-week hands-on project cleaning raw tabular data, removing outliers, normalizing features, and communicating clear insights with AI tooling.",
    problem:
      "Real-world datasets arrive with missing entries, extreme spikes, and mixed scales—skewing averages and breaking visual summaries if plotted directly.",
    architecture: [
      "Audited raw series for null entries, skew, and outlier values before visualization.",
      "Applied mean imputation, IQR outlier capping, and min-max normalization in Python.",
      "Structured quantitative outputs into concise visual takeaways for non-technical readers.",
    ],
    outcome:
      "Earned the verified IBM SkillsBuild internship certificate (IBMACBHDAI0144).",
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
    role: "Front-End Developer",
    badge: "HTML · CSS",
    stack: ["HTML5", "CSS3", "Flexbox / Grid", "UI/UX"],
    metrics: [
      { label: "Interfaces", value: "RedBus & Instagram" },
      { label: "Stack", value: "Semantic HTML & CSS" },
      { label: "Focus", value: "Navigation & Responsive Grid" },
    ],
    summary:
      "Designed clean responsive layouts inspired by RedBus booking flows and Instagram social grids—improving spacing, navigation clarity, and mobile ergonomics.",
    problem:
      "Dense consumer interfaces often bury primary actions behind cluttered widgets and break awkwardly on narrow phone viewports.",
    architecture: [
      "Separated core search/navigation controls from content feeds using semantic HTML5 landmarks.",
      "Used fluid CSS Grid tracks that adapt cleanly from 375px phones to wide desktop screens.",
      "Tightened visual hierarchy, contrast, and touch target sizing throughout.",
    ],
    outcome:
      "Built alongside the 54-hour Seminarroom Front-End Development certification and Bengaluru UI/UX training program.",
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
    badge: "Python · ML",
    stack: ["Python", "ML Basics", "Preprocessing", "Statistics"],
    metrics: [
      { label: "Model", value: "Linear Regression (OLS)" },
      { label: "Workflow", value: "Clean · Fit · Evaluate" },
      { label: "Metrics", value: "R² & MSE" },
    ],
    summary:
      "Foundational Python machine learning scripts implementing data preparation, simple linear fitting, and transparent error diagnostics.",
    problem:
      "Calling high-level library wrappers without understanding slope, intercept, and residual error obscures how models actually behave with noisy data.",
    architecture: [
      "Prepared clean numeric input arrays separated from target variables.",
      "Computed slope, intercept, MSE, and R² fit score step-by-step from first principles.",
      "Paired the Python implementation with an interactive plot to inspect point sensitivity live.",
    ],
    outcome:
      "Bridged BCA programming coursework with applied data analytics and AI fundamentals.",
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

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "cert-ibm",
    title: "IBM SkillsBuild Data Analytics with AI Internship (6 Weeks)",
    issuer: "BharatCares · AICTE & IBM",
    date: "Aug – Sep 2026",
    category: "ai-data",
    featured: true,
    credentialId: "IBMACBHDAI0144",
  },
  {
    id: "cert-gemini",
    title: "Gemini Certified Student",
    issuer: "Google for Education",
    date: "2026",
    category: "ai-data",
    featured: true,
  },
  {
    id: "cert-hp-strat",
    title: "HP LIFE: Strategic Planning in the AI Age",
    issuer: "HP Foundation",
    date: "Sep 2026",
    category: "ai-data",
    featured: true,
  },
  {
    id: "cert-hp-ai",
    title: "HP LIFE: AI for Beginners",
    issuer: "HP Foundation",
    date: "Sep 2026",
    category: "ai-data",
  },
  {
    id: "cert-backend",
    title: "54-Hour Back End Development & GitHub Copilot Workshop",
    issuer: "Seminarroom Education Pvt. Ltd.",
    date: "Aug 2025",
    category: "dev-ui",
    featured: true,
  },
  {
    id: "cert-frontend",
    title: "54-Hour Front End Development Certificate Course",
    issuer: "Seminarroom Education Pvt. Ltd.",
    date: "Mar 2025",
    category: "dev-ui",
    featured: true,
  },
  {
    id: "cert-genai-sg",
    title: "GenAI Power User Certificate",
    issuer: "Cloud Enabled Pte Ltd, Singapore",
    date: "2025 – 2026",
    category: "ai-data",
    featured: true,
  },
  {
    id: "cert-be10x",
    title: "AI Tools & ChatGPT Workshop (Data Analysis & Coding)",
    issuer: "be10x",
    date: "May 2026",
    category: "workshops",
  },
  {
    id: "cert-copilot",
    title: "Workshop on GitHub Copilot",
    issuer: "KLE's SSMS BCA College & Seminarroom Education",
    date: "Aug 2025",
    category: "dev-ui",
  },
  {
    id: "cert-eag",
    title: "3-Hour EAG-AI Live Workshop (Gen-AI Workflows)",
    issuer: "Virality School",
    date: "2025 – 2026",
    category: "workshops",
  },
  {
    id: "cert-vijesha",
    title: "Webinar: Powering Data Analytics – Modern Business Insights",
    issuer: "Vijesha IT Services LLP",
    date: "2025 – 2026",
    category: "ai-data",
  },
  {
    id: "cert-uiux",
    title: "UI/UX Training Program",
    issuer: "Seminarroom Education Pvt. Ltd., Bengaluru",
    date: "Oct 2024",
    category: "dev-ui",
  },
  {
    id: "cert-investor",
    title: "Investor Awareness Program",
    issuer: "Knowise Learning Academy",
    date: "Feb 2025",
    category: "workshops",
  },
];

export const ACHIEVEMENTS = [
  {
    title: "Basava Career Edu — Monetized",
    detail:
      "Built and monetized an educational YouTube channel with community reach across Facebook and Telegram.",
    tag: "YouTube",
  },
  {
    title: "Certificate of Excellence — Devengers",
    detail:
      "Awarded in the competitive quiz organized by Devengers at KLE's SSMS BCA College, Athani.",
    tag: "Quiz Honor",
  },
  {
    title: "AI Events, Logo & Video Craft",
    detail:
      "Participated in an AI event alongside hands-on logo design, thumbnails, and video editing.",
    tag: "Design",
  },
] as const;

export const CREATOR_VIDEOS_FALLBACK: CreatorVideoItem[] = [
  {
    id: "iYZ9lV1Apus",
    youtubeId: "iYZ9lV1Apus",
    title: "Python Programming in Kannada Class 1 & Full Roadmap",
    thumbnail: "/images/yt/iYZ9lV1Apus.jpg",
    externalUrl: "https://youtu.be/iYZ9lV1Apus",
    channel: "Basava Career Edu",
  },
  {
    id: "TKg7wfv9_Qw",
    youtubeId: "TKg7wfv9_Qw",
    title: "How to Download ABC / APAAR ID Card in Mobile Kannada",
    thumbnail: "/images/yt/TKg7wfv9_Qw.jpg",
    externalUrl: "https://youtu.be/TKg7wfv9_Qw",
    channel: "Basava Career Edu",
  },
  {
    id: "6Ypj4Kenx0o",
    youtubeId: "6Ypj4Kenx0o",
    title: "How to Check SSP Post Matric Scholarship Status 2026",
    thumbnail: "/images/yt/6Ypj4Kenx0o.jpg",
    externalUrl: "https://youtu.be/6Ypj4Kenx0o",
    channel: "Basava Career Edu",
  },
];
