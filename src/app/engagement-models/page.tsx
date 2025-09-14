
'use client';

import React,
{ useState, useRef } from 'react';
import { AppHeader } from '@/components/app-header';
import { AppFooter } from '@/components/app-footer';
import { FadeIn } from '@/components/fade-in';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CheckCircle, ArrowRight, Landmark, Network, UserSearch, GitMerge, Building2, PlayCircle, Star, Shuffle, FileText, Server, Users, BarChart, Handshake, Scale, Route, Recycle, Layers, Briefcase, TrendingUp, Zap, Target, Shield, type LucideIcon, GitBranch, GanttChart, ListTree, FileCheck2, ScaleBalance, AlertTriangle, KeyRound, Rocket, Globe } from 'lucide-react';
import { SectionSeparator } from '@/components/section-separator';
import Link from 'next/link';
import { DecisionGuide } from '@/components/decision-guide';

const models = [
    {
        id: 'greenfield',
        title: 'Greenfield (Wholly-Owned)',
        description: 'Enterprise sets up its own legal entity, hires talent, builds facilities, and runs the center as an internal extension.',
        cta: 'Plan a Greenfield Build',
        details: {
            'How it works': [
                { title: 'Entity Setup', icon: Landmark, points: ['Incorporation', 'Registrations', 'Banking', 'Compliance'] },
                { title: 'Facility/IT', icon: Network, points: ['Office space', 'Network infrastructure', 'Security setup', 'Workplace tools'] },
                { title: 'Talent Acquisition', icon: UserSearch, points: ['Direct hiring', 'Employer branding', 'Leadership placement', 'Function-wise ramp-up'] },
                { title: 'Operational Integration', icon: GitMerge, points: ['Governance model', 'Process harmonization', 'ERP/HRIS/ITSM integration'] },
            ],
            'Operating Structure': [
                { title: 'Leadership & Ownership', icon: Briefcase, points: ['Site leadership', 'Functional heads', 'Shared services & CoEs', 'Process ownership stays with enterprise'], fullWidth: true, centered: true }
            ],
            'Commercials & Governance': [
                { title: 'Cost Model', icon: Scale, points: ['Internal cost center', 'Capex for setup', 'Opex for steady state', 'Long-term scale/location savings'] },
                 { title: 'Oversight', icon: FileCheck2, points: ['Enterprise-led steering councils', 'Regular audit & compliance cadence', 'KPIs tied to global targets'] }
            ],
            'Risks': [
                { title: 'Challenges', icon: AlertTriangle, points: ['Longer time-to-value', 'Upfront capital expenditure', 'Regulatory complexity', 'Requires significant leadership bandwidth'] }
            ],
            'Best Fit For': [
                { title: 'Ideal Scenarios', icon: Target, points: ['Long-term strategic scale', 'High IP sensitivity', 'Tight cultural alignment and control needed'] }
            ],
        }
    },
    {
        id: 'bott',
        title: 'Build–Operate–Transform–Transfer (BOTT)',
        description: 'A partner builds and runs the center, transforms it to a mature state, then transfers the entity, teams, and assets to you.',
        cta: 'Explore BOT/BOTT Pathways',
        details: {
            'How it works': [
                { title: 'Build', icon: Building2, points: ['Location strategy', 'Entity setup', 'Team hiring', 'Infrastructure & tooling'] },
                { title: 'Operate', icon: PlayCircle, points: ['Deliver to SLAs', 'Stabilize processes', 'Institutionalize knowledge', 'Baseline KPIs'] },
                { title: 'Transform', icon: Star, points: ['Process automation', 'Cloud modernization', 'Capability uplift', 'Model refinement'] },
                { title: 'Transfer', icon: Shuffle, points: ['Novate contracts', 'Hand over assets/IP', 'Leadership transition', 'Day-1 readiness'] },
            ],
            'Operating Structure': [
                { title: 'Leadership Model', icon: Briefcase, points: ['Partner-led during build/operate', 'Joint governance established', 'Enterprise assumes full control post-transfer'] }
            ],
            'Commercials & Governance': [
                 { title: 'Pricing Structure', icon: Scale, points: ['Milestone-based build fees', 'Managed-service rates during operate', 'Pre-agreed transfer fees', 'Outcome-linked elements in BOTT'] },
                 { title: 'Framework', icon: FileCheck2, points: ['Joint steering committee', 'Clear exit criteria & KT gates', 'Risk logs & compliance checks'] }
            ],
            'Risks': [
                { title: 'Potential Issues', icon: AlertTriangle, points: ['Transition complexity', 'Cultural assimilation challenges', 'Change management overhead'] }
            ],
            'Best Fit For': [
                { title: 'Ideal Scenarios', icon: Target, points: ['Need for speed to market', 'Risk-mitigated scale-up', 'Desire for eventual ownership', 'First-time market entry'] }
            ],
        }
    },
    {
        id: 'managed',
        title: 'Managed Services',
        description: 'A provider operates a dedicated or shared center for defined functions under SLAs, letting you focus on outcomes.',
        cta: 'Explore Managed Services',
        details: {
            'How it works': [
                { title: 'Scope & Contract', icon: FileText, points: ['Define processes, volumes, SLAs/XLAs', 'Set security/compliance minima'] },
                { title: 'Service Delivery', icon: Server, points: ['Provider-managed talent & tooling', 'Use of standardized playbooks', 'CI/automation pipeline'] },
                { title: 'Scaling', icon: Users, points: ['Elastic capacity', 'Leverage multi-tenant best practices', 'Client-specific controls'] },
            ],
            'Operating Structure': [
                 { title: 'Model', icon: Briefcase, points: ['Provider-led delivery towers and CoEs', 'Client retains strategy and policy ownership'] }
            ],
            'Commercials & Governance': [
                { title: 'Pricing', icon: Scale, points: ['Per-FTE or per-transaction pricing', 'Outcome-based models', 'Gainshare for efficiency improvements'] },
                { title: 'Oversight', icon: FileCheck2, points: ['Monthly/quarterly service reviews', 'CSAT/VoC monitoring', 'CI roadmap tracking'] }
            ],
            'Risks': [
                { title: 'Challenges', icon: AlertTriangle, points: ['Lower direct control over operations', 'Potential for vendor lock-in', 'Data/IP security concerns'] }
            ],
            'Best Fit For': [
                { title: 'Ideal Scenarios', icon: Target, points: ['Standardized operations', 'Need for predictable costs', 'Rapid capacity without building a captive'] }
            ],
        }
    },
    {
        id: 'jv',
        title: 'Joint Venture (JV)',
        description: 'Enterprise and a partner co-own and co-govern the GCC, sharing investment, risks, and returns.',
        cta: 'Assess a JV for Your Market Entry',
        details: {
            'How it works': [
                { title: 'JV Formation', icon: Handshake, points: ['Define equity split & board structure', 'Establish reserved matters', 'Structure IP and brand usage rights'] },
                { title: 'Blended Operations', icon: BarChart, points: ['Combine leadership teams', 'Leverage local partner advantages', 'Apply global enterprise standards'] },
            ],
            'Operating Structure': [
                { title: 'Model', icon: Briefcase, points: ['JV board oversight', 'Joint management across delivery, finance, compliance'] }
            ],
            'Commercials & Governance': [
                { title: 'Financials', icon: Scale, points: ['Capital contributions by both parties', 'Profit/loss sharing agreements', 'JV leadership incentives'] },
                 { title: 'Oversight', icon: FileCheck2, points: ['Shareholders Agreement (SHA)', 'Dispute resolution mechanisms', 'Audit rights & exit/flip options'] }
            ],
            'Risks': [
                { title: 'Challenges', icon: AlertTriangle, points: ['Potential for misalignment', 'Slower decision velocity', 'Governance complexity'] }
            ],
            'Best Fit For': [
                { title: 'Ideal Scenarios', icon: Target, points: ['Market entry needing local navigation', 'Operations in regulated sectors', 'Ecosystem plays with strategic partners'] }
            ],
        }
    },
    {
        id: 'carve-out',
        title: 'Carve-Out',
        description: 'Carve out specific functions into a new or existing GCC for consolidation, modernization, and efficiency.',
        cta: 'Plan a Carve-Out and Transform',
        details: {
            'How it works': [
                { title: 'Due Diligence', icon: Scale, points: ['Process inventory & mapping', 'Application landscape analysis', 'Role & risk assessment'] },
                { title: 'Transition & Migration', icon: Route, points: ['Ring-fence scope', 'Rebadge/rehire talent', 'Knowledge & platform migration', 'Stabilize run-state'] },
                { title: 'Transformation', icon: Recycle, points: ['Standardize processes', 'Automate workflows', 'Re-platform for scale and resilience'] },
            ],
            'Operating Structure': [
                { title: 'Model', icon: Briefcase, points: ['GCC towers with a transformation PMO', 'Dedicated CoEs for excellence', 'Enterprise retains policy ownership'] }
            ],
            'Commercials & Governance': [
                { title: 'Pricing', icon: Scale, points: ['Transition fees', 'Managed run-state rates', 'Outcome-linked gainshare for savings'] },
                 { title: 'Oversight', icon: FileCheck2, points: ['Transition Service Agreements (TSAs)', 'Robust change control', 'Benefit tracking & phased sign-offs'] }
            ],
            'Risks': [
                { title: 'Challenges', icon: AlertTriangle, points: ['Knowledge loss during transition', 'Employee attrition', 'Discovery of hidden tech debt'] }
            ],
            'Best Fit For': [
                { title: 'Ideal Scenarios', icon: Target, points: ['Consolidating scattered operations', 'Modernizing legacy processes', 'Pre/post-M&A optimization'] }
            ],
        }
    },
    {
        id: 'gainshare',
        title: 'Gainshare / Vested',
        description: 'A partnership where the provider\'s compensation is directly tied to achieving mutually agreed-upon outcomes and value.',
        cta: 'Design a Vested Partnership',
        details: {
            'How it works': [
                { title: 'Value Discovery', icon: TrendingUp, points: ['Jointly identify key value levers (e.g., cost, speed, quality)', 'Establish baseline metrics'] },
                { title: 'Outcome-Based SOW', icon: FileText, points: ['Define desired outcomes, not just tasks', 'Structure pricing model based on shared risk/reward'] },
                { title: 'Continuous Improvement', icon: Zap, points: ['Provider is incentivized to innovate', 'Regularly review and adjust targets'] },
            ],
            'Operating Structure': [
                { title: 'Model', icon: Briefcase, points: ['Highly collaborative partnership', 'Focus on "What" vs. "How"', 'Requires high degree of trust'] }
            ],
            'Commercials & Governance': [
                { title: 'Pricing', icon: Scale, points: ['Fee reduction for missed targets', 'Bonuses for exceeding targets', 'Can be layered on other models (e.g., Managed Services)'] },
                { title: 'Oversight', icon: FileCheck2, points: ['Joint governance to measure outcomes', 'Transparent data sharing', 'Clear principles for negotiation'] }
            ],
            'Risks': [
                { title: 'Challenges', icon: AlertTriangle, points: ['Difficult to define and measure all outcomes', 'Requires a major mindset shift from traditional outsourcing'] }
            ],
            'Best Fit For': [
                { title: 'Ideal Scenarios', icon: Target, points: ['Complex processes with clear value levers', 'Long-term partnerships', 'When innovation and continuous improvement are key'] }
            ],
        }
    },
    {
        id: 'hybrid',
        title: 'Hybrid / GCC-Assist',
        description: 'A tailored blend of models—e.g., start with Managed Services, evolve to BOTT, or split towers (owned vs. sourced).',
        cta: 'Build a Phased Hybrid Roadmap',
        details: {
            'How it works': [
                { title: 'Phased Strategy', icon: Layers, points: ['Map target-state model', 'Stage transitions with clear gates', 'Decide what to own vs. source'] },
                { title: 'Blended Operations', icon: GitMerge, points: ['Keep IP-heavy/core work captive', 'Outsource utility/variable workloads for elasticity'] },
            ],
            'Operating Structure': [
                { title: 'Model', icon: Briefcase, points: ['Dual operating model with strong integration mechanisms (common taxonomy, data, tooling)'] }
            ],
            'Commercials & Governance': [
                { title: 'Pricing', icon: Scale, points: ['Mixed—internal costs for captive part', 'Managed-service or outcome pricing for sourced part'] },
                { title: 'Oversight', icon: FileCheck2, points: ['Unified steering committee', 'Dual scorecards', 'Dependency and risk registers across all towers'] }
            ],
            'Risks': [
                { title: 'Challenges', icon: AlertTriangle, points: ['Interface friction and accountability gaps', 'Increased governance complexity'] }
            ],
            'Best Fit For': [
                { title: 'Ideal Scenarios', icon: Target, points: ['Need for maximum flexibility', 'Staged investment approach', 'Varying control requirements by function'] }
            ],
        }
    },
];

const Hero = () => (
    <section id="overview" className="relative w-full py-20 md:py-28 lg:py-32 bg-background text-foreground">
        <div className="container relative px-4 md:px-6">
            <div className="mx-auto grid max-w-4xl place-items-center gap-6 text-center">
                <FadeIn>
                    <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl md:text-6xl">
                        Global Capability Center (GCC) Models
                    </h1>
                </FadeIn>
                <FadeIn delay="duration-700">
                    <p className="max-w-3xl text-lg text-muted-foreground md:text-xl">
                        Tailored pathways for enterprises to scale, innovate, and transform.
                    </p>
                </FadeIn>
            </div>
        </div>
    </section>
);

const GccSpectrum = () => {
    const checklist = [
      { text: 'IP Control', detail: 'Own it', icon: Shield },
      { text: 'Speed', detail: 'Build fast', icon: Zap },
      { text: 'New Markets', detail: 'Partner smart', icon: Handshake },
      { text: 'Legacy Ops', detail: 'Transform', icon: Recycle },
      { text: 'Risk Appetite', detail: 'Share or invest', icon: Scale },
    ];
  
    return (
      <section id="spectrum" className="w-full bg-background py-12 md:py-16 lg:py-20">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <FadeIn>
              <div className="space-y-6">
                <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">The GCC Model Spectrum</h2>
                <p className="text-muted-foreground md:text-lg">
                    Different enterprises need different approaches—some prioritize speed, others control, and many seek flexibility or risk-sharing.
                </p>
                <div className="space-y-4">
                  {checklist.map((item) => (
                    <div key={item.text} className="flex items-center justify-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <item.icon className="h-5 w-5" />
                      </div>
                      <p className="text-lg">
                        <span className="font-semibold">{item.text}</span>
                        <ArrowRight className="inline-block mx-2 h-4 w-4" />
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
                 <p className="text-muted-foreground md:text-lg pt-4">
                    GCCs are no longer cost centers—they are strategic hubs for scale, innovation, and efficiency. Find the pathway that aligns with your business goals.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    );
};

const ModelsSection = () => (
    <section id="models" className="w-full bg-background py-12 md:py-16 lg:py-20">
        <div className="container px-4 md:px-6">
             <div className="mx-auto mb-16 max-w-3xl text-center">
                <FadeIn>
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-primary">
                        Find Your Fit: GCC Engagement Models
                    </h2>
                    <p className="mt-4 text-muted-foreground md:text-lg">
                        From full ownership to strategic partnerships, each GCC model offers a unique balance of control, speed, and investment. Explore the details to find the pathway that best aligns with your enterprise goals.
                    </p>
                </FadeIn>
            </div>
            <FadeIn delay="duration-500">
                 <Accordion type="single" collapsible className="w-full max-w-4xl mx-auto">
                    {models.map(model => (
                        <AccordionItem value={model.id} key={model.id} className="border-b-0 mb-4">
                             <AccordionTrigger className="w-full text-left hover:no-underline p-6 bg-card rounded-lg transition-all duration-300 hover:shadow-lg hover:-translate-y-1 [&[data-state=open]]:rounded-b-none">
                                <div className="w-full">
                                    <h3 className="text-primary text-xl md:text-2xl font-semibold">{model.title}</h3>
                                    <p className="pt-2 text-base text-muted-foreground text-left">{model.description}</p>
                                </div>
                            </AccordionTrigger>
                            <AccordionContent className="bg-card rounded-b-lg">
                                <div className="p-6 pt-0 space-y-8">
                                    {Object.entries(model.details).map(([key, value]) => (
                                        <div key={key}>
                                            <h4 className="font-semibold text-lg mb-4 text-primary/90">{key.charAt(0).toUpperCase() + key.slice(1)}</h4>
                                            <div className={`grid grid-cols-1 md:grid-cols-2 ${model.id === 'bott' && key === 'How it works' ? 'lg:grid-cols-4' : 'lg:grid-cols-3'} gap-6`}>
                                                {Array.isArray(value) && value.map((item: any, index: number) => (
                                                    <Card key={index} className={`flex flex-col p-4 bg-background/50 ${(item.fullWidth && (key === 'How it works')) ? 'md:col-span-2 lg:col-span-4' : ''} ${(item.fullWidth && (key !== 'How it works')) ? 'md:col-span-2 lg:col-span-3' : ''}`}>
                                                      <CardHeader className={`p-2 ${item.centered ? 'text-center' : ''} ${item.fullWidth ? 'text-center' : ''}`}>
                                                        <div className="flex items-center gap-3 mb-2">
                                                            {item.icon && <item.icon className="h-6 w-6 text-accent flex-shrink-0" />}
                                                            <CardTitle className="text-base font-semibold">{item.title}</CardTitle>
                                                        </div>
                                                      </CardHeader>
                                                      <CardContent className={`p-2 flex-1 ${item.fullWidth ? 'md:columns-2' : ''}`}>
                                                        <ul className="space-y-2">
                                                            {item.points.map((point: string) => (
                                                                <li key={point} className="flex items-start gap-2">
                                                                    <CheckCircle className="h-4 w-4 mt-1 text-primary flex-shrink-0" />
                                                                    <span className="text-muted-foreground">{point}</span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                      </CardContent>
                                                    </Card>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                    <div className="pt-4 text-center">
                                        <Button asChild size="lg">
                                            <Link href="/contact">{model.cta} <ArrowRight className="ml-2 h-4 w-4" /></Link>
                                        </Button>
                                    </div>
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </FadeIn>
        </div>
    </section>
);

export default function EngagementModelsPage() {
    return (
        <div className="flex min-h-screen flex-col bg-background">
            <AppHeader />
            <main className="flex-1">
                <Hero />
                <SectionSeparator />
                <GccSpectrum />
                <SectionSeparator />
                <ModelsSection />
            </main>
            <AppFooter />
        </div>
    );
}
