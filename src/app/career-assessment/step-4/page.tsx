
"use client";
import { assessmentContent } from "@/lib/career-assessment-content";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
    Users,
    User,
    FileText,
    Lightbulb,
    BarChart,
    Heart,
    ClipboardList,
    RefreshCw,
    Send,
    MessageSquare
  } from 'lucide-react';

const iconMap: { [key: string]: React.ElementType } = {
    Users,
    User,
    FileText,
    Lightbulb,
    BarChart,
    Heart,
    ClipboardList,
    RefreshCw,
    Send,
    MessageSquare
};


interface Step4Props {
    selections: any;
    handleSelection: (questionId: string, optionId: string | string[]) => void;
}

export default function Step4({ selections, handleSelection}: Step4Props) {
    const currentStepContent = assessmentContent.steps[3];
    const { questions } = currentStepContent;

    const renderQuestion = (q: any) => {
        const Icon = iconMap[q.id];
        return (
            <div key={q.id}>
                <h2 className="text-2xl font-semibold">{q.question}</h2>
                <p className="text-gray-500 mt-1">{q.subtitle}</p>
                <div className="grid mt-4 gap-4 grid-cols-1 md:grid-cols-2">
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
    }

    return (
        <div className="max-w-4xl mx-auto space-y-12">
            {questions.map(renderQuestion)}
            <div className="bg-gray-50/50 rounded-lg p-8 mt-12">
                <h3 className="text-center text-xl font-bold">Votre profil sera déterminé parmi 16 types</h3>
                <div className="flex justify-center items-center space-x-4 mt-4 text-center">
                    <div className="w-32">
                        <p className="font-bold text-blue-600">ENTJ</p>
                        <p className="text-sm text-gray-500">Le Commandant</p>
                    </div>
                    <div className="w-32">
                        <p className="font-bold text-blue-600">ENFP</p>
                        <p className="text-sm text-gray-500">L'inspirateur</p>
                    </div>
                    <div className="w-32">
                        <p className="font-bold text-blue-600">INTJ</p>
                        <p className="text-sm text-gray-500">L'Architecte</p>
                    </div>
                    <div className="w-32">
                        <p className="font-bold text-blue-600">ISTJ</p>
                        <p className="text-sm text-gray-500">Le Protecteur</p>
                    </div>
                </div>
                <p className="text-center text-sm text-gray-500 mt-4">Et 12 autres profils uniques pour un accompagnement sur-mesure</p>
            </div>
        </div>
    )
}
