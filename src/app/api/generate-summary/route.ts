import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { assessmentContent } from '@/lib/career-assessment-content';
import { getQuizReportPrompt } from '@/lib/report-prompt';

const openrouter = new OpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: process.env.OPENROUTER_API_KEY,
});

// Define the structure of the summary we expect from the LLM
const summarySchema = {
    type: "object",
    properties: {
        personalityType: { type: "string", description: "e.g., ENFP, INTJ" },
        title: { type: "string", description: "e.g., L'Inspirateur, L'Architecte" },
        description: { type: "string", description: "A short paragraph describing the personality type." },
        strengths: { 
            type: "array", 
            items: { type: "string" },
            description: "A list of 3 key strengths."
        },
        weaknesses: {
            type: "array",
            items: { type: "string" },
            description: "A list of 3 key points of attention."
        }
    },
    required: ["personalityType", "title", "description", "strengths", "weaknesses"]
};

export async function POST(req: NextRequest) {
    try {
        const { answers } = await req.json();

        if (!answers || Object.keys(answers).length === 0) {
            return NextResponse.json({ error: 'Answers are required' }, { status: 400 });
        }
        
        const allQuestions = assessmentContent.steps.flatMap(step => step.questions);

        const userResponses = Object.entries(answers)
            .map(([questionId, optionId]) => {
                if (questionId.startsWith('q')) { // Process only quiz answers
                    const question = allQuestions.find(q => q.id === questionId);
                    if (!question || !question.options) return null;

                    const option = question.options.find(o => o.id === optionId);
                    return {
                        question: question.text,
                        answer: option ? option.text : 'N/A'
                    };
                }
                return null;
            })
            .filter(Boolean);

        const prompt = getQuizReportPrompt(userResponses as any[], true, answers.firstName); // true for summaryOnly

        const response = await openrouter.chat.completions.create({
            model: process.env.OPENROUTER_MODEL_ID || "deepseek/deepseek-chat-v3.1",
            messages: [{ role: "user", content: prompt }],
            response_format: {
                type: "json_object",
                schema: summarySchema
            },
            temperature: 0.7,
        });

        // Clean markdown wrappers from LLM response
        let content = response.choices[0].message.content || "{}";
        content = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

        const summary = JSON.parse(content);

        return NextResponse.json(summary);

    } catch (error) {
        console.error('Error generating summary:', error);
        return NextResponse.json({ error: 'Failed to generate report summary' }, { status: 500 });
    }
}
