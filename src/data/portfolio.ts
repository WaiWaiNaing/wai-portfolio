import { Cloud, CodeXml, Database, Layers, ShieldCheck, Sparkles } from "lucide-react";
import type {
  ContactInfo,
  ExperienceEntry,
  NavLink,
  PersonalInfo,
  SkillCategory,
  TestimonialInfo,
} from "../types/portfolio";

export const personalInfo: PersonalInfo = {
  name: "Wai Wai Naing",
  initials: "WW",
  title: "Senior Full-Stack Developer",
  location: "Bangkok, Thailand",
  summary:
    "Full-stack engineer with 8+ years of production experience across React/Next.js/Vue frontends and Java (Spring Boot) and PHP (Laravel) backends. Currently building enterprise applications and production RAG/MCP (AI retrieval and tooling) features at Laconic Co., Ltd. in Bangkok. Previously led a 4-person development team in Tokyo building an enterprise platform for NHK, serving users in 20 languages across 212 countries.",
  resumeUrl: "/resume.pdf",
};

export const contactInfo: ContactInfo = {
  email: "waiwainaing716@gmail.com",
  phone: "+66 80 207 3984",
  phoneHref: "+66802073984",
  linkedinUrl: "https://www.linkedin.com/in/wai-naing-348a87187",
  linkedinLabel: "linkedin.com/in/wai-naing-348a87187",
  githubUrl: "https://github.com/WaiWaiNaing",
  githubLabel: "github.com/WaiWaiNaing",
  location: "Bangkok, Thailand",
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const experience: ExperienceEntry[] = [
  {
    role: "Senior Web Developer",
    company: "Laconic Co., Ltd.",
    location: "Bangkok, Thailand",
    period: "Mar 2025 – Present",
    highlights: [
      "Built and maintained enterprise React.js applications.",
      "Designed RESTful APIs in Java for ERP systems.",
      "Integrated RAG and MCP into internal search and chatbot tooling.",
      "Use AI coding assistants daily across the SDLC.",
    ],
  },
  {
    role: "Senior Web Developer, Freelance",
    company: "Quibit Co., Ltd.",
    period: "Dec 2024 – Mar 2025",
    highlights: [
      "Freelance development across client applications, API integrations, and production support.",
    ],
  },
  {
    role: "Senior Web Developer",
    company: "Brain Corporation",
    location: "Tokyo, Japan",
    period: "Nov 2023 – Nov 2024",
    highlights: [
      "Led a team of 4 developers building an enterprise Laravel/Vue.js/MySQL platform for NHK (20 languages, 212 countries).",
      "Secured the API layer with JWT/CSP/CORS.",
      "Deployed and load-tested on AWS EC2.",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "Brain Myanmar Co., Ltd.",
    location: "Yangon, Myanmar",
    period: "Jul 2017 – Nov 2023",
    highlights: [
      "Delivered full-stack web and mobile projects for international clients including NHK, Green Channel, and Japan Foundation.",
      "PHP/Laravel backends, Vue.js frontends, MySQL database design.",
      "Mentored junior developers.",
    ],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages & Frameworks",
    icon: CodeXml,
    tint: "tint-1",
    skills: ["Java (Spring Boot)", "PHP (Laravel)", "JavaScript/TypeScript", "React", "Vue.js", "Next.js", "Python"],
  },
  {
    title: "APIs & Security",
    icon: ShieldCheck,
    tint: "tint-2",
    skills: ["RESTful APIs", "GraphQL", "JWT", "OAuth", "CSP/CORS"],
  },
  {
    title: "Databases",
    icon: Database,
    tint: "tint-3",
    skills: ["MySQL", "PostgreSQL", "MongoDB", "Oracle"],
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    tint: "tint-4",
    skills: ["AWS (EC2)", "Vercel", "Docker", "Git"],
  },
  {
    title: "AI / LLM Integration",
    icon: Sparkles,
    tint: "tint-5",
    skills: ["RAG (Retrieval-Augmented Generation)", "MCP (Model Context Protocol)", "AI coding assistants"],
  },
  {
    title: "Also familiar with",
    icon: Layers,
    tint: "tint-6",
    skills: ["React Native", "jQuery", "Tailwind CSS", "WordPress", "Concrete5"],
  },
];

// Placeholder duplicates so the carousel has multiple slides — replace with real testimonials.
export const testimonials: TestimonialInfo[] = [
  {
    quote:
      "Wai Wai is dependable, communicates clearly across technical and non-technical stakeholders, and takes ownership of problems through to resolution. She brings deep full-stack experience — spanning frontend, backend, API design, and cloud deployment.",
    author: "— Engineering Manager, Laconic Co., Ltd.",
  },
  {
    quote:
      "Wai Wai is dependable, communicates clearly across technical and non-technical stakeholders, and takes ownership of problems through to resolution. She brings deep full-stack experience — spanning frontend, backend, API design, and cloud deployment.",
    author: "— Engineering Manager, Laconic Co., Ltd.",
  },
  {
    quote:
      "Wai Wai is dependable, communicates clearly across technical and non-technical stakeholders, and takes ownership of problems through to resolution. She brings deep full-stack experience — spanning frontend, backend, API design, and cloud deployment.",
    author: "— Engineering Manager, Laconic Co., Ltd.",
  },
];
