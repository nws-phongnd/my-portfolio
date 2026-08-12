import { AboutTeam } from "@/components/sections/about-team";
import { CaseStudy } from "@/components/sections/case-study";
import { Faq } from "@/components/sections/faq";
import { HeroBanner } from "@/components/sections/hero-banner";
import { MarqueeStrip } from "@/components/sections/marquee-strip";
import { Projects } from "@/components/sections/projects";
import { Service } from "@/components/sections/service";
import { Showcase } from "@/components/sections/showcase";
import { SiteFooter } from "@/components/sections/site-footer";
import { WhatYouGet } from "@/components/sections/what-you-get";
import { PortfolioIntro } from "@/components/sections/portfolio-intro";
import { getDictionary } from "@/i18n/dictionaries";

export default async function Home() {
  const dict = await getDictionary();

  return (
    <>
      <PortfolioIntro />
      <main className="flex flex-col bg-white">
        <HeroBanner content={dict.hero} />
        <MarqueeStrip content={dict.marquee} />
        <AboutTeam content={dict.aboutTeam} />
        <Showcase />
        <Service content={dict.service} />
        <CaseStudy content={dict.caseStudy} />
        <Projects content={dict.projects} />
        <WhatYouGet content={dict.whatYouGet} />
        <Faq content={dict.faq} />
        <SiteFooter content={dict.footer} />
      </main>
    </>
  );
}
