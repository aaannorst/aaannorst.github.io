// project lifecycle, earliest first; "In …" statuses and live pair with development stages (colors in global.css)
export const projectStatusLabels = {
  concept: "Concept", // an idea or plan, nothing built yet
  "in-discovery": "In discovery", // stage 1: research, goals, strategy
  "in-design": "In design", // stages 2–4: structure, brand, interface
  "in-development": "In development", // stage 5: being built, not released
  "in-testing": "In testing", // stage 6: usable, being tested before launch
  live: "Live", // stage 7: launched and maintained
  completed: "Completed", // finished and delivered, no ongoing work
  paused: "Paused", // on hold, expected to resume
  archived: "Archived", // no longer maintained
} as const;

export type ProjectStatus = keyof typeof projectStatusLabels;

export interface Project {
  slug: string;
  title: string;
  description: string;
  technologies: string[];
  tags: string[];
  repoUrl?: string;
  liveUrl?: string;
  year?: number;
  role?: string;
  status?: ProjectStatus;
  // release number without the leading "v", for example "1.2"
  version?: string;
  // shown on the homepage
  featured?: boolean;
  // concise evidence for the detail page; each renders only when filled in
  problem?: string;
  contribution?: string[];
  outcome?: string;
  image?: {
    src: string;
    alt: string;
  };
}

export const projects: Project[] = [
  {
    slug: "szoterkep",
    title: "SzóTérKép",
    description:
      "An interactive Graph-of-Words* of the Hungarian language with custom (text) comparisons and metrics",
    technologies: ["Stack to be decided"],
    tags: ["Data Science", "Graph Theory", "Linguistics"],
    repoUrl: "https://github.com/aaannorst/SzoTerKep",
    year: 2026,
    role: "Solo: design and development",
    status: "in-discovery",
    featured: true,
    problem:
      "A graph of every Hungarian word, branching out from the letters of the Hungarian alphabet, with switchable dictionaries. Once the graph exists, a wide range of applications opens up.",
    contribution: [
      "Had the idea around 2016, before LLMs and GPT models appeared.",
      "Sketched early versions in Python and Lisp.",
      "Now redefining the requirements to choose the most suitable architecture and stack.",
    ],
    outcome: "Not yet: the project is in discovery.",
  },
  {
    slug: "portfolio",
    title: "This Portfolio",
    description:
      "Brief development docs of this webpage, with requirements, guidelines, and design decisions",
    technologies: ["Astro", "TypeScript", "GitHub Actions"],
    tags: ["Accessibility", "Performance", "Responsive Design", "QA"],
    liveUrl: "https://aaannorst.github.io/",
    repoUrl: "https://github.com/aaannorst/aaannorst.github.io",
    year: 2026,
    role: "Solo: design and development",
    status: "in-development",
    featured: true,
    problem: "I wanted a hub where I can store, share, and document my work.",
    contribution: [
      "Built it mobile first with Astro.",
      "Added switchable light and dark themes.",
      "Presented my services as a development-stage model.",
      "Checked accessibility with Lighthouse (100 in accessibility, best practices, and SEO).",
      "Documented the design decisions.",
    ],
    outcome:
      "Not yet: the project is in development. The target is a 100 score on PageSpeed Insights, on every deployment.",
  },
  {
    slug: "google-maps-feature-requests",
    title: "Feature requests for Google Maps",
    description:
      "Proposed Google Maps features: an upcoming speed limit warning, and navigation that switches transport mode along the route",
    technologies: ["Google Maps"],
    tags: ["Feature Request", "Navigation", "Mobility", "UX"],
    year: 2027,
    role: "Solo: idea and concept",
    status: "concept",
    featured: true,
  },
  {
    slug: "webscraping",
    title: "Webscraping with Python for data visualization",
    description: "Automated infographics generation, with trained AI agent",
    technologies: ["Python", "D3.js", "React"],
    tags: ["Web", "Data Visualization", "Analytics"],
  },
] as const;
