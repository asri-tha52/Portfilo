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
  statusBadge?: string;
  inProgress?: boolean;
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

export interface LeadershipItem {
  title: string;
  organization: string;
  duration: string;
  description: string;
  achievements: string[];
}

/**
 * ==============================================================================
 * ASRITHA MOYYA — CENTRALIZED PORTFOLIO CONFIGURATION
 * ==============================================================================
 * Edit this single file to update personal information, bio, social URLs,
 * skills, projects, internships, education, certifications, or leadership roles.
 * Replace `public/asritha-moyya.jpg` or `public/Asritha_Moyya_Resume.pdf` to
 * update the portrait or resume PDF without changing any component code.
 */
const env = import.meta.env;
const contactEmail = env.VITE_CONTACT_EMAIL || "asrithamoyya1@gmail.com";

export const PORTFOLIO_DATA = {
  contactConfig: {
    endpoint: env.VITE_CONTACT_ENDPOINT || "",
    siteUrl: env.VITE_SITE_URL || "",
  },

  personal: {
    name: "Asritha Moyya",
    initials: "AM",
    title: "AI & Backend Software Engineer",
    specializations: ["Python", "FastAPI", "Node.js", "Generative AI", "RAG Pipelines", "LLMs"],
    headline: "Engineering Intelligence. Building What's Next.",
    subheadline: "AI & Backend Software Engineer",
    location: "Rajam, Andhra Pradesh, India",
    email: contactEmail,
    phone: "9581512564",
    photoUrl: "/asritha-moyya.jpg",
    resumeUrl: "/Asritha_Moyya_Resume.pdf",
    resumeFilename: "Asritha_Moyya_Resume.pdf",
    availability: "Available for internships & full-time roles",
    summary:
      "Computer Science undergraduate (CGPA 9.07) with strong Python problem-solving, building production-ready FastAPI and Node.js backends and REST APIs. Experienced in end-to-end Retrieval-Augmented Generation (RAG) and LLM pipelines, from semantic retrieval to deployed database-backed systems.",
    aboutStory:
      "I am a Computer Science undergraduate at GMR Institute of Technology with a CGPA of 9.07. My technical interests center around Python backend development, Generative AI, and intelligent application development. I work with technologies such as FastAPI, Node.js, PostgreSQL, Redis, Docker, and modern AI frameworks to develop practical software solutions. I am particularly interested in building RAG pipelines, integrating LLMs, and designing reliable backend systems. I believe in continuous learning, problem-solving, and building technology that creates real-world value.",
  },

  socials: {
    github: env.VITE_GITHUB_URL || "https://github.com/asri-tha52",
    linkedin: env.VITE_LINKEDIN_URL || "https://www.linkedin.com/in/asritha-moyya-004b62323/",
    leetcode: env.VITE_LEETCODE_URL || "https://leetcode.com/u/asritha_16/",
    codechef: env.VITE_CODECHEF_URL || "https://www.codechef.com/users/cs23341a05g6",
    email: `mailto:${contactEmail}`,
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
      subtitle: "FastAPI, Node.js & Async I/O",
      description: "Designing structured asynchronous backend services, REST API contracts, database schemas, and background job queues with low latency and clean architectures.",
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
        { name: "Machine Learning", level: "Applied" },
        { name: "TensorFlow / Keras", level: "Deep Learning", highlight: true },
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
        { name: "Node.js", level: "Runtime", highlight: true },
        { name: "Express.js", level: "Backend Framework", highlight: true },
        { name: "REST APIs", level: "Production Standard", highlight: true },
        { name: "Asynchronous I/O", level: "Core Architecture", highlight: true },
        { name: "Django", level: "Framework" },
        { name: "Google OAuth", level: "Authentication" },
      ],
    },
    {
      id: "frontend",
      title: "Frontend & UI Systems",
      description: "Modern, responsive frontend libraries, component systems, and UI architecture.",
      skills: [
        { name: "React", level: "Core Library", highlight: true },
        { name: "Angular", level: "Framework", highlight: true },
        { name: "Angular Material", level: "Component Library" },
        { name: "HTML5 / CSS3", level: "Semantic Markup" },
        { name: "Tailwind CSS", level: "Styling", highlight: true },
        { name: "SCSS", level: "Pre-processor" },
      ],
    },
    {
      id: "databases-tools",
      title: "Databases, DevOps & Tools",
      description: "Reliable data persistence, caching layers, job queues, and cloud deployment tooling.",
      skills: [
        { name: "PostgreSQL", level: "Relational DB", highlight: true },
        { name: "Redis", level: "In-memory & Caching", highlight: true },
        { name: "BullMQ", level: "Distributed Queues", highlight: true },
        { name: "Docker", level: "Containerization", highlight: true },
        { name: "Elasticsearch", level: "Full-text Search" },
        { name: "MySQL", level: "Relational DB" },
        { name: "Git / GitHub", level: "Version Control", highlight: true },
        { name: "Vercel / Railway", level: "Deployment" },
        { name: "Figma", level: "UI/UX Design" },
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
      tags: ["RAG", "MCP", "Angular", "TypeScript", "PostgreSQL", "SCSS"],
      contributions: [
        "Engineered AI-powered CV search and candidate evaluation workflows.",
        "Applied RAG concepts to surface relevant candidates from parsed CVs.",
        "Designed PostgreSQL-backed data flows and normalized schema models.",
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
      statusBadge: "PRODUCTION LIVE",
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
      tags: ["React", "TypeScript", "Node.js", "Express.js", "PostgreSQL", "Redis", "BullMQ", "Elasticsearch", "Docker"],
      contributions: [
        "Developed CSV-based bulk email uploads with stream validation.",
        "Implemented persistent BullMQ background jobs with worker concurrency.",
        "Designed configurable delays, retry policies, and multiple email senders.",
        "Implemented Redis-based distributed token-bucket rate limiting.",
        "Added automatic job rescheduling on provider rate limits.",
        "Integrated Elasticsearch for instant audit and dispatch log search.",
        "Implemented Google OAuth and Slack incident alerts.",
        "Integrated Bull Board real-time monitoring and comprehensive unit/integration tests.",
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
      statusBadge: "PRODUCTION DEPLOYED",
      colorScheme: {
        accent: "#8b5cf6",
        gradient: "from-purple-600/30 via-pink-600/20 to-blue-600/10",
        glow: "rgba(139, 92, 246, 0.4)",
      },
    },
    {
      id: "live-location-tracker-pro",
      title: "Live Location Tracker Pro",
      duration: "2026 • Active Development",
      description:
        "A real-time geospatial location tracking platform streaming continuous GPS coordinates with bidirectional WebSockets, interactive Leaflet mapping, and low-latency client-server synchronization.",
      tags: ["Node.js", "Express.js", "Socket.io", "Leaflet", "Geolocation API", "WebSocket"],
      contributions: [
        "Engineered real-time bidirectional communication pipeline using Socket.io and WebSockets.",
        "Integrated HTML5 Geolocation API with continuous watchPosition tracking and coordinate filtering.",
        "Rendered dynamic map interfaces with Leaflet, custom device markers, and continuous route polylines.",
        "Architected multi-client room broadcasting supporting concurrent multi-device tracking sessions.",
        "Implemented graceful reconnection, network jitter handling, and client disconnect cleanups.",
      ],
      architectureHighlights: [
        "Sub-second WebSocket coordinate broadcast with Socket.io rooms",
        "Interactive tile rendering via Leaflet with smoothed marker animations",
        "Client-side coordinate smoothing and accuracy radius circle rendering",
        "Zero-database low-latency in-memory device state management",
      ],
      liveDemoUrl: "https://github.com/asri-tha52",
      githubUrl: "https://github.com/asri-tha52",
      featured: true,
      statusBadge: "IN PROGRESS • GITHUB AVAILABLE",
      inProgress: true,
      colorScheme: {
        accent: "#f59e0b",
        gradient: "from-amber-600/30 via-orange-600/20 to-rose-600/10",
        glow: "rgba(245, 158, 11, 0.4)",
      },
    },
    {
      id: "medical-plant-detection",
      title: "Medical Plant Detection using Deep Learning",
      duration: "2025",
      description:
        "A CNN-based deep learning computer vision model to detect and classify plant diseases from leaf images, applying image preprocessing and data augmentation to maximize classification accuracy.",
      tags: ["Python", "TensorFlow/Keras", "CNN", "OpenCV", "Deep Learning"],
      contributions: [
        "Developed a Convolutional Neural Network (CNN) model to detect and classify plant diseases from leaf image datasets.",
        "Applied OpenCV image preprocessing, normalization, and data augmentation to enhance model robustness.",
        "Evaluated classification performance using precision, recall, and confusion matrix diagnostics.",
        "Architected clean Python inference pipelines for rapid leaf disease classification.",
      ],
      architectureHighlights: [
        "Multi-layer Convolutional Neural Network with dropout regularization",
        "Augmentation pipeline: random rotations, zooms, horizontal flips, and contrast normalization",
        "OpenCV image preprocessing pipeline for background noise reduction",
      ],
      liveDemoUrl: "https://github.com/asri-tha52",
      githubUrl: "https://github.com/asri-tha52",
      featured: true,
      statusBadge: "COMPLETED MODEL",
      colorScheme: {
        accent: "#10b981",
        gradient: "from-emerald-600/30 via-teal-600/20 to-blue-600/10",
        glow: "rgba(16, 185, 129, 0.4)",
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
        "Developed a responsive frontend application with personalized user interaction flows.",
        "Integrated AI/ML-based recommendation logic for routine and dietary planning.",
        "Implemented personalized health routine suggestions based on lifestyle inputs.",
        "Generated context-aware diet recommendations tuned to individual user preferences.",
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
      statusBadge: "APPLIED AI",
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
        "Developing an AI-powered CV parsing and recruitment platform using Angular and TypeScript, implementing responsive, role-based workflows for Admin, Recruiter, Reviewer, and Auditor users.",
        "Built reusable Angular components and dashboards with responsive layouts, theme support, and client-side form validation using Angular Material and SCSS.",
        "Translated Figma UI/UX prototypes into production-ready Angular components, ensuring responsive behavior, design consistency, and technical feasibility of user interfaces.",
      ],
      technologies: ["Angular", "TypeScript", "Angular Material", "SCSS", "REST APIs", "Figma"],
    },
    {
      company: "Data Valley India Pvt. Ltd.",
      position: "Full Stack Development Intern",
      duration: "June 2025 – July 2025",
      location: "Vizag, Andhra Pradesh",
      type: "Internship",
      responsibilities: [
        "Developed full-stack web applications using Python, Django, JavaScript, HTML, and CSS within an Agile team, implementing user-facing features and backend services.",
        "Designed and maintained RESTful APIs and integrated them with responsive frontend interfaces, ensuring reliable communication between client-side and server-side components.",
        "Collaborated using Git branching, pull requests, and peer code reviews while following software development practices and coding standards.",
      ],
      technologies: ["Python", "Django", "JavaScript", "HTML", "CSS", "REST APIs", "Git", "Agile/Scrum"],
    },
  ] as ExperienceItem[],

  education: [
    {
      institution: "GMR Institution of Technology",
      degree: "Bachelor of Technology in Computer Science and Engineering",
      duration: "2023 – 2027",
      location: "Rajam, AP",
      grade: "9.07",
      gradeType: "CGPA",
      highlights: [
        "Consistent academic excellence with a 9.07 CGPA across rigorous computer science coursework.",
        "Specialized in core Computer Science fundamentals: Data Structures, Algorithms, OS, DBMS.",
        "Active technical lead in college clubs and competitive programming platforms.",
      ],
    },
    {
      institution: "Sri Chaitanya Jr College",
      degree: "Intermediate – MPC (Maths, Physics, Chemistry)",
      duration: "2021 – 2023",
      location: "Rajam, AP",
      grade: "96.8%",
      gradeType: "Percentage",
      highlights: [
        "Achieved 96.8% with deep proficiency in Mathematics, analytical problem solving, and Physics.",
        "Built strong mathematical foundation that powers current machine learning and deep learning pursuits.",
      ],
    },
    {
      institution: "Z.P.H. School",
      degree: "Secondary School Certificate (SSC)",
      duration: "2020 – 2021",
      location: "Dolapeta, AP",
      grade: "82%",
      gradeType: "Percentage",
      highlights: [
        "Completed foundational secondary education with strong analytical and scientific distinction.",
      ],
    },
  ] as EducationItem[],

  certifications: [
    {
      title: "Flipkart – Runway Season 5",
      issuer: "Flipkart",
      date: "March 2025",
      badge: "National Engineering Initiative",
      verificationUrl: "https://www.flipkartcareers.com",
    },
    {
      title: "The Joy of Computing using Python",
      issuer: "NPTEL (IIT)",
      date: "April 2025",
      badge: "Elite Certification",
      verificationUrl: "https://nptel.ac.in",
    },
    {
      title: "Neural Networks and Deep Learning",
      issuer: "Coursera (DeepLearning.AI)",
      date: "December 2024",
      badge: "Deep Learning Specialization",
      verificationUrl: "https://www.coursera.org",
    },
  ] as CertificationItem[],

  leaderships: [
    {
      title: "Technical Lead",
      organization: "Math Club, GMRIT",
      duration: "Sep 2023 – June 2027",
      description:
        "Led technical activities, problem-solving sessions, competitions, and workshops, presenting technical concepts to club members.",
      achievements: [
        "Led technical activities and problem-solving workshops strengthening discrete math and algorithmic thinking.",
        "Organized collaborative hack sessions and competitive coding rounds.",
        "Mentored junior students in core data structures and programming logic.",
      ],
    },
    {
      title: "Designer",
      organization: "EDC Club, GMRIT",
      duration: "June 2024 – June 2027",
      description:
        "Designed visual content and promotional materials for entrepreneurship development club events, coordinating with event leads to align messaging.",
      achievements: [
        "Created brand visual assets, flyers, and digital media for entrepreneurship seminars.",
        "Collaborated with cross-functional event leads to deliver cohesive visual communications.",
        "Spearheaded creative campaign design driving student participation across campus events.",
      ],
    },
  ] as LeadershipItem[],
};
