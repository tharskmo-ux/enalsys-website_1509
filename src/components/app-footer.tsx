
'use client';

import { Linkedin } from 'lucide-react';
import { Button } from './ui/button';
import Link from 'next/link';
import { ThemeToggle } from './theme-toggle';
import { useState, useEffect } from 'react';

const Logo = () => (
    <Link href="/" className="text-2xl font-bold tracking-wider">
        <div className="gradient-text">
          Enalsys
        </div>
    </Link>
);

export function AppFooter() {
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t bg-background">
      <div className="container py-6">
        <div className="grid gap-8 md:grid-cols-4 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="mb-4 inline-block">
              <Logo />
            </div>
            <p className="text-sm text-muted-foreground">
              Empowering global enterprises with strategic solutions.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Services</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/gcc" className="text-muted-foreground group py-1"><span className="gradient-underline">GCC</span></Link></li>
              <li><Link href="/rpo" className="text-muted-foreground group py-1"><span className="gradient-underline">RPO</span></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="text-muted-foreground group py-1"><span className="gradient-underline">About Us</span></Link></li>
              <li><Link href="/careers" className="text-muted-foreground group py-1"><span className="gradient-underline">Careers</span></Link></li>
              <li><Link href="/contact" className="text-muted-foreground group py-1"><span className="gradient-underline">Contact</span></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/blog" className="text-muted-foreground group py-1"><span className="gradient-underline">Blog</span></Link></li>
              <li><Link href="/case-studies" className="text-muted-foreground group py-1"><span className="gradient-underline">Case Studies</span></Link></li>
               <li><Link href="/newsletters" className="text-muted-foreground group py-1"><span className="gradient-underline">Newsletters</span></Link></li>
              <li><Link href="/faq" className="text-muted-foreground group py-1"><span className="gradient-underline">FAQ</span></Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t flex flex-col items-center gap-4">
          <ThemeToggle />
          <div className="flex flex-col sm:flex-row justify-between items-center w-full">
            <p className="text-sm text-muted-foreground mb-4 sm:mb-0 text-center sm:text-left">
               © {currentYear} <span className="gradient-text font-semibold">Enalsys</span> LLP — Built with Love ❤️ in India
            </p>
            <div className="flex space-x-2">
              <Button variant="ghost" size="icon" asChild>
                <a href="#" aria-label="X">
                   <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" className="fill-current">
                     <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                   </svg>
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="#" aria-label="LinkedIn"><Linkedin className="h-5 w-5" /></a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
