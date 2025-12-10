
'use client';

import Header from '@/components/shared/header';
import Footer from '@/components/shared/footer';
import { Card } from '@/components/ui/card';
import { ArrowRight, Quote, Search, X } from 'lucide-react';
import SectionWrapper from '@/components/shared/section-wrapper';
import { Button } from '@/components/ui/button';
import { content } from '@/lib/content';

export default function ClarifiePage() {
  const { hero, noiseVsSilence, quote, rightQuestions, cta } = content.clarifiePage;
  
  return (
    <div className="flex flex-col min-h-screen bg-light-bg">
      <Header />
      <main className="flex-grow">
        
        {/* Hero Section */}
        <SectionWrapper>
          <section className="bg-primary text-primary-foreground text-center py-20 px-4">
            <h1 className="text-4xl md:text-6xl font-bold font-display mb-4">
              {hero.title}
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto opacity-90">
              {hero.subtitle}
            </p>
          </section>
        </SectionWrapper>
        
        {/* Le Bruit et le Silence */}
        <SectionWrapper>
          <section className="py-24 px-4 bg-white">
            <div className="container mx-auto max-w-4xl">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">{noiseVsSilence.title}</h2>
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="space-y-6">
                  <h3 className="text-2xl font-semibold text-foreground">{noiseVsSilence.noise.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {noiseVsSilence.noise.description}
                  </p>
                  <ul className="space-y-2 text-muted-foreground">
                    {noiseVsSilence.noise.points.map((point, index) => (
                      <li key={index} className="flex items-start"><X className="w-5 h-5 text-red-500 mr-2 mt-1 flex-shrink-0" /><span>{point}</span></li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-6">
                  <h3 className="text-2xl font-semibold text-foreground">{noiseVsSilence.silence.title}</h3>
                   <p className="text-muted-foreground leading-relaxed">
                    {noiseVsSilence.silence.description}
                  </p>
                  <ul className="space-y-2 text-muted-foreground">
                    {noiseVsSilence.silence.points.map((point, index) => (
                      <li key={index} className="flex items-start"><Search className="w-5 h-5 text-green-500 mr-2 mt-1 flex-shrink-0" /><span>{point}</span></li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        </SectionWrapper>
        
        {/* Citation */}
        <SectionWrapper>
            <div className="bg-primary/5 py-20 px-4">
                 <div className="container mx-auto max-w-3xl text-center">
                    <Quote className="w-12 h-12 text-primary/50 mx-auto mb-4" />
                    <p className="text-2xl md:text-3xl font-display text-foreground italic">
                        "{quote.text}"
                    </p>
                    <p className="mt-4 text-muted-foreground">- {quote.author}</p>
                </div>
            </div>
        </SectionWrapper>

        {/* Les Vraies Questions */}
        <SectionWrapper>
          <section className="py-24 px-4 bg-white">
            <div className="container mx-auto max-w-4xl text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">{rightQuestions.title}</h2>
              <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
                {rightQuestions.subtitle}
              </p>
              <div className="grid md:grid-cols-2 gap-8 text-left">
                <Card className="p-6 bg-red-50/50 border-red-100">
                  <h3 className="font-bold text-red-800 mb-3">{rightQuestions.wrong.title}</h3>
                  <ul className="space-y-2 text-red-700">
                    {rightQuestions.wrong.questions.map((q, index) => (
                      <li key={index}>"{q}"</li>
                    ))}
                  </ul>
                </Card>
                <Card className="p-6 bg-green-50/50 border-green-100">
                  <h3 className="font-bold text-green-800 mb-3">{rightQuestions.right.title}</h3>
                  <ul className="space-y-2 text-green-700">
                    {rightQuestions.right.questions.map((q, index) => (
                      <li key={index}>"{q}"</li>
                    ))}
                  </ul>
                </Card>
              </div>
            </div>
          </section>
        </SectionWrapper>
        
        {/* Next Step CTA */}
        <SectionWrapper>
            <section className="bg-primary py-24 px-4">
              <div className="max-w-3xl mx-auto text-center text-white">
                <h2 className="text-4xl font-bold mb-4">{cta.title}</h2>
                <p className="text-xl opacity-90 mb-8">
                  {cta.subtitle}
                </p>
                <Button size="lg" variant="secondary" asChild className="bg-white text-primary hover:bg-gray-100 h-16 w-auto px-10 text-lg">
                    <a href={cta.buttonHref}>
                        {cta.buttonText}
                        <ArrowRight className="w-6 h-6" />
                    </a>
                </Button>
                <p className="text-sm opacity-80 mt-4">{cta.subtext}</p>
              </div>
            </section>
        </SectionWrapper>

      </main>
      <Footer />
    </div>
  );
}
