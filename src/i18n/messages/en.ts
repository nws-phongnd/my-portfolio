import type { Dictionary } from "@/i18n/messages/types";

/**
 * English copy for the home page. This is the source-of-truth dictionary; to
 * add a language, copy this file to `<code>.ts`, translate the strings (leave
 * the keys and array order untouched), and register it in `../dictionaries.ts`.
 */
export const en: Dictionary = {
  hero: {
    nav: ["Work", "Service", "About"],
    contactCta: "Contact",
    tagline:
      "Strategy and design that actually make real sense for your growing brand.",
    scroll: "Scroll",
  },
  marquee: {
    tags: [
      "Mobile App Design",
      "Web App Design",
      "Brand Systems",
      "UI / UX",
      "Product Strategy",
    ],
  },
  aboutTeam: {
    heading: "About the Team",
    intro:
      "We're a multidisciplinary design team inside Newwave Solution. From product thinking to the last pixel, we partner with startups and enterprises to ship digital products that look sharp and actually work.",
    stats: [
      { value: "120+", label: "Projects delivered" },
      { value: "10+", label: "Years of experience" },
      { value: "60+", label: "Happy clients" },
      { value: "12", label: "In-house designers" },
    ],
  },
  service: {
    heading: "Service",
    intro:
      "Design from scratch, redesign, or product improvement. We follow industry standards and create the best UI UX design for both App & Website.",
    items: ["Web app development", "Mobile app development", "Brand Website"],
  },
  caseStudy: {
    heading: "Our Special Case Study",
    intro:
      "Design from scratch, redesign, or product improvement. We follow industry standards and create the best UI UX design for both App & Website.",
    scroll: "Scroll",
    items: [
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
      {
        title: "CashCraft App",
        description:
          "Interface design for a personal finance app that makes spending insights feel effortless.",
        tags: ["Mobile", "Fintech"],
      },
    ],
  },
  projects: {
    heading: "Project",
    intro:
      "Have questions about our services? Please fill out the form and we'll get back to you as soon as possible.",
    exploreAll: "Explore All Work",
    feature: {
      title: "Exclusive Fan Club App",
      subtitle: "Have questions about our services?",
    },
    items: [
      { title: "Dating App", subtitle: "Have questions about our services?" },
      { title: "Dating App", subtitle: "Have questions about our services?" },
      { title: "Dating App", subtitle: "Have questions about our services?" },
      { title: "Dating App", subtitle: "Have questions about our services?" },
      { title: "Dating App", subtitle: "Have questions about our services?" },
      { title: "Dating App", subtitle: "Have questions about our services?" },
    ],
  },
  whatYouGet: {
    heading: "What Will You Get",
    subtitle: "When using our UI/UX development service?",
    intro:
      "The W studio is recognized for serving modern business needs and delivering the best-in-class solutions at a competitive cost across the globe. Here's why we can be the best choice when it comes to building websites & apps:",
    features: [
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
    ],
  },
  faq: {
    heading: "Have Some Questions?",
    notFinding: "Not finding answers?",
    notFindingBody:
      "Reach out anytime. We're happy to answer any questions before you commit to working together.",
    items: [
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
    ],
  },
  footer: {
    heading: "Let's Talk",
    email: "thewstudio@com.vn",
    phone: "+84 98 531 0203",
    newsletterPlaceholder: "Your Email Address",
    newsletterCta: "Get Notified",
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
    copyright: {
      before: "Copyright © 2024",
      after: "All rights reserved.",
    },
  },
};
