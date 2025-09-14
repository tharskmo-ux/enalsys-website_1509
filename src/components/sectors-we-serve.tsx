
import { CircleDollarSign, Stethoscope, Cpu, Factory, ShoppingCart, Construction, Phone, Car } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { FadeIn } from './fade-in';

interface Sector {
  icon: LucideIcon;
  name: string;
}

const sectors: Sector[] = [
  { icon: CircleDollarSign, name: 'BFSI' },
  { icon: Stethoscope, name: 'Healthcare' },
  { icon: Cpu, name: 'Software & Tech' },
  { icon: Factory, name: 'Manufacturing' },
  { icon: ShoppingCart, name: 'Retail & E-Com' },
  { icon: Construction, name: 'Infrastructure' },
  { icon: Phone, name: 'Telecom' },
  { icon: Car, name: 'Automotive' },
];

export function SectorsWeServe() {
  return (
    <section id="sectors" className="w-full bg-background py-12 md:py-16 lg:py-20">
      <div className="container px-4 md:px-6">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl md:text-5xl">
              Sectors We Serve
            </h2>
            <p className="mt-4 text-muted-foreground md:text-lg">
              Our expertise spans a wide range of industries, delivering tailored solutions for unique challenges.
            </p>
          </FadeIn>
        </div>
        <FadeIn delay="duration-700">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 justify-items-center gap-8">
            {sectors.map((sector) => (
              <div key={sector.name} className="sector-card gradient-border-bottom-on-hover">
                <sector.icon />
                <div className="sector-card__content">
                  <p className="sector-card__title gradient-text">{sector.name}</p>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
