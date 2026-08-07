/**
 * Content for the home page, transcribed from the Figma design
 * "NWS_Internal_Portfolio-Website" (node 2256:10887, the full Home frame).
 * This is the design's own placeholder/marketing copy — edit freely to make
 * it real. Kept out of the components so copy changes don't touch layout.
 */

export const marqueeTags = [
  "Mobile App Design",
  "Web App Design",
  "Brand Systems",
  "UI / UX",
  "Product Strategy",
];

export const services = [
  { title: "Web app development", active: false },
  { title: "Mobile app development", active: true },
  { title: "Brand Website", active: false },
];

export interface CaseStudy {
  title: string;
  description: string;
  tags: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    title: "Dating App",
    description:
      "An inspiration archive for creatives to save, organize, and revisit references in a more immersive way.",
    tags: ["UI/UX", "Web App"],
  },
  {
    title: "Retainer Portal",
    description:
      "A client-facing portal that gives every retainer full visibility and streamlined communication.",
    tags: ["UI/UX", "Dashboard"],
  },
  {
    title: "CashCraft App",
    description:
      "Interface design for a personal finance app that makes spending insights feel effortless.",
    tags: ["Mobile", "Fintech"],
  },
];

export interface ProjectCard {
  title: string;
  subtitle: string;
  /** Tailwind bg utility for the media placeholder, echoing the design. */
  mediaClassName: string;
  /** Relative box height, so the grid keeps the design's varied rhythm. */
  aspect: "tall" | "short" | "square";
}

export const projects: ProjectCard[] = [
  { title: "Dating App", subtitle: "Have questions about our services?", mediaClassName: "bg-[#dcf94b]", aspect: "tall" },
  { title: "Dating App", subtitle: "Have questions about our services?", mediaClassName: "bg-gradient-to-br from-neutral-100 via-sky/30 to-cobalt/20", aspect: "short" },
  { title: "Dating App", subtitle: "Have questions about our services?", mediaClassName: "bg-neutral-200", aspect: "square" },
  { title: "Dating App", subtitle: "Have questions about our services?", mediaClassName: "bg-neutral-100", aspect: "square" },
  { title: "Dating App", subtitle: "Have questions about our services?", mediaClassName: "bg-neutral-100", aspect: "square" },
  { title: "Dating App", subtitle: "Have questions about our services?", mediaClassName: "bg-neutral-100", aspect: "square" },
];

export interface Feature {
  index: string;
  title: string;
  description: string;
}

export const features: Feature[] = [
  {
    index: "01",
    title: "Unparalleled User Experience",
    description:
      "Our designs are crafted to provide users with an exceptional and memorable interaction, setting your brand apart from the competition.",
  },
  {
    index: "02",
    title: "Build Trust and Credibility",
    description:
      "A polished, consistent interface signals professionalism and earns the confidence of the people who use your product.",
  },
  {
    index: "03",
    title: "Faster Time to Market",
    description:
      "A systemized design process and reusable components mean we ship high-quality work in a fraction of the usual time.",
  },
  {
    index: "04",
    title: "Scalable Design Systems",
    description:
      "Token-driven components grow with your product, so new features stay consistent without slowing the team down.",
  },
  {
    index: "05",
    title: "Accessible by Default",
    description:
      "We build to WCAG standards from day one — keyboard, contrast, and screen-reader support baked in, not bolted on.",
  },
  {
    index: "06",
    title: "Data-Informed Decisions",
    description:
      "Every flow is validated against real usage and analytics, so the design choices are backed by evidence, not guesswork.",
  },
];

export interface Faq {
  question: string;
  answer: string;
}

export const faqs: Faq[] = [
  {
    question: "Do you take on small projects?",
    answer:
      "Absolutely. Whether it's a single landing page or a quick redesign, we scope the work to fit — no project is too small.",
  },
  {
    question: "Can you work with an existing brand?",
    answer:
      "We're flexible. Whether you need a complete identity or just a standout landing page, we'll tailor our process to fit your scope — without compromising quality.",
  },
  {
    question: "What happens after I reach out?",
    answer:
      "We'll schedule a short call to understand your goals, then send a tailored proposal with scope, timeline, and cost.",
  },
  {
    question: "What's your typical project timeline?",
    answer:
      "Most projects run 4–8 weeks depending on scope. We'll give you a concrete timeline before any work begins.",
  },
];

export const contact = {
  email: "thewstudio@com.vn",
  phone: "+84 98 531 0203",
  offices: [
    {
      label: "Head Office",
      city: "Hanoi",
      address:
        "1F, 4F, 10F, Mitec building, Duong Dinh Nghe street, Yen Hoa ward, Cau Giay district, Hanoi city, Vietnam",
    },
    {
      label: "Brand Office",
      city: "Tokyo",
      address: "1-chōme-11-8 Yushima, Bunkyo City, Tokyo 113-0034, Japan",
    },
  ],
};
