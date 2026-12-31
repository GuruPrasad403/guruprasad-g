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
    headline: "Frontend Developer | React, JavaScript, HTML/CSS, Responsive UI, Adobe Experience Manager (AEM)",
    title: "Web Developer Trainee",
    company: "Indegene Limited",
    email: "gajula.guruprasad07@gmail.com",
    phone: "+91 89516 57957",
    noticePeriod: "30 days",
    github: "https://github.com/GuruPrasad403",
    linkedin: "https://www.linkedin.com/in/guruprasad-g-react/", // profile domain
    resumeUrl: "/reume/Guruprasad_G.pdf",
    location: "Ballari, Karnataka",
    bio: "Frontend developer with 1.3+ years of work experience building responsive, user-friendly interfaces in HTML, CSS and JavaScript. Currently building and maintaining healthcare web pages and healthcare professional (HCP) portals in Adobe Experience Manager (AEM) at Indegene Limited, coordinating with leads, managers and content stakeholders. Built React applications and MERN-stack projects, including WealthFlow, a responsive expense tracker with REST APIs and a MongoDB backend. Troubleshoots front-end issues with browser DevTools and AI agents, and confirms each fix on the live page before release.",
    yearsOfExperience: 1.3,
    leadership: "AI Champion (appointed role)",
  },
  
skills: [
    {
      category: "Frontend",
      skills: [
        { name: "React", level: 88 },
        { name: "JavaScript (ES6+)", level: 92 },
        { name: "HTML5", level: 95 },
        { name: "CSS3", level: 95 },
        { name: "Responsive Web Design", level: 95 },
        { name: "User-Friendly Interfaces", level: 92 },
        { name: "Progressive Web Apps (PWA)", level: 85 },
      ]
    },
    {
      category: "Backend and APIs",
      skills: [
        { name: "MERN Stack (MongoDB, Express.js, Node.js)", level: 85 },
        { name: "MongoDB", level: 82 },
        { name: "Express.js", level: 82 },
        { name: "Node.js", level: 82 },
        { name: "REST APIs", level: 88 },
        { name: "Python", level: 75 },
      ]
    },
    {
      category: "CMS",
      skills: [
        { name: "Adobe Experience Manager (AEM)", level: 90 },
        { name: "Component Configuration and Reuse", level: 90 },
        { name: "Page Assembly", level: 92 },
        { name: "Content Updates", level: 92 },
      ]
    },
    {
      category: "Debugging and Quality",
      skills: [
        { name: "Troubleshooting", level: 92 },
        { name: "Browser DevTools (Console and Network)", level: 92 },
        { name: "Console-Error Checks", level: 92 },
        { name: "Cross-Device Responsive Checks", level: 95 },
      ]
    },
    {
      category: "AI Tools",
      skills: [
        { name: "AI Agents", level: 92 },
        { name: "GitHub Copilot", level: 92 },
        { name: "ROVO", level: 90 },
        { name: "Generative AI", level: 88 },
      ]
    }
  ] as SkillGroup[],

  experience: [
    {
      id: "exp1",
      company: "Indegene Limited",
      role: "Web Developer Trainee",
      period: "Sep 2026 – Present",
      achievements: [
        "Build and maintain responsive web pages, splash pages and healthcare professional (HCP) portals in HTML, CSS and JavaScript, turning design requirements into clean, user-friendly interfaces.",
        "Assemble AEM pages by configuring and reusing components across pages, and update content so pages stay consistent for content teams.",
        "Build JavaScript-based interactive features, including navigation and in-page anchor and scroll behaviour.",
        "Troubleshoot front-end bugs with AI agents to narrow down causes faster, then check console errors and network requests in browser DevTools and confirm each fix on the live page before delivery.",
        "Test rendering and responsive behaviour across screen sizes, including sticky headers and scroll experiences. Re-check full pages after every fix, with close attention to detail across headers, sections and footers.",
        "Coordinate with leads, managers and content stakeholders, sharing status, priorities and fix options in plain language.",
        "Provide backup support for the lead and manager, adapting when priorities change.",
        "AI Champion (appointed role): engage 10+ employees on practical AI adoption, recommending GitHub Copilot and ROVO to improve developer productivity."
      ]
    },
    {
      id: "exp2",
      company: "Digitide Solutions Limited",
      role: "Customer Care Executive, promoted to Subject Matter Expert",
      period: "Jun 2024 – Sep 2025",
      achievements: [
        "Resolved 100+ customer queries per day with 95% customer satisfaction.",
        "Promoted to Subject Matter Expert within 8 months for consistent quality and dependable issue resolution.",
        "Mentored 80+ trainees across 4 training batches, supporting first-attempt certification."
      ]
    }
  ] as Experience[],

  projects: [
    {
      id: "expense-tracker",
      title: "WealthFlow Expense Tracker",
      description: "A personal-finance application with a responsive React interface and a dashboard-style layout for tracking expenses.",
      longDescription: "Built a personal-finance application with a responsive React interface and a dashboard-style layout for tracking expenses, with MERN-stack backend services and REST APIs.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      techStack: ["React", "Node.js", "Express.js", "MongoDB", "MERN Stack", "REST APIs"],
      features: [
        "Responsive React interface with a dashboard-style layout for tracking expenses",
        "MERN-stack backend services for the expense tracker",
        "REST APIs connecting the interface with the MongoDB backend",
        "User-friendly layouts across phone and desktop screen sizes"
      ],
      githubUrl: "https://github.com/GuruPrasad403/tracker-ui",
      liveUrl: "https://tracker-ui-woad.vercel.app/"
    },
    {
      id: "second-brain",
      title: "Second Brain AI PWA",
      description: "An installable, mobile-first PWA for capturing and organising knowledge, responsive across phone and desktop.",
      longDescription: "Built an installable, mobile-first Progressive Web App (PWA) for capturing and organising knowledge, responsive across phone and desktop, with JavaScript-driven interactions.",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
      techStack: ["Progressive Web App (PWA)", "JavaScript", "HTML5", "CSS3"],
      features: [
        "Installable, mobile-first PWA experience",
        "Knowledge capture and organising flows",
        "JavaScript-driven interactions across the interface",
        "Responsive layouts for phone and desktop"
      ],
      githubUrl: "https://github.com/GuruPrasad403/brainly",
      liveUrl: "https://brainly-puce.vercel.app/"
    },
    {
      id: "carebot",
      title: "CareBot",
      description: "A conversational assistant built with Python and Generative AI tools.",
      longDescription: "Built a conversational assistant using Python and Generative AI tools, with structured prompts, response handling and error handling for a clear user experience.",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80",
      techStack: ["Python", "Generative AI"],
      features: [
        "Conversational assistant experience",
        "Structured prompts guiding each response",
        "Response handling for clear, helpful answers",
        "Error handling supporting a smooth user experience"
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
      description: "AEM HCP portal for oncology healthcare professionals — AEM component configuration and page delivery."
    },
    {
      id: "aem-tagrisso",
      title: "Tagrisso",
      domain: "tagrisso.com",
      url: "https://tagrisso.com",
      description: "AEM brand site for the Tagrisso oncology brand — page delivery with AEM component configuration and reuse."
    },
    {
      id: "aem-her2know",
      title: "HER2 Know",
      domain: "her2know.com",
      url: "https://her2know.com",
      description: "AEM site on HER2-positive cancer awareness — AEM component configuration and content-page delivery."
    },
    {
      id: "aem-pioneers-breast",
      title: "Pioneers in Breast Cancer",
      domain: "pionnersinbrestcancer.com",
      url: "https://pionnersinbrestcancer.com",
      description: "AEM site on breast cancer education — page delivery with AEM component configuration and reuse."
    },
    {
      id: "aem-pioneers-lung",
      title: "Pioneers in Lung Cancer",
      domain: "pionnersinlungcancer.com",
      url: "https://pionnersinlungcancer.com",
      description: "AEM site on lung cancer education — page delivery with AEM component configuration and reuse."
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
    "React", "JavaScript (ES6+)", "HTML5", "CSS3", "Responsive Web Design",
    "Progressive Web Apps (PWA)", "Adobe Experience Manager (AEM)",
    "MERN Stack", "MongoDB", "Express.js", "Node.js", "REST APIs", "Python",
    "AI Agents", "GitHub Copilot", "ROVO", "Generative AI"
  ],

  certifications: [
    {
      id: "cert1",
      title: "Full Stack Developer Certification",
      issuer: "100xDevs (online course)",
      date: "2024"
    },
    {
      id: "cert3",
      title: "InTheGene SPARK Certificate",
      issuer: "Indegene Limited",
      date: "Sep 2026",
      image: sparkCertificateDataUri
    }
  ] as Certification[],

  education: {
    institution: "Shree Medha Degree College, VSKU Ballari",
    degree: "Bachelor's Degree in Computer Applications (BCA)",
    period: "2022 – 2025",
    concurrentWork: "88.6%, First Class Exemplary.",
    campusActivities: "Master of Computer Applications (MCA), VSIMS, Nelamangala, Bangalore University — pursuing, Semester 3, expected 2027.",
    hackathons: [
      {
        id: "hack1",
        title: "HACKB24, BITM Ballari",
        location: "BITM Ballari",
        result: "2nd Runner-up",
        prize: "₹10,000 Prize",
        description: "HACKB24 at BITM Ballari: 2nd Runner-up with a ₹10,000 prize.",
        githubUrl: "https://github.com/GuruPrasad403/SYC/tree/final/frontend"
      },
      {
        id: "hack2",
        title: "0 to 100 Online Global Hackathon",
        location: "Virtual / Remote",
        result: "Platform Builder",
        description: "0 to 100 Online Global Hackathon: built a platform.",
        videoUrl: "https://drive.google.com/file/d/1apOVKJo9psfQpZHeILxfTpNUOUb3WeZ4/view?usp=sharing"
      },
      {
        id: "hack3",
        title: "BGSCET National Hackathon",
        location: "BGS College of Engineering and Technology, Bengaluru",
        result: "Vidyaloop Builder",
        description: "BGSCET National Hackathon: built Vidyaloop.",
        githubUrl: "https://github.com/pittiprince/Vidyaloop_hack"
      }
    ]
  } as Education
};
