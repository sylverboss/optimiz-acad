
/**
 * TOON Converter - Convertit le format TOON compact vers le format complet
 * Token-Oriented Object Notation (TOON) - Économise ~60% de tokens
 */

import type { CareerReportTOON } from './report-types';

/**
 * Interface pour le format TOON compact (tel que retourné par le LLM)
 */
interface CompactTOON {
    m: {
        id: string;
        at: string;
        u: string;
        v: string;
    };
    d: {
        c: {
            p: string;
            s: string;
            a: string;
            bg: string;
            w: string;
        };
        t: {
            h: string;
            b: string;
            a: string;
        };
    };
    s: Array<{
        i: string;
        t: string;
        title?: string;
        c: any;
    }>;
}

/**
 * Convertit le format TOON compact vers le format complet CareerReportTOON
 * @param compact - Le JSON compact retourné par le LLM
 * @returns Le rapport au format complet
 */
export function expandTOON(compact: CompactTOON): CareerReportTOON {
    return {
        meta: {
            reportId: compact.m.id,
            generatedAt: compact.m.at,
            userName: compact.m.u,
            version: compact.m.v
        },
        design: {
            colors: {
                primary: compact.d.c.p,
                secondary: compact.d.c.s,
                accent: compact.d.c.a,
                background: compact.d.c.bg,
                white: compact.d.c.w
            },
            typography: {
                titleFont: compact.d.t.h,
                bodyFont: compact.d.t.b,
                accentFont: compact.d.t.a
            }
        },
        sections: compact.s.map(section => ({
            id: section.i,
            type: section.t as any,
            title: section.title,
            content: expandSectionContent(section.t, section.c)
        }))
    };
}

/**
 * Expanse le contenu d'une section selon son type
 */
function expandSectionContent(type: string, compact: any): any {
    switch (type) {
        case 'cover':
            return {
                logo: compact.logo || 'Optimiz Academy',
                mainTitle: compact.title || 'VOTRE PROFIL',
                archetype: compact.arch || 'Archétype non défini',
                userName: compact.u || 'Utilisateur',
                reportCode: compact.code || 'N/A',
                confidential: compact.conf !== undefined ? compact.conf : true
            };

        case 'intro':
            const km = compact.km || {};
            return {
                welcomeMessage: compact.msg || 'Bienvenue dans votre rapport.',
                keyMetrics: {
                    archetype: km.arch || 'N/A',
                    superPowers: km.sp || 0,
                    careerTracks: km.ct || 0,
                    autonomyScore: km.as || 0
                }
            };

        case 'personality':
            const arch = compact.arch || {};
            return {
                archetype: {
                    name: arch.n || 'Archétype',
                    description: arch.d || 'Description non disponible.'
                },
                superPowers: (compact.sp || []).map((sp: any) => ({
                    id: sp.id || Math.random(),
                    title: sp.t || 'Super-pouvoir',
                    score: sp.sc || 0,
                    description: sp.d || '',
                    applications: sp.app || []
                })),
                growthZones: (compact.gz || []).map((gz: any) => ({
                    id: gz.id || Math.random(),
                    title: gz.t || 'Zone de croissance',
                    impact: gz.imp || 'medium',
                    effort: gz.eff || 'medium',
                    description: gz.d || '',
                    actionTip: gz.tip || 'Aucun conseil pour le moment.'
                })),
                currentSituation: compact.sit || 'Situation non décrite.'
            };

        case 'careers':
            return {
                topMatches: (compact.top || []).map((top: any) => ({
                    rank: top.r || 0,
                    title: top.t || 'Poste',
                    matchScore: top.sc || 0
                })),
                categories: (compact.cat || []).map((cat: any) => ({
                    categoryName: cat.n || 'Catégorie',
                    colorCode: cat.col || '#000000',
                    careers: (cat.cars || []).map((car: any) => ({
                        title: car.t || 'Carrière',
                        matchScore: car.sc || 0,
                        salary: {
                            min: (car.sal || {}).min || 0,
                            max: (car.sal || {}).max || 0
                        },
                        growth: car.gr || 'N/A',
                        education: car.edu || 'N/A',
                        perfectFor: car.pf || [],
                        uses: car.us || [],
                        attention: car.att
                    }))
                }))
            };

        case 'environment':
            const tl = compact.tl || {};
            const ps = compact.ps || {};
            return {
                timeline: {
                    phase1: tl.p1 || 'Phase 1',
                    phase2: tl.p2 || 'Phase 2',
                    phase3: tl.p3 || 'Phase 3'
                },
                phases: (compact.ph || []).map((ph: any) => ({
                    phaseNumber: ph.n || 0,
                    title: ph.t || 'Phase',
                    duration: ph.d || 'N/A',
                    icon: ph.ic || '📋',
                    sections: (ph.sec || []).map((sec: any) => ({
                        sectionTitle: sec.t || 'Section',
                        description: sec.d || '',
                        checklist: (sec.cl || []).map((cl: any) => ({
                            item: cl.i || 'Item',
                            checked: cl.ch !== undefined ? cl.ch : false
                        })),
                        tools: (sec.tl || []).map((tool: any) => ({
                            name: tool.n || 'Outil',
                            rating: tool.r || 0
                        })),
                        quickWin: sec.qw
                    }))
                })),
                productivityScore: {
                    current: ps.cur || 0,
                    potential: ps.pot || 0,
                    gain: ps.g || '+0%'
                }
            };

        case 'action':
            const pb = compact.pb || {};
            return {
                steps: (compact.st || []).map((st: any) => ({
                    stepNumber: st.n || 0,
                    title: st.t || 'Étape',
                    timeRequired: st.tr || 'N/A',
                    objective: st.obj || 'Objectif',
                    description: st.d || '',
                    checklist: (st.cl || []).map((cl: any) => ({
                        item: cl.i || 'Action',
                        checked: cl.ch !== undefined ? cl.ch : false
                    })),
                    resources: (st.res || []).map((res: any) => ({
                        title: res.t || 'Ressource',
                        url: res.u
                    }))
                })),
                progressBar: {
                    current: pb.c || 0,
                    total: pb.t || 5
                }
            };

        case 'resources':
            const stk = compact.stk || {};
            return {
                formations: (compact.f || []).map((f: any) => ({
                    title: f.t || 'Formation',
                    description: f.d || '',
                    recommendationScore: f.rs || 0,
                    price: {
                        original: (f.pr || {}).o || 0,
                        discounted: (f.pr || {}).di || 0,
                        promoCode: (f.pr || {}).pc || ''
                    },
                    includes: f.inc || [],
                    ctaText: f.cta || 'En savoir plus',
                    ctaUrl: f.url || '#'
                })),
                books: (compact.b || []).map((b: any) => ({
                    title: b.t || 'Livre',
                    author: b.au || 'Auteur',
                    description: b.d || '',
                    amazonUrl: b.u
                })),
                tools: (compact.tl || []).map((tool: any) => ({
                    title: tool.t || 'Outil',
                    description: tool.d || '',
                    price: tool.pr || 'N/A',
                    url: tool.u || '#'
                })),
                optimalStack: {
                    tools: stk.tl || [],
                    investment: stk.inv || 'N/A',
                    roi: stk.roi || 'N/A'
                }
            };

        case 'conclusion':
            const bon = compact.bon || {};
            const ft = compact.ft || {};
            return {
                inspirationalQuote: compact.q || 'Visez la lune. Même si vous la manquez, vous atterrirez parmi les étoiles.',
                personalMessage: compact.msg || 'Ceci est la fin de votre rapport, mais le début de votre nouvelle aventure.',
                bonus: {
                    title: bon.t || 'Bonus Exclusif',
                    value: bon.v || 'Inestimable',
                    includes: bon.inc || [],
                    ctaText: bon.cta || 'Réserver maintenant',
                    ctaUrl: bon.u || '#'
                },
                footer: {
                    contacts: ft.ct || 'contact@example.com',
                    promoCodeReminder: ft.pc || ''
                }
            };

        default:
            return compact;
    }
}


/**
 * Parse et valide un JSON TOON compact
 * @param jsonString - Le JSON string retourné par le LLM
 * @returns Le rapport validé au format complet
 */
export function parseTOON(jsonString: string): { valid: boolean; data?: CareerReportTOON; error?: string } {
    try {
        // Nettoyer les markdown wrappers potentiels
        let cleaned = jsonString.trim();
        cleaned = cleaned.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
        
        // Parser le JSON
        const compact = JSON.parse(cleaned) as CompactTOON;
        
        // Validation basique du format compact
        if (!compact.m || !compact.d || !compact.s) {
            return {
                valid: false,
                error: 'Structure TOON invalide : m, d ou s manquants'
            };
        }
        
        // Vérifier les sections requises
        const requiredTypes = ['cover', 'intro', 'personality', 'careers', 'environment', 'action', 'resources', 'conclusion'];
        const presentTypes = compact.s.map(s => s.t);
        const missingTypes = requiredTypes.filter(req => !presentTypes.includes(req));
        
        if (missingTypes.length > 0) {
            return {
                valid: false,
                error: `Sections manquantes : ${missingTypes.join(', ')}`
            };
        }
        
        // Expansion vers format complet
        const expanded = expandTOON(compact);
        
        return { valid: true, data: expanded };
        
    } catch (error) {
        return {
            valid: false,
            error: `Erreur de parsing TOON : ${error instanceof Error ? error.message : 'Unknown error'}`
        };
    }
}

/**
 * Statistiques sur l'économie de tokens
 */
export function calculateTokenSavings(compactJSON: string, expandedJSON: string): {
    compactSize: number;
    expandedSize: number;
    savings: number;
    savingsPercent: number;
} {
    const compactSize = compactJSON.length;
    const expandedSize = expandedJSON.length;
    const savings = expandedSize - compactSize;
    const savingsPercent = Math.round((savings / expandedSize) * 100);
    
    return {
        compactSize,
        expandedSize,
        savings,
        savingsPercent
    };
}
