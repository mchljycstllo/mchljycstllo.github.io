import { published, publicValue, type Publication } from "./publication";

export type PortfolioLink = {
  label: string;
  href: string;
};

type Experience = {
  company: string;
  role: string;
  start: string;
  end: string;
  relationship?: string;
  contributions: string[];
  technologies: string[];
};

type Education = {
  institution: string;
  degree: string;
  start: string;
  end: string;
};

export type ProjectCategory = "professional" | "personal";

type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  context: string;
  businessContext?: string;
  challenge?: string;
  role?: string;
  contributions?: string[];
  technologies?: string[];
  constraints?: string;
  outcomes?: string[];
  considerations?: string[];
  links?: PortfolioLink[];
  visual?: {
    kind: "conceptual" | "authentic";
    src: `/${string}`;
    alt: string;
    width: number;
    height: number;
    caption: string;
  };
};

export const profile = {
  name: "Michael Jay Castillo",
  brand: "mjc.",
  role: "Full-Stack Software Developer",
  headline: "Building software. Solving real problems.",
  description:
    "I build responsive web interfaces and backend services, and help modernize existing applications.",
  site: "https://mchljycstllo.github.io",
  links: [
    { label: "GitHub", href: "https://github.com/mchljycstllo" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/michael-jay-castillo-928a0218b/",
    },
  ] satisfies PortfolioLink[],
};

const profileReview: {
  careerSummary: Publication<string>;
  email: Publication<PortfolioLink>;
  location: Publication<string>;
  availability: Publication<string> | null;
  resume: Publication<PortfolioLink & { filename: string }> | null;
} = {
  careerSummary: {
    status: "public",
    value:
      "Full-stack software developer with 5+ years of professional experience in frontend development, application modernization, backend services, and API integrations.",
  },
  email: {
    status: "public",
    value: { label: "Email", href: "mailto:jaycastillo2798@gmail.com" },
  },
  location: { status: "public", value: "Philippines" },
  availability: {
    status: "public",
    value: "Open to remote and local opportunities.",
  },
  resume: {
    status: "public",
    value: {
      href: "/resume/",
      label: "Résumé",
      filename: "Michael-Jay-Castillo-Resume.pdf",
    },
  },
};

const experience: Publication<Experience>[] = [
  {
    status: "public",
    value: {
      company: "Social Owl",
      role: "Full-Stack Developer",
      start: "February 2024",
      end: "November 26, 2026",
      relationship:
        "Direct employee. Part-time until leaving GoTeam in August 2024, then full-time.",
      contributions: [
        "Led the structure of a frontend modernization initiative to move an existing React JavaScript application toward Next.js and Material UI.",
        "Contributed to multi-tenant billing enhancements that supported tenant-specific Stripe configurations and direct client transactions.",
        "Investigated and resolved production application issues.",
        "Configured tenant-specific domains.",
        "Contributed to the development of an AI-powered strategy generator.",
      ],
      technologies: [
        "React",
        "Next.js",
        "Material UI",
        "Java",
        "Spring Boot",
        "PostgreSQL",
        "Stripe",
      ],
    },
  },
  {
    status: "public",
    value: {
      company: "GoTeam",
      role: "Frontend Developer",
      start: "May 2023",
      end: "August 2024",
      contributions: [
        "Developed responsive web application interfaces using Vue.js and Nuxt.",
        "Contributed to Strategic Workforce Planning, R24, GoTeam App, and the GoTeam People frontend revamp.",
        "Implemented Laravel changes to support frontend data requirements and API needs.",
      ],
      technologies: ["Vue.js", "Nuxt", "Laravel", "MySQL"],
    },
  },
  {
    status: "public",
    value: {
      company: "adish International Corporation",
      role: "Web Developer",
      start: "December 2022",
      end: "May 2023",
      contributions: [
        "Analyzed the existing School Guardian application and documented system processes.",
        "Created technical diagrams and migration plans for a proposed transition from Ruby on Rails and React to Nuxt and Laravel.",
      ],
      technologies: [
        "Ruby on Rails",
        "React",
        "Nuxt",
        "Laravel",
        "diagrams.net",
      ],
    },
  },
  {
    status: "public",
    value: {
      company: "Designblue Manila",
      role: "Web Developer",
      start: "March 2021",
      end: "December 2022",
      contributions: [
        "Developed and maintained corporate websites across the Aboitiz portfolio, including WordPress work.",
        "Developed the Chinese International School Manila brochure website and CMS.",
        "Supported maintenance of the CISM Connect website and CMS.",
        "Contributed to frontend and backend development across client projects.",
      ],
      technologies: ["WordPress", "Nuxt", "Laravel", "MySQL"],
    },
  },
];

const education: Publication<Education>[] = [
  {
    status: "public",
    value: {
      institution: "Pangasinan State University",
      degree: "Bachelor’s degree in Information Technology",
      start: "August 2015",
      end: "June 2019",
    },
  },
];

type SkillGroup = {
  label: string;
  items: string[];
  note?: string;
};

const skills: Publication<SkillGroup>[] = [
  {
    status: "public",
    value: {
      label: "Languages and web fundamentals",
      items: ["JavaScript", "Java", "PHP", "SQL", "HTML", "CSS"],
    },
  },
  {
    status: "public",
    value: {
      label: "Frontend",
      items: [
        "React",
        "Next.js",
        "Vue.js",
        "Nuxt",
        "Material UI",
        "Vuex",
        "Responsive web design",
      ],
    },
  },
  {
    status: "public",
    value: {
      label: "Styling and templating",
      items: ["Tailwind CSS", "Bootstrap", "Sass", "Stylus", "Pug"],
    },
  },
  {
    status: "public",
    value: {
      label: "Backend",
      items: [
        "Spring Boot",
        "Laravel",
        "REST APIs",
        "Object-oriented programming",
      ],
    },
  },
  {
    status: "public",
    value: { label: "Databases", items: ["PostgreSQL", "MySQL"] },
  },
  {
    status: "public",
    value: { label: "CMS and websites", items: ["WordPress", "Wix", "SEO"] },
  },
  {
    status: "public",
    value: {
      label: "Infrastructure, integrations, and tooling",
      items: [
        "Git",
        "Stripe",
        "AWS",
        "Amazon Lightsail",
        "Nginx",
        "diagrams.net",
      ],
    },
  },
  {
    status: "public",
    value: {
      label: "Supplementary experience",
      items: ["Ruby", "Ruby on Rails"],
      note: "Ruby on Rails was part of the existing application assessed during School Guardian migration planning.",
    },
  },
  {
    status: "public",
    value: {
      label: "AI-assisted development",
      items: ["ChatGPT", "Codex", "Claude Code", "Google Antigravity"],
      note: "Supporting tools for software development workflows.",
    },
  },
  {
    status: "public",
    value: { label: "Currently learning", items: ["TypeScript"] },
  },
];

export const expertise = [
  {
    title: "Responsive frontend development",
    description:
      "Build interfaces that work across screen sizes and connect them to application data.",
  },
  {
    title: "Frontend modernization",
    description:
      "Help teams structure frontend revamps and evolve existing applications.",
  },
  {
    title: "Backend services and integrations",
    description:
      "Develop backend services and support API and data needs across the stack.",
  },
];

const projects: Publication<Project>[] = [
  {
    status: "public",
    value: {
      slug: "social-owl-frontend-modernization",
      title: "Social Owl — Frontend Modernization",
      category: "professional",
      context:
        "Led the structure of a frontend revamp from an existing React JavaScript application toward Next.js and Material UI.",
      challenge:
        "Define a structure for the revamped frontend while moving from the existing React JavaScript setup.",
      role: "Full-Stack Developer",
      contributions: [
        "Led the structure of the frontend modernization initiative.",
        "Contributed to the transition toward Next.js and Material UI.",
      ],
      technologies: ["React", "JavaScript", "Next.js", "Material UI"],
    },
  },
  {
    status: "public",
    value: {
      slug: "social-owl-billing",
      title: "Social Owl — Multi-Tenant Billing Architecture",
      category: "professional",
      context:
        "Helped update billing to support tenant-specific Stripe configurations and direct client transactions.",
      challenge:
        "Support tenants receiving transactions directly from their clients using their own Stripe configuration.",
      role: "Full-Stack Developer",
      contributions: [
        "Contributed to the billing changes that supported tenant-specific Stripe configurations.",
      ],
      technologies: ["Stripe"],
      outcomes: [
        "The updated billing approach supported direct transactions between tenants and their clients.",
      ],
      considerations: [
        "The account model determines whose Stripe configuration is used for a transaction.",
      ],
    },
  },
  {
    status: "public",
    value: {
      slug: "goteam-workforce-planning",
      title: "GoTeam — Strategic Workforce Planning",
      category: "professional",
      context:
        "Built responsive web interfaces for a workforce planning application.",
      challenge:
        "Present workforce planning data in interfaces that work across screen sizes.",
      role: "Frontend Developer",
      contributions: [
        "Implemented responsive planning interfaces with Vue.js and Nuxt.",
        "Supported the integration of planning interfaces with backend data.",
      ],
      technologies: ["Vue.js", "Nuxt"],
    },
  },
  {
    status: "public",
    value: {
      slug: "social-owl-ai-strategy-generator",
      title: "Social Owl — AI Strategy Generator",
      category: "professional",
      context:
        "Contributed to an AI-powered strategy generator in an existing web product.",
      role: "Full-Stack Developer",
      contributions: [
        "Contributed to development of the AI strategy generator feature.",
      ],
    },
  },
  {
    status: "public",
    value: {
      slug: "cism-website-and-cms",
      title: "Chinese International School Manila — Website and CMS",
      category: "professional",
      context:
        "Developed a school brochure website and CMS, and helped maintain CISM Connect.",
      challenge:
        "Build the brochure site and its content management tools while supporting the separate CISM Connect website.",
      role: "Web Developer at Designblue Manila",
      contributions: [
        "Developed the brochure website and its CMS.",
        "Supported maintenance of the CISM Connect website and CMS.",
      ],
    },
  },
  {
    status: "public",
    value: {
      slug: "aboitiz-corporate-websites",
      title: "Aboitiz — Corporate Website Development",
      category: "professional",
      context:
        "Contributed to development and maintenance across Aboitiz-related websites.",
      businessContext:
        "The work included AboitizLand, The Villages at Lipa, and Ajoya.",
      role: "Web Developer at Designblue Manila",
      contributions: [
        "Developed and maintained websites across the portfolio, including WordPress work.",
      ],
      technologies: ["WordPress (portfolio-level context)"],
    },
  },
];

export const publicExperience = published(experience);
export const publicEducation = published(education);
export const publicSkills = published(skills);
export const publicProjects = published(projects);
export const publicProfessionalProjects = publicProjects.filter(
  ({ category }) => category === "professional",
);
export const featuredProjects = publicProfessionalProjects.slice(0, 3);
export const publicContactLinks = [
  ...profile.links,
  ...published([profileReview.email]),
];
export const publicLocation = publicValue(profileReview.location);
export const publicResume = publicValue(profileReview.resume);
export const publicAvailability = publicValue(profileReview.availability);
export const publicCareerSummary = publicValue(profileReview.careerSummary);
