import { content } from '@/lib/content';

export default function Footer() {
  const { copyright } = content.footer;
  return (
    <footer className="py-6 px-4 md:px-6 border-t">
      <div className="container mx-auto text-center text-muted-foreground">
        <p>{copyright.replace('{year}', new Date().getFullYear().toString())}</p>
      </div>
    </footer>
  );
}
