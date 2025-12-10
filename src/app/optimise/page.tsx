"use client";

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowRight, Check, Play, Users, TrendingUp, Target, Clock, Star, Award, BarChart, Brain, Sparkles } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Header from '@/components/shared/header';
import Footer from '@/components/shared/footer';
import { motion } from 'framer-motion';
import { optimiseContent } from '@/lib/optimise-content';

// Icon mapping for dynamic icon rendering
const iconMap = {
  Users,
  Star,
  TrendingUp,
  Clock,
  BarChart,
  Target,
  Brain,
  Award,
  Sparkles,
  Check
};

export default function OptimisePage() {
  const router = useRouter();
  const content = optimiseContent.landing;

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 px-4 overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-white"
            >
              <Badge className="bg-white/20 text-white border-white/30 mb-6">
                <Sparkles className="mr-2 h-4 w-4" />
                {content.hero.badge.text}
              </Badge>

              <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
                {content.hero.title}<br />
                <span className="text-yellow-300">{content.hero.highlightedTitle}</span><br />
                {content.hero.subtitle}
              </h1>

              <p className="text-xl text-white/90 mb-8 leading-relaxed">
                {content.hero.description}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-6 rounded-xl shadow-2xl"
                  onClick={() => router.push(content.hero.cta.primary.href)}
                >
                  {content.hero.cta.primary.text}
                  <ArrowRight className="ml-2" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10 text-lg px-8 py-6 rounded-xl"
                >
                  <Play className="mr-2 h-5 w-5" />
                  {content.hero.cta.secondary.text}
                </Button>
              </div>
            </motion.div>

            {/* Right Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden lg:block"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-3xl transform rotate-6 opacity-20"></div>
                <div className="relative bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
                  <div className="aspect-video bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center">
                    <Play className="h-20 w-20 text-white opacity-80" />
                  </div>
                  <div className="mt-6 space-y-3">
                    {content.hero.visual.checks.map((check, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <Check className="h-5 w-5 text-green-400" />
                        <span className="text-white">{check}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white border-b">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {content.stats.map((stat, index) => {
              const Icon = iconMap[stat.icon as keyof typeof iconMap];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="text-3xl lg:text-4xl font-bold text-foreground mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Career Evaluation Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-gray-50 to-blue-50/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="bg-primary/10 text-primary mb-4">
              {content.evaluation.badge}
            </Badge>
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">
              {content.evaluation.title}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {content.evaluation.description}
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {content.evaluation.features.map((feature, index) => {
              const Icon = iconMap[feature.icon as keyof typeof iconMap];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full border-2 hover:border-primary/50 transition-all hover:shadow-xl">
                    <CardHeader>
                      <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                        <Icon className="h-7 w-7 text-primary" />
                      </div>
                      <CardTitle className="text-xl mb-2">{feature.title}</CardTitle>
                      <CardDescription className="text-base">
                        {feature.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        {feature.items.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Button
              size="lg"
              className="px-8 py-6 text-lg rounded-xl shadow-lg"
              onClick={() => router.push(content.evaluation.cta.href)}
            >
              {content.evaluation.cta.text}
              <ArrowRight className="ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Program Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="bg-primary/10 text-primary mb-4">
              {content.program.badge}
            </Badge>
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">
              {content.program.title}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {content.program.description}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {content.program.modules.map((module, index) => {
              const Icon = iconMap[module.icon as keyof typeof iconMap];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full border-2 hover:shadow-lg transition-all">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {module.duration}
                        </Badge>
                      </div>
                      <CardTitle className="text-xl mb-2">
                        {index + 1}. {module.title}
                      </CardTitle>
                      <CardDescription className="text-base">
                        {module.description}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-blue-50 to-indigo-50/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="bg-primary/10 text-primary mb-4">
              {content.testimonials.badge}
            </Badge>
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">
              {content.testimonials.title}
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {content.testimonials.items.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-6 italic">
                      "{testimonial.text}"
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-2xl">
                        {testimonial.image}
                      </div>
                      <div>
                        <div className="font-semibold">{testimonial.name}</div>
                        <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary to-indigo-600">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">
            {content.finalCta.title}
          </h2>
          <p className="text-xl mb-8 text-white/90">
            {content.finalCta.description}
          </p>
          <Button
            size="lg"
            className="bg-white text-primary hover:bg-gray-100 text-lg px-10 py-6 rounded-xl shadow-2xl"
            onClick={() => router.push(content.finalCta.button.href)}
          >
            {content.finalCta.button.text}
            <ArrowRight className="ml-2" />
          </Button>
          <p className="mt-6 text-sm text-white/70">
            {content.finalCta.subtext}
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
