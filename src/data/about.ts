interface DevelopmentStage {
  number: number;
  title: string;
  services: readonly string[];
  deliverables: readonly string[];
}

export const developmentStages: readonly DevelopmentStage[] = [
  {
    number: 1,
    title: "Discovery & Strategy",
    services: ["Product Development", "Planning"],
    deliverables: ["Product brief", "Prioritized roadmap"],
  },
  {
    number: 2,
    title: "Structure & Experience",
    services: ["User eXperience", "Information Architecture"],
    deliverables: ["Site map", "User flows", "Wireframes"],
  },
  {
    number: 3,
    title: "Brand & Creative",
    services: ["Art Direction", "Identity Design"],
    deliverables: ["Visual identity", "Brand guidelines"],
  },
  {
    number: 4,
    title: "Interface Design",
    services: ["Design", "Mobile First", "UI"],
    deliverables: [
      "Responsive interface designs",
      "UI component specifications",
    ],
  },
  {
    number: 5,
    title: "Development",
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
  trademark?: boolean;
}

export const tools: readonly Tool[] = [
  { name: "Python", icon: "python", trademark: true },
  { name: "JavaScript", icon: "javascript" },
  { name: "TypeScript", icon: "typescript" },
  { name: "Astro", icon: "astro" },
  { name: "D3js", icon: "d3js" },
  { name: "AlpineJS", icon: "alpinejs" },
  { name: "React", icon: "react" },
  { name: "git", icon: "git" },
  { name: "PlayWright", icon: "playwright" },
  { name: "GoogleMaps API" },
  { name: "Github Pages" },
  { name: "NodeJS", icon: "nodejs" },
];
