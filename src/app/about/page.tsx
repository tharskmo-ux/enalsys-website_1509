
import { AppHeader } from '@/components/app-header';
import { AppFooter } from '@/components/app-footer';
import { FadeIn } from '@/components/fade-in';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { CtaBanner } from '@/components/cta-banner';
import { Linkedin } from 'lucide-react';
import { SectionSeparator } from '@/components/section-separator';
import Image from 'next/image';

const AboutHero = () => (
    <section className="relative w-full py-12 md:py-16 lg:py-20 bg-background text-foreground">
        <div className="container relative px-4 md:px-6">
            <div className="mx-auto grid max-w-4xl place-items-center gap-6 text-center">
                <FadeIn>
                    <div className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl leading-tight md:leading-snug">
                        <div className="text-primary">About</div>
                        <div className="gradient-text">Enalsys</div>
                    </div>
                </FadeIn>
                <FadeIn delay="duration-700">
                    <div className="max-w-3xl text-lg text-muted-foreground md:text-xl space-y-4 mt-8">
                        <p>
                            <span className="gradient-text font-semibold">Enalsys</span> is a next-generation consulting and capability partner built for the AI era. We help global enterprises build, scale, and optimize their operations from India — delivering speed, precision, and future-ready solutions in a world where technology is rewriting the rules.
                        </p>
                        <p>
                            By combining world-class talent with cutting-edge AI capabilities, we bridge the gap between vision and execution. Our intelligent, self-sustaining models turn complexity into clarity and ambition into measurable, lasting impact.
                        </p>
                    </div>
                </FadeIn>
            </div>
        </div>
    </section>
);

const MissionVision = () => (
    <section className="w-full bg-background py-12 md:py-16 lg:py-20">
        <div className="container px-4 md:px-6">
            <div className="grid gap-16 md:grid-cols-2 md:gap-12">
                <FadeIn>
                    <div className="text-center md:text-left">
                        <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">Our Mission</h2>
                        <p className="mt-4 text-lg text-muted-foreground">
                            To empower global enterprises with the best talent, cutting-edge capabilities, and AI-driven innovation, delivering intelligent, self-sustaining solutions that turn strategy into impact, complexity into clarity, and ambition into enduring success.
                        </p>
                    </div>
                </FadeIn>
                <FadeIn delay="duration-700">
                     <div className="text-center md:text-left">
                        <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">Our Vision</h2>
                        <p className="mt-4 text-lg text-muted-foreground">
                            To be the world's most trusted partner, where intelligence meets technology and networks drive impact—delivering breakthrough solutions that unlock possibilities, inspire innovation, and transform how businesses succeed globally.
                        </p>
                    </div>
                </FadeIn>
            </div>
        </div>
    </section>
);

const teamMembers = [
    {
        name: "Harshad Mohgaonkar",
        title: "Co-Founder",
        imageUrl: "https://storage.googleapis.com/gemini-studio-assets/project-images/d2a3d333-14b5-4b71-9ca7-16035e165432.png",
        aiHint: "professional woman portrait",
        social: {
            linkedin: "#",
        }
    },
    {
        name: "Mandar Pande",
        title: "Co-Founder",
        imageUrl: "https://storage.googleapis.com/gemini-studio-assets/project-images/5176b17c-a496-41e3-b328-91b45281e041.png",
        aiHint: "professional man portrait",
        social: {
            linkedin: "#",
        }
    },
    {
        name: "Rituja Pande",
        title: "Co-Founder",
        imageUrl: "https://storage.googleapis.com/gemini-studio-assets/project-images/d2a3d333-14b5-4b71-9ca7-16035e165432.png",
        aiHint: "professional woman portrait",
        social: {
            linkedin: "#",
        }
    },
    {
        name: "Ruchira Mohgaonkar",
        title: "Co-Founder",
        imageUrl: "https://storage.googleapis.com/gemini-studio-assets/project-images/d2a3d333-14b5-4b71-9ca7-16035e165432.png",
        aiHint: "professional woman portrait",
        social: {
            linkedin: "#",
        }
    },
];

const LeadershipTeam = () => (
    <section className="w-full bg-background py-12 md:py-16 lg:py-20">
        <div className="container px-4 md:px-6">
            <div className="mx-auto mb-16 max-w-3xl text-center">
                <FadeIn>
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-primary">
                        Meet Our Leadership
                    </h2>
                    <p className="mt-4 text-muted-foreground md:text-lg">
                        Our team of seasoned experts is dedicated to driving your success.
                    </p>
                </FadeIn>
            </div>
            <div className="flex flex-col items-center gap-8">
                <div className="flex flex-wrap justify-center gap-8">
                    {teamMembers.slice(0, 2).map((member, index) => (
                        <FadeIn key={member.name} delay={`duration-${500 + index * 150}`}>
                            <div className="leadership-card-container">
                                <svg width="0" height="0" style={{ position: 'absolute' }}>
                                  <defs>
                                    <linearGradient id="linkedin-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                      <stop offset="0%" style={{ stopColor: 'hsl(var(--primary))', stopOpacity: 1 }} />
                                      <stop offset="100%" style={{ stopColor: 'hsl(var(--accent))', stopOpacity: 1 }} />
                                    </linearGradient>
                                  </defs>
                                </svg>
                                <div className="leadership-card">
                                    <div className="leadership-card__initial-content">
                                        <p className="leadership-card__title">{member.title}</p>
                                    </div>
                                    <div className="leadership-card__hover-content">
                                        <Image src={member.imageUrl} alt={member.name} width={120} height={120} className="leadership-card__image" data-ai-hint={member.aiHint} />
                                        <p className="leadership-card__name">{member.name}</p>
                                        <p className="leadership-card__title">{member.title}</p>
                                        <a href={member.social.linkedin} aria-label="LinkedIn" className="leadership-card__linkedin">
                                            <Linkedin />
                                        </a>
                                        <div className="leadership-card__dot"></div>
                                    </div>
                                </div>
                            </div>
                        </FadeIn>
                    ))}
                </div>
                <div className="flex flex-wrap justify-center gap-8">
                    {teamMembers.slice(2, 4).map((member, index) => (
                        <FadeIn key={member.name} delay={`duration-${800 + index * 150}`}>
                            <div className="leadership-card-container">
                                <div className="leadership-card">
                                     <div className="leadership-card__initial-content">
                                        <p className="leadership-card__title">{member.title}</p>
                                    </div>
                                    <div className="leadership-card__hover-content">
                                        <Image src={member.imageUrl} alt={member.name} width={120} height={120} className="leadership-card__image" data-ai-hint={member.aiHint} />
                                        <p className="leadership-card__name">{member.name}</p>
                                        <p className="leadership-card__title">{member.title}</p>
                                        <a href={member.social.linkedin} aria-label="LinkedIn" className="leadership-card__linkedin">
                                            <Linkedin />
                                        </a>
                                        <div className="leadership-card__dot"></div>
                                    </div>
                                </div>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </div>
    </section>
);


export default function AboutPage() {
    return (
        <div className="flex min-h-screen flex-col bg-background">
            <AppHeader />
            <main className="flex-1">
                <AboutHero />
                <SectionSeparator />
                <MissionVision />
                <SectionSeparator />
                <LeadershipTeam />
                <CtaBanner />
            </main>
            <AppFooter />
        </div>
    );
}
