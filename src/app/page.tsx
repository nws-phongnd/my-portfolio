import { CaseStudy } from "@/components/sections/case-study";
import { Faq } from "@/components/sections/faq";
import { HeroBanner } from "@/components/sections/hero-banner";
import { MarqueeStrip } from "@/components/sections/marquee-strip";
import { Projects } from "@/components/sections/projects";
import { Service } from "@/components/sections/service";
import { Showcase } from "@/components/sections/showcase";
import { SiteFooter } from "@/components/sections/site-footer";
import { WhatYouGet } from "@/components/sections/what-you-get";

export default function Home() {
  return (
    <main className="flex flex-col bg-white">
      <HeroBanner />
      <MarqueeStrip />
      <Showcase />
      <Service />
      <CaseStudy />
      <Projects />
      <WhatYouGet />
      <Faq />
      <SiteFooter />
    </main>
  );
}
