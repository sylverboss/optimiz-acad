/**
 * Types TypeScript complets pour le rapport carrière en format TOON
 */

export interface CareerReportTOON {
    meta: ReportMeta;
    design: DesignSystem;
    sections: ReportSection[];
}

export interface ReportMeta {
    reportId: string;
    generatedAt: string;
    userName: string;
    version: string;
}

export interface DesignSystem {
    colors: {
        primary: string;
        secondary: string;
        accent: string;
        background: string;
        white: string;
    };
    typography: {
        titleFont: string;
        bodyFont: string;
        accentFont: string;
    };
}

export type SectionType = 'cover' | 'intro' | 'personality' | 'careers' | 'environment' | 'action' | 'resources' | 'conclusion';

export interface ReportSection {
    id: string;
    type: SectionType;
    title?: string;
    content: any; // Specific type per section
}

// Specific section content types
export interface CoverContent {
    logo: string;
    mainTitle: string;
    archetype: string;
    userName: string;
    reportCode: string;
    confidential: boolean;
}

export interface IntroContent {
    welcomeMessage: string;
    keyMetrics: {
        archetype: string;
        superPowers: number;
        careerTracks: number;
        autonomyScore: number;
    };
}

export interface PersonalityContent {
    archetype: {
        name: string;
        description: string;
    };
    superPowers: SuperPower[];
    growthZones: GrowthZone[];
    currentSituation: string;
}

export interface SuperPower {
    id: number;
    title: string;
    score: number;
    description: string;
    applications: string[];
}

export interface GrowthZone {
    id: number;
    title: string;
    impact: 'high' | 'medium' | 'low';
    effort: 'high' | 'medium' | 'low';
    description: string;
    actionTip: string;
}

export interface CareersContent {
    topMatches: TopMatch[];
    categories: CareerCategory[];
}

export interface TopMatch {
    rank: number;
    title: string;
    matchScore: number;
}

export interface CareerCategory {
    categoryName: string;
    colorCode: string;
    careers: Career[];
}

export interface Career {
    title: string;
    matchScore: number;
    salary: {
        min: number;
        max: number;
    };
    growth: string;
    education: string;
    perfectFor: string[];
    uses: string[];
    attention?: string;
}

export interface EnvironmentContent {
    timeline: {
        phase1: string;
        phase2: string;
        phase3: string;
    };
    phases: Phase[];
    productivityScore: {
        current: number;
        potential: number;
        gain: string;
    };
}

export interface Phase {
    phaseNumber: number;
    title: string;
    duration: string;
    icon: string;
    sections: PhaseSection[];
}

export interface PhaseSection {
    sectionTitle: string;
    description: string;
    checklist: ChecklistItem[];
    tools?: Tool[];
    quickWin?: string;
}

export interface ChecklistItem {
    item: string;
    checked: boolean;
}

export interface Tool {
    name: string;
    rating: number;
}

export interface ActionContent {
    steps: ActionStep[];
    progressBar: {
        current: number;
        total: number;
    };
}

export interface ActionStep {
    stepNumber: number;
    title: string;
    timeRequired: string;
    objective: string;
    description: string;
    checklist: ChecklistItem[];
    resources: Resource[];
}

export interface Resource {
    title: string;
    url?: string;
}

export interface ResourcesContent {
    formations: Formation[];
    books: Book[];
    tools: ToolResource[];
    optimalStack: OptimalStack;
}

export interface Formation {
    title: string;
    description: string;
    recommendationScore: number;
    price: {
        original: number;
        discounted: number;
        promoCode: string;
    };
    includes: string[];
    ctaText: string;
    ctaUrl: string;
}

export interface Book {
    title: string;
    author: string;
    description: string;
    amazonUrl?: string;
}

export interface ToolResource {
    title: string;
    description: string;
    price: string;
    url: string;
}

export interface OptimalStack {
    tools: string[];
    investment: string;
    roi: string;
}

export interface ConclusionContent {
    inspirationalQuote: string;
    personalMessage: string;
    bonus: BonusOffer;
    footer: Footer;
}

export interface BonusOffer {
    title: string;
    value: string;
    includes: string[];
    ctaText: string;
    ctaUrl: string;
}

export interface Footer {
    contacts: string;
    promoCodeReminder: string;
}

/**
 * Exemple complet d'un rapport au format TOON
 * Utilise cet exemple comme référence pour la structure attendue
 */
export const exampleReportTOON: CareerReportTOON = {
    meta: {
        reportId: "RPT-20250125-ALEX-7K9M",
        generatedAt: "2025-01-25T14:30:00Z",
        userName: "Alex",
        version: "2.0-premium"
    },
    design: {
        colors: {
            primary: "#0A1F44",
            secondary: "#2E5BFF",
            accent: "#FFB800",
            background: "#F5F7FA",
            white: "#FFFFFF"
        },
        typography: {
            titleFont: "Montserrat Bold",
            bodyFont: "Open Sans Regular",
            accentFont: "Montserrat Medium Italic"
        }
    },
    sections: [
        {
            id: "cover",
            type: "cover",
            content: {
                logo: "Optimiz Academy",
                mainTitle: "VOTRE PROFIL DE CARRIÈRE",
                archetype: "L'Architecte de Solutions Innovantes",
                userName: "Alex",
                reportCode: "RPT-7K9M",
                confidential: true
            }
        },
        {
            id: "intro",
            type: "intro",
            title: "Salut Alex, Bienvenue dans ton Futur",
            content: {
                welcomeMessage: "Félicitations pour avoir pris ce temps pour toi et ton avenir. Ce rapport est bien plus qu'une simple lecture ; c'est le point de départ d'une aventure passionnante pour aligner ta carrière avec qui tu es vraiment.\n\nEn analysant tes réponses, une image très précise et prometteuse de ton profil professionnel s'est dessinée. Tu possèdes une combinaison unique de rationalité, de créativité et d'autonomie qui est extrêmement recherchée.\n\nPrépare-toi à voir ton potentiel sous un nouveau jour.",
                keyMetrics: {
                    archetype: "L'Architecte de Solutions Innovantes",
                    superPowers: 4,
                    careerTracks: 15,
                    autonomyScore: 95
                }
            }
        },
        {
            id: "personality",
            type: "personality",
            title: "VOTRE ADN PROFESSIONNEL",
            content: {
                archetype: {
                    name: "L'Architecte de Solutions Innovantes",
                    description: "Tu es un penseur indépendant et conceptuel, capable de modéliser des solutions complexes dans ton esprit. Tu combines une approche logique et factuelle avec une forte envie de créer et d'innover. Fait rare et précieux, tu es à l'aise pour naviguer dans l'incertitude, ce qui te positionne comme un atout majeur dans un monde en perpétuelle évolution."
                },
                superPowers: [
                    {
                        id: 1,
                        title: "Pensée Systémique & Résolution de Problèmes Complexes",
                        score: 95,
                        description: "Tu analyses les situations avec un regard d'ingénieur, en décomposant les défis en éléments digestibles et en reliant les points invisibles pour les autres. Ta préférence pour les décisions basées sur les données fait de toi une personne fiable et précise.",
                        applications: [
                            "Architecture logicielle",
                            "Résolution de problèmes complexes"
                        ]
                    },
                    {
                        id: 2,
                        title: "Créativité Appliquée et Visionnaire",
                        score: 92,
                        description: "Tu n'es pas seulement créatif dans l'absolu ; tu es capable de canaliser ton imagination pour innover et concevoir des choses concrètes. Tu vois au-delà du statu quo et tu es capable de projeter des concepts nouveaux.",
                        applications: [
                            "Innovation produit",
                            "Conception de solutions originales"
                        ]
                    },
                    {
                        id: 3,
                        title: "Autonomie et Productivité Ciblée",
                        score: 97,
                        description: "Ton besoin de travailler seul ou en petit groupe et ton désir d'autonomie signifient que tu es un auto-motivateur hors pair. Une fois un objectif clair défini, tu as la capacité de te concentrer profondément et de produire un travail d'une grande qualité.",
                        applications: [
                            "Gestion de projets complexes",
                            "Deep work et concentration"
                        ]
                    },
                    {
                        id: 4,
                        title: "Agilité et Adaptabilité au Changement",
                        score: 89,
                        description: "Tu vois le changement et l'incertitude comme une opportunité plutôt que comme une menace. Cette agilité mentale te permet de pivoter rapidement, d'apprendre de nouveaux paradigmes et de rester pertinent quel que soit le contexte.",
                        applications: [
                            "Leadership dans environnements dynamiques",
                            "Adaptation rapide aux nouvelles technologies"
                        ]
                    }
                ],
                growthZones: [
                    {
                        id: 1,
                        title: "Le Réseau Stratégique",
                        impact: "medium",
                        effort: "low",
                        description: "Ton autonomie est une force, mais elle peut parfois t'isoler des opportunités qui naissent des relations. Apprendre à construire et à entretenir un réseau de contacts de qualité sera un multiplicateur de force.",
                        actionTip: "Planifie 2 cafés virtuels par mois avec des personnes de ton secteur"
                    },
                    {
                        id: 2,
                        title: "De la Vision à la Communication",
                        impact: "high",
                        effort: "medium",
                        description: "Ta vision est claire dans ton esprit, mais le défi consiste à la traduire de manière persuasive pour les autres. Développer une communication synthétique et percutante est une compétence clé.",
                        actionTip: "Pratique l'elevator pitch : résume tes idées en 60 secondes"
                    },
                    {
                        id: 3,
                        title: "Définition de Tes Propres Limites",
                        impact: "high",
                        effort: "medium",
                        description: "Ton appétence pour les défis peut te mener vers l'épuisement si tu n'es pas vigilant. Apprendre à définir des limites claires et à prioriser ton bien-être sera essentiel pour performer sur la durée.",
                        actionTip: "Instaure une règle : pas de travail après 19h, 3 fois par semaine minimum"
                    }
                ],
                currentSituation: "Tu es à un carrefour où tes talents naturels cherchent à s'exprimer pleinement. Tu aspires à un rôle qui te donne à la fois une grande liberté d'action et la possibilité de résoudre des problèmes stimulants. Le défi n'est pas de savoir si tu peux réussir, mais de trouver l'écosystème parfait où ta pensée innovante pourra s'épanouir."
            }
        },
        {
            id: "careers",
            type: "careers",
            title: "VOS 15+ PISTES DE CARRIÈRE",
            content: {
                topMatches: [
                    {
                        rank: 1,
                        title: "Product Manager",
                        matchScore: 99
                    },
                    {
                        rank: 2,
                        title: "Founder/CTO Startup",
                        matchScore: 97
                    },
                    {
                        rank: 3,
                        title: "Data Scientist Senior",
                        matchScore: 95
                    }
                ],
                categories: [
                    {
                        categoryName: "Stratégie & Innovation",
                        colorCode: "#2E5BFF",
                        careers: [
                            {
                                title: "Stratège en Innovation",
                                matchScore: 98,
                                salary: { min: 60, max: 120 },
                                growth: "+15%/an",
                                education: "Bac+5 + 3 ans",
                                perfectFor: ["Pensée systémique", "Vision stratégique"],
                                uses: ["Créativité", "Données"],
                                attention: "Networking requis"
                            },
                            {
                                title: "Consultant en Transformation Digitale",
                                matchScore: 94,
                                salary: { min: 55, max: 110 },
                                growth: "+12%/an",
                                education: "Bac+5 + 2 ans",
                                perfectFor: ["Résolution problèmes", "Adaptabilité"],
                                uses: ["Analyse", "Innovation"]
                            }
                        ]
                    }
                    // ... autres catégories
                ]
            }
        }
        // ... autres sections suivant le même pattern
    ]
};