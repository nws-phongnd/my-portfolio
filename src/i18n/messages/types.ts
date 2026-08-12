/**
 * The shape every locale dictionary must satisfy. Declared as an explicit
 * interface (not `typeof en`) on purpose: inferring from `en` would give each
 * string a *literal* type, so a translated `vi.ts` with different strings would
 * no longer be assignable. With this interface, `en`/`vi`/… are all typed as
 * `Dictionary`, which guarantees they share the same keys and gives autocomplete
 * when authoring a translation.
 *
 * Only translatable, rendered text lives here. Non-translatable structural data
 * (Tailwind classes, aspect ratios, "which service is highlighted", asset paths)
 * stays in `src/data/home.ts` and is zipped with these arrays by index at render.
 */

export interface CaseStudyText {
  title: string;
  description: string;
  tags: string[];
}

export interface ProjectText {
  title: string;
  subtitle: string;
}

export interface FeatureText {
  index: string;
  title: string;
  description: string;
}

export interface StatText {
  value: string;
  label: string;
}

export interface FaqText {
  question: string;
  answer: string;
}

export interface OfficeText {
  label: string;
  city: string;
  address: string;
}

export interface Dictionary {
  hero: {
    /** Primary nav labels (order-aligned with the header links). */
    nav: string[];
    contactCta: string;
    tagline: string;
    scroll: string;
  };
  marquee: {
    tags: string[];
  };
  aboutTeam: {
    heading: string;
    intro: string;
    /** Stat counters, rendered as sticky stacking rows (à la `whatYouGet`). */
    stats: StatText[];
  };
  service: {
    heading: string;
    intro: string;
    /** Service titles — no structural data to zip; hover state is local UI
     *  state in `service.tsx`, not per-item data. */
    items: string[];
  };
  caseStudy: {
    heading: string;
    intro: string;
    scroll: string;
    items: CaseStudyText[];
  };
  projects: {
    heading: string;
    intro: string;
    exploreAll: string;
    /** The wide "Exclusive Fan Club App" feature block. */
    feature: ProjectText;
    /** Cards, index-aligned with `projectLayout` in data/home.ts. */
    items: ProjectText[];
  };
  whatYouGet: {
    heading: string;
    subtitle: string;
    intro: string;
    features: FeatureText[];
  };
  faq: {
    heading: string;
    notFinding: string;
    notFindingBody: string;
    items: FaqText[];
  };
  footer: {
    heading: string;
    email: string;
    phone: string;
    newsletterPlaceholder: string;
    newsletterCta: string;
    offices: OfficeText[];
    /** Copyright line, split around the "The W Studio" brand — the brand is a
     *  proper noun rendered (and styled) in the component, not translated. */
    copyright: {
      before: string;
      after: string;
    };
  };
}
