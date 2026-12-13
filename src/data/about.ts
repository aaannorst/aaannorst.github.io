import type { ImageMetadata } from "astro";
import portrait from "../assets/aron-santa.jpg";

// About page copy; each optional field renders only when filled in
interface AboutContent {
  // one line about who I am, under the page title
  intro?: string;
  photo?: { src: ImageMetadata; alt: string };
  // earlier avatar, layered under the photo for a planned reveal effect
  photoUnderlay?: { src: string; alt: string };
  location?: string;
  // "Who I am" paragraphs, in my own words
  bio?: readonly string[];
  howIWork?: readonly string[];
  // opens the Services section: an extended version of the homepage intro
  servicesIntro?: string;
  // closing section before the footer contact area
  workingTogether?: string;
}

export const about: AboutContent = {
  intro: "Product design background, self-taught developer, pattern lover.",
  photo: {
    src: portrait,
    alt: "Áron Sánta smiling, in a plaid shirt",
  },
  photoUnderlay: {
    src: "https://avatars.githubusercontent.com/u/2399955?v=4",
    alt: "A beam of white light spreading into a rainbow spectrum on a black background",
  },
  location: "the Netherlands (Central European Time), working remotely",
  bio: [
    "I'm a self-taught developer, and before that I did many different kinds of work. It started with an early interest in linguistics and patterns in general. From there I focused on graphic design, then on 3D modeling, texturing and animation, and later 3D modeling led me to CAD. I also love geometry and woodworking.",
    "I moved towards code during my Product Design Engineering studies at the Budapest University of Technology and Economics. I started with Flash, HTML, JavaScript and SVG, and later my ideas led me to Python and Lisp. I started out as a software tester, but the work turned more into QA analysis and automation. Today, AI is a wonderful tool in my development work. Development can finally keep up with my ideas, and I love it!",
    "I've started many online courses and specializations. In each one I picked up what was useful for my current projects and interests. I learned a lot, even though I didn't finish most of them.",
    "For me, web development was the first space where everything I care about came together: making things clean, organized, easy to understand and joyful to explore.",
  ],
  howIWork: [
    "Usability and accessibility first",
    "Mobile first, from the first sketch",
    "Open source where possible",
    "Community feedback shapes the product",
    "Tested before it ships",
    "Modern tooling, AI included when it helps",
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
