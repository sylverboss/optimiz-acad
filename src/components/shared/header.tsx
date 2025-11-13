import { Sparkles } from 'lucide-react';

export default function Header() {
  return (
    <header className="py-4 px-4 md:px-6 lg:px-8 border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-accent" />
          <h1 className="text-xl md:text-2xl font-headline tracking-wider text-foreground">
            Career Transformation Hub
          </h1>
        </div>
      </div>
    </header>
  );
}
