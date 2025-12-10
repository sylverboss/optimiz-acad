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
import { optimiseContent } from '@/lib/optimise-content';

export default function CheckoutPage() {
  const router = useRouter();
  const content = optimiseContent.checkout;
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

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />

      <div className="flex-grow py-12 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Back Button */}
          <Button
            variant="ghost"
            className="mb-6"
            onClick={() => router.push(content.backButton.href)}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            {content.backButton.text}
          </Button>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Personal Information */}
              <Card>
                <CardHeader>
                  <CardTitle>{content.personalInfo.title}</CardTitle>
                  <CardDescription>
                    {content.personalInfo.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">{content.personalInfo.fields.firstName.label} *</Label>
                      <Input
                        id="firstName"
                        placeholder={content.personalInfo.fields.firstName.placeholder}
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">{content.personalInfo.fields.lastName.label} *</Label>
                      <Input
                        id="lastName"
                        placeholder={content.personalInfo.fields.lastName.placeholder}
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">{content.personalInfo.fields.email.label} *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder={content.personalInfo.fields.email.placeholder}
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
                  <CardTitle>{content.profileSelection.title}</CardTitle>
                  <CardDescription>
                    {content.profileSelection.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <RadioGroup value={formData.profile} onValueChange={(value) => setFormData({ ...formData, profile: value })}>
                    {content.profileSelection.options.map((option) => (
                      <div key={option.id} className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                        <RadioGroupItem value={option.id} id={option.id} />
                        <Label htmlFor={option.id} className="cursor-pointer flex-grow">
                          {option.label}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </CardContent>
              </Card>

              {/* Payment Method */}
              <Card>
                <CardHeader>
                  <CardTitle>{content.payment.title}</CardTitle>
                  <CardDescription>
                    {content.payment.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                    {content.payment.methods.map((method) => (
                      <div
                        key={method.id}
                        className={`flex items-center space-x-3 p-4 rounded-lg ${
                          method.recommended
                            ? 'border-2 border-primary bg-primary/5'
                            : 'border hover:bg-gray-50'
                        }`}
                      >
                        <RadioGroupItem value={method.id} id={method.id} />
                        <Label htmlFor={method.id} className="cursor-pointer flex-grow flex items-center gap-2">
                          {method.icon === 'CreditCard' && <CreditCard className="h-5 w-5 text-primary" />}
                          {method.icon === 'Calendar' && <Calendar className="h-5 w-5" />}
                          {method.label}
                        </Label>
                        {method.badge && (
                          <Badge variant="secondary" className="bg-primary/10 text-primary">
                            {method.badge}
                          </Badge>
                        )}
                      </div>
                    ))}
                  </RadioGroup>

                  {paymentMethod === 'card' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-4 pt-4"
                    >
                      <div className="space-y-2">
                        <Label htmlFor="cardNumber">{content.payment.cardFields.cardNumber.label}</Label>
                        <Input id="cardNumber" placeholder={content.payment.cardFields.cardNumber.placeholder} />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="expiry">{content.payment.cardFields.expiry.label}</Label>
                          <Input id="expiry" placeholder={content.payment.cardFields.expiry.placeholder} />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="cvc">{content.payment.cardFields.cvc.label}</Label>
                          <Input id="cvc" placeholder={content.payment.cardFields.cvc.placeholder} />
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
                        {content.payment.installmentInfo.title}
                      </p>
                      <ul className="text-sm text-blue-800 space-y-1">
                        {content.payment.installmentInfo.schedule.map((item, idx) => (
                          <li key={idx}>• {item}</li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </CardContent>
              </Card>

              {/* Security Notice */}
              <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-lg">
                <Shield className="h-5 w-5 text-green-600 flex-shrink-0" />
                <div className="text-sm text-green-900">
                  <span className="font-medium">{content.securityNotice.text}</span> {content.securityNotice.subtext}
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
                      {content.orderSummary.badge.text}
                    </Badge>
                    <div className="text-xs bg-red-500 text-white px-2 py-1 rounded-full">
                      {content.orderSummary.discount}
                    </div>
                  </div>
                  <CardTitle className="text-2xl">{content.orderSummary.title}</CardTitle>
                  <CardDescription className="text-white/80">
                    {content.orderSummary.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-6 space-y-6">
                  {/* Price */}
                  <div className="text-center pb-6 border-b">
                    <div className="text-sm text-muted-foreground line-through mb-1">
                      Prix normal: {content.orderSummary.pricing.original}
                    </div>
                    <div className="text-5xl font-bold text-primary mb-2">
                      {content.orderSummary.pricing.current}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {content.orderSummary.pricing.label}
                    </div>
                    <Badge variant="outline" className="mt-3">
                      {content.orderSummary.pricing.installments}
                    </Badge>
                  </div>

                  {/* What's Included */}
                  <div>
                    <h4 className="font-semibold mb-4">{content.orderSummary.includes.title}</h4>
                    <ul className="space-y-3">
                      {content.orderSummary.includes.items.map((item, index) => (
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
                    {content.orderSummary.cta.text}
                  </Button>

                  <div className="text-center">
                    <p className="text-xs text-muted-foreground">
                      {content.orderSummary.guarantee}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* FAQ Section */}
          <Card className="mt-12">
            <CardHeader>
              <CardTitle>{content.faq.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {content.faq.items.map((faq, index) => (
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
              {content.limitedOffer.title}
            </h3>
            <p className="text-white/90">
              {content.limitedOffer.description}
            </p>
            <div className="mt-4 flex items-center justify-center gap-6 text-2xl font-bold">
              <div className="flex flex-col">
                <span className="text-4xl">{content.limitedOffer.countdown.days}</span>
                <span className="text-sm font-normal">{content.limitedOffer.countdown.labels.days}</span>
              </div>
              <span>:</span>
              <div className="flex flex-col">
                <span className="text-4xl">{content.limitedOffer.countdown.hours}</span>
                <span className="text-sm font-normal">{content.limitedOffer.countdown.labels.hours}</span>
              </div>
              <span>:</span>
              <div className="flex flex-col">
                <span className="text-4xl">{content.limitedOffer.countdown.minutes}</span>
                <span className="text-sm font-normal">{content.limitedOffer.countdown.labels.minutes}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
