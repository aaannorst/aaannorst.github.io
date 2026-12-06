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
    deliverables: ["Responsive interface designs", "UI component specifications"],
  },
  {
    number: 5,
    title: "Development",
    services: ["Web", "Front-End", "Prompt Engineering"],
    deliverables: ["Application source code", "Reusable UI components", "Prompt templates"],
  },
  {
    number: 6,
    title: "Testing & Quality",
    services: ["Automated Testing", "Quality Assurance"],
    deliverables: ["Automated test suite", "Accessibility review", "Test report"],
  },
  {
    number: 7,
    title: "Launch & Operations",
    services: ["Deployment", "Maintenance"],
    deliverables: ["Deployment configuration", "Maintenance and handover notes"],
  },
];

export const tools = [
  "Python",
  "JavaScript",
  "TypeScript",
  "Astro",
  "D3js",
  "AlpineJS",
  "React",
  "git",
  "PlayWright",
  "GoogleMaps API",
  "Github Pages",
  "NodeJS",
] as const;
