// project lifecycle, earliest stage first; labels are what the detail page shows
export const projectStatusLabels = {
  idea: "Idea",
  prototype: "Prototype",
  "in-progress": "In progress",
  live: "Live",
  completed: "Completed",
  archived: "Archived",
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
    technologies: ["Node.js", "Python", "React"],
    tags: ["Data Science", "Graph Theory", "Linguistics"],
    repoUrl: "https://github.com/aaannorst/SzoTerKep",
    featured: true,
  },
  {
    slug: "portfolio",
    title: "This Portfolio",
    description:
      "Brief development docs of this webpage, guidelines, design decisions",
    technologies: ["Astro"],
    tags: ["Accessibility", "Portfolio", "QA"],
    featured: true,
  },
  {
    slug: "job-search",
    title: "Job Search on Google Maps",
    description: "Interactive job search powered by the Google Maps API",
    technologies: ["Python", "TypeScript", "React", "Google Maps API"],
    tags: ["Job Search", "maps", "service"],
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
