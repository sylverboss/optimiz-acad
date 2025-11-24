
"use client";
import { assessmentContent } from "@/lib/career-assessment-content";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
    BarChart,
    RefreshCw,
    GraduationCap,
    Rocket,
    HeartHandshake,
    Zap,
    Calendar,
    Briefcase,
    Target,
    Settings,
    Clock,
    Users,
    Heart,
    MoreHorizontal,
    DollarSign,
    Globe,
    Trophy,
    Star
  } from 'lucide-react';

const iconMap: { [key: string]: React.ElementType } = {
    BarChart,
    RefreshCw,
    GraduationCap,
    Rocket,
    HeartHandshake,
    Zap,
    Calendar,
    Briefcase,
    Target,
    Settings,
    Clock,
    Users,
    Heart,
    MoreHorizontal,
    DollarSign,
    Globe,
    Trophy,
    Star
};


interface Step3Props {
    selections: any;
    handleSelection: (questionId: string, optionId: string | string[]) => void;
}

export default function Step3({ selections, handleSelection}: Step3Props) {
    const currentStepContent = assessmentContent.steps[2];
    const { questions } = currentStepContent;

    const renderQuestion = (q: any) => {
        const Icon = iconMap[q.id];

        switch (q.type) {
            case 'multiple-choice':
                const gridCols = q.id === 'q8' ? 'grid-cols-2 md:grid-cols-4' : 'grid-cols-1';
                return (
                    <div key={q.id}>
                      <h2 className="text-2xl font-semibold">{q.question}</h2>
                      <p className="text-gray-500 mt-1">{q.subtitle}</p>
                      <div className={cn("grid mt-4 gap-4", gridCols)}>
                        {q.options.map((option:any) => {
                          const Icon = iconMap[option.icon];
                          const isSelected = selections[q.id] === option.id;
                          return (
                            <Card
                              key={option.id}
                              className={cn(
                                "cursor-pointer hover:border-blue-500",
                                isSelected && "border-blue-500 ring-2 ring-blue-500"
                              )}
                              onClick={() => handleSelection(q.id, option.id)}
                            >
                              <CardContent className="p-4 flex items-start space-x-4">
                                {Icon && <Icon className="w-6 h-6 text-blue-600 mt-1" />}
                                <div>
                                   <p className="font-semibold">{option.text}</p>
                                   {option.description && <p className="text-sm text-gray-500">{option.description}</p>}
                                </div>
                              </CardContent>
                            </Card>
                          );
                        })}
                      </div>
                    </div>
                  );
            case 'multiple-choice-multiple':
                return (
                    <div key={q.id}>
                        <h2 className="text-2xl font-semibold">{q.question}</h2>
                        <p className="text-gray-500 mt-1">{q.subtitle}</p>
                        <div className="grid mt-4 gap-4 grid-cols-2">
                            {q.options.map((option: any) => {
                                const Icon = iconMap[option.icon];
                                const isSelected = selections[q.id]?.includes(option.id);
                                return (
                                    <Card
                                        key={option.id}
                                        className={cn("cursor-pointer hover:border-blue-500", isSelected && "border-blue-500 ring-2 ring-blue-500")}
                                        onClick={() => {
                                            const currentSelection = selections[q.id] || [];
                                            const newSelection = isSelected
                                                ? currentSelection.filter((i: string) => i !== option.id)
                                                : [...currentSelection, option.id];
                                            handleSelection(q.id, newSelection);
                                        }}
                                    >
                                        <CardContent className="p-4 flex items-center space-x-4">
                                            {Icon && <Icon className="w-6 h-6 text-blue-600 mt-1" />}
                                            <p className="font-semibold">{option.text}</p>
                                        </CardContent>
                                    </Card>
                                );
                            })}
                        </div>
                    </div>
                )
            default:
                return null;
        }
    }

    return (
        <div className="max-w-4xl mx-auto space-y-12">
            {questions.map(renderQuestion)}
        </div>
    )
}
