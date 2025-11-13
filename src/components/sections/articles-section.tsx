import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const articles = [
  {
    id: "article1",
    title: "The Art of the Career Pivot",
    description: "Thinking of a change? Here’s how to make your move seamless and successful."
  },
  {
    id: "article2",
    title: "5 Skills to Future-Proof Your Career",
    description: "Stay ahead of the curve by developing these critical abilities for tomorrow's job market."
  },
  {
    id: "article3",
    title: "From Peer to Leader: A Guide",
    description: "Stepping into management? Learn the keys to earning respect and leading effectively."
  }
];

export default function ArticlesSection() {
  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-headline tracking-tight text-foreground sm:text-4xl md:text-5xl">
            Recent Transformations
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Get inspired by stories and strategies from our community.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => {
            const articleImage = PlaceHolderImages.find(p => p.id === article.id);
            return (
              <Card key={article.id} className="overflow-hidden flex flex-col group bg-background">
                {articleImage && (
                  <div className="overflow-hidden">
                    <Image
                      src={articleImage.imageUrl}
                      alt={articleImage.description}
                      width={600}
                      height={400}
                      className="object-cover w-full h-48 group-hover:scale-105 transition-transform duration-300"
                      data-ai-hint={articleImage.imageHint}
                    />
                  </div>
                )}
                <div className="flex flex-col flex-grow p-6">
                    <CardHeader className="p-0">
                      <CardTitle className="font-headline tracking-wide">{article.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0 pt-2 flex-grow">
                      <CardDescription>{article.description}</CardDescription>
                    </CardContent>
                    <CardFooter className="p-0 pt-4">
                       <Button variant="link" className="p-0 text-accent">
                        Read More <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </CardFooter>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
