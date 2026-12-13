// ============================================================
// portfolio.ts: Source of truth for all portfolio content
// ============================================================

export const personal = {
  name: "AROH MAURYA",
  title: "Computer Science (Cyber Security) Undergraduate",
  institution: "Manipal Institute of Technology, Bengaluru",
  email: "aroh3006@gmail.com",
  linkedin: "https://www.linkedin.com/in/arohmaurya/",
  github: "https://github.com/aroh3006",
  resume: "/Aroh Maurya Resume.pdf",
};

export const heroPrimary = [
  "Building secure digital systems",
  "through cybersecurity, software engineering,",
  "and real-world problem solving.",
];

export const heroSecondary = [
  "Passionate about application security,",
  "vulnerability assessment and",
  "ethical hacking.",
];

export const about = {
  summary: `Cybersecurity-focused Computer Science undergraduate specializing in vulnerability assessment, endpoint security and secure software development. Experienced in security testing, API assessment and building practical cybersecurity tools.

Beyond technology, I bring strong leadership and communication skills enabling me to collaborate effectively with diverse teams. I am actively seeking opportunities in cybersecurity, risk analysis and information security where I can contribute to building secure, scalable and compliant systems.`,
};

export const experiences = [
  {
    id: "adlerqa",
    company: "AdlerQA Technologies Pvt. Ltd.",
    role: "Cybersecurity Intern",
    period: "June 2026 – July 2026",
    description:
      "Conducting authorized vulnerability assessments of WardenIQ. Performing API security testing using Burp Suite and testing authentication, authorization and session management flows. Reviewing application security against OWASP Top 10 and conducting IDOR testing and vulnerability validation.",
    technologies: [
      "Burp Suite",
      "OWASP Top 10",
      "API Security Testing",
      "Authentication Testing",
      "Authorization Testing",
      "IDOR Testing",
      "Session Management",
    ],
    certificate: "/certificates/Aroh Maurya - AdlerQA Internship Certificate.pdf",
  },
  {
    id: "internloom",
    company: "InternLoom",
    role: "Intern",
    period: "November 2024 – March 2025",
    description:
      "Grew engagement by over 3× and followers by 40% through a consistent cross-platform content strategy across LinkedIn, Instagram and YouTube. Led content calendar planning using trend forecasting, hashtag analysis and AI-assisted copywriting while coordinating the content team to ensure consistent delivery and sustained audience growth.",
    technologies: [
      "Branding",
      "Digital Marketing",
      "Marketing Strategy",
      "Content Strategy",
      "Social Media",
      "Content Marketing",
    ],
    certificate: "/certificates/internloom-internship.pdf",
  },
];

export const projects = [
  {
    id: "watchlist",
    name: "WATCHLIST",
    tagline: "Personal TV-show and movie tracking application",
    shortDescription:
      "A TV and movie tracking web app with watch heatmaps, statistics, data import and export, TOTP authenticator-app MFA and session revocation.",
    problem:
      "Tracking TV show and movie progress across multiple streaming services often leads to fragmented watch histories, missing episode reminders and reliance on third-party platforms that may shut down or restrict data access.",
    approach:
      "Built a full-stack web application using Next.js 14, TypeScript, Prisma and Tailwind CSS with NextAuth for sign-in. Implemented event-based watch logging, a user activity contribution heatmap, rules-based achievement badges and CSV/JSON data import and export. Added account security with TOTP MFA, session revocation and login rate limiting. The database is Neon Postgres and the app is deployed on Vercel.",
    technologies: ["Next.js 14", "TypeScript", "Prisma", "Neon Postgres", "Tailwind CSS", "NextAuth", "Vercel", "Vitest"],
    features: [
      "TOTP authenticator-app MFA for sign-in",
      "Session revocation and login rate limiting",
      "One-click episode and movie watch tracking with rewatch history",
      "Interactive watch activity contribution heatmap and streak tracking",
      "Statistics for watch time, monthly activity and genre breakdowns",
      "Rules-engine based achievement badge evaluation",
      "Data import/export with CSV parsing and formula-injection protection",
      "Provider-agnostic metadata architecture (TMDB adapter and local dataset)",
    ],
    challenges:
      "Designing an event-driven watch log system rather than simple boolean flags allowed accurate rewatches and timezone-aware streak calculations. It also ensured idempotent CSV imports without data duplication.",
    github: "https://github.com/aroh3006/watchlist",
    demo: "https://watchlist-aroh.vercel.app",
    category: "Full Stack",
  },
  {
    id: "loosewire",
    name: "LOOSEWIRE",
    tagline: "Payment integration security scanner for web and Android",
    shortDescription:
      "A solo project for the Razorpay AI Buildathon (Risk Manager track). It scans payment integration code and APKs for missing signature verification, exposed secret keys, missing webhook checks and missing amount validation.",
    problem:
      "Payment integration vulnerabilities, including hardcoded keys, missing signature verification and insecure fallbacks, are routinely introduced across diverse web frameworks and Android apps. No framework-agnostic scanner existed to catch them systematically before they reach production.",
    approach:
      "Built a framework-agnostic static security scanner that decouples detection rules from framework parsers. New framework support does not touch existing rules. Extended coverage to compiled Android APKs via JADX decompilation. Built with Python and FastAPI plus a plain HTML, CSS and JS frontend and hosted on Render for the Razorpay AI Buildathon (Risk Manager track).",
    technologies: ["Python", "FastAPI", "JavaScript", "JADX", "Render", "Static Analysis"],
    features: [
      "Four checks: missing signature verification, exposed secret keys, missing webhook checks and missing amount validation",
      "Scans uploaded project zips and Android APKs",
      "Each finding names the rule, severity, confidence, file and line with a one-line fix",
      "88.9% precision and 100% recall (94.1% F1) on a held-out fixture set",
      "Reads only the uploaded code and makes no outbound network calls",
      "Live web app hosted on Render",
    ],
    challenges:
      "Achieving high recall without sacrificing precision required a careful rule-tuning discipline. Evaluation was performed only on a held-out fixture set never seen during rule development. The F1 score therefore reflects genuine generalization rather than overfitting.",
    github: "https://github.com/aroh3006/Loosewire",
    demo: "https://loosewire-3p8g.onrender.com",
    category: "Security",
  },
  {
    id: "self-healing-k8s",
    name: "SELF-HEALING KUBERNETES SECURITY FABRIC",
    tagline: "Autonomous Kubernetes threat detection and response",
    shortDescription:
      "A team project of 4. It detects Kubernetes threats with MITRE-tagged rules and then responds automatically. It has a React dashboard.",
    problem:
      "Most runtime security tools stop at an alert. A person then has to decide what is affected and what to isolate. They also have to rebuild the workload. That takes minutes to hours while an attacker keeps moving.",
    approach:
      "Built a platform that follows the loop detect, analyze, contain, rebuild, validate and adapt. It works out the blast radius from an attack graph and runs response playbooks. It rebuilds the affected workload from a trusted specification and tests policy changes in a digital twin first. Built with FastAPI, SQLAlchemy and React and packaged with Docker Compose and Helm.",
    technologies: ["Python", "FastAPI", "SQLAlchemy", "React", "Docker Compose", "Helm"],
    features: [
      "13 explainable detection rules tagged with MITRE ATT&CK",
      "Attack graph and blast radius analysis for each incident",
      "Automated response playbooks with verification and rollback",
      "Immutable workload recovery from approved specifications",
      "Policy recommendations validated in a digital twin",
      "React dashboard with live updates over server-sent events",
    ],
    challenges:
      "Automated response must never make an incident worse. Each playbook needed preconditions and verification as well as a rollback path. The platform runs in simulation mode against an in-memory cluster model. Its real cluster adapter has not been run against a live cluster.",
    github: "https://github.com/aroh3006/self-healing-kubernetes-security-fabric",
    demo: "https://self-healing-kubernetes-security-fabric.onrender.com/",
    category: "Security",
  },
  {
    id: "vigilance",
    name: "VIGILANCE",
    tagline: "Windows endpoint intrusion detection tool",
    shortDescription:
      "A Windows tool that watches WhatsApp Desktop and sends Telegram alerts in under 10 seconds. It captures webcam evidence and encrypts its logs.",
    problem:
      "Detecting unauthorized access on Windows endpoints requires a solution that can monitor activity in real time and capture evidence. It must also alert the owner without relying on cloud infrastructure.",
    approach:
      "Built a lightweight desktop application that continuously monitors WhatsApp Desktop activity. On a trigger it captures webcam frames with OpenCV and encrypts the incident log with AES-128 through the Cryptography library. It pushes an alert with the evidence through the Telegram API. It ships as a 61.7 MB .exe with a password-protected dashboard.",
    technologies: ["Python", "Tkinter", "OpenCV", "Cryptography", "Telegram API"],
    features: [
      "Real-time detection of WhatsApp Desktop activity",
      "Telegram alerts in under 10 seconds",
      "Webcam evidence capture with OpenCV",
      "AES-128 encrypted log storage",
      "Password-protected dashboard",
      "Ships as a standalone 61.7 MB Windows .exe",
    ],
    challenges:
      "Balancing the overhead of continuous monitoring with the responsiveness needed for real-time detection required careful threading and resource management within the Python runtime.",
    github: "https://github.com/aroh3006/VigiLance",
    demo: null,
    category: "Security",
  },
  {
    id: "password-auditor",
    name: "PASSWORD SECURITY AUDITOR",
    tagline: "Evaluate, simulate and report on password security",
    shortDescription:
      "A desktop tool for evaluating password strength, simulating dictionary attacks and generating security reports.",
    problem:
      "Weak passwords remain the most exploited attack vector. Organizations and individuals need a way to understand how their passwords hold up against real-world attack techniques before attackers find out for them.",
    approach:
      "Developed a Python desktop application that applies multi-factor strength evaluation (entropy analysis, dictionary attack simulation, SHA-256 hashing) and produces structured security reports to communicate findings clearly.",
    technologies: ["Python", "Tkinter"],
    features: [
      "Multi-factor password strength evaluation",
      "Dictionary attack simulation against common wordlists",
      "SHA-256 hashing for secure password representation",
      "Detailed security reporting with recommendations",
    ],
    challenges:
      "Designing the dictionary attack simulation to be realistic enough to be meaningful while staying within ethical boundaries and reasonable runtime required careful scope definition.",
    github: "https://github.com/aroh3006/Password-Auditing-Tool",
    demo: null,
    category: "Security",
  },
  {
    id: "port-scanner",
    name: "PORT SCANNER",
    tagline: "Fast, configurable network reconnaissance tool",
    shortDescription:
      "A desktop-based port scanner with quick scan, full scan, service detection and report generation.",
    problem:
      "Understanding an organization's exposed attack surface starts with mapping open ports and running services. It is a foundational step in any authorized security assessment that most tooling makes inaccessible to beginners.",
    approach:
      "Built a Python desktop application wrapping Nmap with a clean Tkinter interface, offering Quick Scan and Full Scan modes, service version detection and structured report export. This makes network reconnaissance accessible without sacrificing accuracy.",
    technologies: ["Python", "Tkinter", "Nmap"],
    features: [
      "Quick Scan and Full Scan modes",
      "Service version detection via Nmap integration",
      "Clean desktop interface via Tkinter",
      "Structured report generation for documentation",
    ],
    challenges:
      "Abstracting Nmap's output parsing into a reliable, readable data model required handling edge cases across different OS environments and Nmap versions.",
    github: "https://github.com/aroh3006/Port-Scanner",
    demo: null,
    category: "Security",
  },
  {
    id: "sudopay",
    name: "SUDOPAY (AI DEFENSE LAB)",
    tagline: "Adversarial payment fraud lab with red team and blue team loops",
    shortDescription:
      "A payment fraud detection system built by a team of 5 for the Mastercard Innovation Challenge 2026. I built the backend.",
    problem:
      "Payment fraud keeps changing as attackers adopt GenAI. A detector tested only on fixed data misses new attack patterns. The challenge asked teams to identify these attacks and generate them at scale. It also asked them to defend against them.",
    approach:
      "The lab runs synthetic fraud agents against a fake payment environment. An ensemble detector scores every event using a machine learning model, a graph signal and a rules score. A feedback loop finds the attacks that slipped through and mutates them. It then retrains the detector. I built the backend in Python with FastAPI. The frontend uses React and TypeScript.",
    technologies: ["Python", "FastAPI", "XGBoost", "scikit-learn", "React", "TypeScript"],
    features: [
      "Seven synthetic fraud agent families such as card testing and mule networks",
      "Ensemble detector with a 0 to 100 risk score and an ALLOW, REVIEW or BLOCK decision",
      "Feedback loop that mutates missed attacks and retrains the detector",
      "Co-evolution layer where attack strategies and the defender both adapt",
      "All data is synthetic with no real card or personal details",
    ],
    challenges:
      "Features had to be computed causally so that an event never looks at later events. The repo has a regression test for this. In one run an evasive variant dropped recall from 0.958 to 0.656. Retraining brought it back to 0.912.",
    github: "https://github.com/aroh3006/sudoWin",
    demo: "https://sudopay-wtik.onrender.com",
    category: "Security",
  },
  {
    id: "lockin",
    name: "LOCKIN",
    tagline: "Placement season preparation tracker dashboard",
    shortDescription:
      "A self-contained dashboard for tracking DSA practice, cybersecurity studies, TryHackMe rooms, core CS revision and job application pipelines.",
    problem:
      "Preparing for placement season across multiple domains (DSA, Security, Core CS, Applications) makes it difficult to maintain visibility over what was actually accomplished versus what is overdue for revision.",
    approach:
      "Engineered a zero-dependency, single-file web dashboard using Vanilla JavaScript and LocalStorage. Structured prep into daily focus rotations, pattern-tagged DSA spaced repetition, TryHackMe room logs, core CS revision, placement interview pipelines and weekly rolling review reflections.",
    technologies: ["Vanilla JS", "HTML5", "CSS3", "LocalStorage", "GitHub Pages"],
    features: [
      "Daily focus planner with DSA spaced-revisit notifications (Day 3/10/30)",
      "Pattern-tagged DSA problem tracker with full solve history",
      "TryHackMe room tracker and cybersecurity topic rotation staleness indicators",
      "Core CS revision tracking (DBMS, OOP, OS, Networks)",
      "Company placement pipeline tracking with stage status and event alerts",
      "Rolling 7-day progress analytics and study activity heatmaps",
    ],
    challenges:
      "Building a feature-complete, multi-tab dashboard with persistent state and spaced-revisit algorithms entirely in Vanilla JS without external frameworks required modular code architecture and zero-dependency state management.",
    github: "https://github.com/aroh3006/lockin",
    demo: "https://aroh3006.github.io/lockin/",
    category: "Web Development",
  },
];


export const certifications = [
  {
    id: "ceh",
    name: "Certified Ethical Hacker",
    issuer: "EC-Council",
    abbreviation: "CEH",
    year: "2026",
    credentialId: "", // ← Add your CEH credential ID if available
    image: "/certificates/ceh.pdf",
    description:
      "Industry-recognized certification validating skills in ethical hacking, penetration testing and cybersecurity defense methodologies across 20 domains.",
  },
  {
    id: "google-cyber",
    name: "Google Cybersecurity Professional Certificate",
    issuer: "Google / Coursera",
    abbreviation: "GCC",
    year: "2026",
    credentialId: "", // ← Add your Google credential ID if available
    image: "/certificates/google-cybersecurity.pdf",
    description:
      "Comprehensive program covering foundations of cybersecurity, network security, Linux, SQL, Python for automation and security information and event management (SIEM).",
  },
  {
    id: "ibm-soc",
    name: "Security Operations Center in Practice",
    issuer: "IBM SkillsBuild",
    abbreviation: "SOC",
    year: "2025",
    credentialId: "",
    image: "/certificates/security-operations-center.pdf",
    description: "Foundational knowledge and practical skills for working in a Security Operations Center.",
  },
  {
    id: "ibm-cloud",
    name: "Cloud Computing Fundamentals",
    issuer: "IBM SkillsBuild",
    abbreviation: "CCF",
    year: "2026",
    credentialId: "",
    image: "/certificates/cloud-computing-fundamentals.pdf",
    description: "Core concepts of cloud computing, deployment models and architecture.",
  },

  {
    id: "uiuc-ods",
    name: "Ordered Data Structures",
    issuer: "University of Illinois Urbana-Champaign",
    abbreviation: "ODS",
    year: "2024",
    credentialId: "",
    image: "/certificates/ordered-data-structures.pdf",
    description: "Advanced data structures, algorithmic analysis and implementation.",
  },
  {
    id: "umich-lpt",
    name: "Leading People and Teams",
    issuer: "University of Michigan",
    abbreviation: "LPT",
    year: "2024",
    credentialId: "",
    image: "/certificates/leading-people-and-teams.pdf",
    description: "Essential skills for leading diverse teams and effective communication.",
  },
  {
    id: "mastercard-forage",
    name: "Forage Cybersecurity Job Simulation",
    issuer: "Mastercard",
    abbreviation: "MC",
    year: "2026",
    credentialId: "",
    image: "/certificates/mastercard-forage.pdf",
    description: "Practical simulation of cybersecurity tasks and real-world scenarios.",
  },
];

export const leadership = [
  {
    role: "Member",
    organization: "Placement Committee, MIT Bengaluru",
    period: "2024 – 2025",
    description:
      "Active member of the Placement Committee at MIT Bengaluru, facilitating recruitment processes, coordinating with companies and ensuring a smooth placement experience for students.",
  },
  {
    role: "President",
    organization: "Pop Culture Club (OtakuSpot)",
    period: "2024 – 2025",
    description:
      "Led the Pop Culture Club at MIT Bengaluru by organizing events, managing the team and growing the community across campus.",
  },
  {
    role: "Vice Captain",
    organization: "Aries, General Championship",
    period: "2023 – 2024",
    description:
      "Served as Vice Captain of Aries in the General Championship. Secured 1st position in the General Championship by contributing to team strategy, coordination and competitive performance.",
  },
  {
    role: "Founding Team",
    organization: "Google Developer Student Clubs (GDSC)",
    period: "2023",
    description:
      "Part of the founding team that established the GDSC chapter at MIT Bengaluru by building the community infrastructure, organizing the first events and setting the culture from the ground up.",
  },
  {
    role: "Marketing Team",
    organization: "Falak",
    period: "2023 – 2024",
    description:
      "Drove visibility and engagement for Falak, the cultural fest of MIT Bengaluru, through strategic outreach, event promotion and content. This expanded the organization's reach.",
  },
  {
    role: "Captain",
    organization: "Dr. Virendra Swarup Education Centre",
    period: "2021 – 2022",
    description:
      "Captain of the house basketball team, leading strategy, team development and competitive performance at the institutional level.",
  },
];

export const skills = {
  Programming: ["Python", "Java", "C", "SQL", "HTML/CSS", "JavaScript", "TypeScript"],
  Cybersecurity: [
    "VAPT",
    "OWASP Top 10",
    "API Security",
    "IDOR Testing",
    "Endpoint Security",
    "Cryptography",
    "Network Reconnaissance",
    "SSRF",
    "Authentication (OAuth/JWT)",
    "Secure Code Review",
    "Bug Bounty",
  ],
  Tools: ["Burp Suite", "Wireshark", "Docker", "Git", "Nmap", "Linux", "Windows", "FastAPI", "OpenCV", "React"],
};

export const education = [
  {
    institution: "Manipal Institute of Technology",
    degree: "B.Tech in Computer Science (Cyber Security)",
    location: "Bengaluru, Karnataka",
    period: "2023–2027",
  },
  {
    institution: "Dr. Virendra Swarup Education Centre",
    degree: "ICSE, PCM with Computer Science",
    location: "Kanpur, Uttar Pradesh",
    period: "2010–2022",
  }
];
