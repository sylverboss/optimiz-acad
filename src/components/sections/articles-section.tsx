import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { content } from '@/lib/content';
import { Button } from '@/components/ui/button';
import { ArrowRight, Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function ArticlesSection() {
  const { title, description, articles, badge: sectionBadge } = content.articles;

  const categoryColors: { [key: string]: string } = {
    'DÉVELOPPEMENT PERSONNEL': 'bg-purple-100 text-purple-700',
    'TRANSFORMATION DE CARRIÈRE': 'bg-green-100 text-green-700',
    'MINDSET': 'bg-orange-100 text-orange-700',
    'COMPÉTENCES FUTURES': 'bg-indigo-100 text-indigo-700',
    'ALIGNEMENT PERSONNEL': 'bg-pink-100 text-pink-700',
    'STRATÉGIE SALARIALE': 'bg-teal-100 text-teal-700',
  };
  
  return (
    <section id="recent-issues" className="py-24 px-4 bg-gradient-to-b from-white to-blue-50/50">
      <div className="container mx-auto">
        <div className="text-center mb-16">
            <Badge variant="secondary" className="bg-primary/10 text-primary mb-4">{sectionBadge}</Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-4" dangerouslySetInnerHTML={{__html: title}}>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {description}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
              <Card key={article.id} className="group bg-white rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col">
                {article.image && (
                  <div className="h-48 overflow-hidden relative">
                    <Image
                      src={article.image.src}
                      alt={article.image.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover w-full h-full"
                      data-ai-hint={article.image.aiHint}
                    />
                  </div>
                )}
                <CardContent className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`${categoryColors[article.category] || 'bg-gray-100 text-gray-700'} px-3 py-1 rounded-full text-xs font-semibold`}>{article.category}</span>
                    <span className="text-gray-400 text-sm flex items-center gap-1"><Clock size={14}/> {article.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed flex-grow">{article.description}</p>
                   <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="flex items-center gap-2">
                        <Image src={article.author.avatar} alt={article.author.name} width={32} height={32} className="w-8 h-8 rounded-full" />
                        <span className="text-sm text-muted-foreground">{article.author.name}</span>
                      </div>
                      <a href="#" className="text-primary font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                        Lire <ArrowRight className="w-3 h-3" />
                      </a>
                    </div>
                </CardContent>
              </Card>
          ))}
        </div>
        <div className="mt-16 text-center">
          <Button size="lg">
              Découvrir tous nos articles
              <ArrowRight />
          </Button>
        </div>
      </div>
    </section>
  );
}
