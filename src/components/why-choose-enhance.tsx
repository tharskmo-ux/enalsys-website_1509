
import { Award, Users, BarChart, Zap, Shield, CheckSquare } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { FadeIn } from './fade-in';

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: Award,
    title: 'Proven Excellence',
    description: 'A track record of delivering successful outcomes for global enterprises.',
  },
  {
    icon: Users,
    title: 'Expert Team',
    description: 'A dedicated team of industry veterans and functional experts.',
  },
  {
    icon: BarChart,
    title: 'Measurable Impact',
    description: 'Focus on data-driven strategies that deliver tangible business results.',
  },
  {
    icon: Zap,
    title: 'Rapid Deployment',
    description: 'Agile and efficient processes to get your operations running faster.',
  },
  {
    icon: Shield,
    title: 'Risk Mitigation',
    description: 'Robust frameworks to identify and manage potential risks effectively.',
  },
  {
    icon: CheckSquare,
    title: 'End-to-End Support',
    description: 'Comprehensive partnership from strategy to execution and beyond.',
  },
];

export function WhyChooseThinkconvex() {
  return (
    <section id="why-us" className="w-full bg-background py-12 md:py-16 lg:py-20">
      <div className="container px-4 md:px-6">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl md:text-5xl">
              Why Choose <span className="gradient-text">Thinkconvex</span>?
            </h2>
            <p className="mt-4 text-muted-foreground md:text-lg">
              We are committed to your success, providing the expertise and support you need to thrive in a global market.
            </p>
          </FadeIn>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <FadeIn key={feature.title} delay={`duration-${500 + index * 100}`}>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <feature.icon className="h-6 w-6" />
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
}
