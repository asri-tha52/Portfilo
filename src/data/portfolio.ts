export interface Project {
  id: string;
  title: string;
  duration: string;
  description: string;
  tags: string[];
  contributions: string[];
  architectureHighlights: string[];
  githubUrl: string;
  liveDemoUrl: string;
  featured: boolean;
  colorScheme: {
    accent: string;
    gradient: string;
    glow: string;
  };
}

export interface SkillCategory {
  title: string;
  id: string;
  description: string;
  skills: {
    name: string;
    level: string;
    highlight?: boolean;
  }[];
}

export interface ExperienceItem {
  company: string;
  position: string;
  duration: string;
  location: string;
  type: string;
  responsibilities: string[];
  technologies: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  duration: string;
  location: string;
  grade: string;
  gradeType: string;
  highlights: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  verificationUrl?: string;
  badge: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Asritha Moyya",
    initials: "AM",
    title: "AI & Backend Software Engineer",
    specializations: ["Python", "FastAPI", "Generative AI", "RAG Pipelines", "LLMs"],
    headline: "Engineering Intelligence. Building What's Next.",
    subheadline: "AI & Backend Software Engineer",
    location: "Rajam, Andhra Pradesh, India",
    email: "asrithamoyya1@gmail.com",
    phone: "9581512564",
    photoUrl: "/asritha-moyya.jpg",
    resumeUrl: "/Asritha_Moyya_Resume.pdf",
    resumeFilename: "Asritha_Moyya_Resume.pdf",
    availability: "Available for internships & full-time roles",
    summary:
      "I am a Computer Science undergraduate with a strong foundation in Python problem-solving, backend engineering, and Generative AI. I enjoy building production-ready FastAPI backends, REST APIs, and intelligent applications powered by Retrieval-Augmented Generation and Large Language Models. My focus is on transforming complex technical ideas into practical, scalable digital solutions.",
    aboutStory:
      "I am a Computer Science undergraduate at GMR Institute of Technology with a CGPA of 9.07. My technical interests center around Python backend development, Generative AI, and intelligent application development. I work with technologies such as FastAPI, PostgreSQL, Redis, Docker, and modern AI frameworks to develop practical software solutions. I am particularly interested in building RAG pipelines, integrating LLMs, and designing reliable backend systems. I believe in continuous learning, problem-solving, and building technology that creates real-world value.",
  },

  socials: {
    github: "https://github.com/asri-tha52",
    linkedin: "https://www.linkedin.com/in/asritha-moyya-004b62323/",
    leetcode: "https://leetcode.com/u/asritha_16/",
    codechef: "https://www.codechef.com/users/cs23341a05g6",
    email: "mailto:asrithamoyya1@gmail.com",
    phone: "tel:9581512564",
  },

  metrics: [
    { label: "Academic CGPA", value: "9.07", detail: "GMR Institute of Technology" },
    { label: "Core Competency", value: "Python & FastAPI", detail: "High-throughput Async APIs" },
    { label: "AI Architecture", value: "RAG & LLM Pipelines", detail: "Semantic Search & Vector DBs" },
    { label: "Code Craft", value: "500+ Solved", detail: "LeetCode & CodeChef Competitive" },
  ],

  aboutBentoCards: [
    {
      title: "9.07 CGPA",
      subtitle: "Academic Rigor & Consistency",
      description: "Consistent academic performance in Computer Science and Engineering at GMRIT, pairing solid theoretical foundations with practical engineering.",
      iconName: "GraduationCap",
      gradient: "from-blue-500/20 to-cyan-500/10",
      accent: "#3b82f6",
    },
    {
      title: "Python & Backend Engineering",
      subtitle: "FastAPI, REST APIs & Async I/O",
      description: "Designing structured asynchronous backend services, API contracts, database schemas, and background job queues with low latency and clean architectures.",
      iconName: "Server",
      gradient: "from-purple-500/20 to-blue-500/10",
      accent: "#8b5cf6",
    },
    {
      title: "Generative AI & RAG",
      subtitle: "Context-Aware Intelligence",
      description: "Architecting end-to-end Retrieval-Augmented Generation workflows, embeddings vector spaces, semantic retrieval pipelines, and MCP-driven agents.",
      iconName: "Cpu",
      gradient: "from-cyan-500/20 to-teal-500/10",
      accent: "#06b6d4",
    },
    {
      title: "Production-Oriented Development",
      subtitle: "Docker, Redis, BullMQ & PostgreSQL",
      description: "Committed to production standards: rate-limited background processing, distributed caching, schema migrations, and containerized deployment workflows.",
      iconName: "ShieldCheck",
      gradient: "from-emerald-500/20 to-blue-500/10",
      accent: "#10b981",
    },
  ],

  skillsCategories: [
    {
      id: "languages",
      title: "Programming Languages",
      description: "Foundational and modern languages for algorithmic problem solving and system development.",
      skills: [
        { name: "Python", level: "Primary Core", highlight: true },
        { name: "SQL", level: "Advanced", highlight: true },
        { name: "TypeScript", level: "Proficient", highlight: true },
        { name: "JavaScript", level: "Proficient" },
      ],
    },
    {
      id: "ai-genai",
      title: "AI / ML / Generative AI",
      description: "Intelligent systems, modern LLM orchestration, and vector search technologies.",
      skills: [
        { name: "Generative AI", level: "Core Focus", highlight: true },
        { name: "RAG Pipelines", level: "Core Focus", highlight: true },
        { name: "Large Language Models", level: "Deep Integration", highlight: true },
        { name: "Vector Databases", level: "Applied", highlight: true },
        { name: "Embeddings", level: "Applied" },
        { name: "Semantic Retrieval", level: "Applied", highlight: true },
        { name: "Vector Search", level: "Applied" },
        { name: "LLM Integration", level: "Applied", highlight: true },
        { name: "MCP (Model Context Protocol)", level: "Applied", highlight: true },
        { name: "Machine Learning", level: "Foundational" },
        { name: "TensorFlow", level: "Framework" },
        { name: "Keras", level: "Framework" },
        { name: "OpenCV", level: "Computer Vision" },
        { name: "CNNs", level: "Deep Learning" },
      ],
    },
    {
      id: "backend",
      title: "Backend Development",
      description: "High-performance API design, asynchronous processing, and server-side engineering.",
      skills: [
        { name: "FastAPI", level: "Primary Framework", highlight: true },
        { name: "REST APIs", level: "Production Standard", highlight: true },
        { name: "Asynchronous I/O", level: "Core Architecture", highlight: true },
        { name: "Django", level: "Framework" },
        { name: "Node.js", level: "Runtime" },
        { name: "Express.js", level: "Backend Framework" },
        { name: "Google OAuth", level: "Authentication" },
      ],
    },
    {
      id: "databases-tools",
      title: "Databases & Developer Tools",
      description: "Reliable data persistence, caching layers, job queues, and DevOps tooling.",
      skills: [
        { name: "PostgreSQL", level: "Relational DB", highlight: true },
        { name: "Redis", level: "In-memory & Caching", highlight: true },
        { name: "BullMQ", level: "Distributed Queues", highlight: true },
        { name: "Docker", level: "Containerization", highlight: true },
        { name: "Elasticsearch", level: "Full-text Search" },
        { name: "MySQL", level: "Relational DB" },
        { name: "Git", level: "Version Control" },
        { name: "GitHub", level: "Collaboration" },
      ],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: "ai-cv-search-engine",
      title: "AI-Driven CV Search Engine",
      duration: "July 2026 – Present",
      description:
        "An AI-powered CV search and candidate evaluation platform designed to identify relevant candidates from parsed CV documents using Retrieval-Augmented Generation and MCP concepts.",
      tags: ["RAG", "MCP", "Angular", "TypeScript", "PostgreSQL"],
      contributions: [
        "Engineered AI-powered CV search and candidate evaluation workflows.",
        "Applied RAG concepts to surface relevant candidates from parsed CVs.",
        "Designed PostgreSQL-backed data flows.",
        "Implemented role-based workflows for Admin, Recruiter, Reviewer, and Auditor users.",
        "Supported digital CV management and candidate review processes.",
      ],
      architectureHighlights: [
        "Hybrid semantic retrieval matching candidates against rich job descriptions",
        "MCP tool-augmented querying for contextual agent evaluations",
        "Granular 4-tier Role-Based Access Control (Admin, Recruiter, Reviewer, Auditor)",
        "PostgreSQL persistence with normalized candidate schemas and audit trails",
      ],
      liveDemoUrl: "https://vercel.com/asri-52/ai-driven-cv-engine",
      githubUrl: "https://github.com/asri-tha52",
      featured: true,
      colorScheme: {
        accent: "#3b82f6",
        gradient: "from-blue-600/30 via-indigo-600/20 to-purple-600/10",
        glow: "rgba(59, 130, 246, 0.4)",
      },
    },
    {
      id: "reachinbox-email-scheduler",
      title: "ReachInbox Email Scheduler",
      duration: "September 2026",
      description:
        "A production-deployed bulk email scheduling application designed to handle background jobs, distributed rate limiting, and scalable email processing.",
      tags: ["Node.js", "Express.js", "TypeScript", "PostgreSQL", "Redis", "BullMQ", "Elasticsearch", "Docker"],
      contributions: [
        "Developed CSV-based email uploads.",
        "Implemented persistent BullMQ background jobs.",
        "Designed configurable delays and worker concurrency.",
        "Supported multiple email senders.",
        "Implemented Redis-based distributed rate limiting.",
        "Added automatic job rescheduling.",
        "Integrated Elasticsearch search.",
        "Implemented Google OAuth and Slack alerts.",
        "Added Bull Board monitoring.",
        "Developed unit and integration tests.",
      ],
      architectureHighlights: [
        "Redis-backed token-bucket distributed rate limiting preventing provider throttling",
        "Persistent BullMQ job queues supporting exponential backoff retries",
        "Elasticsearch index for instant full-text log search across thousands of dispatches",
        "Bull Board real-time queue observability dashboard with Slack error webhooks",
      ],
      liveDemoUrl: "https://vercel.com/asri-52/reachinbox-email-scheduler",
      githubUrl: "https://github.com/asri-tha52",
      featured: true,
      colorScheme: {
        accent: "#8b5cf6",
        gradient: "from-purple-600/30 via-pink-600/20 to-blue-600/10",
        glow: "rgba(139, 92, 246, 0.4)",
      },
    },
    {
      id: "ayursathi-ai",
      title: "AyurSathi AI – Health Routine Assistant",
      duration: "April 2026",
      description:
        "An AI-assisted responsive application designed for personalized routine management, generating context-aware routine and diet suggestions based on user inputs.",
      tags: ["React", "AI/ML", "Tailwind CSS"],
      contributions: [
        "Developed a responsive application.",
        "Integrated AI/ML-based recommendation logic.",
        "Implemented personalized routine suggestions.",
        "Generated context-aware diet recommendations from user inputs.",
      ],
      architectureHighlights: [
        "Dynamic context parsing for individual wellness lifestyle patterns",
        "Heuristic + ML suggestion engine recommending holistic wellness plans",
        "Fluid responsive interface styled with custom Tailwind themes",
        "Persistent client-side state with offline-first support",
      ],
      liveDemoUrl: "https://github.com/asri-tha52",
      githubUrl: "https://github.com/asri-tha52",
      featured: true,
      colorScheme: {
        accent: "#06b6d4",
        gradient: "from-cyan-600/30 via-teal-600/20 to-emerald-600/10",
        glow: "rgba(6, 182, 212, 0.4)",
      },
    },
  ] as Project[],

  experiences: [
    {
      company: "Swamika",
      position: "Software Intern",
      duration: "July 2026 – Present",
      location: "Visakhapatnam, Andhra Pradesh",
      type: "Internship",
      responsibilities: [
        "Building the frontend of an AI-powered CV parsing and recruitment platform using Angular and TypeScript.",
        "Developing role-based workflows consuming backend APIs with high reliability.",
        "Translating Figma prototypes into reusable Angular Material components and design systems.",
        "Developing professional dashboards with intuitive analytics for hiring teams.",
      ],
      technologies: ["Angular", "TypeScript", "Angular Material", "REST APIs", "Figma"],
    },
    {
      company: "Data Valley India Pvt. Ltd.",
      position: "Full Stack Development Intern",
      duration: "June 2025 – July 2025",
      location: "Vizag, Andhra Pradesh",
      type: "Internship",
      responsibilities: [
        "Developed full-stack features using Python and Django within an Agile engineering team.",
        "Built RESTful APIs seamlessly integrated with responsive frontend interfaces.",
        "Worked with Git branching, pull requests, automated checks, and peer code reviews.",
      ],
      technologies: ["Python", "Django", "REST APIs", "Git", "Agile/Scrum"],
    },
  ] as ExperienceItem[],

  education: [
    {
      institution: "GMR Institute of Technology",
      degree: "B.Tech in Computer Science and Engineering",
      duration: "2023 – 2027",
      location: "Rajam, Andhra Pradesh",
      grade: "9.07",
      gradeType: "CGPA",
      highlights: [
        "Maintained high academic excellence with a 9.07 CGPA across rigorous coursework.",
        "Specialized in core Computer Science fundamentals: Data Structures, Algorithms, OS, DBMS.",
        "Active technical leader in college clubs and competitive programming platforms.",
      ],
    },
    {
      institution: "Sri Chaitanya Junior College",
      degree: "Intermediate – MPC (Maths, Physics, Chemistry)",
      duration: "2021 – 2023",
      location: "Rajam, Andhra Pradesh",
      grade: "96.8%",
      gradeType: "Percentage",
      highlights: [
        "Achieved 96.8% with deep proficiency in Mathematics, analytical problem solving, and Physics.",
        "Built strong mathematical foundation that powers current machine learning and deep learning pursuits.",
      ],
    },
  ] as EducationItem[],

  certifications: [
    {
      title: "Neural Networks and Deep Learning",
      issuer: "Coursera (DeepLearning.AI)",
      date: "December 2024",
      badge: "Deep Learning Specialization",
      verificationUrl: "https://www.coursera.org",
    },
    {
      title: "The Joy of Computing using Python",
      issuer: "NPTEL (IIT)",
      date: "April 2025",
      badge: "Elite Certification",
      verificationUrl: "https://nptel.ac.in",
    },
  ] as CertificationItem[],

  leadership: {
    title: "Technical Lead",
    organization: "Math Club, GMRIT",
    duration: "September 2023 – Present",
    description:
      "Led problem-solving sessions and technical workshops, encouraging collaborative learning and strengthening problem-solving skills across the student community.",
    achievements: [
      "Mentored peers in discrete mathematics, logic formulation, and algorithmic techniques.",
      "Conducted collaborative hack sessions and interactive problem-solving competitions.",
      "Championed peer-to-peer technical knowledge sharing.",
    ],
  },
};
