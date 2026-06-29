/**
 * ────────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF CONTENT
 *  Edit anything about the site here — copy, projects, links, skills.
 *  Nothing below requires touching the components.
 * ────────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Adhira Praveen",
  shortName: "Adhira",
  role: "AI & Machine Learning Student · Web Developer",
  url: "https://adhirapraveen.dev",
  resume: "/resume.pdf",
  heroImage: "/hero.png",
};

export const nav = [
  { label: "Home", href: "#home" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Community", href: "#community" },
  { label: "Beyond", href: "#beyond" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  greeting: "Hi, I'm",
  name: "Adhira.",
  titles: ["AI & Machine Learning Student", "Web Developer", "Tech Enthusiast"],
  description: [
    "I'm a second-year B.Tech student pursuing Artificial Intelligence and Machine Learning at CHRIST (Deemed to be University), Bengaluru.",
    "I enjoy building technology that combines creativity with real-world problem solving — AI-powered applications, interactive websites, and small experiments that bring ideas to life through code.",
    "Right now I'm focused on sharpening my development skills, exploring AI, and shipping projects that help me grow as an engineer.",
  ],
  cards: [
    {
      icon: "Brain",
      title: "AI & Machine Learning",
      description:
        "Building intelligent applications while continuously strengthening my understanding of machine learning and AI technologies.",
    },
    {
      icon: "Code2",
      title: "Web Development",
      description:
        "Creating responsive, modern websites with clean interfaces and smooth user experiences.",
    },
    {
      icon: "Lightbulb",
      title: "Creative Problem Solving",
      description:
        "Turning ideas into practical digital solutions by combining creativity with technical thinking.",
    },
    {
      icon: "Sparkles",
      title: "Always Learning",
      description:
        "Currently exploring AI tools, full-stack development, cloud technologies, and modern software engineering practices.",
    },
  ],
};

export const skillGroups = [
  {
    icon: "Terminal",
    title: "Languages",
    accent: "wine" as const,
    items: ["Python", "JavaScript", "C"],
    description:
      "Comfortable writing programs, solving problems, and building applications across these languages.",
  },
  {
    icon: "Globe",
    title: "Web Development",
    accent: "denim" as const,
    items: ["HTML", "CSS", "JavaScript"],
    description:
      "Building responsive websites with clean layouts, interactive interfaces, and API integration.",
  },
  {
    icon: "Brain",
    title: "AI & Machine Learning",
    accent: "wine" as const,
    items: [
      "ML Fundamentals",
      "Prompt Engineering",
      "Gemini API",
      "Model Evaluation",
    ],
    description:
      "Learning to build practical AI-powered applications and integrate intelligent features into web solutions.",
  },
  {
    icon: "Wrench",
    title: "Tools",
    accent: "denim" as const,
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Cursor",
      "Google Colab",
      "Jupyter",
      "Canva",
      "Unity",
    ],
    description:
      "Daily tools for development, collaboration, experimentation, and design.",
  },
  {
    icon: "GraduationCap",
    title: "Currently Learning",
    accent: "wine" as const,
    items: [
      "TypeScript",
      "Figma",
      "Cloud Technologies",
      "Advanced Machine Learning",
    ],
    description:
      "Always picking up something new and expanding my skill set through projects and hands-on experiments.",
  },
];

export const skillsQuote =
  "I learn best by building. Most of my growth has come from experimenting, making mistakes, fixing them, and trying again.";

export type ProjectStatus = "Completed" | "In Progress" | "Planned";

export type Project = {
  title: string;
  description: string;
  tech: string[];
  status: ProjectStatus;
  github?: string;
  demo?: string;
  accent: "wine" | "denim";
  placeholder?: boolean;
};

export const projects: Project[] = [
  {
    title: "GenWebly",
    description:
      "An AI-powered website generator that builds layouts from simple prompts using the Gemini API, deployed end-to-end as a live tool.",
    tech: ["HTML", "CSS", "JavaScript", "Gemini API"],
    status: "Completed",
    github: "https://github.com/Adhi1106",
    demo: "#",
    accent: "wine",
  },
  {
    title: "Sanrio Tetris",
    description:
      "A browser-based Tetris game with custom Sanrio-inspired artwork, responsive controls, and a full scoring system.",
    tech: ["HTML", "CSS", "JavaScript"],
    status: "Completed",
    github: "https://github.com/Adhi1106",
    accent: "denim",
  },
  {
    title: "Mini Web Projects",
    description:
      "A Personal Diary app and a To-Do List built to strengthen frontend fundamentals and core JavaScript.",
    tech: ["HTML", "CSS", "JavaScript"],
    status: "Completed",
    github: "https://github.com/Adhi1106",
    accent: "wine",
  },
  {
    title: "CareerOS",
    description: "Coming soon — a project in the works.",
    tech: [],
    status: "Planned",
    accent: "denim",
    placeholder: true,
  },
  {
    title: "UniView",
    description: "Coming soon — a project in the works.",
    tech: [],
    status: "Planned",
    accent: "wine",
    placeholder: true,
  },
  {
    title: "RevWiki",
    description: "Coming soon — a project in the works.",
    tech: [],
    status: "Planned",
    accent: "denim",
    placeholder: true,
  },
  {
    title: "Bloopy-Boop",
    description: "Coming soon — a project in the works.",
    tech: [],
    status: "Planned",
    accent: "wine",
    placeholder: true,
  },
];

export const experience = [
  {
    role: "Web Developer Intern",
    org: "BreakthroughF1 LLP",
    period: "3 Months",
    current: false,
    description:
      "Worked on real-world web development tasks, built responsive interfaces, collaborated with developers, and gained practical experience shipping software in a professional environment.",
  },
  {
    role: "AI Trainee",
    org: "Samsung Innovation Campus",
    period: "Current",
    current: true,
    description:
      "Learning industry-focused AI concepts through practical training while deepening my understanding of machine learning, software development, and modern AI technologies.",
  },
];

export const community = [
  {
    icon: "Users",
    org: "IIIC",
    subtitle: "Industry Institute Interaction Cell",
    role: "Event Management Volunteer",
    description:
      "Helped organize industry interaction events, coordinated students and speakers, and contributed to smooth event execution.",
  },
  {
    icon: "Cloud",
    org: "AWS Cloud Club",
    subtitle: "Christ University",
    role: "Operations Volunteer",
    description:
      "Supporting technical events, planning activities, and learning more about cloud technologies with a collaborative team.",
  },
  {
    icon: "Trophy",
    org: "Hackathons",
    subtitle: "NASA Space Apps · Smart India Hackathon",
    role: "Participant",
    description:
      "Brainstorming ideas, solving challenges, and building solutions under time constraints alongside great teams.",
  },
];

export const softSkills = [
  "Problem Solving",
  "Communication",
  "Leadership",
  "Creativity",
  "Adaptability",
  "Time Management",
  "Teamwork",
  "Curiosity",
  "Continuous Learning",
];

export const beyond = {
  heading: "Beyond the Code",
  description: [
    "Technology is a big part of my life, but creativity is what keeps me inspired.",
    "Outside of coding I enjoy dancing, singing, and listening to music — they help me relax, recharge, and stay creative. And because I'm naturally curious, I spend a lot of time exploring new AI tools and experimenting with ideas that help me grow.",
  ],
  cards: [
    {
      icon: "Music2",
      title: "Dancing",
      description:
        "A creative outlet that keeps me active and lets me express myself.",
    },
    {
      icon: "Mic2",
      title: "Singing",
      description: "Something I genuinely enjoy in my free time.",
    },
    {
      icon: "Headphones",
      title: "Listening to Music",
      description:
        "Music keeps me focused while studying, coding, or simply relaxing.",
    },
    {
      icon: "Palette",
      title: "Creativity",
      description:
        "I love designing interfaces, brainstorming ideas, and thinking differently.",
    },
    {
      icon: "Bot",
      title: "Exploring AI Tools",
      description:
        "Experimenting with the latest AI tech and finding new ways to build smarter apps.",
    },
    {
      icon: "BookOpen",
      title: "Learning New Tech",
      description:
        "Constantly picking up new concepts, frameworks, and tools to sharpen my skills.",
    },
  ],
};

export const contact = {
  heading: "Let's Connect",
  description: [
    "I'm always happy to meet people who enjoy building interesting things, sharing ideas, or collaborating on exciting projects.",
    "Internship, hackathon, research, freelance, or just a conversation about technology — I'd love to hear from you.",
  ],
  channels: [
    {
      icon: "Mail",
      label: "Email",
      value: "adhirapraveen1106@gmail.com",
      href: "mailto:adhirapraveen1106@gmail.com",
    },
    {
      icon: "Phone",
      label: "Phone",
      value: "+91 63800 95659",
      href: "tel:+916380095659",
    },
    {
      icon: "Linkedin",
      label: "LinkedIn",
      value: "in/adhirapraveen",
      href: "https://www.linkedin.com/in/adhirapraveen",
    },
    {
      icon: "Github",
      label: "GitHub",
      value: "Adhi1106",
      href: "https://github.com/Adhi1106",
    },
  ],
};

export const socials = [
  { icon: "Github", href: "https://github.com/Adhi1106", label: "GitHub" },
  {
    icon: "Linkedin",
    href: "https://www.linkedin.com/in/adhirapraveen",
    label: "LinkedIn",
  },
  {
    icon: "Mail",
    href: "mailto:adhirapraveen1106@gmail.com",
    label: "Email",
  },
];
