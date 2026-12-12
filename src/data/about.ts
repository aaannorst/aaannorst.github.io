// About page copy; each optional field renders only when filled in
interface AboutContent {
  // placeholder: one line that differs from the homepage tagline
  intro?: string;
  photo?: { src: string; alt: string };
  location?: string;
  projectTypes?: readonly string[];
  howIWork?: readonly string[];
}

export const about: AboutContent = {
  intro:
    "I'm an open-minded developer whose main goal is highly usable, community-backed open-source software with a seamless user experience.",
  // temporary: GitHub avatar until a dedicated photo exists
  photo: {
    src: "https://avatars.githubusercontent.com/u/2399955?v=4",
    alt: "A beam of white light spreading into a rainbow spectrum on a black background",
  },
  location: "the Netherlands (Central European Time)",
  // to be announced
  projectTypes: undefined,
  howIWork: [
    "Usability and accessibility first",
    "Mobile first, from the first sketch",
    "Open source where possible",
    "Community feedback shapes the product",
    "Tested before it ships",
    "Modern tooling, AI included, where it helps",
  ],
};

interface DevelopmentStage {
  number: number;
  title: string;
  summary: string;
  services: readonly string[];
  deliverables: readonly string[];
}

export const developmentStages: readonly DevelopmentStage[] = [
  {
    number: 1,
    title: "Discovery & Strategy",
    summary: "Clarify goals, users, and scope into a prioritized plan.",
    services: ["Product Development", "Planning"],
    deliverables: ["Product brief", "Prioritized roadmap"],
  },
  {
    number: 2,
    title: "Structure & Experience",
    summary: "Map content and user journeys before anything is designed.",
    services: ["User eXperience", "Information Architecture"],
    deliverables: ["Site map", "User flows", "Wireframes"],
  },
  {
    number: 3,
    title: "Brand & Creative",
    summary: "Define a visual identity the product can grow with.",
    services: ["Art Direction", "Identity Design"],
    deliverables: ["Visual identity", "Brand guidelines"],
  },
  {
    number: 4,
    title: "Interface Design",
    summary: "Design responsive screens and reusable components, mobile first.",
    services: ["Design", "Mobile First", "UI"],
    deliverables: [
      "Responsive interface designs",
      "UI component specifications",
    ],
  },
  {
    number: 5,
    title: "Development",
    summary: "Build a fast, accessible web app from the agreed designs.",
    services: ["Web", "Front-End", "Prompt Engineering"],
    deliverables: [
      "Application source code",
      "Reusable UI components",
      "Prompt templates",
    ],
  },
  {
    number: 6,
    title: "Testing & Quality",
    summary:
      "Check functionality and accessibility with automated and manual tests.",
    services: ["Automated Testing", "Quality Assurance"],
    deliverables: [
      "Automated test suite",
      "Accessibility review",
      "Test report",
    ],
  },
  {
    number: 7,
    title: "Launch & Operations",
    summary: "Deploy the product and hand it over ready to maintain.",
    services: ["Deployment", "Maintenance"],
    deliverables: [
      "Deployment configuration",
      "Maintenance and handover notes",
    ],
  },
];

interface Tool {
  name: string;
  icon?: string;
  // official variant for dark backgrounds, shown in the dark theme
  iconOnDark?: string;
  trademark?: boolean;
}

export const tools: readonly Tool[] = [
  { name: "Python", icon: "python", trademark: true },
  { name: "JavaScript", icon: "javascript" },
  { name: "TypeScript", icon: "typescript" },
  { name: "Astro", icon: "astro", iconOnDark: "astro-on-dark" },
  { name: "D3.js", icon: "d3js" },
  { name: "Alpine.js", icon: "alpinejs" },
  { name: "React", icon: "react" },
  { name: "Git", icon: "git" },
  { name: "Playwright", icon: "playwright" },
  { name: "Node.js", icon: "nodejs" },
  // icons to add
  { name: "TensorFlow" },
  { name: "Claude Code" },
  { name: "GitHub Copilot" },
  // linux
  // FreeCAD
  // blender
];
