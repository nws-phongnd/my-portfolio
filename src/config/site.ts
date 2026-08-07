export const siteConfig = {
  name: "NWS-Designer",
  title: "NWS-Designer — Personal Portfolio",
  description:
    "Personal portfolio showcasing projects, skills, and experience.",
  url: "https://example.com",
  author: {
    name: "NWS-Designer",
    email: "nws-designer@example.com",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Contact", href: "/contact" },
  ],
  social: {
    github: "https://github.com/your-username",
    linkedin: "https://linkedin.com/in/your-username",
  },
} as const;

export type SiteConfig = typeof siteConfig;
