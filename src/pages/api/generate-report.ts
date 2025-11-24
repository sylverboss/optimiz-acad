
import type { NextApiRequest, NextApiResponse } from 'next';
import { getQuizReportPrompt } from '@/lib/report-prompt';
import PdfPrinter from 'pdfmake';
import htmlToPdfmake from 'html-to-pdfmake';
import { TDocumentDefinitions } from 'pdfmake/interfaces';
import { JSDOM } from 'jsdom';
import { marked } from 'marked';
import { SendMailClient } from 'zeptomail';

// --- Environment Variables --- //
const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
const OPENROUTER_MODEL_ID = process.env.OPENROUTER_MODEL_ID || 'deepseek/deepseek-coder';
const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
const ZEPTOMAIL_TOKEN = process.env.ZEPTOMAIL_TOKEN;
const FROM_EMAIL = process.env.ZEPTOMAIL_FROM;

// --- ZeptoMail Client Initialization --- //
const zeptoClient = new SendMailClient({ 
    url: "https://api.zeptomail.com/v1.1/email", // URL corrigée avec /email
    token: ZEPTOMAIL_TOKEN
});

// --- PDF Generation Function --- //
const createPdf = (markdownContent: string): Promise<Buffer> => {
    return new Promise((resolve, reject) => {
        const { window } = new JSDOM('');
        const html = marked(markdownContent);
        const content = htmlToPdfmake(html, { window });

        const fonts = {
            Roboto: {
                normal: 'Helvetica',
                bold: 'Helvetica-Bold',
                italics: 'Helvetica-Oblique',
                bolditalics: 'Helvetica-BoldOblique'
            }
        };
        
        const printer = new PdfPrinter(fonts);
        const docDefinition: TDocumentDefinitions = { content, defaultStyle: { font: 'Roboto' } };
        const pdfDoc = printer.createPdfKitDocument(docDefinition);
        
        const chunks: Buffer[] = [];
        pdfDoc.on('data', (chunk) => chunks.push(chunk));
        pdfDoc.on('end', () => resolve(Buffer.concat(chunks)));
        pdfDoc.on('error', reject);
        pdfDoc.end();
    });
};

// --- API Handler --- //
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method Not Allowed' });
    }

    const { email, firstName, selections } = req.body;

    try {
        // --- Data Transformation --- //
        const userResponses = Object.entries(selections).map(([question, answer]) => ({
            question: question,
            answer: String(answer)
        }));
        
        // 1. Generate LLM prompt
        const prompt = getQuizReportPrompt(userResponses, false, firstName);

        // 2. Get report from OpenRouter
        const llmResponse = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: OPENROUTER_MODEL_ID,
                messages: [{ role: "user", content: prompt }]
            })
        });

        if (!llmResponse.ok) {
            const errorText = await llmResponse.text();
            throw new Error(`OpenRouter API error: ${llmResponse.statusText} - ${errorText}`);
        }

        const llmData = await llmResponse.json();
        const reportMarkdown = llmData.choices[0].message.content;

        // 3. Create PDF and convert to Base64
        const pdfBuffer = await createPdf(reportMarkdown);
        const pdfBase64 = pdfBuffer.toString('base64');

        // 4. Send email to the user
        await zeptoClient.sendMail({
            from: { address: FROM_EMAIL, name: "Optimiz Academy" },
            to: [{ email_address: { address: email, name: firstName } }],
            subject: `Votre Rapport de Carrière Personnalisé, ${firstName}!`,
            htmlbody: `<p>Bonjour ${firstName},</p><p>Merci d'avoir complété notre évaluation de carrière. Vous trouverez votre rapport personnalisé en pièce jointe.</p><p>L'équipe Optimiz Academy</p>`,
            attachments: [{
                content: pdfBase64,
                name: `Rapport_Carriere_${firstName}.pdf`,
                mime_type: 'application/pdf'
            }]
        });

        // 5. Send notification email to the admin
        if (ADMIN_EMAIL) {
            await zeptoClient.sendMail({
                from: { address: FROM_EMAIL, name: "Optimiz Academy Notification" },
                to: [{ email_address: { address: ADMIN_EMAIL, name: "Admin" } }],
                subject: `Nouveau Prospect Qualifié : ${firstName} (${email})`,
                htmlbody: `<p>Un nouveau rapport a été généré pour :</p><ul><li>Prénom: ${firstName}</li><li>Email: ${email}</li></ul><p>Le rapport est en pièce jointe.</p>`,
                attachments: [{
                    content: pdfBase64,
                    name: `Rapport_${firstName}_${email}.pdf`,
                    mime_type: 'application/pdf'
                }]
            });
        }

        res.status(200).json({ message: 'Report generated and sent successfully!' });

    } catch (error) {
        console.error("Error in generate-report API:", error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}
