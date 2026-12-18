export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  type: string;
  category: string;
  isFeatured?: boolean;
  image?: string;
  githubUrl?: string;
  liveUrl?: string;
  tags: string[];
  summary: string;
  bullets: string[];
  architectureBreakdown?: {
    highlights: string[];
    stack: string[];
    metrics: string[];
  };
}

export interface SkillEntry {
  name: string;
  label: string;
  description?: string;
}

export interface SkillGroup {
  category: string;
  skills: SkillEntry[];
}

export interface JourneyEntry {
  year: string;
  title: string;
  institution?: string;
  score?: string;
  scoreLabel?: string;
  tag?: string;
  summary: string;
  facts: string[];
}

export interface CertificateEntry {
  id: string;
  title: string;
  issuer: string;
  category: string;
  description: string;
  covers: string[];
  accentLabel: string;
  image?: string;
  date?: string;
  credentialId?: string;
  signatoryName?: string;
  signatoryTitle?: string;
  verifyUrl?: string;
}

export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  type: string;
  dates: string;
  bullets: string[];
  tech: string[];
}

export const portfolioData = {
  personal: {
    firstName: "VIJAY",
    lastName: "PURANDARE",
    fullName: "Vijay Purandare",
    location: "Bangalore, Karnataka, India - 560068",
    locationShort: "BENGALURU, INDIA",
    phone: "+91 9019778187",
    pitch:
      "Aspiring AI Engineer and Computer Science undergraduate building scalable full-stack, cloud-native, and on-device AI systems with React, Node.js, Python, Docker, and AWS.",
    statusBadge: "OPEN TO INTERNSHIPS +",
    metaHeadline: "AI & FULL-STACK / CIT BENGALURU",
    typewriterRoles: [
      "ASPIRING AI ENGINEER",
      "FULL-STACK DEVELOPER",
      "CLOUD & DEVOPS LEARNER",
      "PROBLEM SOLVER (100+ DSA)",
      "ON-DEVICE AI BUILDER",
      "CS UNDERGRADUATE",
    ],
    photo: {
      src: "/assets/vijay-portrait.jpg",
      alt: "Portrait of Vijay Purandare",
    },
    philosophy: '"Building secure, scalable & intelligent software — end to end."',
  },

  urls: {
    github: "https://github.com/vijju9019",
    linkedin: "https://www.linkedin.com/in/vijay-purandare-0283672b1/",
    email: "purandarevijay123@gmail.com",
  },

  editorialPillars: [
    {
      title: "CONTAINERIZED & FULL-STACK",
      descriptions: [
        "Browser IDEs with resource-capped Docker containers",
        "REST & Socket.IO APIs with Node.js, Express & FastAPI",
        "MongoDB, MySQL & SQLite (WAL) data architectures",
      ],
    },
    {
      title: "ON-DEVICE & APPLIED AI",
      descriptions: [
        "Private inference using ONNX Runtime & DirectML",
        "OCR, RAG & local Qwen2.5-Coder via Ollama",
        "TensorFlow, Scikit-learn, NLP & Deep Learning",
      ],
    },
    {
      title: "CLOUD & SECURITY MINDED",
      descriptions: [
        "Storage Guardian against Zip-Slip & path traversal",
        "Cloud Computing internship experience at GTTC",
        "Cyber Security internship at Agile I Tech Company",
      ],
    },
  ],

  projects: [
    {
      id: "cloudbase-ide",
      image: "/assets/projects/cloudbase-ide.jpg",
      number: "01",
      title: "CloudBase IDE",
      tagline: "Container-Isolated Browser IDE with Offline Qwen2.5-Coder & Storage Guardian",
      type: "Cloud IDE & Security Architecture",
      category: "Full-Stack",
      isFeatured: true,
      githubUrl: "https://github.com/vijju9019/CloudBase-IDE",
      tags: ["React", "TypeScript", "Monaco", "xterm.js", "Node.js", "Docker", "SQLite", "Ollama"],
      summary:
        "VS Code-style browser IDE running resource-capped Docker containers for Python, Node.js, Java, C++, Go, and React. Built with Storage Guardian to block path traversal, symlink escapes, and Zip-Slip attacks, xterm.js terminal over WebSockets, offline Qwen2.5-Coder via Ollama with Monaco diff review, and SQLite (WAL mode) persistence.",
      bullets: [
        "Isolated Multi-Language Execution: Resource-capped Docker containers supporting Python, Node.js, Java, C++, Go, and React.",
        "Storage Guardian Security: Defends workspaces against path traversal, symlink escapes, and Zip-Slip vulnerabilities.",
        "Local AI & Live Terminal: Integrated xterm.js over WebSockets, offline Qwen2.5-Coder via Ollama with Monaco diff review, and live web-app preview.",
      ],
      architectureBreakdown: {
        highlights: [
          "Storage Guardian security layer",
          "xterm.js WebSocket terminal",
          "Offline Qwen2.5-Coder + Monaco diff",
        ],
        stack: [
          "React + TypeScript + Monaco",
          "Node.js + REST + Socket.IO",
          "Docker + SQLite (WAL) + Ollama",
        ],
        metrics: [
          "6 Languages Supported",
          "Container-Isolated",
          "Live Web Preview",
        ],
      },
    },
    {
      id: "ominiai",
      image: "/assets/projects/ominiai.jpg",
      number: "02",
      title: "OminiAI Web Scraper",
      tagline: "AI-Powered Browser Extension for Structured Data Extraction",
      type: "Browser Extension & Data Tooling",
      category: "AI / Web",
      githubUrl: "https://github.com/vijju9019/omini-ai-webscraper",
      tags: ["React", "TypeScript", "Chrome APIs", "Manifest V3"],
      summary:
        "Chrome Manifest V3 extension that detects repeating page structures to extract titles, prices, dates, and images. Handles pagination and infinite scroll with interactive data preview and CSV, XLSX, and JSON export.",
      bullets: [
        "Pattern Detection: Automatically identifies repeating page structures across unstructured web pages.",
        "Pagination & Infinite Scroll: Handles dynamic loading with clean in-browser data preview.",
        "Multi-Format Export: Exports structured datasets directly to CSV, XLSX, and JSON.",
      ],
    },
    {
      id: "gworkspace",
      image: "/assets/projects/gworkspace.jpg",
      number: "03",
      title: "GWorkspace & Cloud OS",
      tagline: "Multi-Tenant Cloud Workspace with Draggable Desktop UI & Sandboxed Partitions",
      type: "Desktop / Cloud OS Platform",
      category: "Full-Stack",
      githubUrl: "https://github.com/vijju9019/GWorkspace",
      tags: ["React 19", "TypeScript", "Vite", "Electron", "Node.js", "Supabase"],
      summary:
        "Multi-tenant cloud workspace featuring a desktop-like UI with draggable windows, file management, and persistent state. Secured with Electron webview partitions, context isolation, and sandboxing, plus state serialization and real-time sync for resume-anywhere workspace restoration.",
      bullets: [
        "Desktop-Class Workspace: Draggable windows, file management, and coordinated multi-window operations.",
        "Sandboxed Isolation: Electron webview partitions, context isolation, and multi-tenant sandboxing.",
        "Resume-Anywhere Sync: State serialization and real-time cloud persistence backed by Supabase.",
      ],
    },
    {
      id: "minddesk-ai",
      image: "/assets/projects/minddesk-ai.svg",
      number: "04",
      title: "MindDesk AI (Dragon)",
      tagline: "On-Device AI Desktop Assistant with Multilingual Voice, OCR & RAG",
      type: "On-Device AI & Desktop Automation",
      category: "AI / ML",
      githubUrl: "https://github.com/vijju9019/dragon-desk-ai",
      tags: ["React", "TypeScript", "Electron", "ONNX", "DirectML"],
      summary:
        "Privacy-first on-device AI desktop assistant featuring multilingual voice interaction, screen understanding, and developer error diagnosis. Integrates OCR, RAG, and local AI workflows for code suggestions and automated presentation generation powered by ONNX and DirectML.",
      bullets: [
        "Private Local Inference: Runs fully on-device using ONNX Runtime and DirectML hardware acceleration.",
        "Multimodal Assistance: Connects multilingual voice input, screen understanding, OCR, and RAG.",
        "Developer Workflows: Error diagnosis, code suggestions, and automated presentation generation.",
      ],
    },
  ] as ProjectItem[],

  education: {
    institution: "Cambridge Institute of Technology",
    degree: "Bachelor of Engineering in Computer Science",
    period: "September 2025 – May 2028",
    cgpa: "7.1 / 10.0",
    location: "Bangalore, Karnataka, India",
  },

  skillGroups: [
    {
      category: "LANGUAGES",
      skills: [
        { name: "Java", label: "Java", description: "Core OOP & DSA problem solving." },
        { name: "Python", label: "Python", description: "AI/ML, security scripting & backend APIs." },
        { name: "C++", label: "C++", description: "Data structures, algorithms & competitive coding." },
        { name: "JavaScript", label: "JS", description: "Full-stack web apps & browser extensions." },
        { name: "SQL", label: "SQL", description: "Relational schema design & query optimization." },
      ],
    },
    {
      category: "FRONTEND",
      skills: [
        { name: "React.js", label: "React", description: "Primary UI library across CloudBase IDE & GWorkspace." },
        { name: "AngularJS", label: "Angular", description: "Structured client-side web development." },
        { name: "HTML", label: "HTML", description: "Semantic accessible web markup." },
        { name: "CSS", label: "CSS", description: "Responsive modern layouts and styling." },
      ],
    },
    {
      category: "BACKEND",
      skills: [
        { name: "Node.js", label: "Node", description: "Backend APIs, WebSockets & Electron apps." },
        { name: "Express.js", label: "Express", description: "REST API routing and middleware." },
        { name: "FastAPI", label: "FastAPI", description: "High-performance Python API services." },
        { name: "REST APIs", label: "REST", description: "Auth, authorization & full-stack integration." },
      ],
    },
    {
      category: "DATABASES",
      skills: [
        { name: "MongoDB", label: "Mongo", description: "Document database for modern web applications." },
        { name: "MySQL", label: "MySQL", description: "Relational modeling and query optimization." },
      ],
    },
    {
      category: "CLOUD & DEVOPS",
      skills: [
        { name: "AWS", label: "AWS", description: "AWS Cloud Practitioner certified." },
        { name: "Docker", label: "Docker", description: "Resource-capped isolated containers in CloudBase IDE." },
        { name: "Git", label: "Git", description: "Version control across all repositories." },
        { name: "GitHub", label: "GitHub", description: "Collaboration and open-source project hosting." },
        { name: "Linux", label: "Linux", description: "Networking, troubleshooting & cloud environments." },
        { name: "CI/CD", label: "CI/CD", description: "Automated build and deployment workflows." },
        { name: "n8n", label: "n8n", description: "Workflow automation pipelines." },
      ],
    },
    {
      category: "AI / ML",
      skills: [
        { name: "TensorFlow", label: "TF", description: "Deep learning and neural network modeling." },
        { name: "Scikit-learn", label: "Sklearn", description: "Classical ML training & model evaluation." },
        { name: "Pandas", label: "Pandas", description: "Data preprocessing & exploratory analysis." },
        { name: "NumPy", label: "NumPy", description: "Numerical computation for ML workflows." },
        { name: "NLP", label: "NLP", description: "Natural language processing pipelines." },
        { name: "Deep Learning", label: "DL", description: "Model architectures and evaluation metrics." },
      ],
    },
  ] as SkillGroup[],

  statTiles: [
    { value: 100, suffix: "+", label: "DSA PROBLEMS SOLVED", isDecimal: false },
    { value: 7.1, suffix: "", label: "CGPA, CIT BENGALURU", isDecimal: true },
    { value: 4, suffix: "", label: "FEATURED PROJECTS", isDecimal: false },
    { value: 4, suffix: "", label: "INTERNSHIPS & ROLES", isDecimal: false },
  ],

  journey: [
    {
      year: "2022",
      title: "Diploma in Engineering",
      institution: "S.G.E.S Polytechnic, Tarihal",
      score: "84%",
      scoreLabel: "Final Percentage",
      tag: "MAY 2022",
      summary:
        "Completed Diploma in Engineering at S.G.E.S Polytechnic, Tarihal in May 2022 with 84%.",
      facts: [
        "Institution: S.G.E.S Polytechnic, Tarihal.",
        "Completed May 2022 with 84%.",
        "Built strong fundamentals in computing and engineering.",
      ],
    },
    {
      year: "2024",
      title: "ProtoVision Ignite Finalist",
      institution: "ProtoVision Ignite 2024",
      tag: "TOP 10 FINALIST",
      summary:
        "Selected as a Top 10 Finalist at ProtoVision Ignite 2024, plus participant in Snapdragon AI Lab.",
      facts: [
        "Top 10 Finalist – ProtoVision Ignite 2024.",
        "Participant – Snapdragon AI Lab.",
        "Solved 100+ DSA problems on LeetCode, GFG, HackerRank & CodeChef.",
      ],
    },
    {
      year: "2025",
      title: "Amazon Hackathon 6.0",
      institution: "Amazon Hackathon 6.0 2025",
      tag: "TOP TEAM",
      summary:
        "Recognized as a Top Team at Amazon Hackathon 6.0 2025 for building practical engineering solutions.",
      facts: [
        "Top Team – Amazon Hackathon 6.0 2025.",
        "Strong collaboration, rapid prototyping & architecture design.",
        "Followed by starting B.E. in CS at CIT Bengaluru.",
      ],
    },
    {
      year: "SEP 2025",
      title: "B.E. Computer Science Begins",
      institution: "Cambridge Institute of Technology",
      score: "7.1 / 10.0",
      scoreLabel: "Current CGPA",
      tag: "BENGALURU, INDIA",
      summary:
        "Started Bachelor of Engineering in Computer Science at Cambridge Institute of Technology, Bengaluru (Sep 2025 – May 2028).",
      facts: [
        "Degree: Bachelor of Engineering in Computer Science.",
        "Current CGPA: 7.1 / 10.0.",
        "Building full-stack, cloud-isolated & on-device AI systems.",
      ],
    },
    {
      year: "2028",
      title: "Graduation Expected",
      institution: "Cambridge Institute of Technology",
      tag: "EXPECTED MAY 2028",
      summary:
        "Completing Bachelor of Engineering in Computer Science in May 2028 while advancing in AI Engineering and Full-Stack Development.",
      facts: [
        "Expected graduation: May 2028.",
        "3 internships: Samsung Innovation Campus, Agile I Tech, GTTC.",
        "AWS Cloud Practitioner & IBM/Cisco/Infosys certified.",
      ],
    },
  ] as JourneyEntry[],

  experience: [
    {
      id: "samsung-aiml",
      role: "AI/ML Intern",
      company: "Samsung Innovation Campus",
      type: "INTERNSHIP",
      dates: "6 MONTHS",
      bullets: [
        "Gained practical experience in machine learning concepts, including data preprocessing, model development, and evaluation.",
        "Worked with AI/ML tools and techniques to understand model training, performance analysis, and real-world applications.",
        "Explored dataset preparation techniques and compared model performance using appropriate machine learning metrics.",
      ],
      tech: ["Python", "Scikit-learn", "TensorFlow", "ML Evaluation"],
    },
    {
      id: "agile-cyber",
      role: "Cyber Security Intern",
      company: "Agile I Tech Company",
      type: "INTERNSHIP",
      dates: "6 MONTHS",
      bullets: [
        "Explored cybersecurity concepts through vulnerability assessment, network traffic analysis, and security threat identification.",
        "Used Python scripting and controlled testing environments to understand security testing workflows and system vulnerabilities.",
        "Prepared technical findings and reports documenting identified issues, observations, and possible mitigation approaches.",
      ],
      tech: ["Python", "Linux", "Networking", "Security Testing"],
    },
    {
      id: "gttc-cloud",
      role: "Cloud Computing Intern",
      company: "GTTC",
      type: "INTERNSHIP",
      dates: "4 MONTHS",
      bullets: [
        "Studied cloud service models, deployment approaches, resource allocation, and fundamental cloud security practices.",
        "Practiced deploying and managing virtual machines, storage buckets, and network configurations across simulated cloud environments.",
        "Prepared technical documentation covering cloud architecture, deployment processes, and business continuity strategies.",
      ],
      tech: ["AWS", "Cloud Architecture", "IAM", "Virtual Machines"],
    },
    {
      id: "yugayatra-software",
      role: "Software Intern",
      company: "YugaYatra",
      type: "INTERNSHIP",
      dates: "CURRENT",
      bullets: [
        "Currently working as a Software Intern at YugaYatra, contributing to software development, engineering workflows, and practical product delivery.",
        "Listed as current role on LinkedIn alongside ongoing B.E. Computer Science studies at Cambridge Institute of Technology.",
      ],
      tech: ["Software Dev", "Full-Stack", "Engineering"],
    },
  ] as ExperienceEntry[],

  certificates: [
    {
      id: "almabetter-agentic-ai",
      title: "Agentic AI Engineering: Skills for the Next Era of Jobs",
      issuer: "AlmaBetter · NSDC",
      category: "CERTIFICATE",
      accentLabel: "CERT 01 / 05",
      image: "/assets/certificates/almabetter-agentic-ai.jpg",
      date: "17/11/2026",
      credentialId: "ABAI-2611-0044",
      signatoryName: "Alok Anand",
      signatoryTitle: "Director, AlmaBetter",
      description:
        "Awarded upon completion of a 2-hour immersive workshop featuring practical, hands-on AI activities conducted by AlmaBetter in association with NSDC (National Skill Development Corporation).",
      covers: ["Agentic AI", "AlmaBetter", "NSDC", "Hands-On Workshop"],
    },
    {
      id: "cisco-data-science-python",
      title: "Data Science Essentials with Python",
      issuer: "Cisco Networking Academy",
      category: "CERTIFICATION",
      accentLabel: "CERT 02 / 05",
      image: "/assets/certificates/cisco-data-science-python.jpg",
      date: "04 Nov 2025",
      signatoryName: "Lynn Bloomer",
      signatoryTitle: "Director, Cisco Networking Academy",
      description:
        "Awarded to Vijay Purandare for successfully completing Data Science Essentials with Python offered by Networking Academy through the Cisco Networking Academy program.",
      covers: ["Data Science", "Python", "Cisco Networking Academy"],
    },
    {
      id: "aws-ml-ai-real",
      title: "Fundamentals of Machine Learning and Artificial Intelligence",
      issuer: "AWS Training & Certification",
      category: "CERTIFICATION",
      accentLabel: "CERT 03 / 05",
      image: "/assets/certificates/aws-ml-ai.jpg",
      date: "December 01, 2025",
      signatoryName: "Michelle Vaz",
      signatoryTitle: "Director, AWS Training & Certification",
      description:
        "Completion Certificate awarded to Vijay Purandare by AWS Training & Certification for completing Fundamentals of Machine Learning and Artificial Intelligence.",
      covers: ["Machine Learning", "Artificial Intelligence", "AWS"],
    },
    {
      id: "infosys-ai",
      title: "Artificial Intelligence",
      issuer: "Infosys Springboard",
      category: "CERTIFICATION",
      accentLabel: "CERT 04 / 05",
      date: "November 23, 2026",
      signatoryName: "Satheesha B. Nanjappa",
      signatoryTitle: "SVP & Head, Education, Training & Assessment, Infosys",
      verifyUrl: "https://verify.onwingspan.com",
      description:
        "Course Completion Certificate awarded to Vijaykumar Purandare by Infosys Springboard for successfully completing Artificial Intelligence on November 23, 2026.",
      covers: ["Artificial Intelligence", "Infosys Springboard", "Verified"],
    },
    {
      id: "infosys-se-agile",
      title: "Software Engineering and Agile software development",
      issuer: "Infosys Springboard",
      category: "CERTIFICATION",
      accentLabel: "CERT 05 / 05",
      date: "November 23, 2026",
      signatoryName: "Satheesha B. Nanjappa",
      signatoryTitle: "SVP & Head, Education, Training & Assessment, Infosys",
      verifyUrl: "https://verify.onwingspan.com",
      description:
        "Course Completion Certificate awarded to Vijaykumar Purandare by Infosys Springboard for successfully completing Software Engineering and Agile software development on November 23, 2026.",
      covers: ["Software Engineering", "Agile", "Infosys Springboard"],
    },
  ] as CertificateEntry[],

  contact: {
    email: "purandarevijay123@gmail.com",
    phone: "+91 9019778187",
    formspreeId: "",
    resumeUrl: "/resume.html",
    socials: [
      {
        label: "Email",
        value: "purandarevijay123@gmail.com",
        href: "https://mail.google.com/mail/?view=cm&fs=1&to=purandarevijay123%40gmail.com",
        external: true,
      },
      {
        label: "LinkedIn",
        value: "linkedin.com/in/vijay-purandare-0283672b1",
        href: "https://www.linkedin.com/in/vijay-purandare-0283672b1/",
        external: true,
      },
      {
        label: "GitHub",
        value: "github.com/vijju9019",
        href: "https://github.com/vijju9019",
        external: true,
      },
    ],
  },

  closing: {
    name: "Vijay Purandare",
    headline: "Secure by design. Intelligent by choice.",
    subline: "Aspiring AI Engineer · Cambridge Institute of Technology",
  },
};
