'use client';

import { AppHeader } from '@/components/app-header';
import { AppFooter } from '@/components/app-footer';
import { ContactSection } from '@/components/contact-section';

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AppHeader />
      <main className="flex-1">
        <ContactSection />
      </main>
      <AppFooter />
    </div>
  );
}
