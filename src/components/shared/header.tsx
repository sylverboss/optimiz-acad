import { Star } from 'lucide-react';
import { content } from '@/lib/content';

export default function Header() {
  const { title } = content.header;
  return (
    <header className="py-4 px-4 md:px-6 lg:px-8 border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Star className="h-6 w-6 text-primary" />
          <h1 className="text-xl md:text-2xl font-headline tracking-wider text-foreground">
            {title}
          </h1>
        </div>
      </div>
    </header>
  );
}
