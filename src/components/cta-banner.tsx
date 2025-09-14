
import { Button } from './ui/button';
import { Mail, Globe, MapPin } from 'lucide-react';
import { FadeIn } from './fade-in';
import Link from 'next/link';

export function CtaBanner() {
  return (
    <section className="w-full bg-primary/5">
      <FadeIn>
        <div className="container flex flex-col items-center justify-center gap-6 px-4 py-12 text-center md:px-6">
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl md:text-5xl">
            Ready to Transform Your Business?
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-muted-foreground">
            <a href="mailto:hello@enalsys.com" className="group flex items-center gap-2">
              <Mail className="h-5 w-5 text-primary" />
              <span className="gradient-underline">hello@enalsys.com</span>
            </a>
            <div className="hidden sm:block">|</div>
            <a href="https://www.enalsys.com" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2">
              <Globe className="h-5 w-5 text-primary" />
              <span className="gradient-underline">www.<span className="gradient-text font-semibold">enalsys</span>.com</span>
            </a>
            <div className="hidden sm:block">|</div>
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              <span>Pune, India</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-4">
            <Button size="lg" asChild className="shadow-lg shadow-primary/30 transition-all hover:shadow-primary/50 hover:scale-105 text-foreground/70">
              <Link href="/contact">Schedule a Consultation</Link>
            </Button>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
