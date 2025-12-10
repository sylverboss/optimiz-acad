
'use client';

import Header from '@/components/shared/header';
import Footer from '@/components/shared/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { content } from '@/lib/content';
import { Check, Star, Shield, Users, PlayCircle, BarChart2, Linkedin, FileText, Award } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

// Section Héros avec VSL
const HeroSectionVSL = () => {
    const { hero } = content.optimisePage;
    return (
        <section className="bg-primary text-primary-foreground py-20 px-4 text-center">
            <div className="container mx-auto max-w-4xl">
                <p className="text-lg font-semibold uppercase tracking-wider opacity-80 mb-2">{hero.eyebrow}</p>
                <h1 className="text-4xl md:text-6xl font-bold font-display mb-6" dangerouslySetInnerHTML={{ __html: hero.title }}></h1>
                <p className="text-xl max-w-2xl mx-auto opacity-90 mb-8">{hero.subtitle}</p>
                
                {/* Video Placeholder */}
                <div className="relative mb-8 shadow-2xl rounded-2xl overflow-hidden aspect-video max-w-3xl mx-auto group">
                    <Image src={hero.video.thumbnail.src} alt={hero.video.thumbnail.alt} width={1280} height={720} data-ai-hint={hero.video.thumbnail.aiHint} />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <PlayCircle className="w-24 h-24 text-white/80 transform group-hover:scale-110 transition-transform duration-300" />
                    </div>
                </div>

                <Button size="lg" asChild className="bg-white text-primary hover:bg-gray-100 h-16 w-auto px-10 text-lg font-bold shadow-lg">
                    <Link href="#pricing">{hero.cta.text}</Link>
                </Button>
                <p className="text-sm opacity-80 mt-3">{hero.cta.subtext}</p>
            </div>
        </section>
    );
};

// Section Problèmes
const ProblemSection = () => {
    const { problem } = content.optimisePage;
    return (
        <section className="py-24 px-4 bg-white">
            <div className="container mx-auto max-w-4xl text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">{problem.title}</h2>
                <p className="text-lg text-muted-foreground mb-12">{problem.subtitle}</p>
                <div className="grid md:grid-cols-3 gap-8">
                    {problem.points.map((point, index) => (
                        <div key={index} className="text-center">
                            <p className="text-4xl mb-2">{point.icon}</p>
                            <p className="font-semibold text-foreground">{point.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// Section "Ce que vous obtenez"
const WhatYouGetSection = () => {
    const { whatYouGet } = content.optimisePage;
    const iconMap: { [key: string]: React.ElementType } = { BarChart2, Linkedin, FileText, Award };
    return (
        <section className="py-24 px-4 bg-primary/5">
            <div className="container mx-auto max-w-5xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4" dangerouslySetInnerHTML={{__html: whatYouGet.title}}></h2>
                    <p className="text-lg text-muted-foreground">{whatYouGet.subtitle}</p>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                    {whatYouGet.items.map((item, index) => {
                         const Icon = iconMap[item.icon];
                         return (
                            <div key={index} className="flex items-start space-x-4">
                                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                                    {Icon && <Icon className="w-6 h-6 text-primary" />}
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold">{item.title}</h3>
                                    <p className="text-muted-foreground mt-1">{item.description}</p>
                                </div>
                            </div>
                         )
                    })}
                </div>
            </div>
        </section>
    );
};

// Section Témoignages
const TestimonialsSection = () => {
    const { testimonials } = content.optimisePage;
    return (
        <section className="py-24 px-4 bg-white">
            <div className="container mx-auto max-w-4xl text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-12">{testimonials.title}</h2>
                <div className="space-y-12">
                    {testimonials.reviews.map((review, index) => (
                        <Card key={index} className="p-8 border-l-4 border-primary shadow-lg text-left">
                            <blockquote className="text-lg text-foreground italic mb-6">"{review.quote}"</blockquote>
                            <div className="flex items-center">
                                <Image src={review.author.avatar.src} alt={review.author.avatar.alt} width={48} height={48} className="w-12 h-12 rounded-full mr-4" data-ai-hint={review.author.avatar.aiHint} />
                                <div>
                                    <p className="font-bold">{review.author.name}</p>
                                    <p className="text-sm text-muted-foreground">{review.author.title}, {review.author.company}</p>
                                    <p className="text-sm font-bold text-primary mt-1">{review.result}</p>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

// Section Tarification et Inscription
const PricingSection = () => {
    const { pricing } = content.optimisePage;
    return (
        <section id="pricing" className="py-24 px-4 bg-primary/5">
            <div className="container mx-auto max-w-2xl">
                <Card className="shadow-2xl rounded-2xl overflow-hidden">
                    <CardHeader className="text-center bg-white p-8">
                        <CardTitle className="text-3xl font-display font-bold mb-2">{pricing.title}</CardTitle>
                        <p className="text-5xl font-bold font-display text-primary mb-2">{pricing.price}</p>
                        <p className="text-muted-foreground">{pricing.priceSubtitle}</p>
                    </CardHeader>
                    <CardContent className="p-8">
                        <p className="text-lg font-semibold mb-4 text-center">{pricing.includesTitle}</p>
                        <ul className="space-y-3 mb-8">
                            {pricing.features.map((feature, index) => (
                                <li key={index} className="flex items-start">
                                    <Check className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                                    <span className="text-muted-foreground">{feature}</span>
                                </li>
                            ))}
                        </ul>

                        {/* Faux Formulaire de Paiement */}
                        <div className="space-y-4">
                            <input type="text" placeholder="Numéro de carte" className="w-full p-3 border rounded-md" />
                            <div className="flex gap-4">
                                <input type="text" placeholder="MM/AA" className="w-1/2 p-3 border rounded-md" />
                                <input type="text" placeholder="CVC" className="w-1/2 p-3 border rounded-md" />
                            </div>
                            <Button size="lg" className="w-full h-14 text-lg font-bold" asChild>
                                <Link href="/optimise/remerciement">
                                  {pricing.cta.text}
                                </Link>
                            </Button>
                        </div>
                        <p className="text-xs text-muted-foreground mt-4 text-center flex items-center justify-center gap-2">
                            <Shield className="w-4 h-4" /> {pricing.cta.secureText}
                        </p>
                    </CardContent>
                </Card>
            </div>
        </section>
    );
};


// Section Garantie
const GuaranteeSection = () => {
    const { guarantee } = content.optimisePage;
    return (
        <section className="py-16 px-4">
            <div className="container mx-auto max-w-3xl">
                <Card className="p-8 flex items-center gap-6 bg-green-50 border-green-200">
                    <Award className="w-24 h-24 text-green-600 flex-shrink-0" />
                    <div>
                        <h3 className="text-2xl font-bold text-green-800 mb-2">{guarantee.title}</h3>
                        <p className="text-green-700">{guarantee.text}</p>
                    </div>
                </Card>
            </div>
        </section>
    )
}

export default function OptimisePage() {
    return (
        <div className="flex flex-col min-h-screen bg-light-bg">
            <Header />
            <main className="flex-grow">
                <HeroSectionVSL />
                <ProblemSection />
                <WhatYouGetSection />
                <TestimonialsSection />
                <PricingSection />
                <GuaranteeSection />
            </main>
            <Footer />
        </div>
    );
}

    