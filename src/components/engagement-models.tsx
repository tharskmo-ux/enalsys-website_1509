
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock, CheckCircle, ArrowRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { FadeIn } from './fade-in';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface Model {
  id: string;
  title: string;
  description: string;
  benefits: string[];
}

const models: Model[] = [
  {
    id: 'bott',
    title: 'Build–Operate–Transform–Transfer (BOTT)',
    description: 'We build and run your GCC, modernize processes and tech, then transfer it to you.',
    benefits: ['Accelerated modernization', 'Outcome-linked milestones', 'Change management built-in', 'Day‑1 readiness at transfer'],
  },
  {
    id: 'managed',
    title: 'Managed Services GCC',
    description: 'We run dedicated or shared operations under SLAs while you focus on outcomes.',
    benefits: ['Fast time-to-value', 'Predictable costs', 'Elastic capacity', 'Continuous improvement'],
  },
  {
    id: 'greenfield',
    title: 'Greenfield GCC (Wholly Owned)',
    description: 'You set up and run a fully owned center for maximum control and IP protection.',
    benefits: ['Full control and compliance', 'Enterprise-grade security', 'Tailored culture and ways of working', 'Long-term value creation'],
  },
  {
    id: 'jv',
    title: 'Joint Venture (JV) GCC',
    description: 'Co-own and co-govern a center with a partner to with shared expertise',
    benefits: ['Local compliance advantage', 'Blended leadership', 'Market entry acceleration'],
  },
];

export function EngagementModels() {
  return (
    <section id="engagement-models" className="w-full bg-background py-12 md:py-16 lg:py-20">
      <div className="container px-4 md:px-6">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl md:text-5xl">
              Engagement Models
            </h2>
            <p className="mt-4 text-muted-foreground md:text-lg">
              Flexible, scalable partnership models designed to meet your specific business objectives, risk appetite, and speed-to-market needs.
            </p>
          </FadeIn>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
          {models.map((model, index) => (
            <FadeIn key={model.id} delay={`duration-${500 + index * 100}`}>
              <Card className="flex h-full flex-col transition-all duration-300 gradient-border-bottom-on-hover hover:-translate-y-1">
                <CardHeader>
                  <CardTitle className="text-center text-primary">{model.title}</CardTitle>
                  <CardDescription className="pt-2">{model.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 space-y-4">
                  <ul className="space-y-2">
                    {model.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 mt-0.5 text-primary flex-shrink-0" />
                        <span className="text-muted-foreground">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                   <Link 
                        href={`/engagement-models#${model.id}`} 
                        className='learn-more-link'
                    >
                        Learn More
                        <span className="arrow-container">
                            <ArrowRight className="h-4 w-4" />
                        </span>
                    </Link>
                </CardFooter>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
