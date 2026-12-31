import { sparkCertificateDataUri } from "../assets/sparkCertificate";

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  techStack: string[];
  features: string[];
  githubUrl: string;
  liveUrl: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  achievements: string[];
}

export interface SkillGroup {
  category: string;
  skills: { name: string; level: number }[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  verificationUrl?: string;
  image?: string;
}

export interface Hackathon {
  id: string;
  title: string;
  location: string;
  result: string;
  prize?: string;
  description: string;
  image?: string;
  videoUrl?: string;
  githubUrl?: string;
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  concurrentWork: string;
  campusActivities: string;
  hackathons: Hackathon[];
}

export const portfolioData = {
  personalInfo: {
    name: "Guruprasad G",
    headline: "Web Developer | AEM, HTML, CSS & JavaScript",
    title: "Web Developer Trainee",
    company: "Indegene Limited",
    email: "gajula.guruprasad07@gmail.com",
    phone: "+91 8951657957",
    github: "https://github.com/GuruPrasad403",
    linkedin: "https://www.linkedin.com/in/guruprasad-g-react/", // profile domain
    resumeUrl: "/reume/Guruprasad_G.pdf",
    location: "Ballari, Karnataka",
    bio: "Web Developer Trainee at Indegene Limited. My current work is Adobe Experience Manager (AEM), HTML, CSS and JavaScript — building and updating responsive healthcare web pages and HCP portals by configuring and reusing existing AEM components. I debug front-end issues with AI agents and by verifying console errors in browser DevTools. React and the MERN stack are from my college and personal projects, not my current work. Appointed as AI Champion at Indegene, engaging 10+ employees and recommending practical AI tools (GitHub Copilot, ROVO, agentic AI tools) to integrate AI into day-to-day workflows.",
    yearsOfExperience: 1,
    leadership: "AI Champion & SME Lead",
  },
  
  skills: [
    {
      category: "Current Work — AEM & Frontend",
      skills: [
        { name: "Adobe Experience Manager (AEM) — existing components", level: 88 },
        { name: "HTML5 & CSS3", level: 95 },
        { name: "JavaScript (ES6+)", level: 90 },
        { name: "Responsive Web Design", level: 95 },
        { name: "Page Assembly & Content Updates", level: 90 },
      ]
    },
    {
      category: "Debugging & AI Tools",
      skills: [
        { name: "Debugging with AI Agents", level: 90 },
        { name: "Console Error Verification (DevTools)", level: 90 },
        { name: "Agentic AI & Generative AI Tools", level: 85 },
        { name: "GitHub Copilot & ROVO", level: 95 },
        { name: "UI Debugging & Code Quality", level: 90 },
      ]
    },
    {
      category: "College / Personal Projects",
      skills: [
        { name: "React.js (college/personal projects)", level: 85 },
        { name: "Node.js & Express.js (projects)", level: 80 },
        { name: "REST APIs & JWT (projects)", level: 85 },
        { name: "MongoDB (projects)", level: 80 },
        { name: "Python (basics only)", level: 50 },
      ]
    }
  ] as SkillGroup[],

  experience: [
    {
      id: "exp1",
      company: "Indegene Limited",
      role: "Web Developer Trainee",
      period: "Sep 2025 – Present",
      achievements: [
        "Moved from Web Developer Apprentice/Trainee (Sep 2025 – Sep 2026) to a full-time Web Developer Trainee role at Indegene in Sep 2026.",
        "Build and update responsive web pages, splash pages and HCP portals using AEM, HTML5, CSS3 and JavaScript — configuring and reusing existing AEM components rather than building new ones.",
        "Assemble pages and update content on Adobe Experience Manager (AEM) using existing components, following CMS workflows and implementation standards.",
        "Appointed as AI Champion alongside regular project responsibilities, engaging with groups of 10+ employees to understand workflows and identify AI use cases.",
        "Recommend relevant AI tools (GitHub Copilot, ROVO, agentic AI tools) and workflow improvements to help employees perform tasks more efficiently.",
        "Debug front-end rendering and responsive issues using AI agents, verifying console errors and network checks in browser DevTools, and coordinate cross-departmental enablement."
      ]
    },
    {
      id: "exp2",
      company: "Digitide Solutions Limited",
      role: "Customer Care Executive-Operations",
      period: "Jun 2024 – Sep 2025",
      achievements: [
        "Resolved 100+ customer queries per day while maintaining a 95% customer satisfaction rating.",
        "Promoted to Subject Matter Expert (SME) within 8 months based on outstanding performance and deep product knowledge.",
        "Mentored four training batches involving 80+ trainees and supported a 100% first-attempt certification pass rate."
      ]
    },
    {
      id: "exp4",
      company: "trendypaper.com",
      role: "Backend Operation",
      period: "Jun 2023 – Mar 2025",
      achievements: [
        "Worked part-time on backend operations at trendypaper.com."
      ]
    },
    {
      id: "exp3",
      company: "Aptpath",
      role: "AI-Powered Health Assistant Intern",
      period: "Nov 2024",
      achievements: [
        "Built CareBot as an internship/college project using Generative AI for intelligent medical query processing and context-aware responses (Python basics)."
      ]
    }
  ] as Experience[],

  projects: [
    {
      id: "banner-tool",
      title: "Banner Validator & Screenshot Tool",
      description: "A web tool that validates banner dimensions and sections, then auto-captures screenshots while scrolling the ISI content.",
      longDescription: "The Banner Validator & Screenshot Tool checks banner creatives across standard sizes (300×250, 320×480, 728×90, 300×600 and custom), verifies dimensions and sections, plays slide animations first with the ISI pinned, and automatically captures slide frames and scrolling ISI screenshots at 2x scale. Built for fast, repeatable banner QA.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      techStack: [
    "AEM", "HTML5", "CSS3", "JavaScript", "Responsive Design",
    "AI Agents", "GitHub Copilot", "ROVO", "Agentic AI", "Generative AI",
    "React (college projects)", "Node.js (projects)", "MongoDB (projects)", "REST APIs (projects)"
  ],
      features: [
        "Validates banner dimensions and sections across standard and custom sizes",
        "Auto-captures slide frames (one per slide) above ISI scroll frames",
        "Slides play fully first with the ISI pinned, then freeze on slide 1 for ISI capture",
        "Screenshots captured at 2x scale for crisp QA review"
      ],
      githubUrl: "https://github.com/GuruPrasad403/banner-tool",
      liveUrl: "https://banner-tool-cs7k.onrender.com"
    },
    {
      id: "second-brain",
      title: "Second Brain – AI PWA",
      description: "College/personal project: a progressive web application for saving, organizing, and semantically searching documents.",
      longDescription: "Second Brain is a college/personal project built with the MERN stack for organizing personal knowledge and notes. Features tag-based categorization, REST APIs, authentication workflows, and semantic search.",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB"],
      features: [
        "Semantic document search",
        "Tag-based categorization and quick filtering",
        "Secure user authentication with RESTful APIs",
        "Offline-first PWA architecture"
      ],
      githubUrl: "https://github.com/GuruPrasad403/brainly",
      liveUrl: "https://brainly-puce.vercel.app/"
    },
    {
      id: "expense-tracker",
      title: "WealthFlow Expense Tracker",
      description: "College/personal project: a finance application with CRUD operations, budget calculations, and interactive data visualization.",
      longDescription: "WealthFlow is a responsive finance application featuring MongoDB persistence, JWT authentication, and mobile-first layouts using CSS3 and Flexbox. Helps users calculate budgets and track expenses visually.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT Auth", "CSS3 Flexbox"],
      features: [
        "CRUD operations for income and expense logs",
        "JWT-authenticated user sessions",
        "Interactive budget calculation graphs",
        "Mobile-first responsive design"
      ],
      githubUrl: "https://github.com/GuruPrasad403/tracker-ui",
      liveUrl: "https://tracker-ui-woad.vercel.app/"
    },
    {
      id: "carebot",
      title: "CareBot – AI Medical Assistant",
      description: "An AI-powered chatbot for medical query processing, context-aware responses, and resource recommendations.",
      longDescription: "CareBot is a college/internship project that processes health queries using Generative AI, delivering context-aware medical information and smart resource recommendations.",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80",
      techStack: ["Python (basics)", "Generative AI"],
      features: [
        "Context-aware medical query processing",
        "Generative AI response generation",
                "Intelligent health resource recommendations"
      ],
      githubUrl: "https://github.com/GuruPrasad403/chat-bot",
      liveUrl: "#"
    }
  ] as Project[],

  aemProjects: [
    {
      id: "aem-tagrisso-hcp",
      title: "Tagrisso HCP",
      domain: "tagrissohcp.com",
      url: "https://tagrissohcp.com",
      description: "AEM HCP portal for oncology healthcare professionals — existing-component configuration and page work."
    },
    {
      id: "aem-tagrisso",
      title: "Tagrisso",
      domain: "tagrisso.com",
      url: "https://tagrisso.com",
      description: "AEM brand site for the Tagrisso oncology brand — page builds using existing components."
    },
    {
      id: "aem-her2know",
      title: "HER2 Know",
      domain: "her2know.com",
      url: "https://her2know.com",
      description: "AEM site on HER2-positive cancer awareness — existing-component and content-page work."
    },
    {
      id: "aem-pioneers-breast",
      title: "Pioneers in Breast Cancer",
      domain: "pionnersinbrestcancer.com",
      url: "https://pionnersinbrestcancer.com",
      description: "AEM site on breast cancer education — page work with existing components."
    },
    {
      id: "aem-pioneers-lung",
      title: "Pioneers in Lung Cancer",
      domain: "pionnersinlungcancer.com",
      url: "https://pionnersinlungcancer.com",
      description: "AEM site on lung cancer education — page work with existing components."
    },
    {
      id: "aem-splash",
      title: "Other Splash Pages",
      domain: "",
      url: "",
      description: "Additional AEM splash and campaign landing pages built for oncology brand campaigns."
    }
  ],

  techStack: [
    "AEM", "HTML5", "CSS3", "JavaScript", "Responsive Design",
    "AI Agents", "GitHub Copilot", "ROVO", "Agentic AI", "Generative AI",
    "React (college projects)", "Node.js (projects)", "MongoDB (projects)", "REST APIs (projects)"
  ],

  certifications: [
    {
      id: "cert1",
      title: "Full Stack Developer Certification",
      issuer: "100xDevs",
      date: "2024"
    },
    {
      id: "cert3",
      title: "SPARK — Ignite Excellence (InTheGene Award)",
      issuer: "Indegene Limited",
      date: "29 Sep 2026",
      image: sparkCertificateDataUri
    }
  ] as Certification[],

  education: {
    institution: "Shree Medha College, Sri Krishnadevaraya University",
    degree: "Bachelor of Computer Applications (BCA)",
    period: "2022 – 2025",
    concurrentWork: "During BCA, joined as a full-time Customer Care Executive-Operations at Digitide Solutions Limited, balancing full-time professional industry responsibilities alongside full-time degree coursework.",
    campusActivities: "Actively organized and participated in college events, coordinating seamlessly with classmates, faculty, and guest speakers.",
    hackathons: [
      {
        id: "hack1",
        title: "HACKB24 Inter-College Hackathon",
        location: "BITM College, Ballari",
        result: "2nd Runner Up (3rd Place)",
        prize: "₹10,000 Cash Prize",
        description: "Engineered a high-performance frontend architecture under strict hackathon deadlines, winning 2nd Runner Up against competitive teams.",
        githubUrl: "https://github.com/GuruPrasad403/SYC/tree/final/frontend"
      },
      {
        id: "hack2",
        title: "0 to 100 Online Global Hackathon",
        location: "Virtual / Remote",
        result: "Participant & Platform Builder",
        description: "Developed a full-fledged web platform prototype. Successfully showcased project architecture via video demonstration.",
        videoUrl: "https://drive.google.com/file/d/1apOVKJo9psfQpZHeILxfTpNUOUb3WeZ4/view?usp=sharing"
      },
      {
        id: "hack3",
        title: "BGSCET National Level Hackathon",
        location: "BGS College of Engineering and Technology, Bengaluru",
        result: "National Level Participant & Vidyaloop Builder",
        description: "Engineered 'Vidyaloop' at BGSCET National Hackathon—an interactive educational platform enabling teachers to upload video lectures paired with automated transcripts.",
        githubUrl: "https://github.com/pittiprince/Vidyaloop_hack"
      }
    ]
  } as Education
};
