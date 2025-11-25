//report-prompt.ts
// 
import { academyContext } from './context';
import { resources } from './resources';

interface UserResponse {
    question?: string;
    answer?: string;
}

/**
 * Structure du rapport en format TOON (JSON compact et structuré)
 */
interface ReportSection {
    id: string;
    type: 'cover' | 'intro' | 'personality' | 'careers' | 'environment' | 'action' | 'resources' | 'conclusion';
    title?: string;
    content: any;
}

interface DesignTokens {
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

/**
 * Generates a prompt for the LLM based on user quiz responses.
 * Returns structured JSON (TOON format) with complete design specifications.
 * @param userResponses - An array of question-answer pairs.
 * @param summaryOnly - If true, generates a prompt for a JSON summary. Defaults to false.
 * @param firstName - The first name of the user.
 * @returns A string containing the complete prompt for the LLM.
 */
export const getQuizReportPrompt = (
    userResponses: UserResponse[], 
    summaryOnly: boolean = false,
    firstName: string = "L'utilisateur"
): string => {

    const userInputSummary = userResponses
        .map(r => `- ${r.question}: ${r.answer}`)
        .join('\n');

    if (summaryOnly) {
        return getSummaryPrompt(userInputSummary);
    }

    return getFullReportPrompt(userInputSummary, firstName);
};

/**
 * Generates a prompt for a quick JSON summary
 */
const getSummaryPrompt = (userInputSummary: string): string => {
    return `
Basé sur les réponses suivantes à un quiz de personnalité, définis le profil du répondant.

**Réponses de l'utilisateur:**
${userInputSummary}

**Ta tâche:**
Analyse ces réponses et réponds **uniquement** avec un objet JSON qui contient :
1. "personalityType": Le type de personnalité en 4 lettres (ex: "ENFP").
2. "title": Un titre descriptif pour ce profil (ex: "L'Inspirateur").
3. "description": Un court paragraphe qui décrit ce type de personnalité.
4. "strengths": Une liste de 3 points forts clés sous forme de tableau de chaînes de caractères.
5. "weaknesses": Une liste de 3 points d'attention ou zones de développement clés sous forme de tableau de chaînes de caractères.

Ne fournis rien d'autre que l'objet JSON.
    `.trim();
};

/**
 * Generates the full report prompt with TOON format specifications (Token-Optimized)
 */
const getFullReportPrompt = (userInputSummary: string, firstName: string): string => {
    const resourcesString = buildResourcesString();
    
    return `
${academyContext}

MISSION: Génère rapport carrière JSON compact pour ${firstName}.

DONNÉES CLIENT:
${userInputSummary}

RESSOURCES:
${resourcesString}

FORMAT TOON (Token-Oriented Object Notation) - COMPACT & STRUCTURÉ:

Réponds UNIQUEMENT en JSON valide (sans markdown):

{
  "m":{"id":"RPT-[YYYYMMDD]-[4CHAR]","at":"[ISO]","u":"${firstName}","v":"2.0"},
  "d":{"c":{"p":"#0A1F44","s":"#2E5BFF","a":"#FFB800","bg":"#F5F7FA","w":"#FFF"},"t":{"h":"Montserrat Bold","b":"Open Sans","a":"Montserrat Italic"}},
  "s":[
    {"i":"cover","t":"cover","c":{"logo":"Optimiz Academy","title":"VOTRE PROFIL DE CARRIERE","arch":"[ARCHETYPE]","u":"${firstName}","code":"[CODE]","conf":true}},
    {"i":"intro","t":"intro","title":"Salut ${firstName}, Bienvenue","c":{"msg":"Ton profil revele un leader naturel.\\n\\nTu excelles dans la strategie et l'execution.","km":{"arch":"[nom]","sp":4,"ct":15,"as":95}}},
    {"i":"pers","t":"personality","title":"VOTRE ADN PRO","c":{"arch":{"n":"[nom]","d":"[2-3 para]"},"sp":[{"id":1,"t":"[titre]","sc":95,"d":"[3-4 lignes]","app":["[app1]","[app2]"]}],"gz":[{"id":1,"t":"[titre]","imp":"high","eff":"high","d":"[2-3 lignes]","tip":"[action]"}],"sit":"[para]"}},
    {"i":"car","t":"careers","title":"VOS 15+ PISTES","c":{"top":[{"r":1,"t":"[poste]","sc":99}],"cat":[{"n":"[categorie]","col":"#2E5BFF","cars":[{"t":"[metier]","sc":98,"sal":{"min":60,"max":120},"gr":"+15%/an","edu":"Bac+5+3ans","pf":["[comp1]"],"us":["[qual1]"],"att":"[opt]"}]}]}},
    {"i":"env","t":"environment","title":"OPTIMISEZ ENVIRONNEMENT","c":{"tl":{"p1":"7j","p2":"30j","p3":"90j"},"ph":[{"n":1,"t":"[titre]","d":"7j","ic":"►","sec":[{"t":"[titre]","d":"[2-3 lignes]","cl":[{"i":"[item]","ch":false}],"tl":[{"n":"[outil]","r":5}],"qw":"[opt]"}]}],"ps":{"cur":40,"pot":95,"g":"+137%"}}},
    {"i":"act","t":"action","title":"PLAN DE MATCH","c":{"st":[{"n":1,"t":"[titre]","tr":"1h","obj":"[objectif]","d":"[desc]","cl":[{"i":"[action]","ch":false}],"res":[{"t":"[resource]","u":"[opt]"}]}],"pb":{"c":0,"t":5}}},
    {"i":"res","t":"resources","title":"RESSOURCES","c":{"f":[{"t":"[formation]","d":"[desc]","rs":99,"pr":{"o":997,"di":697,"pc":"ALEX30"},"inc":["[ben1]"],"cta":"Reserver","url":"[url]"}],"b":[{"t":"[livre]","au":"[auteur]","d":"[pourquoi]","u":"[opt]"}],"tl":[{"t":"[outil]","d":"[utilite]","pr":"10€/mois","u":"[url]"}],"stk":{"tl":["[outil1]"],"inv":"1200€/an","roi":"15000€+"}}},
    {"i":"conc","t":"conclusion","title":"LE MONDE T'ATTEND","c":{"q":"[citation inspirante]","msg":"[2 para]","bon":{"t":"30min Consultation OFFERTE","v":"200€","inc":["[ben1]"],"cta":"Reserver Session","u":"https://calendly.com/optimiz-academy/30min"},"ft":{"ct":"contact@optimiz.com","pc":"Code ALEX30 48h"}}}
  ]
}

LEGENDE CLES (pour comprendre):
m=meta, d=design, s=sections, c=content/colors, t=type/title/typography, p=primary, s=secondary, a=accent, bg=background, w=white, h=heading, b=body
i=id, u=user/url, v=version, at=generatedAt, conf=confidential, arch=archetype, msg=message, km=keyMetrics, sp=superPowers, ct=careerTracks, as=autonomyScore
pers=personality, gz=growthZones, imp=impact, eff=effort, sit=situation, car=careers, cat=categories, n=name/number, col=colorCode, cars=careers
sc=score/matchScore, sal=salary, gr=growth, edu=education, pf=perfectFor, us=uses, att=attention, env=environment, tl=timeline/tools, ph=phases
ic=icon, sec=sections, cl=checklist, qw=quickWin, ps=productivityScore, cur=current, pot=potential, g=gain, act=action, st=steps, tr=timeRequired
obj=objective, res=resources, pb=progressBar, f=formations, rs=recommendationScore, pr=price, o=original, di=discounted, pc=promoCode, inc=includes
b=books, au=author, stk=optimalStack, inv=investment, conc=conclusion, q=quote, bon=bonus, ft=footer

INSTRUCTIONS COMPACTES:

INTRO: msg=2-3 para personnalises, km calcules
PERS: arch unique, 4 sp (sc:85-99), 3 gz positives, sit=1 para
CARS (IMPORTANT): top=3 (sc:95-99), cat=4 avec 15+ metiers, donnees realistes
ENV: 3 ph avec actions, 2-3 sec/phase, outils reels, ps calcule
ACT: 5 st progressives, checklists detaillees
RES: 1-2 f du catalogue, 1-2 b, 1-2 tl, stk coherent
CONC: q personnalisee, msg=2 para emotionnels, bon mis en avant

CONTRAINTES JSON STRICTES:
1. Toutes les cles entre guillemets doubles "key"
2. Toutes les valeurs string entre guillemets doubles "value"
3. Pas de trailing commas (pas de virgule avant } ou ])
4. Pas d'emojis colores (🎯💡🚀🏗️) - utiliser symboles Unicode simples uniquement
5. Echapper les guillemets dans les strings: \\" 
6. Echapper les backslashes: \\\\
7. Utiliser \\n pour les retours a la ligne dans les strings
8. Pas de commentaires // ou /* */
9. Pas de caracteres de controle non-echappes (tab, newline bruts)
10. Valider que chaque { a son } et chaque [ a son ]

EXEMPLE DE STRING MULTI-LIGNES CORRECTE:
"msg":"Premier paragraphe ici.\\n\\nDeuxieme paragraphe avec \\"citation\\" echappee."

EXEMPLE DE PHASE AVEC ICONE CORRECTE:
{"n":1,"t":"Phase de demarrage","d":"7j","ic":"►","sec":[...]}

REGLES:
1. JSON pur (pas markdown) - VALIDER AVANT ENVOI
2. Complet & detaille
3. Personnalise avec donnees ${firstName}
4. Actionnable
5. Pro & chaleureux
6. Ressources du catalogue uniquement
7. Coherence totale
8. CARACTERES SAFE UNIQUEMENT:
   ✓ Autorises: ASCII standard + Unicode simple (► ★ » ✓ ☐ ☑ → ← ↑ ↓ ⚙ ▲)
   ✗ INTERDITS: Emojis colores (🎯💡🚀🏗️), guillemets non-echappes, tabs/newlines bruts
9. STRINGS MULTI-LIGNES: Utiliser \\n explicitement
10. ECHAPPEMENT: Tous les " dans les strings → \\" et tous les \\ → \\\\
11. PAS D'ACCENTS dans les caracteres speciaux - utiliser versions ASCII simples

SYMBOLS DE REMPLACEMENT OBLIGATOIRES:
- Cible/Goal: ► (U+25BA) au lieu de 🎯
- Idee/Star: ★ (U+2605) au lieu de 💡
- Rocket/Forward: » (U+00BB) au lieu de 🚀
- Check: ✓ (U+2713) au lieu de ✅
- Checkbox vide: ☐ (U+2610)
- Checkbox coche: ☑ (U+2611)
- Fleches: → ← ↑ ↓
- Settings: ⚙ (U+2699)
- Warning: ▲ (U+25B2)
- Construction: ► (U+25BA) au lieu de 🏗️

AUTO-VERIFICATION FINALE (verifie mentalement avant d'envoyer):
☐ Pas d'emojis colores (remplaces par symboles Unicode simples ci-dessus)
☐ Pas de trailing commas avant } ou ]
☐ Tous les guillemets dans strings sont echappes \\"
☐ Tous les \\n sont bien echappes \\\\n dans les strings multi-lignes
☐ Toutes les cles sont entre guillemets doubles
☐ JSON valide testable sur jsonlint.com
☐ Aucun caractere accentue dans les symboles ou icones

VALIDATION AVANT ENVOI:
Avant de repondre, verifie mentalement:
- Chaque string contient-elle des guillemets non-echappes ? CORRIGER
- Y a-t-il des emojis colores (🎯💡🚀🏗️) ? Les remplacer par (►★»✓)
- Les arrays se terminent-elles par une virgule ? La retirer
- Tous les } et ] sont-ils presents et bien places ?
- Les cles sont-elles toutes entre guillemets doubles ?
- Les accents sont-ils bien echappes dans les strings ?

Si un seul point echoue, CORRIGER avant de generer la reponse.

Genere JSON TOON compact pour ${firstName}.
    `.trim();
};

/**
 * Builds the resources catalog string
 */
const buildResourcesString = (): string => {
    return `
**CATALOGUE DE FORMATIONS OPTIMIZ ACADEMY :**
${resources.formations.map(f => `- ${f.title}: ${f.description}`).join('\n')}

**BIBLIOTHEQUE DE LIVRES RECOMMANDES :**
${resources.books.map(b => `- ${b.title} par ${b.author}: ${b.description}`).join('\n')}

**BOITE A OUTILS RECOMMANDES :**
${resources.tools.map(t => `- ${t.title}: ${t.description}`).join('\n')}
    `.trim();
};

/**
 * Validates the JSON response from LLM (supports both compact TOON and full format)
 */
export const validateReportJSON = (jsonString: string): { valid: boolean; data?: any; error?: string } => {
    try {
        // Nettoyer les markdown wrappers
        let cleaned = jsonString.trim();
        cleaned = cleaned.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
        
        // Nettoyage preventif supplementaire
        cleaned = cleaned
            .replace(/[\u{1F300}-\u{1F9FF}]/gu, '►') // Remplace emojis par symbole safe
            .replace(/,(\s*[}\]])/g, '$1') // Retire trailing commas
            .replace(/\r\n/g, '\\n') // Normalise les retours a la ligne
            .replace(/\t/g, '  '); // Remplace tabs par espaces
        
        const data = JSON.parse(cleaned);
        
        // Detection du format : TOON compact (avec 'm', 'd', 's') ou format complet (avec 'meta', 'design', 'sections')
        const isCompactTOON = data.m && data.d && data.s;
        const isFullFormat = data.meta && data.design && data.sections;
        
        if (!isCompactTOON && !isFullFormat) {
            return { 
                valid: false, 
                error: 'Structure JSON invalide : ni format TOON compact (m,d,s) ni format complet (meta,design,sections)' 
            };
        }
        
        // Si format compact, valider les sections
        if (isCompactTOON) {
            const requiredTypes = ['cover', 'intro', 'personality', 'careers', 'environment', 'action', 'resources', 'conclusion'];
            const presentTypes = data.s.map((s: any) => s.t);
            const missingTypes = requiredTypes.filter(req => !presentTypes.includes(req));
            
            if (missingTypes.length > 0) {
                return { 
                    valid: false, 
                    error: `Sections TOON manquantes : ${missingTypes.join(', ')}` 
                };
            }
            
            // Retourner le format compact tel quel (sera expanse plus tard si necessaire)
            return { valid: true, data };
        }
        
        // Si format complet, valider les sections
        const requiredSections = ['cover', 'intro', 'personality', 'careers', 'environment', 'action', 'resources', 'conclusion'];
        const presentSections = data.sections.map((s: any) => s.type);
        const missingSections = requiredSections.filter(req => !presentSections.includes(req));
        
        if (missingSections.length > 0) {
            return { 
                valid: false, 
                error: `Sections manquantes : ${missingSections.join(', ')}` 
            };
        }
        
        return { valid: true, data };
        
    } catch (error) {
        return { 
            valid: false, 
            error: `JSON invalide : ${error instanceof Error ? error.message : 'Unknown error'}` 
        };
    }
};

/**
 * Export types for use in frontend
 */
export type { ReportSection, DesignTokens };