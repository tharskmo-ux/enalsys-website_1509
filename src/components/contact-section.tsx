
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ContactForm } from './contact-form';
import { FadeIn } from './fade-in';

export function ContactSection() {
  return (
    <section id="contact" className="w-full bg-background py-12 md:py-16 lg:py-20">
      <div className="container px-4 md:px-6">
        <FadeIn>
          <div className="mx-auto grid max-w-5xl items-center gap-12">
            <div className="space-y-6 text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-primary">
                Get in Touch
              </h2>
              <p className="mx-auto max-w-3xl text-muted-foreground md:text-lg">
                Ready to transform your business? Let's start the conversation about how we can help you achieve your strategic objectives.
              </p>
               <p className="mx-auto max-w-3xl text-muted-foreground md:text-lg">
                Our team of experts is standing by to provide personalized guidance and solutions tailored to your unique needs.
              </p>
            </div>
            <Card className="w-full max-w-xl mx-auto transition-all duration-300 gradient-border-bottom-on-hover hover:-translate-y-1">
              <CardHeader>
                <CardTitle>Contact Form</CardTitle>
                <CardDescription>Let us know how we can help.</CardDescription>
              </CardHeader>
              <CardContent>
                <ContactForm />
              </CardContent>
            </Card>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
