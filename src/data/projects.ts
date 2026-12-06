export interface Project {
  slug: string;
  title: string;
  description: string;
  technologies: string[];
  tags: string[];
  repoUrl?: string;
  role?: string;
  status?: string;
  image?: {
    src: string;
    alt: string;
  };
}

export const projects: Project[] = [
  {
    slug: "szoterkep",
    title: "Project - SzóTérKép®",
    description:
      "An interactive Graph-of-Words* of the Hungarian language with custom (text) comparisons and metrics",
    technologies: ["NodeJS", "Python", "React"],
    tags: ["Data Science", "Graph Theory", "Linguistics"],
  },
  {
    slug: "portfolio",
    title: "This Portfolio",
    description:
      "Brief development docs of this webpage, guidelines, design decisions",
    technologies: ["Astro", "AlpineJS", "GitHub Pages"],
    tags: ["Blog", "Portfolio", "QA"],
  },
  {
    slug: "job-search",
    title: "Job Search on GoogleMaps",
    description: "Interactive job search powered by GoogleMaps API",
    technologies: ["Python", "TypeScript", "React", "GoogleMaps API"],
    tags: ["Job Search", "maps", "service"],
  },
  {
    slug: "webscraping",
    title: "Webscraping with Python for data visualization",
    description: "Automated infographics generation, with trained AI agent",
    technologies: ["Python", "D3js", "React"],
    tags: ["Web", "Data Visualization", "Analytics"],
  },
] as const;
