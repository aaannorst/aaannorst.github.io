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
  // later ideas, not built; the section shows only when filled in
  ideas?: string[];
  // published evidence for claims on the page; the section shows only when filled in
  sources?: {
    label: string;
    url: string;
  }[];
  image?: {
    src: string;
    alt: string;
  };
}

// a planned project: its card shows the title and a Draft badge, with no link and no page yet
export interface DraftProject {
  slug: string;
  title: string;
  draft: true;
}

export type ProjectEntry = Project | DraftProject;

export const isDraft = (project: ProjectEntry): project is DraftProject =>
  "draft" in project;

export const projects: ProjectEntry[] = [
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
    title: "Webscraping with Python for live data visualization",
    description:
      "Automated live infographics with Python while waiting in a 100,000+ person online queue to book a UK driving test",
    technologies: ["Python", "D3.js", "HTML5"],
    tags: ["Web Scraping", "Data Visualization", "Automation"],
    year: 2020,
    role: "Solo: development",
    status: "archived",
    problem:
      "One of my first uses of Python for an urgent, real-life problem. On 21 August 2020, the DVSA reopened UK driving test booking after the first COVID lockdown, and demand was so high that the site repeatedly crashed and timed out. It introduced an online queue that showed each user their place in line; queues of more than 240,000 people were reported, and learners waited for hours. When I joined, more than 100,000 people were ahead of me.",
    contribution: [
      "Read the number of people ahead of me with Python.",
      "Plotted it live on a responsive HTML page with D3.js.",
      "Calculated an estimated time until my turn, so I could watch it approach.",
    ],
    outcome:
      "I could leave the laptop running and get on with my day without missing my turn. For the last five minutes I stayed at the screen, and everything worked as intended.",
    ideas: [
      "Countdown beeps at five, four, three, two, and one minutes before my turn.",
    ],
    sources: [
      {
        label:
          "MoneySavingExpert: DVSA website crashes after online applications reopen (21 August 2020)",
        url: "https://www.moneysavingexpert.com/news/2020/08/learner-drivers-struggle-to-book-tests-online-as-dvsa-website-hi/",
      },
      {
        label:
          "GoRoadie: Driver Training Industry Roundabout, queues over 240,000 people (24 August 2020)",
        url: "https://goroadie.com/blog/driver-training-industry-roundabout-20-08-24",
      },
      {
        label:
          "Driver Trainer: Driving test booking service reopens, with a numbered queue (26 August 2020)",
        url: "https://www.drivertrainer.org/driving-test-booking-service-reopens/",
      },
      {
        label:
          "The Manc: Learners wait for hours as the DVSA website crashes (26 August 2020)",
        url: "https://themanc.com/trending/learner-drivers-frustration-as-dvsa-website-crashes-leaving-thousands-in-queue-to-book-test/",
      },
    ],
  },
  {
    slug: "family-expense-tracker",
    title: "Family expense tracking app",
    draft: true,
  },
  {
    slug: "si-units",
    title: "Interactive display of SI units and their relations",
    draft: true,
  },
  {
    slug: "color-spaces",
    title: "Color spaces research",
    draft: true,
  },
  {
    slug: "dev-workflow-skeleton",
    title: "Dev setup and workflow skeleton (with Claude Code)",
    draft: true,
  },
] as const;

// projects with a page of their own
export const publishedProjects = projects.filter(
  (project): project is Project => !isDraft(project),
);
