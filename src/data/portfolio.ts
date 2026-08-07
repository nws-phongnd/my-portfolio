import type { Experience, Hero, Skill, SocialLink } from "@/types";

import { projects } from "./projects";

export { projects } from "./projects";

/**
 * Single source of truth for portfolio CONTENT — intentionally free of any
 * styling or theme concern. Themes change how this renders; they never change
 * what it says. Edit this file to make the site yours.
 */

export const hero: Hero = {
  eyebrow: "A message from earth",
  name: "Jay",
  tagline: "Hello fellow galaxy member",
  bio: "I'm a software engineer who likes turning fuzzy problems into calm, well-crafted products. I care about performance, thoughtful interfaces, and code that the next person can actually read.",
};

export const skills: Skill[] = [
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "TypeScript", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "PostgreSQL", category: "Backend" },
  { name: "GraphQL", category: "Backend" },
  { name: "Redis", category: "Backend" },
  { name: "Docker", category: "Tooling" },
  { name: "AWS", category: "Tooling" },
  { name: "Git", category: "Tooling" },
  { name: "CI/CD", category: "Tooling" },
];

export const experiences: Experience[] = [
  {
    company: "Microsoft",
    role: "SDE Intern",
    period: "Jul 2022 — Aug 2022",
    description:
      "Built internal tooling for a platform team, shipping a dashboard used daily by engineers to track service health.",
  },
  {
    company: "Nebula Labs",
    role: "Frontend Engineer",
    period: "2023 — Present",
    description:
      "Lead the design system and web performance work, cutting page load time in half and standardizing UI across products.",
  },
];

export const socials: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/your-username" },
  { label: "LinkedIn", href: "https://linkedin.com/in/your-username" },
  { label: "Instagram", href: "https://instagram.com/your-username" },
  { label: "Behance", href: "https://behance.net/your-username" },
];

export const contact = {
  email: "you@example.com",
  blurb: "Have a project in mind, or just want to say hi? Send a signal.",
};

export const portfolio = {
  hero,
  skills,
  projects,
  experiences,
  socials,
  contact,
};

export type Portfolio = typeof portfolio;
