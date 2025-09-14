// This file is now deprecated as the project has been converted to a multi-page static site.
// The new site structure uses a standard HTML layout in each file within the /public directory.
import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import { ScrollControls } from '@/components/scroll-controls';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Enalsys | Empowering Global Enterprises',
  description: 'Empowering Global Enterprises with Strategic Solutions around Capability, Technology, Procurement & Innovation.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="!scroll-smooth" suppressHydrationWarning>
      <head>
        <title>
          <span className="gradient-text">Enalsys</span> | Empowering Global Enterprises
        </title>
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
          <ScrollControls />
        </ThemeProvider>
      </body>
    </html>
  );
}
