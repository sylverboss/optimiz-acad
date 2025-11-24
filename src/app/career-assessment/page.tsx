
"use client";

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { assessmentContent } from '@/lib/career-assessment-content';
import Footer from '@/components/shared/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Briefcase, Search, GraduationCap, Rocket, TrendingUp, HeartHandshake, Lightbulb, Users, RefreshCw,
  Code, Megaphone, HeartPulse, BookOpen, MoreHorizontal, User, ClipboardList, Settings, ArrowRight,
  ArrowLeft, PlaySquare, FileText, BarChart, Zap, Calendar, Target, Clock, Heart, DollarSign,
  Globe, Trophy, Star, Send, MessageSquare
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Header from '@/components/shared/header';
import Step2 from './step-2/page';
import AssessmentProgress from '@/components/shared/assessment-progress';
import Step3 from './step-3/page';
import Step4 from './step-4/page';

const iconMap: { [key: string]: React.ElementType } = {
  Briefcase, Search, GraduationCap, Rocket, TrendingUp, HeartHandshake, Lightbulb, Users, RefreshCw,
  Code, Megaphone, HeartPulse, BookOpen, MoreHorizontal, User, ClipboardList, Settings, PlaySquare,
  FileText, BarChart, Zap, Calendar, Target, Clock, Heart, DollarSign, Globe, Trophy, Star, Send, MessageSquare
};

type Selections = { [key: string]: string | string[] };
type Ratings = { [key: string]: number };

export default function CareerAssessmentPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selections, setSelections] = useState<Selections>({});
  const [ratings, setRatings] = useState<Ratings>({});
  const router = useRouter();
  const searchParams = useSearchParams();

  // This effect handles scrolling to the top when the step changes.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentStep]);

  // This effect runs once on load to get data from localStorage or URL.
  useEffect(() => {
    const savedData = localStorage.getItem('career-assessment');
    if (savedData) {
      const { selections, ratings, currentStep: savedStep } = JSON.parse(savedData);
      setSelections(selections || {});
      setRatings(ratings || {});
      setCurrentStep(savedStep || 1);
    }
    const email = searchParams.get('email');
    if (email) {
      localStorage.setItem('userEmail', email);
    }
  }, [searchParams]); // Dependency ensures it runs if the URL param changes.

  // This effect saves progress to localStorage.
  useEffect(() => {
    const dataToSave = { selections, ratings, currentStep };
    localStorage.setItem('career-assessment', JSON.stringify(dataToSave));
  }, [selections, ratings, currentStep]);

  const handleSelection = (questionId: string, optionId: string | string[]) => {
    setSelections((prev) => ({ ...prev, [questionId]: optionId }));
  };

  const handleRating = (skillId: string, rating: number) => {
    setRatings((prev) => ({ ...prev, [skillId]: rating }));
  };

  const nextStep = () => {
    if (currentStep < assessmentContent.steps.length) {
      setCurrentStep(currentStep + 1);
    } else {
      // Final step: Redirect to the report form.
      const email = localStorage.getItem('userEmail') || '';
       // We pass all data via the router now to ensure the form page has it
      router.push(`/career-assessment/report-form?email=${encodeURIComponent(email)}`);
       // Clear all assessment-related data
      localStorage.removeItem('career-assessment');
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const currentStepContent = assessmentContent.steps[currentStep - 1];
  if (!currentStepContent) return null;

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="max-w-4xl mx-auto space-y-12">
            {currentStepContent.questions.map((q) => (
              <div key={q.id}>
                <h2 className="text-2xl font-semibold">{q.question}</h2>
                <p className="text-gray-500 mt-1">{q.subtitle}</p>
                <div className={cn("grid mt-4 gap-4", q.options.length > 5 ? "grid-cols-2 md:grid-cols-3" : "grid-cols-1 md:grid-cols-2")}>
                  {q.options.map((option) => {
                    const Icon = iconMap[option.icon];
                    const isSelected = selections[q.id] === option.id;
                    return (
                      <Card key={option.id} onClick={() => handleSelection(q.id, option.id)} className={cn("cursor-pointer transition-all duration-200 hover:border-primary", isSelected && "border-primary ring-2 ring-primary")}>
                        <CardContent className="p-4 flex items-start space-x-4">
                          {Icon && <Icon className="w-6 h-6 text-primary mt-1" />}
                          <div>
                            <p className="font-semibold">{option.text}</p>
                            {option.description && <p className="text-sm text-muted-foreground">{option.description}</p>}
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            ))}
            <div className="text-center">
              <Button size="lg" onClick={nextStep} className="bg-primary hover:bg-primary/90 h-16 w-48">
                <span className="mr-2">{currentStepContent.cta}</span>
                <ArrowRight className="w-8 h-8" />
              </Button>
            </div>
          </div>
        );
      case 2: return <Step2 selections={selections} handleSelection={handleSelection} handleRating={handleRating} ratings={ratings} />;
      case 3: return <Step3 selections={selections} handleSelection={handleSelection} />;
      case 4: return <Step4 selections={selections} handleSelection={handleSelection} />;
      default: return null;
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow bg-white">
        <div className="bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 py-12 text-center">
            <div className="flex justify-end items-center mb-8">
              <span className="text-sm opacity-90">{`Étape ${currentStep} sur 4`}</span>
              <div className="w-32 h-2 bg-white/30 rounded-full ml-2">
                <div style={{ width: `${(currentStep / 4) * 100}%` }} className="h-full bg-white rounded-full transition-all duration-500"></div>
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold">{currentStepContent.title}</h1>
            <p className="mt-4 text-lg md:text-xl opacity-90">{currentStepContent.subtitle}</p>
            {currentStep === 1 && (
              <div className="mt-6 flex justify-center space-x-8 text-sm opacity-80">
                <span>{assessmentContent.meta.time}</span>
                <span>{assessmentContent.meta.confidentiality}</span>
                <span>{assessmentContent.meta.report}</span>
              </div>
            )}
          </div>
        </div>

        <div className="container mx-auto px-4 py-12">
          {renderStep()}
          {currentStep > 1 && (
            <div className="flex justify-center items-center space-x-4 mt-12">
              <Button variant="outline" size="lg" onClick={prevStep} className="h-16 w-48">
                <ArrowLeft className="w-8 h-8 mr-2" />
                <span>{currentStepContent.back_cta}</span>
              </Button>
              <Button size="lg" onClick={nextStep} className="bg-primary hover:bg-primary/90 h-16 w-48">
                <span className="mr-2">{currentStepContent.cta}</span>
                <ArrowRight className="w-8 h-8" />
              </Button>
            </div>
          )}
        </div>
        {currentStep > 1 && <AssessmentProgress currentStep={currentStep} totalSteps={assessmentContent.steps.length} />}

        {currentStep === 1 && (
          <div className="bg-muted/40">
            <div className="container mx-auto px-4 py-16">
              <div className="text-center max-w-2xl mx-auto">
                <h2 className="text-3xl font-bold">{assessmentContent.whatYouWillReceive.title}</h2>
                <p className="mt-2 text-muted-foreground">{assessmentContent.whatYouWillReceive.subtitle}</p>
              </div>
              <div className="mt-12 grid md:grid-cols-3 gap-8">
                {assessmentContent.whatYouWillReceive.benefits.map((benefit) => {
                  const Icon = iconMap[benefit.icon];
                  return (
                    <Card key={benefit.id} className="text-center shadow-lg hover:shadow-xl transition-shadow">
                      <CardContent className="p-8">
                        <div className="mx-auto bg-primary/10 rounded-full h-12 w-12 flex items-center justify-center">
                          {Icon && <Icon className="w-6 h-6 text-primary" />}
                        </div>
                        <h3 className="mt-6 text-xl font-semibold">{benefit.title}</h3>
                        <p className="mt-2 text-muted-foreground">{benefit.description}</p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
