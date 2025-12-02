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

        // 2-stage retry approach: try once, and if validation fails, feed error back to LLM
        let content: string;
        let attempt = 0;
        const maxAttempts = 2;

        while (attempt < maxAttempts) {
            attempt++;
            console.log(`[generate-summary] LLM attempt ${attempt}/${maxAttempts}`);

            const messages = attempt === 1
                ? [
                    {
                        role: "system",
                        content: "You are a career assessment expert. You MUST respond ONLY with valid JSON matching the requested schema. Do not include any other text, explanations, or refusals."
                    },
                    { role: "user", content: prompt }
                ]
                : [
                    {
                        role: "system",
                        content: "You are a career assessment expert. You MUST respond ONLY with valid JSON matching the requested schema. Do not include any other text, explanations, or refusals."
                    },
                    { role: "user", content: prompt },
                    { role: "assistant", content: content },
                    {
                        role: "user",
                        content: `Your previous response was not valid JSON. It started with: "${content.substring(0, 50)}..."\n\nPlease provide ONLY valid JSON matching the schema with these fields: personalityType, title, description, strengths (array), weaknesses (array). No explanations, no refusals, just JSON.`
                    }
                ];

            const response = await openrouter.chat.completions.create({
                model: process.env.OPENROUTER_MODEL_ID || "deepseek/deepseek-chat-v3.1",
                messages: messages as any,
                response_format: {
                    type: "json_object",
                    schema: summarySchema
                },
                temperature: 0.7,
            });

            // Clean markdown wrappers from LLM response
            content = response.choices[0].message.content || "{}";
            console.log(`[generate-summary] Attempt ${attempt} - Raw LLM response:`, content.substring(0, 200));

            content = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

            // Validate that content looks like JSON before parsing
            if (content.startsWith('{') || content.startsWith('[')) {
                try {
                    const summary = JSON.parse(content);
                    // Validate required fields
                    if (summary.personalityType && summary.title && summary.description) {
                        console.log(`[generate-summary] ✓ Valid JSON received on attempt ${attempt}`);
                        return NextResponse.json(summary);
                    }
                } catch (parseError) {
                    console.error(`[generate-summary] Attempt ${attempt} - JSON parse failed:`, parseError);
                }
            } else {
                console.error(`[generate-summary] Attempt ${attempt} - LLM returned non-JSON content:`, content.substring(0, 100));
            }

            // If we've exhausted retries, return fallback
            if (attempt === maxAttempts) {
                console.error('[generate-summary] All attempts failed, returning fallback response');
                return NextResponse.json({
                    personalityType: "PROFILE",
                    title: "Votre Profil Unique",
                    description: "Votre analyse révèle un profil professionnel unique avec des forces et des domaines d'amélioration spécifiques. Continuez l'évaluation pour obtenir votre rapport complet personnalisé.",
                    strengths: [
                        "Capacité d'adaptation aux changements",
                        "Approche réfléchie des défis",
                        "Potentiel de développement significatif"
                    ],
                    weaknesses: [
                        "Zones d'amélioration à identifier",
                        "Compétences à développer",
                        "Opportunités de croissance à explorer"
                    ]
                });
            }
        }

    } catch (error) {
        console.error('Error generating summary:', error);
        return NextResponse.json({ error: 'Failed to generate report summary' }, { status: 500 });
    }
}
