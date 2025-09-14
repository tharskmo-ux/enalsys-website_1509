
import { AppHeader } from '@/components/app-header';
import { AppFooter } from '@/components/app-footer';
import { FadeIn } from '@/components/fade-in';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Shield, Users, Award, Zap, Bot, Layers, Search, UserCheck, BarChart, GitMerge, Building2 } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { CtaBanner } from '@/components/cta-banner';
import { SectionSeparator } from '@/components/section-separator';
import Link from 'next/link';
import { EngagementModels } from '@/components/engagement-models';

const GccHero = () => (
  <section id="home" className="relative w-full py-12 md:py-16 lg:py-20 bg-background text-foreground">
    <div className="container relative px-4 md:px-6">
      <div className="mx-auto grid max-w-5xl place-items-center gap-8 text-center">
        <FadeIn>
          <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl md:text-5xl">
            Strategic Global Capability Centres (GCCs)
          </h1>
        </FadeIn>
        <FadeIn delay="duration-700">
          <p className="max-w-3xl text-lg text-muted-foreground md:text-xl">
            Establish world-class Global Capability Centres that drive operational excellence, cost optimization, and strategic business growth.
          </p>
           <p className="max-w-3xl mt-4 text-md text-muted-foreground md:text-lg">
            Leverage India's talent advantage and our proven expertise to build scalable, efficient, and high-performing global operations.
          </p>
        </FadeIn>
      </div>
    </div>
  </section>
);

const GccIntro = () => (
  <section className="w-full bg-background py-12 md:py-16 lg:py-20">
    <div className="container px-4 md:px-6">
      <FadeIn>
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-primary">
            The Strategic Imperative of a Global Capability Centre
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            In today's hyper-competitive market, a Global Capability Centre is more than a cost-saving initiative—it's a strategic asset. A well-executed GCC acts as a hub for innovation, talent, and operational excellence, enabling your enterprise to scale rapidly, access specialized skills, and operate 24/7. At <span className="gradient-text font-semibold">Enalsys</span>, we transform this potential into your reality.
          </p>
          <p className="mt-6 text-lg text-muted-foreground">
            Enalsys combines start-up agility with disciplined operating practices to set up reliable, cost-effective GCCs — from pilot to scale.
          </p>
        </div>
      </FadeIn>
    </div>
  </section>
);

interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
}

const services: Service[] = [
  {
    icon: Layers,
    title: 'GCC Strategy & Advisory',
    description: 'Crafting a bespoke GCC roadmap aligned with your business objectives, including location analysis, financial modeling, and risk assessment.',
  },
  {
    icon: Building2,
    title: 'GCC Design & Setup',
    description: 'End-to-end execution, from legal entity setup and real estate acquisition to IT infrastructure and operational readiness.',
  },
  {
    icon: Search,
    title: 'Talent Acquisition & Onboarding',
    description: 'Leveraging AI-driven sourcing and our extensive network to hire and onboard top-tier talent that fits your culture.',
  },
  {
    icon: BarChart,
    title: 'GCC Optimization & Enhancement',
    description: 'Continuously improving your GCC operations through process automation, performance analytics, and capability expansion.',
  },
  {
    icon: UserCheck,
    title: 'Interim & Fractional Leadership',
    description: 'Providing experienced leadership to guide your GCC during its critical setup phase or through strategic transitions.',
  },
  {
    icon: GitMerge,
    title: 'Continuous GCC Management',
    description: 'Comprehensive management services covering HR, payroll, and Procurement operations for sustained success.',
  },
];

const GccServices = () => (
  <section className="w-full bg-background py-12 md:py-16 lg:py-20">
    <div className="container px-4 md:px-6">
      <div className="mx-auto mb-16 max-w-3xl text-center">
        <FadeIn>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-primary">
            Our End-to-End GCC Services
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            We provide a holistic suite of services to support you at every stage of your GCC journey, from initial concept to mature, high-impact operations.
          </p>
        </FadeIn>
      </div>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <FadeIn key={service.title} delay={`duration-${500 + index * 100}`}>
            <Card className="flex h-full flex-col text-center transition-all duration-300 gradient-border-bottom-on-hover hover:-translate-y-1">
              <CardHeader>
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <service.icon className="h-8 w-8" />
                </div>
                <CardTitle>{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          </FadeIn>
        ))}
      </div>
    </div>
  </section>
);


interface Advantage {
    icon: LucideIcon;
    title: string;
    description: string;
}

const advantages: Advantage[] = [
    {
        icon: Users,
        title: 'Global Talent, Local Insights',
        description: 'Access a global talent pool with our nuanced understanding of the local Indian employment landscape.',
    },
    {
        icon: Shield,
        title: 'Robust Governance & Risk Management',
        description: 'Implement proven frameworks for compliance, security, and operational resilience from day one.',
    },
    {
        icon: Zap,
        title: 'Agile & Scalable Models',
        description: 'Our flexible engagement models are designed to adapt and scale as your business needs evolve.',
    },
    {
        icon: CheckCircle,
        title: 'End-to-End Partnership',
        description: 'We are your dedicated partner through the entire lifecycle, ensuring long-term value and success.',
    },
];

const GccAdvantage = () => (
    <section id="why-us" className="w-full bg-background py-12 md:py-16 lg:py-20">
        <div className="container px-4 md:px-6">
            <div className="mx-auto mb-16 max-w-3xl text-center">
                <FadeIn>
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-primary">
                        Why Partner with <span className="gradient-text font-semibold">Enalsys</span> for Your GCC?
                    </h2>
                    <p className="mt-4 text-muted-foreground md:text-lg">
                        We combine strategic foresight with executional excellence to deliver GCCs that are not just cost centers, but value-creation engines.
                    </p>
                </FadeIn>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
                {advantages.map((feature, index) => (
                    <FadeIn key={feature.title} delay={`duration-${500 + index * 100}`}>
                        <div className="flex items-start gap-4">
                            <div
                                className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                                <feature.icon className="h-6 w-6"/>
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold">{feature.title}</h3>
                                <p className="mt-1 text-muted-foreground">{feature.description}</p>
                            </div>
                        </div>
                    </FadeIn>
                ))}
            </div>
        </div>
    </section>
);


export default function GccPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AppHeader />
      <main className="flex-1">
        <GccHero />
        <SectionSeparator />
        <GccIntro />
        <SectionSeparator />
        <GccServices />
        <SectionSeparator />
        <GccAdvantage />
        <SectionSeparator />
        <EngagementModels />
        <CtaBanner />
      </main>
      <AppFooter />
    </div>
  );
}

    
