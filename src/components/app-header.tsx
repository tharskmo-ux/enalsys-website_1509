
'use client';

import { Menu } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

const navLinks = [
  { href: '/gcc', label: 'GCC' },
  { href: '/rpo', label: 'RPO' },
  { href: '/about', label: 'About Us' },
  { href: '/careers', label: 'Careers' },
];

const Logo = () => {
    const pathname = usePathname();
    const isActive = pathname === '/';
    return (
      <Link href="/" className="logo text-2xl font-bold tracking-wider">
        <div className="gradient-text">
          Enalsys{isActive && '.'}
        </div>
      </Link>
    );
};

const NavLink = ({ href, label }: { href: string; label: string }) => {
  const pathname = usePathname();
  const isActive = pathname === href;
  
  return (
    <Link
      href={href}
      className={cn(
        'group px-3 py-2 text-foreground/70 transition-colors',
        isActive ? 'active-link' : ''
      )}
    >
      <span className="gradient-underline text-sm font-bold">{label}</span>
    </Link>
  );
};

export function AppHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={cn(
      "sticky top-0 z-50 w-full border-b bg-background/25 backdrop-blur-sm transition-shadow duration-300",
      isScrolled ? 'scrolled-header' : 'border-transparent'
    )}>
      <div className="container header py-4">
        <Logo />

        <div className="hidden md:flex items-center">
            <nav className="nav">
              {navLinks.map((link) => (
                <NavLink key={link.href} {...link} />
              ))}
            </nav>
            <div className="contact-btn">
               <Link href="/contact" passHref>
                 <button className="animated-contact-btn"></button>
               </Link>
            </div>
        </div>

        <div className="flex items-center md:hidden">
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <Logo />
              <div className="my-6 h-px w-full bg-border" />
              <div className="flex flex-col space-y-4">
                {[...navLinks, { href: '/contact', label: 'Contact Us' }].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={cn(
                      'text-sm font-bold text-foreground/80 transition-colors hover:text-primary',
                      pathname === link.href ? 'text-primary font-semibold' : ''
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
