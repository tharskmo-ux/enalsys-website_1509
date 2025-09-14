
import { AppHeader } from '@/components/app-header';
import { AppFooter } from '@/components/app-footer';
import { FadeIn } from '@/components/fade-in';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { SectionSeparator } from '@/components/section-separator';
import Link from 'next/link';
import { MapPin, ArrowRight, Briefcase } from 'lucide-react';
import { CtaBanner } from '@/components/cta-banner';

const CareersHero = () => (
  <section className="relative w-full py-12 md:py-16 lg:py-20 bg-background text-foreground">
    <div className="container relative px-4 md:px-6">
      <div className="mx-auto grid max-w-4xl place-items-center gap-6 text-center">
        <FadeIn>
          <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl md:text-5xl">
            Join Our Team
          </h1>
        </FadeIn>
        <FadeIn delay="duration-700">
          <p className="max-w-3xl text-lg text-muted-foreground md:text-xl">
            We are looking for passionate, innovative, and driven individuals to join our growing team. Explore our open positions and find your next career opportunity at <span className="gradient-text font-semibold">Enalsys</span>.
          </p>
        </FadeIn>
      </div>
    </div>
  </section>
);

const JobOpenings = () => (
    <section className="w-full bg-background py-12 md:py-16 lg:py-20">
        <div className="container px-4 md:px-6">
            <div className="mx-auto mb-16 max-w-3xl text-center">
                <FadeIn>
                    <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
                        Current Openings
                    </h2>
                </FadeIn>
            </div>
            <div className="text-center">
              <FadeIn delay="duration-500">
                <p className="text-2xl text-muted-foreground">Coming soon...</p>
              </FadeIn>
            </div>
        </div>
    </section>
);


export default function CareersPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AppHeader />
      <main className="flex-1">
        <CareersHero />
        <SectionSeparator />
        <JobOpenings />
        <CtaBanner />
      </main>
      <AppFooter />
    </div>
  );
}
