export type Job = {
  company: string;
  role: string;
  period: string;
  points: string[];
  stack: string[];
};

export const jobs: Job[] = [
  {
    company: "Cobalto Consulting",
    role: "Full Stack Developer",
    period: "May 2025 – Present",
    points: [
      "Designs, builds, tests and maintains software systems end-to-end.",
      "Partners with developers, designers and stakeholders to ship scalable, easy-to-use solutions.",
      "Uses Claude Code, GitHub Copilot and Codex daily to speed up delivery and improve code quality.",
    ],
    stack: ["React", "TypeScript", ".NET Core", "Node.js", "Claude Code"],
  },
  {
    company: "FullStack Labs",
    role: "Full Stack Developer",
    period: "Aug 2023 – Apr 2025",
    points: [
      "Built a new module helping customers create dynamic business websites.",
      "Cut development time ~20% with a modular, reusable React & TypeScript component library.",
      "Optimized state management, eliminating unnecessary re-renders.",
    ],
    stack: ["JavaScript", "Ember.js", "Node.js", "AWS S3", "EC2", "GitHub Actions"],
  },
  {
    company: "GBH",
    role: "Software Engineer",
    period: "Aug 2020 – Oct 2022",
    points: [
      "Improved application performance ~30% by fixing unoptimized components and pages.",
      "Shipped a PDF contracts viewer that cut contract review time by 50%.",
    ],
    stack: ["React", "TypeScript", "Redux", "Node.js", "MySQL", "Docker", ".NET Core"],
  },
  {
    company: "Intellisys D. Corp.",
    role: "Software Developer",
    period: "Jun 2018 – Sep 2020",
    points: [
      "Rebuilt search logic for faster performance, better filtering and ~20% more functionality.",
      "Kept unit-test coverage above 70% across the application.",
    ],
    stack: ["React", "Angular", "Node.js", ".NET", "Azure", "MongoDB", "Jest"],
  },
];

export const skillGroups = [
  {
    label: "// front-end",
    skills: ["React", "TypeScript", "GraphQL", "Redux", "Ember.js"],
    accent: false,
  },
  {
    label: "// back-end & cloud",
    skills: ["Node.js", ".NET Core", "AWS", "Docker", "MySQL"],
    accent: false,
  },
  {
    label: "// ai-assisted dev",
    skills: ["Claude Code", "GitHub Copilot", "Codex"],
    accent: true,
  },
];

export const education = {
  school: "Universidad Católica Tecnológica del Cibao",
  period: "2015 – 2019",
};

export const languages = [
  { name: "Español", level: "Native" },
  { name: "English", level: "Full professional" },
];
