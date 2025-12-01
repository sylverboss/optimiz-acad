
"use client";

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowRight, Check, Star, GraduationCap, Rocket, Lightbulb, Trophy, Target, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { content } from '@/lib/content';
import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import Confetti from 'react-confetti';
import { useWindowSize } from '@react-hook/window-size';

export default function HeroSection() {
  const { badge, title, rotatingTitle, subtitle, listItems, cta, image } = content.hero;
  const [index, setIndex] = useState(0);
  const [email, setEmail] = useState('');
  const [isNavigating, setIsNavigating] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [confettiOrigin, setConfettiOrigin] = useState({ x: 0, y: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);
  const { width, height } = useWindowSize();
  const router = useRouter();

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % rotatingTitle.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [rotatingTitle.length]);

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (email && buttonRef.current) {
      // Get button position for confetti origin
      const rect = buttonRef.current.getBoundingClientRect();
      setConfettiOrigin({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      });

      // Activate confetti effect and navigation state
      setShowConfetti(true);
      setIsNavigating(true);
      setTimeout(() => setShowConfetti(false), 2500);

      // Navigate to career assessment with reduced delay
      setTimeout(() => {
        router.push(`/career-assessment?email=${encodeURIComponent(email)}`);
      }, 800);
    }
  };

  return (
    <>
      {showConfetti && (
        <div className="fixed inset-0 z-50 pointer-events-none">
          <Confetti
            width={width}
            height={height}
            recycle={false}
            numberOfPieces={90}
            confettiSource={{
              x: confettiOrigin.x,
              y: confettiOrigin.y,
              w: 5,
              h: 5,
            }}
            initialVelocityX={{ min: -15, max: 15 }}
            initialVelocityY={{ min: -20, max: 5 }}
            gravity={0.3}
            colors={['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981']}
            wind={0}
            friction={0.98}
            tweenDuration={100}
          />
        </div>
      )}
      <section id="hero" className="py-24 px-4 min-h-[700px] lg:h-auto flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-blue-50/30 to-indigo-50/50">

       <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1/4 opacity-10">
          <div className="w-96 h-96 relative">
            <div className="absolute inset-0 bg-primary rounded-full opacity-20 animate-pulse"></div>
            <div className="absolute top-8 left-8 w-80 h-80 bg-indigo-400 rounded-full opacity-30 animate-pulse delay-1000"></div>
            <div className="absolute top-16 left-16 w-64 h-64 bg-blue-300 rounded-full opacity-40 animate-pulse delay-2000"></div>
          </div>
        </div>
        <div className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-1/4 opacity-10">
          <div className="w-80 h-80 relative">
            <div className="absolute inset-0 border-4 border-primary rounded-full opacity-30 animate-[spin_20s_linear_infinite]"></div>
            <div className="absolute top-4 left-4 w-72 h-72 border-2 border-indigo-400 rounded-full opacity-40 animate-[spin_25s_linear_infinite_reverse]"></div>
            <div className="absolute top-8 left-8 w-64 h-64 border border-blue-300 rounded-full opacity-50 animate-[spin_20s_linear_infinite]"></div>
          </div>
        </div>

      <div className="max-w-6xl mx-auto flex items-center justify-between relative z-10">
        <div className="w-full lg:w-1/2 text-left">
          <Badge variant="secondary" className="bg-primary/10 text-primary mb-4">
            <Star className="mr-2 h-4 w-4" />
            {badge}
          </Badge>
          <h1 className="text-4xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight">
            {title}{' '}
            <div className="relative inline-block w-[24rem] lg:w-[42rem] text-left">
              <AnimatePresence mode="wait">
                <motion.span
                  key={rotatingTitle[index]}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="text-primary"
                >
                  {rotatingTitle[index]}
                </motion.span>
              </AnimatePresence>
            </div>
          </h1>
          <p className="text-lg text-muted-foreground mb-6 max-w-lg">
            {subtitle}
          </p>
          <ul className="space-y-2 mb-8">
            {listItems.map((item, index) => (
              <li key={index} className="flex items-center text-muted-foreground">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center mr-3">
                  <Check className="text-white h-4 w-4" />
                </div>
                {item}
              </li>
            ))}
          </ul>

          <div id="hero-cta" className="max-w-md">
            <p className="mb-3 text-muted-foreground font-medium">{String(cta.title)}</p>
            <form onSubmit={handleFormSubmit} className="space-y-3">
              <Input
                type="email"
                placeholder={String(cta.placeholder)}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-4 border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:outline-none text-base h-auto"
              />
              <Button ref={buttonRef} type="submit" size="lg" disabled={isNavigating} className="w-full px-6 py-4 rounded-xl text-base h-auto shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                {isNavigating ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    <span>Chargement...</span>
                  </>
                ) : (
                  <>
                    <span className="mr-2">{String(cta.buttonText)}</span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </Button>
            </form>
            <p className="text-xs text-muted-foreground mt-3 opacity-75">{String(cta.subtext)}</p>
          </div>
        </div>
        <div className="hidden lg:block w-1/2 pl-12">
            <div className="relative">
              <div className="w-96 h-96 mx-auto relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary to-indigo-600 rounded-full opacity-90 shadow-2xl"></div>
                
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-white rounded-full shadow-lg flex items-center justify-center">
                  <Rocket className="text-primary text-2xl"/>
                </div>
                <div className="absolute top-1/4 -left-6 w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center">
                  <Lightbulb className="text-yellow-500 text-xl"/>
                </div>
                <div className="absolute bottom-1/4 -right-8 w-18 h-18 bg-white rounded-full shadow-lg flex items-center justify-center">
                  <Trophy className="text-orange-500 text-xl"/>
                </div>
                <div className="absolute -bottom-2 left-1/4 w-14 h-14 bg-white rounded-full shadow-lg flex items-center justify-center">
                  <Target className="text-green-500 text-lg"/>
                </div>
                
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white">
                      <GraduationCap className="text-6xl mb-4 opacity-90 mx-auto"/>
                      <p className="text-lg font-semibold opacity-90">{image.title}</p>
                      <p className="text-sm opacity-75">{image.subtitle}</p>
                  </div>
                </div>

                <div className="absolute inset-0 animate-[spin_20s_linear_infinite]">
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-60"></div>
                  <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full opacity-40"></div>
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-60"></div>
                  <div className="absolute left-0 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full opacity-40"></div>
                </div>
              </div>
            </div>
          </div>
      </div>
    </section>
    </>
  );
}
