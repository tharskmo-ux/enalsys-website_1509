
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Layers, Briefcase, Users, Bot, CheckCircle } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { FadeIn } from './fade-in';
import Link from 'next/link';

interface Solution {
  id: string;
  href: string;
  icon: LucideIcon;
  title: string;
  services: string[];
}

const solutions: Solution[] = [
  {
    id: 'gcc',
    href: '/gcc',
    icon: Layers,
    title: 'GCC Solutions',
    services: ['Strategic Planning', 'Virtual Team Set-up', 'Talent Acquisition', 'Operational Set-up'],
  },
  {
    id: 'rpo',
    href: '/rpo',
    icon: Users,
    title: 'RPO',
    services: ['End-to-End Recruitment', 'AI Sourcing', 'Talent Onboarding', 'Flexible Models'],
  },
];

export function CoreSolutions() {
  return (
    <section id="solutions" className="w-full bg-background py-12 md:py-16 lg:py-20">
      <div className="container px-4 md:px-6">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl md:text-5xl">
              Our Core Solutions
            </h2>
            <p className="mt-4 text-muted-foreground md:text-lg">
              Comprehensive services designed to transform your business operations and drive sustainable growth.
            </p>
          </FadeIn>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {solutions.map((solution, index) => (
            <FadeIn key={solution.title} delay={`duration-${500 + index * 150}`}>
              <Card id={solution.id} className="flex h-full flex-col transition-all duration-300 gradient-border-bottom-on-hover hover:-translate-y-1">
                <CardHeader className="flex-row items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <solution.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <CardTitle>{solution.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="flex-1">
                  <ul className="space-y-3">
                    {solution.services.map((service) => (
                      <li key={service} className="flex items-center gap-3">
                        <CheckCircle className="h-5 w-5 text-primary" />
                        <span className="text-muted-foreground">{service}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="w-full justify-center">
                   <Link href={solution.href} className="learn-more-button-slide"></Link>
                </CardFooter>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
