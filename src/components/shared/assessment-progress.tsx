
"use client";

import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AssessmentProgressProps {
  currentStep: number;
  totalSteps: number;
}

export default function AssessmentProgress({ currentStep, totalSteps }: AssessmentProgressProps) {
  const steps = Array.from({ length: totalSteps }, (_, i) => i + 1);
  
  const remainingSteps = totalSteps - currentStep;
  const progressMessage = `Vous progressez bien ! Plus que ${remainingSteps} étape${remainingSteps > 1 ? 's' : ''} pour obtenir votre rapport personnalisé.`;

  return (
    <div className="bg-gray-50/50 py-8">
        <div className="container mx-auto px-4">
            <div className="flex items-center justify-center">
                {steps.map((step, index) => (
                <div key={step} className="flex items-center">
                    <div
                    className={cn(
                        'w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold transition-all duration-300',
                        currentStep > step ? 'bg-blue-600 text-white' : '',
                        currentStep === step ? 'bg-blue-600 text-white ring-4 ring-blue-200' : '',
                        currentStep < step ? 'bg-gray-200 text-gray-500' : ''
                    )}
                    >
                    {currentStep > step ? <Check className="w-6 h-6" /> : step}
                    </div>
                    {index < steps.length - 1 && (
                    <div
                        className={cn(
                        'w-12 md:w-24 h-1 mx-2 md:mx-4 transition-all duration-300',
                        currentStep > step ? 'bg-blue-600' : 'bg-gray-200'
                        )}
                    />
                    )}
                </div>
                ))}
            </div>
            {currentStep < totalSteps && (
                 <p className="text-center text-gray-600 mt-4">{progressMessage}</p>
            )}
            {currentStep === totalSteps && (
                 <p className="text-center text-gray-600 mt-4">Vous y êtes presque ! Finalisez pour obtenir votre rapport.</p>
            )}
        </div>
    </div>
  );
}
