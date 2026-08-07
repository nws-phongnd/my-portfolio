export interface Project {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  link?: string;
  repo?: string;
}

export interface Skill {
  name: string;
  /** Optional grouping label, e.g. "Frontend", "Backend", "Tooling". */
  category?: string;
}

export interface Experience {
  company: string;
  role: string;
  /** Human-readable range, e.g. "Jul 2022 — Aug 2022". */
  period: string;
  description: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface Hero {
  eyebrow: string;
  name: string;
  tagline: string;
  bio: string;
}
