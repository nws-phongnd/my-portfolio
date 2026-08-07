import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "doc-udi",
    title: "Doc-Udi",
    description:
      "A collaborative documentation platform with real-time editing and a plugin system. Built to make team knowledge easy to write and easier to find.",
    tags: ["Next.js", "TypeScript", "PostgreSQL"],
    link: "https://example.com",
    repo: "https://github.com/your-username/doc-udi",
  },
  {
    slug: "stellar-ui",
    title: "Stellar UI",
    description:
      "A themeable React component library with design tokens and full dark-mode support, shipped as a versioned package.",
    tags: ["React", "Tailwind CSS", "Storybook"],
    link: "https://example.com",
    repo: "https://github.com/your-username/stellar-ui",
  },
  {
    slug: "orbit-cli",
    title: "Orbit CLI",
    description:
      "A developer CLI that scaffolds and deploys full-stack apps in one command, with sensible defaults and zero config.",
    tags: ["Node.js", "TypeScript", "CLI"],
    repo: "https://github.com/your-username/orbit-cli",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
