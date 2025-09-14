

// This file is now deprecated as the project has been converted to a multi-page static site.
// The new homepage is located at /public/index.html.
// Please refer to the files in the /public directory for the new site structure.
import { AppHeader } from '@/components/app-header';
import { HeroSection } from '@/components/hero-section';
import { WhoWeAre } from '@/components/who-we-are';
import { CoreSolutions } from '@/components/core-solutions';
import { WhyChooseEnalsys } from '@/components/why-choose-enalsys';
import { SectorsWeServe } from '@/components/sectors-we-serve';
import { CtaBanner } from '@/components/cta-banner';
import { SectionSeparator } from '@/components/section-separator';
import { AppFooter } from '@/components/app-footer';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AppHeader />
      <main className="flex-1">
        <HeroSection />
        <SectionSeparator />
        <WhoWeAre />
        <SectionSeparator />
        <CoreSolutions />
        <SectionSeparator />
        <WhyChooseEnalsys />
        <SectionSeparator />
        <SectorsWeServe />
        <CtaBanner />
      </main>
      <AppFooter />
    </div>
  );
}
