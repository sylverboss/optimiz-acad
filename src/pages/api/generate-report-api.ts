import type { NextApiRequest, NextApiResponse } from 'next';
import { getQuizReportPrompt, validateReportJSON } from '@/lib/quiz-report-generator';
import type { CareerReportTOON } from '@/lib/report-types';
import PdfPrinter from 'pdfmake';
import { TDocumentDefinitions, Content, Style } from 'pdfmake/interfaces';
import { SendMailClient } from 'zeptomail';

import { parseAndRepairJSON, RepairResult, repairJSON } from '@/lib/json-repair';

// --- Environment Variables --- //
const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
const OPENROUTER_MODEL_ID = process.env.OPENROUTER_MODEL_ID || 'anthropic/claude-sonnet-4-20250514';
const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
const ZEPTOMAIL_TOKEN = process.env.ZEPTOMAIL_TOKEN;
const FROM_EMAIL = process.env.ZEPTOMAIL_FROM;

// --- ZeptoMail Client Initialization --- //
const zeptoClient = new SendMailClient({ 
    url: "https://api.zeptomail.com/v1.1/email",
    token: ZEPTOMAIL_TOKEN
});

// --- PDF Generation from JSON TOON --- //

// Helper function: Remove emojis completely (no brackets)
const stripEmojis = (text: string): string => {
    if (!text) return '';

    let result = text;

    // Remove all emojis completely (replace with empty string)
    result = result.replace(/[\u{1F300}-\u{1F9FF}]/gu, '');
    result = result.replace(/[\u{2600}-\u{26FF}]/gu, '');
    result = result.replace(/[\u{2700}-\u{27BF}]/gu, '');

    // Remove any remaining bracket notations if they exist
    result = result.replace(/\[\?\]/g, '');
    result = result.replace(/\[.*?\]/g, '');

    // Clean up multiple spaces
    result = result.replace(/\s+/g, ' ').trim();

    return result;
};

// Helper function: Process text content to handle emojis
const processText = (content: any): any => {
    if (typeof content === 'string') {
        return stripEmojis(content);
    }
    
    if (Array.isArray(content)) {
        return content.map(processText);
    }
    
    if (content && typeof content === 'object') {
        if (content.text) {
            return { ...content, text: processText(content.text) };
        }
        
        const processed: any = {};
        for (const [key, value] of Object.entries(content)) {
            processed[key] = processText(value);
        }
        return processed;
    }
    
    return content;
};

const createPdfFromTOON = (report: CareerReportTOON): Promise<Buffer> => {
    return new Promise((resolve, reject) => {
        try {
            const path = require('path');

            // Use Roboto fonts for a modern, clean look
            const fonts = {
                Roboto: {
                    normal: path.join(process.cwd(), 'public', 'fonts', 'Roboto-Regular.ttf'),
                    bold: path.join(process.cwd(), 'public', 'fonts', 'Roboto-Bold.ttf'),
                    italics: path.join(process.cwd(), 'public', 'fonts', 'Roboto-Italic.ttf'),
                    bolditalics: path.join(process.cwd(), 'public', 'fonts', 'Roboto-BoldItalic.ttf')
                }
            };

            const printer = new PdfPrinter(fonts);

            // Couleurs de la charte Optimiz Academy
            const brandBlue = '2563EB';  // Bleu principal du site
            const brandBlueLight = 'EFF6FF'; // Bleu très clair pour backgrounds

            // Styles basés sur le design system - Charte Optimiz Academy
            const styles: { [name: string]: Style } = {
                pageTitle: {
                    font: 'Roboto',
                    fontSize: 38,
                    bold: true,
                    color: '1a1a1a', // Noir profond pour maximum contraste
                    alignment: 'center',
                    margin: [0, 20, 0, 15]
                },
                sectionTitle: {
                    font: 'Roboto',
                    fontSize: 26,
                    bold: true,
                    color: brandBlue, // Bleu Optimiz Academy
                    margin: [0, 15, 0, 12]
                },
                subSectionTitle: {
                    font: 'Roboto',
                    fontSize: 18,
                    bold: true,
                    color: '1a1a1a', // Noir pour sous-sections
                    margin: [0, 12, 0, 8]
                },
                body: {
                    font: 'Roboto',
                    fontSize: 11,
                    lineHeight: 1.7,
                    margin: [0, 0, 0, 10],
                    color: '333333'
                },
                highlight: {
                    font: 'Roboto',
                    fontSize: 12,
                    bold: true,
                    color: brandBlue
                },
                quote: {
                    font: 'Roboto',
                    fontSize: 13,
                    italics: true,
                    color: '4B5563',
                    alignment: 'center',
                    margin: [40, 15, 40, 15],
                    lineHeight: 1.6
                },
                cardTitle: {
                    font: 'Roboto',
                    fontSize: 14,
                    bold: true,
                    margin: [0, 0, 0, 5],
                    color: '1a1a1a'
                },
                small: {
                    font: 'Roboto',
                    fontSize: 9,
                    color: '6B7280',
                    lineHeight: 1.4
                },
                disclaimer: {
                    font: 'Roboto',
                    fontSize: 8,
                    italics: true,
                    color: '9CA3AF',
                    alignment: 'center',
                    lineHeight: 1.3
                }
            };

            // Construction du document PDF
            const content: Content = [];

            // Parcourir toutes les sections - flux continu sans sauts de page
            report.sections.forEach((section, index) => {
                // Ajouter un espacement entre les sections pour un document continu
                if (index > 0) {
                    content.push({ text: '', margin: [0, 40, 0, 0] });
                }

                switch (section.type) {
                    case 'cover':
                        content.push(...buildCoverPage(section.content, report));
                        break;
                    case 'intro':
                        content.push(...buildIntroPage(section, report));
                        break;
                    case 'personality':
                        content.push(...buildPersonalityPage(section, report));
                        break;
                    case 'careers':
                        content.push(...buildCareersPage(section, report));
                        break;
                    case 'environment':
                        content.push(...buildEnvironmentPage(section, report));
                        break;
                    case 'action':
                        content.push(...buildActionPage(section, report));
                        break;
                    case 'resources':
                        content.push(...buildResourcesPage(section, report));
                        break;
                    case 'conclusion':
                        content.push(...buildConclusionPage(section, report));
                        break;
                }
            });

            // CRITICAL: Filtrer tous les éléments null/undefined
            const cleanContent = content.filter(item => item !== null && item !== undefined);
            
            // CRITICAL: Nettoyer tous les emojis du contenu
            const processedContent = processText(cleanContent);

            const docDefinition: TDocumentDefinitions = {
                content: processedContent,  // Utiliser le content nettoyé ET sans emojis
                styles,
                defaultStyle: {
                    font: 'Roboto',
                    fontSize: 11,
                    lineHeight: 1.8
                },
                pageMargins: [50, 70, 50, 70], // Marges plus grandes pour plus de respiration
                footer: (currentPage, pageCount) => ({
                    text: `Page ${currentPage} / ${pageCount}`,
                    alignment: 'center',
                    fontSize: 9,
                    color: '#999999',
                    margin: [0, 25, 0, 0]
                })
            };

            // DEBUG: Vérifier le contenu avant génération PDF
            console.log('=== PDF DEBUG ===');
            console.log('Original content length:', content.length);
            console.log('Clean content length:', cleanContent.length);
            console.log('Filtered items:', content.length - cleanContent.length);
            
            if (content.length !== cleanContent.length) {
                console.warn('⚠️ Some null/undefined items were filtered out');
            }

            const pdfDoc = printer.createPdfKitDocument(docDefinition);
            const chunks: Buffer[] = [];
            
            pdfDoc.on('data', (chunk) => chunks.push(chunk));
            pdfDoc.on('end', () => resolve(Buffer.concat(chunks)));
            pdfDoc.on('error', reject);
            pdfDoc.end();

        } catch (error) {
            reject(error);
        }
    });
};

// --- Page Builders --- //

function buildCoverPage(content: any, report: CareerReportTOON): Content[] {
    try {
        const brandBlue = '2563EB';

        return [
            { text: content.logo || 'Optimiz Academy', style: 'small', alignment: 'center', margin: [0, 100, 0, 30] },
            // Ligne décorative du haut
            {
                canvas: [{
                    type: 'rect',
                    x: 150,
                    y: 0,
                    w: 200,
                    h: 3,
                    color: brandBlue
                }],
                margin: [0, 0, 0, 40]
            },
            {
                text: content.mainTitle,
                font: 'Roboto',
                fontSize: 42,
                bold: true,
                color: '1a1a1a',
                alignment: 'center',
                margin: [0, 0, 0, 20]
            },
            // Ligne décorative sous le titre
            {
                canvas: [{
                    type: 'rect',
                    x: 180,
                    y: 0,
                    w: 140,
                    h: 2,
                    color: brandBlue
                }],
                margin: [0, 0, 0, 30]
            },
            {
                text: content.archetype,
                font: 'Roboto',
                fontSize: 22,
                italics: true,
                color: brandBlue,
                alignment: 'center',
                margin: [0, 0, 0, 60]
            },
            // Box pour le nom d'utilisateur
            {
                table: {
                    widths: ['*'],
                    body: [[{
                        text: content.userName,
                        font: 'Roboto',
                        fontSize: 30,
                        bold: true,
                        alignment: 'center',
                        color: '#1a1a1a',
                        border: [false, false, false, false],
                        margin: [0, 15, 0, 15]
                    }]]
                },
                layout: {
                    fillColor: report.design.colors.background,
                    paddingTop: () => 15,
                    paddingBottom: () => 15
                },
                margin: [80, 0, 80, 80]
            },
            {
                text: `Code: ${content.reportCode}`,
                style: 'small',
                alignment: 'center'
            },
            ...(content.confidential ? [{
                text: 'Confidentiel',
                style: 'small',
                alignment: 'center',
                margin: [0, 5, 0, 0],
                color: '#e74c3c'
            }] : []),
            // Disclaimer IA
            {
                text: '────────',
                alignment: 'center',
                color: 'E5E7EB',
                margin: [0, 40, 0, 15]
            },
            {
                stack: [
                    {
                        text: 'Rapport généré automatiquement par Intelligence Artificielle',
                        style: 'disclaimer',
                        margin: [0, 0, 0, 8]
                    },
                    {
                        text: 'Ce document a été créé à l\'aide d\'une IA avancée basée sur vos réponses. Bien que nous nous efforcions de fournir des recommandations précises et pertinentes, l\'IA peut parfois commettre des erreurs d\'interprétation. Nous vous recommandons de valider ces informations avec un conseiller en orientation professionnelle pour des décisions importantes concernant votre carrière.',
                        style: 'disclaimer',
                        alignment: 'justify',
                        margin: [60, 0, 60, 0]
                    }
                ]
            }
        ];
    } catch (error) {
        console.error('Error in buildCoverPage:', error);
        return [{ text: 'Cover Page Error', style: 'body' }];
    }
}

function buildIntroPage(section: any, report: CareerReportTOON): Content[] {
    try {
        const content = section.content;
        const accentColor = report.design.colors.accent.replace('#', '');

        return [
            { text: section.title || 'Introduction', style: 'pageTitle' },
            // Ligne décorative sous le titre
            {
                canvas: [{
                    type: 'rect',
                    x: 150,
                    y: 0,
                    w: 200,
                    h: 3,
                    color: '#' + accentColor
                }],
                margin: [0, 0, 0, 30]
            },
            { text: content.msg || content.welcomeMessage || '', style: 'body', margin: [0, 0, 0, 30] },
            // Grille de métriques avec design amélioré
            {
                table: {
                    widths: ['*', '*'],
                    body: [
                        [
                            {
                                stack: [
                                    { text: 'Archétype', style: 'small', color: '#999999', margin: [0, 0, 0, 8] },
                                    { text: content.keyMetrics?.archetype || content.km?.arch || 'N/A', style: 'cardTitle', fontSize: 16 }
                                ],
                                border: [true, true, true, true],
                                borderColor: ['#e0e0e0', '#e0e0e0', '#e0e0e0', '#e0e0e0'],
                                fillColor: '#fafafa',
                                margin: [15, 15, 15, 15]
                            },
                            {
                                stack: [
                                    { text: 'Super-pouvoirs', style: 'small', color: '#999999', margin: [0, 0, 0, 8] },
                                    { text: `${content.keyMetrics?.superPowers || content.km?.sp || 4} identifiés`, style: 'cardTitle', fontSize: 16 }
                                ],
                                border: [true, true, true, true],
                                borderColor: ['#e0e0e0', '#e0e0e0', '#e0e0e0', '#e0e0e0'],
                                fillColor: '#fafafa',
                                margin: [15, 15, 15, 15]
                            }
                        ],
                        [
                            {
                                stack: [
                                    { text: 'Pistes carrière', style: 'small', color: '#999999', margin: [0, 0, 0, 8] },
                                    { text: `${content.keyMetrics?.careerTracks || content.km?.ct || 15}+`, style: 'cardTitle', fontSize: 16 }
                                ],
                                border: [true, true, true, true],
                                borderColor: ['#e0e0e0', '#e0e0e0', '#e0e0e0', '#e0e0e0'],
                                fillColor: '#fafafa',
                                margin: [15, 15, 15, 15]
                            },
                            {
                                stack: [
                                    { text: 'Score d\'autonomie', style: 'small', color: '#999999', margin: [0, 0, 0, 8] },
                                    { text: `${content.keyMetrics?.autonomyScore || content.km?.as || 90}/100`, style: 'cardTitle', fontSize: 16, color: '#' + accentColor }
                                ],
                                border: [true, true, true, true],
                                borderColor: ['#e0e0e0', '#e0e0e0', '#e0e0e0', '#e0e0e0'],
                                fillColor: '#fafafa',
                                margin: [15, 15, 15, 15]
                            }
                        ]
                    ]
                },
                layout: {
                    hLineWidth: () => 1,
                    vLineWidth: () => 1,
                    hLineColor: () => '#e0e0e0',
                    vLineColor: () => '#e0e0e0'
                }
            }
        ];
    } catch (error) {
        console.error('Error in buildIntroPage:', error);
        return [{ text: 'Intro Page Error', style: 'body' }];
    }
}

function buildPersonalityPage(section: any, report: CareerReportTOON): Content[] {
    const content = section.content;
    const result: Content[] = [];
    const accentColor = report.design.colors.accent.replace('#', '');

    result.push({ text: section.title, style: 'pageTitle' });

    // Ligne décorative sous le titre
    result.push({
        canvas: [{
            type: 'rect',
            x: 150,
            y: 0,
            w: 200,
            h: 3,
            color: '#' + accentColor
        }],
        margin: [0, 0, 0, 30]
    });

    // Archétype dans une boîte attrayante
    result.push({
        table: {
            widths: ['*'],
            body: [[{
                stack: [
                    {
                        text: content.archetype.name,
                        font: 'Roboto',
                        fontSize: 24,
                        bold: true,
                        color: '#1a1a1a',
                        alignment: 'center',
                        margin: [0, 0, 0, 15]
                    },
                    {
                        text: content.archetype.description,
                        style: 'body',
                        alignment: 'center',
                        margin: [20, 0, 20, 0]
                    }
                ],
                border: [false, false, false, false],
                margin: [20, 20, 20, 20]
            }]]
        },
        layout: {
            fillColor: '#f8f9fa',
            paddingTop: () => 20,
            paddingBottom: () => 20
        },
        margin: [0, 0, 0, 40]
    });

    // Super-Pouvoirs avec ligne décorative
    result.push({ text: 'VOS SUPER-POUVOIRS', style: 'sectionTitle' });
    result.push({
        canvas: [{
            type: 'rect',
            x: 0,
            y: 0,
            w: 100,
            h: 3,
            color: '#' + accentColor
        }],
        margin: [0, 0, 0, 20]
    });
    
    (content.superPowers || []).forEach((power: any) => {
        result.push({
            stack: [
                { 
                    text: `${power.title || 'Super-pouvoir'} (${power.score || 90}%)`, 
                    style: 'subSectionTitle' 
                },
                {
                    canvas: [{
                        type: 'rect',
                        x: 0,
                        y: 0,
                        w: (power.score || 90) * 4.5, // 450px max width
                        h: 8,
                        color: report.design.colors.accent
                    }]
                },
                { text: power.description || '', style: 'body', margin: [0, 10, 0, 5] },
                { 
                    text: '💼 Applications concrètes:', 
                    style: 'small',
                    bold: true,
                    margin: [0, 5, 0, 2]
                },
                {
                    ul: power.applications || ['Application 1', 'Application 2'],
                    style: 'small',
                    margin: [0, 0, 0, 15]
                }
            ],
            margin: [0, 0, 0, 20]
        });
    });

    // Zones de Croissance avec ligne décorative
    result.push({ text: '', margin: [0, 20, 0, 0] }); // Espacement au lieu d'un saut de page
    result.push({ text: 'ZONES DE CROISSANCE', style: 'sectionTitle' });
    result.push({
        canvas: [{
            type: 'rect',
            x: 0,
            y: 0,
            w: 100,
            h: 3,
            color: '#' + accentColor
        }],
        margin: [0, 0, 0, 20]
    });
    
    (content.growthZones || []).forEach((zone: any) => {
        const impactColor = zone.impact === 'high' ? '#FF4444' : zone.impact === 'medium' ? '#FFB800' : '#4CAF50';
        
        result.push({
            table: {
                widths: ['*', 80, 80],
                body: [[
                    { text: zone.title, style: 'cardTitle', border: [false, false, false, false] },
                    { 
                        text: `Impact: ${zone.impact}`,
                        fontSize: 9,
                        color: impactColor,
                        border: [false, false, false, false]
                    },
                    { 
                        text: `Effort: ${zone.effort}`,
                        fontSize: 9,
                        color: '#666666',
                        border: [false, false, false, false]
                    }
                ]]
            },
            layout: 'noBorders',
            margin: [0, 0, 0, 5]
        });
        
        result.push({ text: zone.description, style: 'body' });
        result.push({
            text: [
                { text: '💡 Action immédiate: ', bold: true, fontSize: 10 },
                { text: zone.actionTip, fontSize: 10 }
            ],
            fillColor: report.design.colors.background,
            margin: [10, 5, 10, 5]
        });
        result.push({ text: '', margin: [0, 0, 0, 15] });
    });

    // Situation actuelle
    result.push({
        table: {
            widths: ['*'],
            body: [[{
                text: [
                    { text: '📍 Votre Situation Actuelle\n\n', bold: true, fontSize: 12 },
                    { text: content.currentSituation, fontSize: 11 }
                ],
                border: [true, true, true, true],
                borderColor: [report.design.colors.accent, report.design.colors.accent, report.design.colors.accent, report.design.colors.accent],
                margin: [10, 10, 10, 10]
            }]]
        }
    });

    return result;
}

function buildCareersPage(section: any, report: CareerReportTOON): Content[] {
    const content = section.content;
    const result: Content[] = [];
    const accentColor = report.design.colors.accent.replace('#', '');

    result.push({ text: section.title, style: 'pageTitle' });

    // Ligne décorative sous le titre
    result.push({
        canvas: [{
            type: 'rect',
            x: 150,
            y: 0,
            w: 200,
            h: 3,
            color: '#' + accentColor
        }],
        margin: [0, 0, 0, 30]
    });

    // Top 3 Matches
    if (content.topMatches && content.topMatches.length > 0) {
        result.push({ text: 'VOS 3 MEILLEURS MATCHS', style: 'sectionTitle' });
        result.push({
            canvas: [{
                type: 'rect',
                x: 0,
                y: 0,
                w: 100,
                h: 3,
                color: '#' + accentColor
            }],
            margin: [0, 0, 0, 20]
        });
        
        const topMatchesTable = {
            table: {
                widths: [40, '*', 70],
                body: content.topMatches.map((match: any) => [
                    {
                        text: `#${match.rank}`,
                        alignment: 'center',
                        bold: true,
                        fontSize: 16,
                        color: match.rank === 1 ? '#FFD700' : match.rank === 2 ? '#C0C0C0' : '#CD7F32',
                        border: [false, false, false, false],
                        fillColor: match.rank === 1 ? '#FFF9E6' : match.rank === 2 ? '#F5F5F5' : '#FFF0E6',
                        margin: [5, 10, 5, 10]
                    },
                    {
                        text: match.title || 'Poste',
                        style: 'cardTitle',
                        fontSize: 15,
                        border: [false, false, false, false],
                        fillColor: '#fafafa',
                        margin: [10, 10, 10, 10]
                    },
                    {
                        text: `${match.matchScore || 95}%`,
                        style: 'highlight',
                        fontSize: 14,
                        alignment: 'right',
                        border: [false, false, false, false],
                        fillColor: '#fafafa',
                        margin: [10, 10, 10, 10]
                    }
                ])
            },
            layout: {
                hLineWidth: () => 1,
                vLineWidth: () => 1,
                hLineColor: () => '#e0e0e0',
                vLineColor: () => '#e0e0e0',
                paddingTop: () => 0,
                paddingBottom: () => 0
            },
            margin: [0, 0, 0, 30]
        };
        
        result.push(topMatchesTable);
    }

    // Catégories de carrières
    (content.categories || []).forEach((category: any, catIndex: number) => {
        if (catIndex > 0) {
            result.push({ text: '', margin: [0, 30, 0, 0] });
        }
        
        result.push({ 
            text: category.categoryName.toUpperCase(), 
            style: 'sectionTitle',
            color: (category.colorCode || report.design.colors.secondary).replace('#', '')
        });

        (category.careers || []).forEach((career: any) => {
            result.push({
                table: {
                    widths: ['*', 60],
                    body: [[
                        { 
                            text: career.title || 'Métier',
                            style: 'cardTitle',
                            fontSize: 14,
                            border: [false, false, false, false]
                        },
                        { 
                            text: `★ ${career.matchScore || 90}%`,
                            style: 'highlight',
                            alignment: 'right',
                            border: [false, false, false, false]
                        }
                    ]]
                },
                layout: 'noBorders',
                margin: [0, 10, 0, 5]
            });

            const salary = career.salary || { min: 40, max: 80 };
            const careerDetails = [
                { icon: '💰', label: 'Salaire', value: `${salary.min}-${salary.max}K€` },
                { icon: '📈', label: 'Croissance', value: career.growth || '+10%/an' },
                { icon: '🎓', label: 'Formation', value: career.education || 'Bac+5' }
            ];

            result.push({
                columns: careerDetails.map(detail => ({
                    width: '*',
                    stack: [
                        { text: detail.icon, fontSize: 14, margin: [0, 0, 0, 2] },
                        { text: detail.label, style: 'small' },
                        { text: detail.value, fontSize: 10, bold: true }
                    ]
                })),
                margin: [0, 0, 0, 10]
            });

            const bulletPoints: any[] = [];
            if (career.perfectFor && career.perfectFor.length > 0) {
                bulletPoints.push({ text: [{ text: '✓ Parfait pour: ', bold: true }, career.perfectFor.join(', ')] });
            }
            if (career.uses && career.uses.length > 0) {
                bulletPoints.push({ text: [{ text: '✓ Utilise: ', bold: true }, career.uses.join(', ')] });
            }
            if (career.attention) {
                bulletPoints.push({ text: [{ text: '! Attention: ', bold: true }, career.attention] });
            }

            if (bulletPoints.length > 0) {
                result.push({
                    ul: bulletPoints,
                    style: 'small',
                    margin: [0, 0, 0, 20]
                });
            }
        });
    });

    return result;
}

function buildEnvironmentPage(section: any, report: CareerReportTOON): Content[] {
    const content = section.content;
    const result: Content[] = [];
    const accentColor = report.design.colors.accent.replace('#', '');

    result.push({ text: section.title, style: 'pageTitle' });

    // Ligne décorative sous le titre
    result.push({
        canvas: [{
            type: 'rect',
            x: 150,
            y: 0,
            w: 200,
            h: 3,
            color: '#' + accentColor
        }],
        margin: [0, 0, 0, 30]
    });

    // Timeline
    result.push({
        columns: [
            { text: `Phase 1\n${content.timeline.phase1}`, alignment: 'center', fontSize: 10 },
            { text: '▶', alignment: 'center', fontSize: 16, color: report.design.colors.secondary.replace('#', '') },
            { text: `Phase 2\n${content.timeline.phase2}`, alignment: 'center', fontSize: 10 },
            { text: '▶', alignment: 'center', fontSize: 16, color: report.design.colors.secondary.replace('#', '') },
            { text: `Phase 3\n${content.timeline.phase3}`, alignment: 'center', fontSize: 10 }
        ],
        margin: [0, 0, 0, 30]
    });

    // Phases
    (content.phases || []).forEach((phase: any, index: number) => {
        if (index > 0) result.push({ text: '', margin: [0, 35, 0, 0] });
        
        const phaseNum = phase.phaseNumber || phase.n || (index + 1);
        
        result.push({ 
            text: `${phase.icon || '📋'} PHASE ${phaseNum} • ${phase.title}`,
            style: 'sectionTitle'
        });
        
        result.push({ 
            text: `Durée: ${phase.duration}`,
            style: 'small',
            margin: [0, 0, 0, 15]
        });

        (phase.sections || []).forEach((phaseSection: any) => {
            result.push({ text: phaseSection.sectionTitle || phaseSection.t || 'Section', style: 'subSectionTitle' });
            result.push({ text: phaseSection.description || phaseSection.d || '', style: 'body' });
            
            if (phaseSection.checklist && phaseSection.checklist.length > 0) {
                result.push({
                    ul: phaseSection.checklist.map((item: any) => `☐ ${item.item || item.i || item}`),
                    style: 'body',
                    margin: [0, 5, 0, 10]
                });
            }

            if (phaseSection.tools && Array.isArray(phaseSection.tools) && phaseSection.tools.length > 0) {
                result.push({ text: 'Outils recommandés:', style: 'small', bold: true });
                phaseSection.tools.forEach((tool: any) => {
                    const toolName = tool.name || tool.n || 'Outil';
                    const toolRating = tool.rating || tool.r || 3;
                    const stars = '★'.repeat(toolRating) + '☆'.repeat(5 - toolRating);
                    result.push({ text: `• ${toolName} (${stars})`, style: 'small', margin: [10, 2, 0, 2] });
                });
            }

            if (phaseSection.quickWin || phaseSection.qw) {
                result.push({
                    table: {
                        widths: ['*'],
                        body: [[{
                            text: [
                                { text: '💡 QUICK WIN: ', bold: true },
                                { text: phaseSection.quickWin || phaseSection.qw }
                            ],
                            fontSize: 10,
                            border: [false, false, false, false],
                            fillColor: report.design.colors.background,
                            margin: [10, 5, 10, 5]
                        }]]
                    },
                    margin: [0, 10, 0, 15]
                });
            }
        });
    });

    // Score de productivité
    result.push({ text: '', margin: [0, 30, 0, 0] }); // Espacement au lieu d'un saut de page
    result.push({ text: 'VOTRE SCORE DE PRODUCTIVITÉ', style: 'sectionTitle' });
    
    result.push({
        table: {
            widths: [100, '*'],
            body: [
                [
                    { text: 'Score actuel', style: 'small', border: [false, false, false, false] },
                    {
                        stack: [
                            {
                                canvas: [{
                                    type: 'rect',
                                    x: 0,
                                    y: 0,
                                    w: content.productivityScore.current * 3,
                                    h: 20,
                                    color: '#CCCCCC'
                                }]
                            },
                            { text: `${content.productivityScore.current}%`, fontSize: 12, bold: true, margin: [5, -18, 0, 0] }
                        ],
                        border: [false, false, false, false]
                    }
                ],
                [
                    { text: 'Potentiel', style: 'small', border: [false, false, false, false] },
                    {
                        stack: [
                            {
                                canvas: [{
                                    type: 'rect',
                                    x: 0,
                                    y: 0,
                                    w: content.productivityScore.potential * 3,
                                    h: 20,
                                    color: report.design.colors.accent
                                }]
                            },
                            { text: `${content.productivityScore.potential}%`, fontSize: 12, bold: true, margin: [5, -18, 0, 0] }
                        ],
                        border: [false, false, false, false]
                    }
                ],
                [
                    { text: 'Gain possible', style: 'small', border: [false, false, false, false] },
                    { text: content.productivityScore.gain, style: 'highlight', fontSize: 16, border: [false, false, false, false] }
                ]
            ]
        },
        layout: 'noBorders'
    });

    return result;
}

function buildActionPage(section: any, report: CareerReportTOON): Content[] {
    const content = section.content;
    const result: Content[] = [];
    const accentColor = report.design.colors.accent.replace('#', '');

    result.push({ text: section.title, style: 'pageTitle' });

    // Ligne décorative sous le titre
    result.push({
        canvas: [{
            type: 'rect',
            x: 150,
            y: 0,
            w: 200,
            h: 3,
            color: '#' + accentColor
        }],
        margin: [0, 0, 0, 30]
    });

    // Timeline des étapes
    result.push({
        columns: content.steps.slice(0, 5).map((step: any, index: number) => ({
            width: '*',
            stack: [
                { 
                    text: index < content.progressBar.current ? '☑' : '☐',
                    fontSize: 20,
                    alignment: 'center',
                    color: report.design.colors.secondary.replace('#', '')
                },
                { 
                    text: `ÉTAPE ${step.stepNumber || (index + 1)}`,
                    fontSize: 8,
                    alignment: 'center',
                    margin: [0, 5, 0, 0]
                }
            ]
        })),
        margin: [0, 0, 0, 30]
    });

    // Détail de chaque étape - flux continu
    content.steps.forEach((step: any, index: number) => {
        // Plus de sauts de page, juste de l'espacement
        if (index > 0 && index % 3 === 0) {
            result.push({ text: '', margin: [0, 25, 0, 0] });
        }

        const stepNum = step.stepNumber || (index + 1);

        result.push({
            table: {
                widths: ['*'],
                body: [[{
                    stack: [
                        { 
                            text: `⚡ ÉTAPE ${stepNum} • ${step.title}`.toUpperCase(),
                            style: 'subSectionTitle',
                            margin: [0, 0, 0, 5]
                        },
                        {
                            columns: [
                                { text: [{ text: '⏱️ ', fontSize: 14 }, { text: step.timeRequired || 'À définir', style: 'small' }], width: '*' },
                                { text: [{ text: '🎯 ', fontSize: 14 }, { text: step.objective || 'Objectif à définir', style: 'small' }], width: '*' }
                            ],
                            margin: [0, 0, 0, 10]
                        },
                        { text: step.description || '', style: 'body' },
                        { text: '✅ CHECKLIST D\'ACTION:', bold: true, fontSize: 10, margin: [0, 10, 0, 5] },
                        {
                            ul: (step.checklist || []).map((item: any) => `☐ ${item.item || item}`),
                            style: 'body'
                        },
                        ...(step.resources && Array.isArray(step.resources) && step.resources.length > 0 ? [
                            { text: '📎 Ressources:', bold: true, fontSize: 10, margin: [0, 10, 0, 5] },
                            {
                                ul: step.resources.map((res: any) => res.title || res.t || res),
                                style: 'small'
                            }
                        ] : [])
                    ],
                    border: [true, true, true, true],
                    borderColor: [report.design.colors.secondary, report.design.colors.secondary, report.design.colors.secondary, report.design.colors.secondary],
                    margin: [15, 15, 15, 15]
                }]]
            },
            margin: [0, 0, 0, 20]
        });
    });

    // Barre de progression
    result.push({
        table: {
            widths: ['*'],
            body: [[{
                text: `Progrès du Plan: ${content.progressBar.current}/${content.progressBar.total}`,
                alignment: 'center',
                fontSize: 12,
                border: [false, false, false, false],
                fillColor: report.design.colors.background,
                margin: [0, 10, 0, 10]
            }]]
        }
    });

    return result;
}

function buildResourcesPage(section: any, report: CareerReportTOON): Content[] {
    const content = section.content;
    const result: Content[] = [];
    const accentColor = report.design.colors.accent.replace('#', '');

    result.push({ text: section.title, style: 'pageTitle' });

    // Ligne décorative sous le titre
    result.push({
        canvas: [{
            type: 'rect',
            x: 150,
            y: 0,
            w: 200,
            h: 3,
            color: '#' + accentColor
        }],
        margin: [0, 0, 0, 30]
    });

    // Formations
    if (content.formations && Array.isArray(content.formations) && content.formations.length > 0) {
        result.push({ text: 'FORMATIONS OPTIMIZ ACADEMY', style: 'sectionTitle' });
        result.push({
            canvas: [{
                type: 'rect',
                x: 0,
                y: 0,
                w: 100,
                h: 3,
                color: '#' + accentColor
            }],
            margin: [0, 0, 0, 20]
        });
        
        content.formations.forEach((formation: any) => {
            result.push({
                table: {
                    widths: ['*'],
                    body: [[{
                        stack: [
                            { text: formation.title, style: 'cardTitle', fontSize: 16, margin: [0, 0, 0, 8] },
                            {
                                text: `Recommandé à ${formation.recommendationScore}% pour vous`,
                                style: 'highlight',
                                margin: [0, 0, 0, 12]
                            },
                            { text: formation.description, style: 'body', margin: [0, 0, 0, 10] },
                            { text: 'Ce que vous obtenez:', bold: true, fontSize: 10, margin: [0, 5, 0, 5] },
                            {
                                ul: formation.includes,
                                style: 'body',
                                margin: [0, 0, 0, 8]
                            },
                            ...(formation.promoCode ? [{
                                text: `Code promo disponible: ${formation.promoCode}`,
                                fontSize: 10,
                                color: '2563EB',
                                bold: true,
                                margin: [0, 5, 0, 0]
                            }] : [])
                        ],
                        border: [true, true, true, true],
                        borderColor: ['DBEAFE', 'DBEAFE', 'DBEAFE', 'DBEAFE'],
                        fillColor: 'F9FAFB',
                        margin: [15, 15, 15, 15]
                    }]]
                },
                margin: [0, 0, 0, 15]
            });
        });
    }

    // Livres
    if (content.books && Array.isArray(content.books) && content.books.length > 0) {
        result.push({ text: '', margin: [0, 25, 0, 0] }); // Espacement au lieu d'un saut de page
        result.push({ text: 'LECTURES RECOMMANDÉES', style: 'sectionTitle' });
        result.push({
            canvas: [{
                type: 'rect',
                x: 0,
                y: 0,
                w: 100,
                h: 3,
                color: '#' + accentColor
            }],
            margin: [0, 0, 0, 20]
        });
        
        content.books.forEach((book: any) => {
            result.push({
                stack: [
                    { text: [{ text: book.title, bold: true }, { text: ` par ${book.author}`, italics: true }], fontSize: 12 },
                    { text: book.description, style: 'body', margin: [10, 5, 0, 10] }
                ],
                margin: [0, 0, 0, 15]
            });
        });
    }

    // Outils
    if (content.tools && Array.isArray(content.tools) && content.tools.length > 0) {
        result.push({ text: 'OUTILS RECOMMANDÉS', style: 'sectionTitle' });
        result.push({
            canvas: [{
                type: 'rect',
                x: 0,
                y: 0,
                w: 100,
                h: 3,
                color: '#' + accentColor
            }],
            margin: [0, 0, 0, 20]
        });
        
        content.tools.forEach((tool: any) => {
            result.push({
                table: {
                    widths: ['*', 80],
                    body: [[
                        {
                            stack: [
                                { text: tool.title, style: 'cardTitle' },
                                { text: tool.description, style: 'small', margin: [0, 3, 0, 0] }
                            ],
                            border: [false, false, false, false]
                        },
                        {
                            text: tool.price,
                            style: 'highlight',
                            alignment: 'right',
                            border: [false, false, false, false]
                        }
                    ]]
                },
                layout: 'noBorders',
                margin: [0, 0, 0, 15]
            });
        });
    }

    // Stack optimal
    if (content.optimalStack) {
        result.push({
            table: {
                widths: ['*'],
                body: [[{
                    stack: [
                        { text: '🎯 VOTRE STACK OPTIMAL', bold: true, fontSize: 14, margin: [0, 0, 0, 10] },
                        { text: content.optimalStack.tools.join(' + '), fontSize: 11, margin: [0, 0, 0, 10] },
                        {
                            columns: [
                                { text: [{ text: '💸 Investissement: ', bold: true }, content.optimalStack.investment], width: '*' },
                                { text: [{ text: '📈 ROI estimé: ', bold: true }, content.optimalStack.roi], width: '*' }
                            ],
                            fontSize: 10
                        }
                    ],
                    fillColor: report.design.colors.background,
                    border: [true, true, true, true],
                    borderColor: [report.design.colors.accent, report.design.colors.accent, report.design.colors.accent, report.design.colors.accent],
                    margin: [15, 15, 15, 15]
                }]]
            },
            margin: [0, 20, 0, 0]
        });
    }

    return result;
}

function buildConclusionPage(section: any, report: CareerReportTOON): Content[] {
    const content = section.content;
    const result: Content[] = [];
    const accentColor = report.design.colors.accent.replace('#', '');

    result.push({
        text: section.title,
        font: 'Roboto',
        fontSize: 34,
        bold: true,
        color: '#1a1a1a',
        alignment: 'center',
        margin: [0, 80, 0, 30]
    });

    // Ligne décorative sous le titre
    result.push({
        canvas: [{
            type: 'rect',
            x: 150,
            y: 0,
            w: 200,
            h: 3,
            color: '#' + accentColor
        }],
        margin: [0, 0, 0, 40]
    });

    result.push({
        table: {
            widths: ['*'],
            body: [[{
                text: content.inspirationalQuote,
                style: 'quote',
                border: [true, true, true, true],
                borderColor: [report.design.colors.secondary, report.design.colors.secondary, report.design.colors.secondary, report.design.colors.secondary],
                margin: [20, 20, 20, 20]
            }]]
        },
        margin: [0, 0, 0, 30]
    });

    result.push({ text: content.personalMessage, style: 'body', margin: [40, 0, 40, 40] });

    // Bonus - Design amélioré
    result.push({
        table: {
            widths: ['*'],
            body: [[{
                stack: [
                    {
                        text: 'VOTRE BONUS EXCLUSIF',
                        font: 'Roboto',
                        fontSize: 22,
                        bold: true,
                        alignment: 'center',
                        color: '#1a1a1a',
                        margin: [0, 0, 0, 15]
                    },
                    // Ligne décorative
                    {
                        canvas: [{
                            type: 'rect',
                            x: 150,
                            y: 0,
                            w: 100,
                            h: 2,
                            color: '#' + accentColor
                        }],
                        margin: [0, 0, 0, 20]
                    },
                    {
                        text: content.bonus.title,
                        fontSize: 18,
                        bold: true,
                        alignment: 'center',
                        margin: [0, 0, 0, 10]
                    },
                    {
                        text: `Valeur: ${content.bonus.value}`,
                        style: 'highlight',
                        fontSize: 16,
                        alignment: 'center',
                        margin: [0, 0, 0, 20]
                    },
                    {
                        ul: content.bonus.includes,
                        style: 'body',
                        margin: [20, 0, 20, 20]
                    },
                    // Bouton CTA plus visible
                    {
                        table: {
                            widths: ['*'],
                            body: [[{
                                text: content.bonus.ctaText.toUpperCase(),
                                font: 'Roboto',
                                fontSize: 15,
                                bold: true,
                                color: '#FFFFFF',
                                alignment: 'center',
                                border: [false, false, false, false],
                                margin: [20, 15, 20, 15]
                            }]]
                        },
                        layout: {
                            fillColor: report.design.colors.secondary,
                            paddingTop: () => 15,
                            paddingBottom: () => 15
                        },
                        margin: [80, 0, 80, 15]
                    },
                    {
                        text: content.bonus.ctaUrl,
                        fontSize: 9,
                        alignment: 'center',
                        link: content.bonus.ctaUrl,
                        color: '#666666',
                        decoration: 'underline'
                    }
                ],
                border: [true, true, true, true],
                borderColor: ['#' + accentColor, '#' + accentColor, '#' + accentColor, '#' + accentColor],
                fillColor: '#fafafa',
                margin: [25, 25, 25, 25]
            }]]
        },
        layout: {
            lineWidth: () => 2
        }
    });

    // Footer - continuer le flux
    result.push({ text: '', margin: [0, 50, 0, 0] });
    result.push({
        stack: [
            { text: content.footer.contacts, style: 'small', alignment: 'center', margin: [0, 100, 0, 10] },
            { text: content.footer.promoCodeReminder, style: 'highlight', alignment: 'center' }
        ]
    });

    return result;
}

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
        console.log('Generating prompt for', firstName);
        const prompt = getQuizReportPrompt(userResponses, false, firstName);

        // 2. Get JSON report from LLM
        console.log('Calling LLM API...');
        const llmResponse = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: OPENROUTER_MODEL_ID,
                messages: [{ role: "user", content: prompt }],
                temperature: 0.7,
                max_tokens: 16000
            })
        });

        if (!llmResponse.ok) {
            const errorText = await llmResponse.text();
            throw new Error(`OpenRouter API error: ${llmResponse.statusText} - ${errorText}`);
        }

        const llmData = await llmResponse.json();
        let reportJSONString = llmData.choices[0].message.content;

        // === NETTOYAGE ET RÉPARATION JSON ROBUSTE === //
        console.log('=== JSON REPAIR START ===');
        console.log('Original length:', reportJSONString.length);
        
        const repairResult = repairJSON(reportJSONString);
        
        if (!repairResult.success) {
            console.error('❌ JSON repair failed');
            console.error('Repairs attempted:', repairResult.repairs);
            console.error('Final error:', repairResult.error);
            console.error('First 500 chars of repaired:', repairResult.repaired.substring(0, 500));
            throw new Error(`JSON repair failed: ${repairResult.error}`);
        }
        
        reportJSONString = repairResult.repaired;
        console.log('✅ JSON repaired successfully');
        console.log('Repairs applied:', repairResult.repairs.join(', '));
        console.log('Cleaned length:', reportJSONString.length);
        console.log('=== JSON REPAIR END ===');

        // 3. Validate and parse TOON JSON
        console.log('Validating and parsing TOON JSON response...');
        const validation = validateReportJSON(reportJSONString);
        
        if (!validation.valid) {
            console.error('JSON validation failed:', validation.error);
            throw new Error(`Invalid JSON from LLM: ${validation.error}`);
        }

        // 4. Expand TOON compact format to full format if needed
        let report: CareerReportTOON;
        const isCompactTOON = validation.data.m && validation.data.d && validation.data.s;
        
        if (isCompactTOON) {
            console.log('Detected compact TOON format, expanding...');
            const toonConverter = await import('@/lib/toon-converter');
            report = toonConverter.expandTOON(validation.data);
            
            // Calculer les économies de tokens
            const savings = toonConverter.calculateTokenSavings(
                reportJSONString,
                JSON.stringify(report, null, 2)
            );
            console.log(`Token savings: ${savings.savingsPercent}% (${savings.savings} chars saved)`);
        } else {
            console.log('Using full format directly');
            report = validation.data as CareerReportTOON;
        }
        
        console.log('Report parsed successfully');

        // 5. Create PDF from JSON TOON
        console.log('Generating PDF...');
        const pdfBuffer = await createPdfFromTOON(report);
        const pdfBase64 = pdfBuffer.toString('base64');
        console.log('PDF generated successfully');

        // 5. Send email to the user
        console.log('Sending email to user...');
        await zeptoClient.sendMail({
            from: { address: FROM_EMAIL, name: "Optimiz Academy" },
            to: [{ email_address: { address: email, name: firstName } }],
            subject: `🎁 Votre Rapport de Carrière Premium, ${firstName}!`,
            htmlbody: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2 style="color: ${report.design.colors.primary};">Bonjour ${firstName},</h2>
                    <p>Félicitations ! Votre <strong>Rapport de Carrière Personnalisé Premium</strong> est prêt.</p>
                    <p>Ce document unique de ${report.sections.length} sections révèle :</p>
                    <ul>
                        <li>✨ Votre archétype professionnel unique</li>
                        <li>⚡ Vos ${report.sections.find(s => s.type === 'personality')?.content.superPowers?.length || 4} super-pouvoirs</li>
                        <li>🚀 ${report.sections.find(s => s.type === 'careers')?.content.categories?.reduce((acc: number, cat: any) => acc + cat.careers.length, 0) || 15}+ pistes de carrière sur-mesure</li>
                        <li>📋 Un plan d'action concret en 5 étapes</li>
                        <li>🎁 Un bonus consultation de 200€ OFFERT</li>
                    </ul>
                    <p>Vous trouverez votre rapport en pièce jointe.</p>
                    <p style="margin-top: 30px;">
                        <a href="${report.sections.find(s => s.type === 'conclusion')?.content.bonus.ctaUrl}" 
                           style="background-color: ${report.design.colors.secondary}; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">
                            📅 Réserver ma consultation gratuite
                        </a>
                    </p>
                    <p style="margin-top: 30px; font-size: 14px; color: #666;">
                        Cordialement,<br>
                        <strong>L'équipe Optimiz Academy</strong>
                    </p>
                </div>
            `,
            attachments: [{
                content: pdfBase64,
                name: `Rapport_Carriere_Premium_${firstName}.pdf`,
                mime_type: 'application/pdf'
            }]
        });
        console.log('Email sent to user');

        // 6. Send notification email to the admin
        if (ADMIN_EMAIL) {
            console.log('Sending notification to admin...');
            await zeptoClient.sendMail({
                from: { address: FROM_EMAIL, name: "Optimiz Academy Notification" },
                to: [{ email_address: { address: ADMIN_EMAIL, name: "Admin" } }],
                subject: `✨ Nouveau Lead Premium : ${firstName} (${email})`,
                htmlbody: `
                    <div style="font-family: Arial, sans-serif;">
                        <h2 style="color: ${report.design.colors.primary};">Nouveau Rapport Généré</h2>
                        <table style="border-collapse: collapse; width: 100%; max-width: 500px;">
                            <tr>
                                <td style="padding: 8px; border: 1px solid #ddd;"><strong>Prénom:</strong></td>
                                <td style="padding: 8px; border: 1px solid #ddd;">${firstName}</td>
                            </tr>
                            <tr>
                                <td style="padding: 8px; border: 1px solid #ddd;"><strong>Email:</strong></td>
                                <td style="padding: 8px; border: 1px solid #ddd;">${email}</td>
                            </tr>
                            <tr>
                                <td style="padding: 8px; border: 1px solid #ddd;"><strong>Archétype:</strong></td>
                                <td style="padding: 8px; border: 1px solid #ddd;">${report.sections.find(s => s.type === 'personality')?.content.archetype.name || 'N/A'}</td>
                            </tr>
                            <tr>
                                <td style="padding: 8px; border: 1px solid #ddd;"><strong>Top Match:</strong></td>
                                <td style="padding: 8px; border: 1px solid #ddd;">${report.sections.find(s => s.type === 'careers')?.content.topMatches[0]?.title || 'N/A'}</td>
                            </tr>
                            <tr>
                                <td style="padding: 8px; border: 1px solid #ddd;"><strong>Score Autonomie:</strong></td>
                                <td style="padding: 8px; border: 1px solid #ddd;">${report.sections.find(s => s.type === 'intro')?.content.keyMetrics.autonomyScore || 'N/A'}/100</td>
                            </tr>
                        </table>
                        <p style="margin-top: 20px;">Le rapport complet est en pièce jointe.</p>
                        <p style="margin-top: 20px; padding: 10px; background-color: #FFF3CD; border-left: 4px solid ${report.design.colors.accent};">
                            <strong>⚡ Action recommandée:</strong> Contacter sous 24h pour maximiser la conversion vers la formation Premium.
                        </p>
                    </div>
                `,
                attachments: [{
                    content: pdfBase64,
                    name: `Rapport_${firstName}_${email}_${report.meta.reportId}.pdf`,
                    mime_type: 'application/pdf'
                }]
            });
            console.log('Notification sent to admin');
        }

        res.status(200).json({ 
            message: 'Report generated and sent successfully!',
            reportId: report.meta.reportId
        });

    } catch (error) {
        console.error("Error in generate-report API:", error);
        res.status(500).json({ 
            message: 'Internal Server Error',
            error: error instanceof Error ? error.message : 'Unknown error'
        });
    }
}