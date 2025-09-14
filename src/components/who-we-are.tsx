
import { FadeIn } from './fade-in';
import { Button } from './ui/button';
import Link from 'next/link';

export function WhoWeAre() {
  return (
    <section id="about" className="w-full bg-background pt-12 pb-8 md:pb-12 lg:pb-16">
      <div className="container px-4 md:px-6">
        <div className="grid gap-12 md:grid-cols-1 md:gap-16">
          <FadeIn>
            <div className="space-y-6 max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl md:text-5xl">
                Who We Are
              </h2>
              <p className="text-muted-foreground md:text-lg">
                We are the next-generation consulting and capability partner for the AI era — bringing the best talent, updated capabilities, and future-ready strategies to help global enterprises build, scale, and optimize from India.
              </p>
              <p className="text-muted-foreground md:text-lg">
                By fusing human expertise with AI, we turn complexity into clarity, and strategy into results — delivering sustainable growth, efficiency, and a decisive competitive edge.
              </p>
               <div className="flex justify-center pt-3">
                 <Link href="/about" passHref>
                   <button className="learn-more-button-slide"></button>
                 </Link>
               </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
