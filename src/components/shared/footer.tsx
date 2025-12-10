
import { content } from '@/lib/content';
import { Mail, MessageSquareText, Phone, Linkedin, Youtube, Facebook, Star } from 'lucide-react';
import Link from 'next/link';

const iconMap = {
  mail: Mail,
  whatsapp: MessageSquareText,
  support: Phone,
  linkedin: Linkedin,
  youtube: Youtube,
  facebook: Facebook,
};

export default function Footer() {
  const { brand, columns, legal } = content.footer;

  return (
    <footer className="bg-background text-foreground/80 pt-24 pb-8 px-4 md:px-6">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
                <Star className="h-6 w-6 text-primary" />
                <h3 className="text-xl font-bold tracking-wider text-foreground">
                    {brand.name}
                </h3>
            </Link>
            <p className="text-sm">{brand.description}</p>
          </div>

          {columns.map((column) => (
            <div key={column.title} className="space-y-4">
              <h4 className="font-semibold text-foreground tracking-wider">{column.title}</h4>
              <ul className="space-y-3">
                {column.links.map((link) => {
                  const Icon = link.icon ? iconMap[link.icon as keyof typeof iconMap] : null;
                  return (
                    <li key={link.text}>
                      <Link href={link.href} className="flex items-center gap-2 hover:text-primary transition-colors text-sm">
                        {Icon && <Icon className="h-4 w-4" />}
                        {link.text}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-8 mt-12">
            <div className="flex flex-col sm:flex-row justify-between items-center text-sm">
                <p className="text-muted-foreground order-2 sm:order-1 mt-4 sm:mt-0">
                    {legal.copyright.replace('{year}', new Date().getFullYear().toString())}
                </p>
                <div className="flex items-center gap-4 order-1 sm:order-2">
                    {legal.links.map((link) => (
                        <Link key={link.text} href={link.href} className="hover:text-primary transition-colors">
                            {link.text}
                        </Link>
                    ))}
                </div>
            </div>
        </div>
      </div>
    </footer>
  );
}
