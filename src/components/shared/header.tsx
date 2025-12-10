
'use client';

import { Star } from 'lucide-react';
import { content } from '@/lib/content';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

export default function Header() {
  const { title, navLinks, contactButton } = content.header;
  const pathname = usePathname();

  return (
    <header className="py-4 px-4 md:px-6 lg:px-8 border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Star className="h-6 w-6 text-primary" />
          <h1 className="text-xl md:text-2xl font-headline tracking-wider text-foreground">
            {title}
          </h1>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.text}
                href={link.href}
                className={cn(
                  "text-foreground/80 hover:text-primary transition-colors relative",
                  {
                    "text-primary font-semibold": isActive,
                    "text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-500 to-orange-500 animate-text-spotlight": link.specialEffect && !isActive,
                  }
                )}
              >
                {link.text}
              </Link>
            )
          })}
        </nav>
        <div className="hidden md:block">
            <Button asChild>
                <a href={contactButton.href}>{contactButton.text}</a>
            </Button>
        </div>
      </div>
    </header>
  );
}
