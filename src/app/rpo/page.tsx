
'use client';

import { AppHeader } from '@/components/app-header';
import { AppFooter } from '@/components/app-footer';
import { FadeIn } from '@/components/fade-in';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, Bot, UserCheck, GitMerge, Scaling, Clock, Award, CircleDollarSign, Mail, Globe, MapPin } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Link from 'next/link';
import { SectionSeparator } from '@/components/section-separator';


const RpoHero = () => (
  <section id="home" className="relative w-full py-12 md:py-16 lg:py-20 bg-background text-foreground">
    <div className="container relative px-4 md:px-6">
      <div className="mx-auto grid max-w-4xl place-items-center gap-6 text-center">
        <FadeIn>
          <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl md:text-5xl">
            Efficient Recruitment Process Outsourcing (RPO) Services
          </h1>
        </FadeIn>
        <FadeIn delay="duration-700">
          <p className="max-w-3xl text-lg text-muted-foreground md:text-xl">
            Build a high-performing workforce with end-to-end recruitment solutions that enhance talent quality, accelerate hiring, and reduce costs.
          </p>
           <p className="max-w-3xl mt-4 text-md text-muted-foreground md:text-lg">
            Leverage advanced sourcing technologies and our proven methodologies to deliver scalable, efficient, and results-driven recruitment outcomes.
          </p>
        </FadeIn>
        <FadeIn delay="duration-1000">
            <div className="flex justify-center mt-8">
                <Button size="lg" asChild className="text-foreground shadow-lg shadow-primary/30 transition-all hover:shadow-primary/50 hover:scale-105">
                    <Link href="/contact">Start your RPO Journey</Link>
                </Button>
            </div>
        </FadeIn>
      </div>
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
    icon: Briefcase,
    title: 'Recruitment Services',
    description: 'End-to-end management of the recruitment lifecycle, from sourcing to hiring.',
  },
  {
    icon: Bot,
    title: 'AI Driven Sourcing & Screening',
    description: 'Leveraging cutting-edge AI to identify and screen top candidates with precision.',
  },
  {
    icon: UserCheck,
    title: 'Talent Onboarding & Compliance',
    description: 'Ensuring a smooth onboarding experience and full compliance with all regulations.',
  },
  {
    icon: GitMerge,
    title: 'Flexible Staffing Models',
    description: 'Adaptable staffing solutions to meet your project-based or long-term needs.',
  },
];

const RpoServices = () => (
  <section className="w-full bg-background py-12 md:py-16 lg:py-20">
    <div className="container px-4 md:px-6">
      <div className="mx-auto mb-12 max-w-3xl text-center">
        <FadeIn>
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl md:text-5xl">
            Efficient Recruitment Process Outsourcing (RPO) Services
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Comprehensive recruitment solutions designed to optimize your talent acquisition strategy and deliver exceptional hiring outcomes.
          </p>
        </FadeIn>
      </div>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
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


const RpoApproach = () => {
    const steps = [
        { number: "01", title: "Requirement Assessment", description: "Deep dive into your hiring needs, culture, and business goals." },
        { number: "02", title: "Talent Sourcing", description: "Utilizing a multi-channel approach to attract a diverse pool of qualified candidates." },
        { number: "03", title: "Screening & Assessment", description: "Rigorous evaluation to ensure the best fit for skills and culture." },
        { number: "04", title: "Interview Coordination", description: "Seamlessly managing interview schedules and communication." },
        { number: "05", title: "Onboarding Support", description: "Facilitating a smooth transition for new hires into your organization." },
    ];

    return (
        <section className="w-full bg-background py-12 md:py-16 lg:py-20">
            <div className="container px-4 md:px-6">
                <div className="mx-auto mb-12 max-w-3xl text-center">
                    <FadeIn>
                        <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl md:text-5xl">
                           Our RPO Approach
                        </h2>
                        <p className="mt-4 text-lg text-muted-foreground">
                           A proven methodology that ensures efficient, high-quality recruitment outcomes tailored to your specific needs.
                        </p>
                    </FadeIn>
                </div>
                <div className="grid gap-6 md:gap-8">
                     {steps.map((step, index) => (
                        <FadeIn key={step.title} delay={`duration-${500 + index * 100}`}>
                            <Card className="flex flex-col md:flex-row items-start gap-6 rounded-lg border p-6 transition-all duration-300 gradient-border-bottom-on-hover hover:-translate-y-1">
                               <div className="flex items-center gap-4">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-primary text-primary font-bold text-xl">
                                        {step.number}
                                    </div>
                                    <h3 className="text-xl font-bold md:hidden">{step.title}</h3>
                               </div>
                               <div>
                                   <h3 className="text-xl font-bold hidden md:block">{step.title}</h3>
                                   <p className="mt-2 text-muted-foreground">{step.description}</p>
                               </div>
                            </Card>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    )
}

interface Capability {
  icon: LucideIcon;
  title: string;
  description: string;
}

const capabilities: Capability[] = [
  { icon: Scaling, title: 'Scalable Solutions', description: 'Flexible RPO models that grow with your business demands.' },
  { icon: Clock, title: 'Faster Time-to-Hire', description: 'Streamlined processes to fill critical roles in record time.' },
  { icon: Award, title: 'Improved Quality of Hire', description: 'Access to a wider, pre-vetted talent pool for better hiring decisions.' },
  { icon: CircleDollarSign, title: 'Cost Optimization', description: 'Reduce recruitment costs through optimized processes and economies of scale.' },
];

const RpoCapabilities = () => (
    <section className="w-full bg-background py-12 md:py-16 lg:py-20">
        <div className="container px-4 md:px-6">
            <div className="mx-auto mb-12 max-w-3xl text-center">
                <FadeIn>
                    <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl md:text-5xl">
                        Functions & Capabilities
                    </h2>
                    <p className="mt-4 text-muted-foreground md:text-lg">
                        Experience measurable improvements in your recruitment outcomes with our data-driven RPO solutions.
                    </p>
                </FadeIn>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                {capabilities.map((capability, index) => (
                    <FadeIn key={capability.title} delay={`duration-${500 + index * 100}`}>
                        <div className="flex flex-col items-center text-center p-6 rounded-lg transition-all duration-300 h-full gradient-border-bottom-on-hover hover:-translate-y-1">
                            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mb-6">
                                <capability.icon className="h-8 w-8" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">{capability.title}</h3>
                            <p className="text-muted-foreground">{capability.description}</p>
                        </div>
                    </FadeIn>
                ))}
            </div>
        </div>
    </section>
);


const RpoCta = () => (
    <section className="w-full py-12 md:py-16 lg:py-20 bg-primary/5">
        <div className="container px-4 md:px-6">
            <FadeIn>
                <div className="mx-auto max-w-3xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
                        Ready to Build Your Recruitment?
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        Partner with us to revolutionize your talent acquisition strategy and achieve exceptional hiring outcomes. Let's discuss how our RPO services can drive your business forward.
                    </p>
                     <div className="mt-8 flex justify-center">
                         <Button size="lg" asChild className="text-foreground shadow-lg shadow-primary/30 transition-all hover:shadow-primary/50 hover:scale-105">
                             <Link href="/contact">Start Your Journey</Link>
                         </Button>
                    </div>
                </div>
                <div className="mt-10 mx-auto max-w-4xl grid grid-cols-1 sm:grid-cols-3 gap-8 text-muted-foreground">
                     <a href="mailto:hello@enalsys.com" className="group flex items-center justify-center gap-3">
                        <Mail className="h-5 w-5 text-primary" />
                        <span className="gradient-underline">hello@enalsys.com</span>
                     </a>
                     <a href="https://www.enalsys.com" target="_blank" rel="noopener noreferrer" className="group flex items-center justify-center gap-3">
                        <Globe className="h-5 w-5 text-primary" />
                        <span className="gradient-underline">www.<span className="gradient-text font-semibold">enalsys</span>.com</span>
                     </a>
                     <div className="flex items-center justify-center gap-3">
                        <MapPin className="h-5 w-5 text-primary" />
                        <span>Pune, India</span>
                     </div>
                </div>
            </FadeIn>
        </div>
    </section>
);


export default function RpoPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AppHeader />
      <main className="flex-1">
        <RpoHero />
        <SectionSeparator />
        <RpoServices />
        <SectionSeparator />
        <RpoApproach />
        <SectionSeparator />
        <RpoCapabilities />
        <RpoCta />
      </main>
      <AppFooter />
    </div>
  );
}
