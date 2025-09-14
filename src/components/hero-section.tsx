
'use client';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Button } from '@/components/ui/button';
import { FadeIn } from './fade-in';
import Link from 'next/link';

const heroSlides = [
    {
        title: 'Empowering Global Enterprises with Strategic Solutions',
        subtitle: 'From building future-ready Global Capability Centres to transforming procurement and technology into strategic growth engines, we help businesses scale smarter, reduce costs, and gain a competitive edge.',
        buttonText: 'Explore Our Solutions',
        buttonLink: '/#solutions',
        imageUrl: 'https://placehold.co/1920x1080.png',
        aiHint: 'futuristic tech glowing grid'
    },
    {
        title: 'Strategic Global Capability Centres (GCCs)',
        subtitle: 'Establish world-class Global Capability Centres that drive operational excellence, cost optimization, and strategic business growth.',
        buttonText: 'Discover GCC Solutions',
        buttonLink: '/gcc',
        imageUrl: 'https://placehold.co/1920x1080.png',
        aiHint: 'GCC infographic'
    },
    {
        title: 'Efficient Recruitment Process Outsourcing (RPO)',
        subtitle: 'Build a high-performing workforce with end-to-end recruitment solutions that enhance talent quality, accelerate hiring, and reduce costs.',
        buttonText: 'Learn About RPO',
        buttonLink: '/rpo',
        imageUrl: 'https://placehold.co/1920x1080.png',
        aiHint: 'RPO infographic'
    },
];

export function HeroSection() {
  return (
    <section id="home" className="relative w-full">
        <Carousel 
            className="w-full"
            opts={{ loop: true }}
        >
            <CarouselContent>
                {heroSlides.map((slide, index) => (
                    <CarouselItem key={index}>
                        <div 
                            className="relative w-full h-[80vh] md:h-[60vh] lg:h-[70vh] bg-cover bg-center text-foreground"
                            style={{ backgroundImage: `url(${slide.imageUrl})` }}
                            data-ai-hint={slide.aiHint}
                        >
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20" />
                            <div className="container relative h-full px-4 md:px-6">
                                <div className="mx-auto grid max-w-5xl h-full place-items-center gap-8 text-center">
                                    <FadeIn>
                                      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-primary">
                                        {slide.title}
                                      </h1>
                                      <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-primary-foreground">
                                        {slide.subtitle}
                                      </p>
                                       <Button asChild size="lg" className="mt-8 shadow-lg shadow-primary/30 transition-all hover:shadow-primary/50 hover:scale-105">
                                         <Link href={slide.buttonLink}>{slide.buttonText}</Link>
                                       </Button>
                                    </FadeIn>
                                </div>
                            </div>
                        </div>
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10 hidden sm:flex" />
            <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10 hidden sm:flex" />
        </Carousel>
    </section>
  );
}
