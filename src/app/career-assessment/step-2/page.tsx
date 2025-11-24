
"use client";
import { assessmentContent } from "@/lib/career-assessment-content";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";


interface Step2Props {
    selections: any;
    handleSelection: (questionId: string, optionId: string | string[]) => void;
    handleRating: (skillId: string, rating: number) => void;
    ratings: any;

}

export default function Step2({ selections, handleSelection, handleRating, ratings }: Step2Props) {
    const currentStepContent = assessmentContent.steps[1];
    const { questions } = currentStepContent;

    const renderQuestion = (q: any) => {
        switch (q.type) {
            case 'rating':
                return (
                    <div key={q.id}>
                        <h2 className="text-2xl font-semibold">{q.question}</h2>
                        <p className="text-gray-500 mt-1">{q.subtitle}</p>
                        <div className="mt-4 space-y-4">
                            {q.skills.map((skill: any) => (
                                <div key={skill.id} className="flex items-center justify-between p-4 border rounded-lg">
                                    <div>
                                        <p className="font-semibold">{skill.name}</p>
                                        <span className="text-sm text-gray-500">{skill.tag}</span>
                                    </div>
                                    <div className="flex space-x-2">
                                        {[1, 2, 3, 4, 5].map((r) => (
                                            <Button
                                                key={r}
                                                variant={ratings[skill.id] === r ? "default" : "outline"}
                                                onClick={() => handleRating(skill.id, r)}
                                                className="rounded-full w-10 h-10"
                                            >
                                                {r}
                                            </Button>
                                        ))}
                                    </div>
                                </div>
                            ))}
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
                                            <p className="font-semibold">{option.text}</p>
                                        </CardContent>
                                    </Card>
                                );
                            })}
                        </div>
                    </div>
                )
            case 'multiple-choice':
                return (
                    <div key={q.id}>
                        <h2 className="text-2xl font-semibold">{q.question}</h2>
                        <p className="text-gray-500 mt-1">{q.subtitle}</p>
                        <div className="mt-4 space-y-4">
                            {q.options.map((option: any) => (
                                <Card
                                    key={option.id}
                                    className={cn("cursor-pointer hover:border-blue-500", selections[q.id] === option.id && "border-blue-500 ring-2 ring-blue-500")}
                                    onClick={() => handleSelection(q.id, option.id)}
                                >
                                    <CardContent className="p-4 flex justify-between items-center">
                                        <p className="font-semibold">{option.text}</p>
                                        <span className="text-sm text-gray-500">{option.tag}</span>
                                    </CardContent>
                                </Card>
                            ))}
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
