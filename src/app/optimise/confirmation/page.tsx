"use client";

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CheckCircle2, Mail, Calendar, BookOpen, Users, Video, MessageSquare, ArrowRight, Sparkles, Download } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Header from '@/components/shared/header';
import Footer from '@/components/shared/footer';
import { motion } from 'framer-motion';

export default function ConfirmationPage() {
  const router = useRouter();

  const nextSteps = [
    {
      number: 1,
      title: "Complétez Votre Évaluation",
      description: "Accédez à votre espace et complétez votre évaluation personnalisée. Durée : 15-30 min",
      icon: BookOpen,
      action: "Commencer l'évaluation",
      color: "blue"
    },
    {
      number: 2,
      title: "Planifiez Votre Coaching",
      description: "Réservez votre première session de coaching avec un expert. Sessions disponibles 7j/7",
      icon: Calendar,
      action: "Choisir un créneau",
      color: "green"
    },
    {
      number: 3,
      title: "Rejoignez la Communauté",
      description: "Accédez à notre communauté Slack et connectez-vous avec d'autres professionnels",
      icon: Users,
      action: "Rejoindre Slack",
      color: "purple"
    }
  ];

  const programModules = [
    {
      title: "Évaluation Complète de Carrière",
      description: "Bilan approfondi de vos compétences et opportunités de croissance",
      icon: BookOpen,
      duration: "Disponible maintenant"
    },
    {
      title: "Plan d'Action Personnalisé",
      description: "Stratégie sur mesure pour atteindre vos objectifs d'actions concrètes",
      icon: Download,
      duration: "Reçu sous 7 jours"
    },
    {
      title: "9 Sessions de Coaching Expert",
      description: "Accompagnement personnalisé sur 3 mois avec un coach certifié",
      icon: Video,
      duration: "À planifier"
    },
    {
      title: "Accès Contenus Exclusifs",
      description: "Bibliothèque de ressources et templates pour votre progression",
      icon: MessageSquare,
      duration: "Accès immédiat"
    },
    {
      title: "Accès Communauté Slack (3M)",
      description: "Réseau de professionnels ambitieux et sessions de groupe",
      icon: Users,
      duration: "Invitation envoyée"
    },
    {
      title: "Support Email Prioritaire",
      description: "Assistance dédiée pour toutes vos questions",
      icon: Mail,
      duration: "Actif"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
      <Header />

      <div className="flex-grow py-12 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Success Message */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-500 rounded-full mb-6">
              <CheckCircle2 className="h-12 w-12 text-white" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">
              Félicitations ! Votre Inscription est Confirmée
            </h1>
            <p className="text-xl text-muted-foreground mb-6">
              Bienvenue dans le Programme Starter à Optimiz Academy
            </p>
            <Badge variant="secondary" className="bg-primary/10 text-primary text-sm px-4 py-2">
              <Mail className="mr-2 h-4 w-4" />
              Confirmation envoyée à votre email
            </Badge>
          </motion.div>

          {/* Order Details */}
          <Card className="mb-8 border-2 border-green-200 bg-white">
            <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl mb-2">Programme Starter</CardTitle>
                  <CardDescription>
                    Numéro de commande : <span className="font-mono font-bold">#OA-2025-00647</span>
                  </CardDescription>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-primary">497€</div>
                  <div className="text-sm text-muted-foreground">Paiement unique</div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>Date d'inscription : <span className="font-medium text-foreground">8 novembre 2025</span></span>
              </div>
            </CardContent>
          </Card>

          {/* Next Steps */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-2 text-center">Prochaines Étapes</h2>
            <p className="text-center text-muted-foreground mb-8">
              Suivez ces étapes pour commencer votre transformation professionnelle
            </p>

            <div className="space-y-4">
              {nextSteps.map((step, index) => {
                const Icon = step.icon;
                const colorClasses = {
                  blue: "bg-blue-500",
                  green: "bg-green-500",
                  purple: "bg-purple-500"
                };

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.2 }}
                  >
                    <Card className="border-2 hover:shadow-lg transition-all">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className={`flex-shrink-0 w-12 h-12 ${colorClasses[step.color as keyof typeof colorClasses]} rounded-full flex items-center justify-center text-white font-bold text-xl`}>
                            {step.number}
                          </div>
                          <div className="flex-grow">
                            <div className="flex items-center gap-3 mb-2">
                              <Icon className="h-5 w-5 text-primary" />
                              <h3 className="text-xl font-bold">{step.title}</h3>
                            </div>
                            <p className="text-muted-foreground mb-4">
                              {step.description}
                            </p>
                            <Button variant="outline" className="gap-2">
                              {step.action}
                              <ArrowRight className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Program Overview */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="h-5 w-5 text-primary" />
                <CardTitle className="text-2xl">Votre Programme Complet</CardTitle>
              </div>
              <CardDescription>
                Tout ce qui est inclus dans votre abonnement Programme Starter
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {programModules.map((module, index) => {
                  const Icon = module.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="flex items-start gap-3 p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-grow">
                        <h4 className="font-semibold mb-1">{module.title}</h4>
                        <p className="text-sm text-muted-foreground mb-2">
                          {module.description}
                        </p>
                        <Badge variant="outline" className="text-xs">
                          {module.duration}
                        </Badge>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Support Section */}
          <Card className="bg-gradient-to-br from-primary to-indigo-600 text-white border-0">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Besoin d'Aide ?</h3>
              <p className="text-white/90 mb-6">
                Notre équipe est disponible pour vous accompagner à chaque étape
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  variant="secondary"
                  className="gap-2"
                  onClick={() => window.location.href = 'mailto:support@optimizacademy.com'}
                >
                  <Mail className="h-5 w-5" />
                  Contacter le support
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white/10 border-white/30 text-white hover:bg-white/20 gap-2"
                  onClick={() => window.open('https://optimizacademy.com/faq', '_blank')}
                >
                  Voir les questions fréquentes
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <div className="mt-8 text-center text-sm text-muted-foreground">
            <p className="mb-2">
              Questions ? Contactez-nous à{' '}
              <a href="mailto:support@optimizacademy.com" className="text-primary font-medium hover:underline">
                support@optimizacademy.com
              </a>
            </p>
            <p>
              Ou appelez-nous au{' '}
              <a href="tel:+33123456789" className="text-primary font-medium hover:underline">
                +33 1 23 45 67 89
              </a>
            </p>
          </div>

          {/* CTA to Dashboard */}
          <div className="mt-8 text-center">
            <Button
              size="lg"
              className="px-8 py-6 text-lg"
              onClick={() => router.push('/career-assessment')}
            >
              Accéder à Mon Espace
              <ArrowRight className="ml-2" />
            </Button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
