import type { ImageMetadata } from "astro";
import portrait from "../assets/aron-santa.jpg";

// About page copy; each optional field renders only when filled in
interface AboutContent {
  // one line under the page title, previewing the sections in order
  intro?: string;
  photo?: { src: ImageMetadata; alt: string };
  // earlier avatar, layered under the photo for a planned reveal effect
  photoUnderlay?: { src: string; alt: string };
  location?: string;
  // "Who I am" paragraphs, in my own words
  // "\n" in a paragraph renders as a line break
  bio?: readonly string[];
  // phrase in a bio paragraph shown in the rainbow colors of the homepage title
  bioHighlight?: string;
  // each principle is underlined in the color of the stage it belongs to
  howIWork?: readonly { text: string; stage: number }[];
  // opens the Services section: an extended version of the homepage intro
  servicesIntro?: string;
  // closing section before the footer contact area
  workingTogether?: string;
}

export const about: AboutContent = {
  intro:
    "Who I am, what I do, how I work, and what you get when we build something together.",
  photo: {
    src: portrait,
    alt: "Áron Sánta smiling, in a plaid shirt",
  },
  photoUnderlay: {
    src: "https://avatars.githubusercontent.com/u/2399955?v=4",
    alt: "A beam of white light spreading into a rainbow spectrum on a black background",
  },
  bioHighlight:
    "making things clean, organized, easy to understand, and joyful to explore",
  bio: [
    "For me, web development is a creative ritual, guided by my intentions:\nmaking things clean, organized, easy to understand, and joyful to explore.",
    "I'm a self-taught developer, but I've done many different kinds of work before arriving here. It all started with an early interest in (Hungarian) linguistics, geometry, and patterns in general. I spent many years working in graphic design and 3D modelling, texturing and animation, before eventually developing an interest in CAD.",
    "I started coding during my Product Design Engineering studies at the Budapest University of Technology and Economics. Driven by a desire to create my own animated portfolio, I started with Flash (ActionScript), then HTML, CSS, SVG, and JavaScript...",
    "Years later, I realized that, despite still not having a portfolio, I was spending hours every day reading IT-related material and cybersecurity news. I switched to Linux. Discovered GitHub. Fell in love with open-source software and community. Still, there was too much WordPress in my life. I played with Python and Lisp, programmed lights with C. I started out as a software tester, gradually moving towards QA analysis and automation, UX Design, and applied data visualization.",
    "Today, AI gives wings to software development — so let's be careful what we wish for :)\nBut seriously, development can finally keep up with our ideas, and I love it!",
  ],
  location: "the Netherlands (Central European Time), working remotely",
  // in stage order, one per stage
  howIWork: [
    { text: "Community feedback shapes the product", stage: 1 },
    { text: "Usability and accessibility first", stage: 2 },
    { text: "Data visualized with an artist's eye", stage: 3 },
    { text: "Mobile first, from the first sketch", stage: 4 },
    { text: "Open source where possible", stage: 5 },
    { text: "Tested before it ships", stage: 6 },
    { text: "Documented and ready to hand over", stage: 7 },
    { text: "Modern tooling, AI included when it helps", stage: 8 },
  ],
  servicesIntro:
    "I turn early-stage ideas into clear, usable web applications for product teams and independent creators: structuring content and user journeys, building mobile-first, accessible interfaces, and testing them before launch.",
  workingTogether:
    "Get in touch, and we'll find a way to work together that fits your project.",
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
    services: ["Product Strategy", "Roadmapping"],
    deliverables: ["Product brief", "Prioritized roadmap"],
  },
  {
    number: 2,
    title: "Structure & Experience",
    summary: "Map content and user journeys before anything is designed.",
    services: ["User Experience", "Information Architecture", "Wireframing"],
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
    services: [
      "UI Design",
      "Responsive Design",
      "Prototyping",
      "Design Systems",
    ],
    deliverables: [
      "Responsive interface designs",
      "UI component specifications",
    ],
  },
  {
    number: 5,
    title: "Development",
    summary: "Build a fast, accessible web app from the agreed designs.",
    services: [
      "Front-End Development",
      "Accessibility",
      "Data Visualization",
      "AI Integration",
    ],
    deliverables: ["Application source code", "Reusable UI components"],
  },
  {
    number: 6,
    title: "Testing & Quality",
    summary:
      "Check functionality and accessibility with automated and manual tests.",
    services: [
      "Automated Testing",
      "Quality Assurance",
      "Usability Testing",
      "Accessibility Audit",
    ],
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
    services: ["Deployment", "CI/CD", "Maintenance", "Documentation"],
    deliverables: [
      "Deployment configuration",
      "Maintenance and handover notes",
    ],
  },
  {
    number: 8,
    title: "Workflow & Tooling",
    summary:
      "Set up the tools and workflows that keep the work fast and consistent.",
    services: [
      "AI Workflows",
      "Developer Tooling",
      "Process Automation",
      "Team Onboarding",
    ],
    deliverables: [
      "Ready-to-use project setup",
      "AI agent instructions and prompt templates",
      "Automation scripts",
      "Workflow documentation",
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
  { name: "HTML5", icon: "html5" },
  { name: "Astro", icon: "astro", iconOnDark: "astro-on-dark" },
  { name: "D3.js", icon: "d3js" },
  { name: "Lisp" },
  { name: "Git", icon: "git" },
  { name: "GitHub Actions", icon: "githubactions" },
  { name: "Linux", icon: "linux", iconOnDark: "linux-on-dark" },
  { name: "Playwright", icon: "playwright" },
  { name: "Claude Code" },
  { name: "GitHub Copilot" },
  { name: "FreeCAD" },
  { name: "Blender", icon: "blender" },
];
