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

// Helper function: Remove emojis and replace with text equivalents
const stripEmojis = (text: string): string => {
    if (!text) return '';
    
    const emojiMap: { [key: string]: string } = {
        '🎯': '[>]',
        '💡': '[*]',
        '🚀': '[>>]',
        '⚡': '[!]',
        '📋': '[-]',
        '📈': '[+]',
        '🌱': '[~]',
        '📍': '[o]',
        '🏆': '[#1]',
        '🥇': '[#1]',
        '🥈': '[#2]',
        '🥉': '[#3]',
        '💰': '[$]',
        '📊': '[=]',
        '🎓': '[^]',
        '✓': '[v]',
        '!': '[!]',
        '☐': '[ ]',
        '☑': '[x]',
        '⏱️': '[t]',
        '📎': '[@]',
        '📚': '[B]',
        '📖': '[b]',
        '🔧': '[T]',
        '🎁': '[G]',
        '⚠️': '[!]',
        '🧹': '[C]',
        '⚙️': '[S]',
        '🚀': '[R]'
    };
    
    let result = text;
    for (const [emoji, replacement] of Object.entries(emojiMap)) {
        result = result.replace(new RegExp(emoji, 'g'), replacement);
    }
    
    // Remove any remaining emojis (fallback)
    result = result.replace(/[\u{1F300}-\u{1F9FF}]/gu, '[?]');
    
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
            const fonts = {
                Montserrat: {
                    normal: 'Helvetica-Bold',
                    bold: 'Helvetica-Bold',
                    italics: 'Helvetica-Oblique',
                    bolditalics: 'Helvetica-BoldOblique'
                },
                OpenSans: {
                    normal: 'Helvetica',
                    bold: 'Helvetica-Bold',
                    italics: 'Helvetica-Oblique',
                    bolditalics: 'Helvetica-BoldOblique'
                }
            };

            const printer = new PdfPrinter(fonts);

            // Styles professionnels basés sur la palette Optimiz Academy
            const brandBlue = '0047FF';
            const brandLightBlue = 'F0F5FF';
            const brandDark = '111827';
            const brandGray = '6B7280';

            const styles: { [name: string]: Style } = {
                pageTitle: {
                    font: 'Montserrat',
                    fontSize: 36,
                    bold: true,
                    color: brandBlue,
                    alignment: 'center',
                    margin: [0, 0, 0, 30]
                },
                sectionTitle: {
                    font: 'Montserrat',
                    fontSize: 26,
                    bold: true,
                    color: brandBlue,
                    margin: [0, 0, 0, 15]
                },
                subSectionTitle: {
                    font: 'Montserrat',
                    fontSize: 18,
                    bold: true,
                    color: brandDark,
                    margin: [0, 12, 0, 8]
                },
                body: {
                    font: 'OpenSans',
                    fontSize: 11,
                    lineHeight: 1.7,
                    color: brandDark,
                    margin: [0, 0, 0, 10]
                },
                bodyLarge: {
                    font: 'OpenSans',
                    fontSize: 13,
                    lineHeight: 1.7,
                    color: brandDark,
                    margin: [0, 0, 0, 12]
                },
                highlight: {
                    font: 'OpenSans',
                    fontSize: 11,
                    bold: true,
                    color: brandBlue
                },
                quote: {
                    font: 'Montserrat',
                    fontSize: 16,
                    italics: true,
                    color: brandBlue,
                    alignment: 'center',
                    margin: [40, 20, 40, 20]
                },
                cardTitle: {
                    font: 'Montserrat',
                    fontSize: 15,
                    bold: true,
                    color: brandBlue,
                    margin: [0, 0, 0, 6]
                },
                cardText: {
                    font: 'OpenSans',
                    fontSize: 11,
                    lineHeight: 1.6,
                    color: brandDark
                },
                label: {
                    font: 'OpenSans',
                    fontSize: 9,
                    bold: true,
                    color: brandGray,
                    margin: [0, 0, 0, 3]
                },
                small: {
                    font: 'OpenSans',
                    fontSize: 9,
                    color: brandGray
                },
                badge: {
                    font: 'Montserrat',
                    fontSize: 10,
                    bold: true,
                    color: 'FFFFFF',
                    alignment: 'center'
                },
                number: {
                    font: 'Montserrat',
                    fontSize: 42,
                    bold: true,
                    color: brandBlue
                }
            };

            // Construction du document PDF
            const content: Content = [];

            // Parcourir toutes les sections
            report.sections.forEach((section, index) => {
                // Nouvelle page pour chaque section sauf la première
                if (index > 0) {
                    content.push({ text: '', pageBreak: 'before' });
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
                    font: 'OpenSans',
                    fontSize: 11
                },
                pageMargins: [40, 60, 40, 60],
                footer: (currentPage, pageCount) => ({
                    text: `Page ${currentPage} / ${pageCount}`,
                    alignment: 'center',
                    fontSize: 9,
                    color: '#999999',
                    margin: [0, 20, 0, 0]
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
        const brandBlue = '0047FF';
        const brandLightBlue = 'F0F5FF';

        return [
            // Logo avec style moderne
            {
                text: content.logo || 'OPTIMIZ ACADEMY',
                font: 'Montserrat',
                fontSize: 14,
                bold: true,
                color: brandBlue,
                letterSpacing: 2,
                alignment: 'center',
                margin: [0, 80, 0, 60]
            },

            // Titre principal dans une box bleue
            {
                table: {
                    widths: ['*'],
                    body: [[
                        {
                            text: content.mainTitle || 'VOTRE PROFIL DE CARRIERE',
                            font: 'Montserrat',
                            fontSize: 32,
                            bold: true,
                            color: 'FFFFFF',
                            alignment: 'center',
                            margin: [20, 30, 20, 30]
                        }
                    ]]
                },
                layout: {
                    fillColor: brandBlue,
                    hLineWidth: () => 0,
                    vLineWidth: () => 0
                },
                margin: [40, 0, 40, 40]
            },

            // Archétype avec badge
            {
                table: {
                    widths: ['*'],
                    body: [[
                        {
                            stack: [
                                {
                                    text: 'VOTRE PROFIL',
                                    style: 'label',
                                    alignment: 'center',
                                    margin: [0, 0, 0, 8]
                                },
                                {
                                    text: content.archetype || 'Professionnel',
                                    font: 'Montserrat',
                                    fontSize: 24,
                                    bold: true,
                                    color: brandBlue,
                                    alignment: 'center'
                                }
                            ],
                            border: [false, false, false, false],
                            margin: [20, 20, 20, 20]
                        }
                    ]]
                },
                layout: {
                    fillColor: brandLightBlue,
                    hLineWidth: () => 0,
                    vLineWidth: () => 0
                },
                margin: [60, 0, 60, 60]
            },

            // Nom de l'utilisateur
            {
                text: `Préparé pour ${content.userName}`,
                font: 'Montserrat',
                fontSize: 20,
                alignment: 'center',
                color: '111827',
                margin: [0, 0, 0, 8]
            },

            // Date et code
            {
                columns: [
                    { width: '*', text: '' },
                    {
                        width: 'auto',
                        stack: [
                            {
                                text: new Date().toLocaleDateString('fr-FR', {
                                    day: 'numeric',
                                    month: 'long',
                                    year: 'numeric'
                                }),
                                style: 'small',
                                alignment: 'center'
                            },
                            {
                                text: `Code: ${content.reportCode}`,
                                style: 'small',
                                alignment: 'center',
                                margin: [0, 3, 0, 0]
                            }
                        ]
                    },
                    { width: '*', text: '' }
                ],
                margin: [0, 0, 0, 30]
            },

            // Badge confidentiel si applicable
            ...(content.confidential ? [{
                table: {
                    widths: ['auto'],
                    body: [[{
                        text: 'CONFIDENTIEL',
                        style: 'badge',
                        margin: [12, 6, 12, 6]
                    }]]
                },
                layout: {
                    fillColor: 'EF4444',
                    hLineWidth: () => 0,
                    vLineWidth: () => 0
                },
                alignment: 'center',
                margin: [0, 0, 0, 0]
            }] : [])
        ];
    } catch (error) {
        console.error('Error in buildCoverPage:', error);
        return [{ text: 'Cover Page Error', style: 'body' }];
    }
}

function buildIntroPage(section: any, report: CareerReportTOON): Content[] {
    try {
        const content = section.content;
        const brandBlue = '0047FF';
        const brandLightBlue = 'F0F5FF';
        const brandDark = '111827';

        return [
            { text: section.title || 'Bienvenue', style: 'pageTitle' },

            // Message de bienvenue avec meilleur styling
            {
                text: content.msg || content.welcomeMessage || '',
                style: 'bodyLarge',
                alignment: 'justify',
                margin: [0, 0, 0, 30]
            },

            // Titre des métriques clés
            {
                text: 'VOS CHIFFRES CLÉS',
                font: 'Montserrat',
                fontSize: 12,
                bold: true,
                color: brandDark,
                letterSpacing: 1,
                margin: [0, 0, 0, 15]
            },

            // Grille de métriques avec design moderne
            {
                table: {
                    widths: ['*', '*'],
                    heights: [85, 85],
                    body: [
                        [
                            {
                                stack: [
                                    {
                                        text: 'ARCHETYPE',
                                        style: 'label',
                                        alignment: 'center',
                                        margin: [0, 0, 0, 10]
                                    },
                                    {
                                        text: content.keyMetrics?.archetype || content.km?.arch || 'Professionnel',
                                        font: 'Montserrat',
                                        fontSize: 16,
                                        bold: true,
                                        color: brandBlue,
                                        alignment: 'center'
                                    }
                                ],
                                fillColor: brandLightBlue,
                                border: [false, false, false, false],
                                margin: [15, 15, 15, 15]
                            },
                            {
                                stack: [
                                    {
                                        text: 'SUPER-POUVOIRS',
                                        style: 'label',
                                        alignment: 'center',
                                        margin: [0, 0, 0, 10]
                                    },
                                    {
                                        text: (content.keyMetrics?.superPowers || content.km?.sp || 4).toString(),
                                        style: 'number',
                                        alignment: 'center'
                                    },
                                    {
                                        text: 'identifiés',
                                        style: 'small',
                                        alignment: 'center',
                                        margin: [0, 5, 0, 0]
                                    }
                                ],
                                fillColor: brandLightBlue,
                                border: [false, false, false, false],
                                margin: [15, 15, 15, 15]
                            }
                        ],
                        [
                            {
                                stack: [
                                    {
                                        text: 'PISTES CARRIERE',
                                        style: 'label',
                                        alignment: 'center',
                                        margin: [0, 0, 0, 10]
                                    },
                                    {
                                        text: `${content.keyMetrics?.careerTracks || content.km?.ct || 15}+`,
                                        style: 'number',
                                        alignment: 'center'
                                    },
                                    {
                                        text: 'opportunités',
                                        style: 'small',
                                        alignment: 'center',
                                        margin: [0, 5, 0, 0]
                                    }
                                ],
                                fillColor: brandLightBlue,
                                border: [false, false, false, false],
                                margin: [15, 15, 15, 15]
                            },
                            {
                                stack: [
                                    {
                                        text: 'SCORE D\'AUTONOMIE',
                                        style: 'label',
                                        alignment: 'center',
                                        margin: [0, 0, 0, 10]
                                    },
                                    {
                                        text: (content.keyMetrics?.autonomyScore || content.km?.as || 90).toString(),
                                        style: 'number',
                                        alignment: 'center'
                                    },
                                    {
                                        text: '/ 100',
                                        style: 'small',
                                        alignment: 'center',
                                        margin: [0, 5, 0, 0]
                                    }
                                ],
                                fillColor: brandLightBlue,
                                border: [false, false, false, false],
                                margin: [15, 15, 15, 15]
                            }
                        ]
                    ]
                },
                layout: {
                    hLineWidth: (i: number) => 0,
                    vLineWidth: (i: number) => 0,
                    paddingLeft: () => 5,
                    paddingRight: () => 5,
                    paddingTop: () => 5,
                    paddingBottom: () => 5
                },
                margin: [0, 0, 0, 20]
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

    result.push({ text: section.title, style: 'pageTitle' });
    
    // Archétype
    result.push({ 
        text: content.archetype.name, 
        font: 'Montserrat',
        fontSize: 20,
        bold: true,
        color: report.design.colors.secondary.replace('#', ''),
        alignment: 'center',
        margin: [0, 0, 0, 10]
    });
    result.push({ 
        text: content.archetype.description, 
        style: 'body',
        alignment: 'center',
        margin: [40, 0, 40, 20]
    });

    // Super-Pouvoirs
    result.push({ text: '⚡ VOS SUPER-POUVOIRS', style: 'sectionTitle' });
    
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

    // Zones de Croissance
    result.push({ text: '🌱 ZONES DE CROISSANCE', style: 'sectionTitle', pageBreak: 'before' });
    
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

    result.push({ text: section.title, style: 'pageTitle' });

    // Top 3 Matches
    if (content.topMatches && content.topMatches.length > 0) {
        result.push({ text: '🏆 VOS 3 MEILLEURS MATCHS', style: 'sectionTitle' });
        
        const topMatchesTable = {
            table: {
                widths: [30, '*', 60],
                body: content.topMatches.map((match: any) => [
                    { 
                        text: match.rank === 1 ? '🥇' : match.rank === 2 ? '🥈' : '🥉',
                        alignment: 'center',
                        border: [false, false, false, false]
                    },
                    { 
                        text: match.title || 'Poste',
                        style: 'cardTitle',
                        border: [false, false, false, false]
                    },
                    { 
                        text: `${match.matchScore || 95}%`,
                        style: 'highlight',
                        alignment: 'right',
                        border: [false, false, false, false]
                    }
                ])
            },
            layout: {
                fillColor: report.design.colors.background,
                paddingTop: () => 8,
                paddingBottom: () => 8
            },
            margin: [0, 0, 0, 20]
        };
        
        result.push(topMatchesTable);
    }

    // Catégories de carrières
    (content.categories || []).forEach((category: any, catIndex: number) => {
        if (catIndex > 0) {
            result.push({ text: '', pageBreak: 'before' });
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

    result.push({ text: section.title, style: 'pageTitle' });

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
        if (index > 0) result.push({ text: '', pageBreak: 'before' });
        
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
    result.push({ text: '', pageBreak: 'before' });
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

    result.push({ text: section.title, style: 'pageTitle' });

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

    // Détail de chaque étape
    content.steps.forEach((step: any, index: number) => {
        if (index > 0 && index % 2 === 0) {
            result.push({ text: '', pageBreak: 'before' });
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

    result.push({ text: section.title, style: 'pageTitle' });

    // Formations
    if (content.formations && Array.isArray(content.formations) && content.formations.length > 0) {
        result.push({ text: '📚 FORMATIONS OPTIMIZ ACADEMY', style: 'sectionTitle' });
        
        content.formations.forEach((formation: any) => {
            result.push({
                table: {
                    widths: ['*'],
                    body: [[{
                        stack: [
                            { text: formation.title, style: 'cardTitle', fontSize: 16, margin: [0, 0, 0, 5] },
                            { 
                                text: `⭐ Recommandé à ${formation.recommendationScore}% pour vous`,
                                style: 'highlight',
                                margin: [0, 0, 0, 10]
                            },
                            {
                                text: [
                                    { text: `${formation.price.original}€`, decoration: 'lineThrough', color: '#999999' },
                                    { text: ` → ${formation.price.discounted}€ `, color: report.design.colors.accent.replace('#', ''), bold: true, fontSize: 14 },
                                    { text: `(code: ${formation.promoCode})`, fontSize: 9 }
                                ],
                                margin: [0, 0, 0, 10]
                            },
                            { text: formation.description, style: 'body' },
                            { text: 'Ce que vous obtenez:', bold: true, fontSize: 10, margin: [0, 10, 0, 5] },
                            {
                                ul: formation.includes,
                                style: 'body',
                                margin: [0, 0, 0, 10]
                            }
                        ],
                        border: [true, true, true, true],
                        borderColor: [report.design.colors.secondary, report.design.colors.secondary, report.design.colors.secondary, report.design.colors.secondary],
                        margin: [15, 15, 15, 15]
                    }]]
                },
                margin: [0, 0, 0, 20]
            });
        });
    }

    // Livres
    if (content.books && Array.isArray(content.books) && content.books.length > 0) {
        result.push({ text: '📖 LECTURES RECOMMANDÉES', style: 'sectionTitle', pageBreak: 'before' });
        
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
        result.push({ text: '🔧 OUTILS RECOMMANDÉS', style: 'sectionTitle' });
        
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
    const brandBlue = '0047FF';
    const brandLightBlue = 'F0F5FF';
    const brandDark = '111827';

    result.push({
        text: section.title || 'Prêt à Passer à l\'Action ?',
        font: 'Montserrat',
        fontSize: 32,
        bold: true,
        color: brandBlue,
        alignment: 'center',
        margin: [0, 60, 0, 40]
    });

    // Citation inspirante avec design élégant
    result.push({
        table: {
            widths: ['*'],
            body: [[{
                stack: [
                    {
                        canvas: [{
                            type: 'line',
                            x1: 0,
                            y1: 0,
                            x2: 60,
                            y2: 0,
                            lineWidth: 3,
                            lineColor: brandBlue
                        }],
                        margin: [0, 0, 0, 15]
                    },
                    {
                        text: content.inspirationalQuote || content.q || '',
                        style: 'quote',
                        alignment: 'center',
                        margin: [30, 0, 30, 15]
                    },
                    {
                        canvas: [{
                            type: 'line',
                            x1: 0,
                            y1: 0,
                            x2: 60,
                            y2: 0,
                            lineWidth: 3,
                            lineColor: brandBlue
                        }],
                        alignment: 'right',
                        margin: [0, 0, 0, 0]
                    }
                ],
                border: [false, false, false, false],
                margin: [20, 20, 20, 20]
            }]]
        },
        layout: {
            fillColor: brandLightBlue,
            hLineWidth: () => 0,
            vLineWidth: () => 0
        },
        margin: [0, 0, 0, 35]
    });

    // Message personnel
    result.push({
        text: content.personalMessage || content.msg || '',
        style: 'bodyLarge',
        alignment: 'justify',
        margin: [0, 0, 0, 40]
    });

    // BONUS SECTION - Design WOW avec effet premium
    result.push({
        table: {
            widths: ['*'],
            body: [
                [{
                    text: 'OFFRE EXCLUSIVE',
                    font: 'Montserrat',
                    fontSize: 10,
                    bold: true,
                    letterSpacing: 2,
                    color: 'FFFFFF',
                    alignment: 'center',
                    fillColor: brandBlue,
                    border: [false, false, false, false],
                    margin: [20, 12, 20, 12]
                }],
                [{
                    stack: [
                        {
                            text: content.bonus?.title || content.bon?.t || '30min Consultation Offerte',
                            font: 'Montserrat',
                            fontSize: 22,
                            bold: true,
                            color: brandBlue,
                            alignment: 'center',
                            margin: [0, 20, 0, 10]
                        },
                        {
                            table: {
                                widths: ['auto'],
                                body: [[{
                                    text: `Valeur: ${content.bonus?.value || content.bon?.v || '200€'}`,
                                    font: 'Montserrat',
                                    fontSize: 14,
                                    bold: true,
                                    color: '10B981',
                                    margin: [15, 5, 15, 5]
                                }]]
                            },
                            layout: {
                                fillColor: 'D1FAE5',
                                hLineWidth: () => 0,
                                vLineWidth: () => 0
                            },
                            alignment: 'center',
                            margin: [0, 0, 0, 20]
                        },
                        {
                            text: 'Ce qui est inclus:',
                            font: 'Montserrat',
                            fontSize: 11,
                            bold: true,
                            color: brandDark,
                            margin: [30, 0, 30, 10]
                        },
                        {
                            ul: content.bonus?.includes || content.bon?.inc || ['Analyse personnalisée', 'Plan d\'action sur mesure', 'Recommandations d\'experts'],
                            style: 'cardText',
                            margin: [40, 0, 40, 25]
                        },
                        // Gros bouton CTA avec effet
                        {
                            table: {
                                widths: ['*'],
                                body: [[{
                                    text: (content.bonus?.ctaText || content.bon?.cta || 'RESERVER MA SESSION').toUpperCase(),
                                    font: 'Montserrat',
                                    fontSize: 14,
                                    bold: true,
                                    letterSpacing: 1,
                                    color: 'FFFFFF',
                                    alignment: 'center',
                                    margin: [30, 15, 30, 15]
                                }]]
                            },
                            layout: {
                                fillColor: brandBlue,
                                hLineWidth: () => 0,
                                vLineWidth: () => 0
                            },
                            margin: [50, 0, 50, 15]
                        },
                        {
                            text: content.bonus?.ctaUrl || content.bon?.u || 'https://calendly.com/optimiz-academy/30min',
                            fontSize: 9,
                            alignment: 'center',
                            link: content.bonus?.ctaUrl || content.bon?.u || 'https://calendly.com/optimiz-academy/30min',
                            color: brandBlue,
                            decoration: 'underline',
                            margin: [0, 0, 0, 5]
                        }
                    ],
                    border: [false, false, false, false],
                    fillColor: brandLightBlue,
                    margin: [0, 0, 0, 0]
                }]
            ]
        },
        layout: {
            hLineWidth: (i: number, node: any) => i === 1 ? 0 : 2,
            vLineWidth: () => 2,
            hLineColor: () => brandBlue,
            vLineColor: () => brandBlue,
            paddingLeft: () => 0,
            paddingRight: () => 0,
            paddingTop: () => 0,
            paddingBottom: () => 0
        },
        margin: [20, 0, 20, 35]
    });

    // Rappel code promo avec urgence
    result.push({
        table: {
            widths: ['*'],
            body: [[{
                stack: [
                    {
                        text: '⏰ OFFRE LIMITÉE',
                        font: 'Montserrat',
                        fontSize: 10,
                        bold: true,
                        color: 'DC2626',
                        alignment: 'center',
                        margin: [0, 0, 0, 5]
                    },
                    {
                        text: content.footer?.promoCodeReminder || content.ft?.pc || 'Code ALEX30 valable 48h',
                        font: 'OpenSans',
                        fontSize: 11,
                        bold: true,
                        color: brandDark,
                        alignment: 'center'
                    }
                ],
                border: [false, false, false, false],
                margin: [20, 12, 20, 12]
            }]]
        },
        layout: {
            fillColor: 'FEE2E2',
            hLineWidth: () => 0,
            vLineWidth: () => 0
        },
        margin: [40, 0, 40, 30]
    });

    // Footer contact
    result.push({
        stack: [
            {
                canvas: [{
                    type: 'line',
                    x1: 0,
                    y1: 0,
                    x2: 515,
                    y2: 0,
                    lineWidth: 1,
                    lineColor: 'E5E7EB'
                }],
                margin: [0, 20, 0, 20]
            },
            {
                text: content.footer?.contacts || content.ft?.ct || 'contact@optimiz.com',
                style: 'small',
                alignment: 'center',
                color: brandDark
            },
            {
                text: 'OPTIMIZ ACADEMY',
                font: 'Montserrat',
                fontSize: 10,
                bold: true,
                letterSpacing: 1,
                color: brandBlue,
                alignment: 'center',
                margin: [0, 10, 0, 0]
            }
        ],
        margin: [0, 20, 0, 0]
    });

    return result;
}

// --- Helper: Send Error Email to Admin --- //
async function sendErrorEmailToAdmin(error: Error, email: string, firstName: string) {
    if (!ADMIN_EMAIL) return;

    try {
        await zeptoClient.sendMail({
            from: { address: FROM_EMAIL, name: "Optimiz Academy Error" },
            to: [{ email_address: { address: ADMIN_EMAIL, name: "Admin" } }],
            subject: `🚨 Erreur Génération Rapport - ${firstName}`,
            htmlbody: `
                <div style="font-family: Arial, sans-serif;">
                    <h2 style="color: #DC2626;">Erreur lors de la génération d'un rapport</h2>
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
                            <td style="padding: 8px; border: 1px solid #ddd;"><strong>Date:</strong></td>
                            <td style="padding: 8px; border: 1px solid #ddd;">${new Date().toLocaleString('fr-FR')}</td>
                        </tr>
                    </table>
                    <h3 style="color: #DC2626; margin-top: 20px;">Détails de l'erreur:</h3>
                    <pre style="background-color: #f5f5f5; padding: 15px; border-radius: 5px; overflow-x: auto;">${error.message}\n\n${error.stack || ''}</pre>
                    <p style="margin-top: 20px; padding: 10px; background-color: #FEE2E2; border-left: 4px solid #DC2626;">
                        <strong>⚠️ Action requise:</strong> Contacter l'utilisateur et régénérer manuellement le rapport.
                    </p>
                </div>
            `
        });
        console.log('Error notification sent to admin');
    } catch (emailError) {
        console.error('Failed to send error email to admin:', emailError);
    }
}

// --- Background Report Generation --- //
async function generateReportInBackground(email: string, firstName: string, selections: any) {
    try {
        // --- Data Transformation --- //
        const userResponses = Object.entries(selections).map(([question, answer]) => ({
            question: question,
            answer: String(answer)
        }));

        // 1. Generate LLM prompt
        console.log('Generating prompt for', firstName);
        const prompt = getQuizReportPrompt(userResponses, false, firstName);

        // 2. Get JSON report from LLM with retry logic
        console.log('[BACKGROUND] Calling LLM API...');

        let reportJSONString: string = '';
        let repairResult: any;
        const maxAttempts = 2;

        for (let attempt = 1; attempt <= maxAttempts; attempt++) {
            console.log(`[BACKGROUND] Attempt ${attempt}/${maxAttempts}`);

            // Use stricter temperature on retry
            const temperature = attempt === 1 ? 0.5 : 0.2;

            const llmResponse = await fetch("https://openrouter.ai/api/v1/chat/completions", {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    model: OPENROUTER_MODEL_ID,
                    messages: attempt === 1
                        ? [{ role: "user", content: prompt }]
                        : [
                            { role: "user", content: prompt },
                            { role: "assistant", content: "Je vais générer un JSON parfaitement valide avec TOUTES les clés entre guillemets doubles." },
                            { role: "user", content: "CRITIQUE: Le JSON précédent avait des clés sans guillemets. CETTE FOIS, vérifie CHAQUE clé avant d'envoyer. Format requis: {\"m\":{\"id\":\"...\"}}, PAS {m:{id:\"...\"}}. Génère maintenant." }
                        ],
                    temperature: temperature,
                    max_tokens: 16000
                })
            });

            if (!llmResponse.ok) {
                const errorText = await llmResponse.text();
                throw new Error(`OpenRouter API error: ${llmResponse.statusText} - ${errorText}`);
            }

            const llmData = await llmResponse.json();
            reportJSONString = llmData.choices[0].message.content;

            // === NETTOYAGE ET RÉPARATION JSON ROBUSTE === //
            console.log('[BACKGROUND] === JSON REPAIR START ===');
            console.log('[BACKGROUND] Original length:', reportJSONString.length);
            console.log('[BACKGROUND] First 200 chars:', reportJSONString.substring(0, 200));

            repairResult = repairJSON(reportJSONString);

            if (repairResult.success) {
                console.log('[BACKGROUND] ✅ JSON repaired successfully on attempt', attempt);
                console.log('[BACKGROUND] Repairs applied:', repairResult.repairs.join(', '));
                reportJSONString = repairResult.repaired;
                break; // Success, exit retry loop
            }

            // Failed repair
            console.error(`[BACKGROUND] ❌ JSON repair failed on attempt ${attempt}`);
            console.error('[BACKGROUND] Repairs attempted:', repairResult.repairs);
            console.error('[BACKGROUND] Final error:', repairResult.error);
            console.error('[BACKGROUND] First 500 chars of repaired:', repairResult.repaired.substring(0, 500));

            if (attempt === maxAttempts) {
                // Last attempt failed, throw error
                throw new Error(`JSON repair failed after ${maxAttempts} attempts: ${repairResult.error}`);
            }

            console.log(`[BACKGROUND] Retrying with stricter prompt (attempt ${attempt + 1})...`);
        }

        console.log('[BACKGROUND] Cleaned length:', reportJSONString.length);
        console.log('[BACKGROUND] === JSON REPAIR END ===');

        // 3. Validate and parse TOON JSON
        console.log('[BACKGROUND] Validating and parsing TOON JSON response...');
        const validation = validateReportJSON(reportJSONString);
        
        if (!validation.valid) {
            console.error('JSON validation failed:', validation.error);
            throw new Error(`Invalid JSON from LLM: ${validation.error}`);
        }

        // 4. Expand TOON compact format to full format if needed
        let report: CareerReportTOON;
        const isCompactTOON = validation.data.m && validation.data.d && validation.data.s;

        if (isCompactTOON) {
            console.log('[BACKGROUND] Detected compact TOON format, expanding...');
            const toonConverter = await import('@/lib/toon-converter');
            report = toonConverter.expandTOON(validation.data);

            // Calculer les économies de tokens
            const savings = toonConverter.calculateTokenSavings(
                reportJSONString,
                JSON.stringify(report, null, 2)
            );
            console.log(`[BACKGROUND] Token savings: ${savings.savingsPercent}% (${savings.savings} chars saved)`);
        } else {
            console.log('[BACKGROUND] Using full format directly');
            report = validation.data as CareerReportTOON;
        }

        console.log('[BACKGROUND] Report parsed successfully');

        // 5. Create PDF from JSON TOON
        console.log('[BACKGROUND] Generating PDF...');
        const pdfBuffer = await createPdfFromTOON(report);
        const pdfBase64 = pdfBuffer.toString('base64');
        console.log('[BACKGROUND] PDF generated successfully');

        // 6. Send email to the user
        console.log('[BACKGROUND] Sending email to user...');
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
        console.log('[BACKGROUND] ✅ Email sent to user successfully');

        // 7. Send notification email to the admin
        if (ADMIN_EMAIL) {
            console.log('[BACKGROUND] Sending notification to admin...');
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
            console.log('[BACKGROUND] ✅ Notification sent to admin');
        }

        console.log(`[BACKGROUND] ✅ Report generation completed successfully for ${firstName}`);

    } catch (error) {
        console.error(`[BACKGROUND] ❌ Error generating report for ${firstName}:`, error);
        // Send error notification to admin
        await sendErrorEmailToAdmin(
            error instanceof Error ? error : new Error(String(error)),
            email,
            firstName
        );
    }
}

// --- API Handler --- //
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method Not Allowed' });
    }

    const { email, firstName, selections } = req.body;

    // Validation des données
    if (!email || !firstName || !selections) {
        return res.status(400).json({
            message: 'Missing required fields: email, firstName, or selections'
        });
    }

    try {
        // Lancer la génération en arrière-plan (fire and forget)
        console.log(`🚀 Starting background report generation for ${firstName} (${email})`);

        // Ne pas attendre la completion, lancer en background
        generateReportInBackground(email, firstName, selections).catch(error => {
            console.error('[BACKGROUND] Unhandled error in background generation:', error);
        });

        // Réponse immédiate à l'utilisateur
        return res.status(202).json({
            message: 'Votre rapport est en cours de génération. Vous le recevrez par email d\'ici quelques minutes.',
            status: 'processing'
        });

    } catch (error) {
        console.error("Error initiating report generation:", error);
        return res.status(500).json({
            message: 'Erreur lors du lancement de la génération du rapport',
            error: error instanceof Error ? error.message : 'Unknown error'
        });
    }
}