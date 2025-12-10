"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Check, Shield, Lock, CreditCard, Calendar, ArrowLeft, Sparkles } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Header from '@/components/shared/header';
import Footer from '@/components/shared/footer';
import { motion } from 'framer-motion';

export default function CheckoutPage() {
  const router = useRouter();
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    profile: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate payment processing
    setTimeout(() => {
      router.push('/optimise/confirmation');
    }, 1000);
  };

  const programIncludes = [
    "Audit de compétences 360°",
    "Plan de développement personnel (90+ pages)",
    "9 sessions de coaching (starter x3M)",
    "Accès communauté Slack (starter x3M)",
    "Accès contenus de coaching exclusifs",
    "Support prioritaire"
  ];

  const faqs = [
    {
      question: "Comment se commence le programme ?",
      answer: "Dès votre inscription, vous recevrez accès à votre espace personnel. Vous pourrez débuter avec l'audit de compétences et planifier vos premières sessions de coaching."
    },
    {
      question: "Que se passe-t-il si je ne suis pas satisfait ?",
      answer: "Nous offrons une garantie satisfaction de 30 jours. Si vous n'êtes pas complètement satisfait, nous vous remboursons intégralement, sans condition."
    },
    {
      question: "Le programme s'adapte-t-il à mon secteur ?",
      answer: "Oui, notre méthode est conçue pour s'adapter à tous les secteurs d'activité. Chaque coaching et recommandation est personnalisée selon votre profil et vos objectifs."
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />

      <div className="flex-grow py-12 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Back Button */}
          <Button
            variant="ghost"
            className="mb-6"
            onClick={() => router.push('/optimise')}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Retour
          </Button>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Personal Information */}
              <Card>
                <CardHeader>
                  <CardTitle>Informations personnelles</CardTitle>
                  <CardDescription>
                    Renseignez vos informations pour accéder au programme
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">Prénom *</Label>
                      <Input
                        id="firstName"
                        placeholder="John"
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Nom *</Label>
                      <Input
                        id="lastName"
                        placeholder="Doe"
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email professionnel *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john.doe@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Profile Selection */}
              <Card>
                <CardHeader>
                  <CardTitle>Votre profil</CardTitle>
                  <CardDescription>
                    Pour mieux vous connaître, quel profil vous correspond le mieux ?
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <RadioGroup value={formData.profile} onValueChange={(value) => setFormData({ ...formData, profile: value })}>
                    <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                      <RadioGroupItem value="employee" id="employee" />
                      <Label htmlFor="employee" className="cursor-pointer flex-grow">
                        Salarié(e) en entreprise
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                      <RadioGroupItem value="freelance" id="freelance" />
                      <Label htmlFor="freelance" className="cursor-pointer flex-grow">
                        Freelance / Indépendant(e)
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                      <RadioGroupItem value="manager" id="manager" />
                      <Label htmlFor="manager" className="cursor-pointer flex-grow">
                        Manager / Cadre
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                      <RadioGroupItem value="entrepreneur" id="entrepreneur" />
                      <Label htmlFor="entrepreneur" className="cursor-pointer flex-grow">
                        Entrepreneur / Chef d'entreprise
                      </Label>
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>

              {/* Payment Method */}
              <Card>
                <CardHeader>
                  <CardTitle>Méthode de paiement</CardTitle>
                  <CardDescription>
                    Choisissez votre mode de paiement sécurisé
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                    <div className="flex items-center space-x-3 p-4 border-2 border-primary rounded-lg bg-primary/5">
                      <RadioGroupItem value="card" id="card" />
                      <Label htmlFor="card" className="cursor-pointer flex-grow flex items-center gap-2">
                        <CreditCard className="h-5 w-5 text-primary" />
                        Carte bancaire
                      </Label>
                      <Badge variant="secondary" className="bg-primary/10 text-primary">
                        Recommandé
                      </Badge>
                    </div>
                    <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                      <RadioGroupItem value="installments" id="installments" />
                      <Label htmlFor="installments" className="cursor-pointer flex-grow flex items-center gap-2">
                        <Calendar className="h-5 w-5" />
                        Paiement en 3x sans frais
                      </Label>
                    </div>
                  </RadioGroup>

                  {paymentMethod === 'card' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-4 pt-4"
                    >
                      <div className="space-y-2">
                        <Label htmlFor="cardNumber">Numéro de carte</Label>
                        <Input id="cardNumber" placeholder="1234 5678 9012 3456" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="expiry">Date d'expiration</Label>
                          <Input id="expiry" placeholder="MM/AA" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="cvc">CVC</Label>
                          <Input id="cvc" placeholder="123" />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {paymentMethod === 'installments' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="bg-blue-50 border border-blue-200 rounded-lg p-4"
                    >
                      <p className="text-sm text-blue-900 mb-2 font-medium">
                        Paiement en 3 mensualités de 165,67 €
                      </p>
                      <ul className="text-sm text-blue-800 space-y-1">
                        <li>• 1ère mensualité : Aujourd'hui (165,67 €)</li>
                        <li>• 2e mensualité : Dans 30 jours (165,67 €)</li>
                        <li>• 3e mensualité : Dans 60 jours (165,66 €)</li>
                      </ul>
                    </motion.div>
                  )}
                </CardContent>
              </Card>

              {/* Security Notice */}
              <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-lg">
                <Shield className="h-5 w-5 text-green-600 flex-shrink-0" />
                <div className="text-sm text-green-900">
                  <span className="font-medium">Paiement 100% sécurisé.</span> Vos données sont protégées et chiffrées.
                </div>
              </div>
            </div>

            {/* Right Column - Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-4">
                <CardHeader className="bg-gradient-to-br from-primary to-indigo-600 text-white rounded-t-lg">
                  <div className="flex items-center justify-between mb-2">
                    <Badge className="bg-white/20 text-white border-white/30">
                      <Sparkles className="mr-1 h-3 w-3" />
                      OFFRE LIMITÉE
                    </Badge>
                    <div className="text-xs bg-red-500 text-white px-2 py-1 rounded-full">
                      -50%
                    </div>
                  </div>
                  <CardTitle className="text-2xl">Programme Starter</CardTitle>
                  <CardDescription className="text-white/80">
                    Lancez votre transformation professionnelle
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-6 space-y-6">
                  {/* Price */}
                  <div className="text-center pb-6 border-b">
                    <div className="text-sm text-muted-foreground line-through mb-1">
                      Prix normal: 994€
                    </div>
                    <div className="text-5xl font-bold text-primary mb-2">
                      497€
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Paiement unique TTC
                    </div>
                    <Badge variant="outline" className="mt-3">
                      ou 3x 165,67€ sans frais
                    </Badge>
                  </div>

                  {/* What's Included */}
                  <div>
                    <h4 className="font-semibold mb-4">Ce que vous recevez :</h4>
                    <ul className="space-y-3">
                      {programIncludes.map((item, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm">
                          <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Button */}
                  <Button
                    size="lg"
                    className="w-full py-6 text-lg"
                    onClick={handleSubmit}
                  >
                    <Lock className="mr-2 h-5 w-5" />
                    Confirmer Ma Transformation
                  </Button>

                  <div className="text-center">
                    <p className="text-xs text-muted-foreground">
                      Garantie satisfait ou remboursé 30 jours
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* FAQ Section */}
          <Card className="mt-12">
            <CardHeader>
              <CardTitle>Questions Fréquentes</CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>

          {/* Limited Offer Banner */}
          <div className="mt-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl p-6 text-white text-center">
            <h3 className="text-2xl font-bold mb-2">
              ⏰ Offre Limitée - Plus que 48h
            </h3>
            <p className="text-white/90">
              Cette offre exceptionnelle expire dans <span className="font-bold">48 heures</span>. Ne la manquez pas !
            </p>
            <div className="mt-4 flex items-center justify-center gap-6 text-2xl font-bold">
              <div className="flex flex-col">
                <span className="text-4xl">03</span>
                <span className="text-sm font-normal">Jours</span>
              </div>
              <span>:</span>
              <div className="flex flex-col">
                <span className="text-4xl">14</span>
                <span className="text-sm font-normal">Heures</span>
              </div>
              <span>:</span>
              <div className="flex flex-col">
                <span className="text-4xl">27</span>
                <span className="text-sm font-normal">Minutes</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
