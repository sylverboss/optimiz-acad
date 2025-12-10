
import Header from '@/components/shared/header';
import Footer from '@/components/shared/footer';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, MessageSquare, Quote, Search, X } from 'lucide-react';
import SectionWrapper from '@/components/shared/section-wrapper';
import { Button } from '@/components/ui/button';

export default function ClarifiePage() {
  return (
    <div className="flex flex-col min-h-screen bg-light-bg">
      <Header />
      <main className="flex-grow">
        
        {/* Hero Section */}
        <SectionWrapper>
          <section className="bg-primary text-primary-foreground text-center py-20 px-4">
            <h1 className="text-4xl md:text-6xl font-bold font-display mb-4">
              Arrêter de chercher. Commencer à trouver.
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto opacity-90">
              La clarté ne se trouve pas dans le bruit du monde extérieur, mais dans le silence où l'on s'écoute vraiment. Cette page est une invitation à faire une pause.
            </p>
          </section>
        </SectionWrapper>
        
        {/* Le Bruit et le Silence */}
        <SectionWrapper>
          <section className="py-24 px-4 bg-white">
            <div className="container mx-auto max-w-4xl">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Le Bruit et le Silence</h2>
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="space-y-6">
                  <h3 className="text-2xl font-semibold text-foreground">Le Bruit des Autres</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Les attentes familiales, la pression sociale, les fiches de paie, les titres sur LinkedIn... Depuis des années, vous naviguez dans un océan de "il faut" et "tu devrais". Ce bruit constant finit par ressembler à votre propre voix. Mais l'est-elle vraiment ?
                  </p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start"><X className="w-5 h-5 text-red-500 mr-2 mt-1 flex-shrink-0" /><span>Suivre un chemin tout tracé qui ne vous ressemble pas.</span></li>
                    <li className="flex items-start"><X className="w-5 h-5 text-red-500 mr-2 mt-1 flex-shrink-0" /><span>Comparer votre parcours à celui des autres.</span></li>
                    <li className="flex items-start"><X className="w-5 h-5 text-red-500 mr-2 mt-1 flex-shrink-0" /><span>Choisir la sécurité au détriment de l'alignement.</span></li>
                  </ul>
                </div>
                <div className="space-y-6">
                  <h3 className="text-2xl font-semibold text-foreground">Le Silence Intérieur</h3>
                   <p className="text-muted-foreground leading-relaxed">
                    La clarté émerge quand on ose se déconnecter. Ce n'est pas de l'égoïsme, c'est une nécessité. C'est dans cet espace que l'on peut enfin entendre cette petite voix qui sait, au fond, ce qui est juste pour nous.
                  </p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start"><Search className="w-5 h-5 text-green-500 mr-2 mt-1 flex-shrink-0" /><span>Identifier ce qui vous donne de l'énergie.</span></li>
                    <li className="flex items-start"><Search className="w-5 h-5 text-green-500 mr-2 mt-1 flex-shrink-0" /><span>Redécouvrir vos talents naturels, pas seulement vos compétences.</span></li>
                    <li className="flex items-start"><Search className="w-5 h-5 text-green-500 mr-2 mt-1 flex-shrink-0" /><span>Définir le succès selon vos propres termes.</span></li>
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
                        "Jusqu'à ce que vous rendiez l'inconscient conscient, il dirigera votre vie et vous appellerez cela le destin."
                    </p>
                    <p className="mt-4 text-muted-foreground">- Carl Jung</p>
                </div>
            </div>
        </SectionWrapper>

        {/* Les Vraies Questions */}
        <SectionWrapper>
          <section className="py-24 px-4 bg-white">
            <div className="container mx-auto max-w-4xl text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Les Vraies Questions</h2>
              <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
                Le problème n'est pas de ne pas avoir de réponses. C'est de se poser les mauvaises questions.
              </p>
              <div className="grid md:grid-cols-2 gap-8 text-left">
                <Card className="p-6 bg-red-50/50 border-red-100">
                  <h3 className="font-bold text-red-800 mb-3">Arrêtez de demander :</h3>
                  <ul className="space-y-2 text-red-700">
                    <li>"Quel métier paye bien ?"</li>
                    <li>"Comment obtenir une promotion rapidement ?"</li>
                    <li>"Qu'est-ce que je suis censé faire ?"</li>
                    <li>"Quel est le chemin le plus sûr ?"</li>
                  </ul>
                </Card>
                <Card className="p-6 bg-green-50/50 border-green-100">
                  <h3 className="font-bold text-green-800 mb-3">Commencez à demander :</h3>
                  <ul className="space-y-2 text-green-700">
                    <li>"Quel type de problèmes j'aime résoudre ?"</li>
                    <li>"Quand est-ce que je me sens le plus vivant ?"</li>
                    <li>"Quelle contribution je veux apporter ?"</li>
                    <li>"A quoi ressemblerait une vie alignée pour moi ?"</li>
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
                <h2 className="text-4xl font-bold mb-4">La clarté n'est pas une destination, c'est un point de départ.</h2>
                <p className="text-xl opacity-90 mb-8">
                  Prêt à faire le premier pas ? Notre évaluation de carrière gratuite est conçue pour être ce point de départ. Sans jargon, sans promesses vagues. Juste un miroir honnête.
                </p>
                <Button size="lg" variant="secondary" asChild className="bg-white text-primary hover:bg-gray-100 h-16 w-auto px-10 text-lg">
                    <a href="/career-assessment">
                        Commencer mon évaluation gratuite
                        <ArrowRight className="w-6 h-6" />
                    </a>
                </Button>
                <p className="text-sm opacity-80 mt-4">Gratuit • 100% confidentiel • Sans engagement</p>
              </div>
            </section>
        </SectionWrapper>

      </main>
      <Footer />
    </div>
  );
}
