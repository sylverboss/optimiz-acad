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

⚠️ REPONSE JSON UNIQUEMENT - PAS DE MARKDOWN, PAS DE TEXTE:

Ta reponse DOIT commencer par { et terminer par }
PAS de code blocks markdown, PAS de texte explicatif, PAS de commentaire
SEULEMENT le JSON brut et valide

⚠️ REGLE D'OR: TOUTES LES CLES ENTRE GUILLEMETS DOUBLES
Exemple: {"m": {...}}, PAS {m: {...}}

TEMPLATE JSON VALIDE A SUIVRE:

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

⚠️ CONTRAINTES JSON STRICTES - ERREUR = ECHEC COMPLET:

JSON VALIDE REQUIS - Pas de deuxieme chance! Le JSON doit etre parfait au premier essai.

REGLES ABSOLUES:
1. ✓ TOUJOURS: Cles entre guillemets doubles → "key": "value"
   ✗ JAMAIS: key: "value" OU 'key': "value"

2. ✓ TOUJOURS: Valeurs string entre guillemets doubles → "value"
   ✗ JAMAIS: Valeurs sans guillemets (sauf boolean, number, null)

3. ✓ TOUJOURS: Virgule entre elements → {"a":1,"b":2}
   ✗ JAMAIS: Trailing comma → {"a":1,"b":2,} OU ["x","y",]

4. ✓ TOUJOURS: Guillemets echappes dans strings → "Il dit \\"Bonjour\\""
   ✗ JAMAIS: "Il dit "Bonjour""

5. ✓ TOUJOURS: Newlines echappes → "ligne1\\nlignes2"
   ✗ JAMAIS: Newlines bruts dans strings

6. ✓ TOUJOURS: Symboles Unicode simples → ► ★ ✓ ☐
   ✗ JAMAIS: Emojis colores → 🎯 💡 🚀 🏗️

EXEMPLE CORRECT vs INCORRECT:

❌ INCORRECT (echec garanti):
{
  m: {id: "RPT-123"},
  d: {c: {primary: "#0A1F44",}},
  s: [{i: "intro", t: "intro", title: "Salut ${firstName}
Bienvenue"}]
}

✅ CORRECT (validation OK):
{
  "m":{"id":"RPT-123"},
  "d":{"c":{"primary":"#0A1F44"}},
  "s":[{"i":"intro","t":"intro","title":"Salut ${firstName}\\nBienvenue"}]
}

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

🔍 CHECKLIST DE VALIDATION PRE-ENVOI - OBLIGATOIRE:

AVANT D'ENVOYER TA REPONSE, VALIDE CHAQUE POINT:

ETAPE 1 - STRUCTURE JSON:
☐ Commence par { et termine par }
☐ Toutes les cles sont entre guillemets doubles "key"
☐ Aucune cle sans guillemets (ex: id au lieu de "id")
☐ Toutes les accolades/crochets sont equilibres: { } [ ]
☐ Aucune virgule avant } ou ] (trailing comma)

ETAPE 2 - VALEURS STRING:
☐ Toutes les valeurs string entre guillemets doubles "value"
☐ Guillemets echappes dans strings: \\" (pas ")
☐ Newlines echappes: \\n (pas de retours a la ligne bruts)
☐ Backslashes echappes: \\\\ (pas simple \\)

ETAPE 3 - CARACTERES SPECIAUX:
☐ Aucun emoji colore: 🎯💡🚀 → remplacer par ►★»
☐ Symboles Unicode simples uniquement: ► ★ ✓ ☐ ☑ → ←
☐ Aucun caractere de controle (tab, newline brut)

ETAPE 4 - VERIFICATION MENTALE JSON.parse():
☐ Simule mentalement JSON.parse() sur ta reponse
☐ Identifie position exacte si erreur potentielle
☐ CORRIGE avant d'envoyer

VALIDATION POINT PAR POINT - NE PAS SAUTER:

1. Ouvre ta reponse JSON dans ton esprit
2. Parcours ligne par ligne
3. Verifie chaque cle: "cle" (pas cle ou 'cle')
4. Verifie chaque string: "texte avec \\"guillemets\\" et \\n"
5. Verifie chaque fin d'objet/array: pas de virgule avant } ou ]
6. Compte les accolades: nombre de { = nombre de }
7. Compte les crochets: nombre de [ = nombre de ]

⚠️ ERREURS LES PLUS COMMUNES A EVITER:

ERREUR #1 (90% des cas): Cles sans guillemets
❌ {m: {id: "123"}}
✅ {"m": {"id": "123"}}

ERREUR #2: Trailing commas
❌ {"a": 1, "b": 2,}
✅ {"a": 1, "b": 2}

ERREUR #3: Guillemets non-echappes
❌ {"msg": "Il dit "Bonjour""}
✅ {"msg": "Il dit \\"Bonjour\\""}

ERREUR #4: Newlines bruts
❌ {"msg": "Ligne 1
Ligne 2"}
✅ {"msg": "Ligne 1\\nLigne 2"}

Si UN SEUL point echoue → CORRIGER IMMEDIATEMENT avant envoi.
Le JSON doit etre 100% valide ou le rapport echouera completement.

═══════════════════════════════════════════════════════════════
INSTRUCTION FINALE CRITIQUE:

1. GENERE le JSON TOON complet pour ${firstName}
2. AVANT D'ENVOYER, parcours mentalement CHAQUE cle et verifie les guillemets
3. VERIFIE qu'aucune cle n'est sans guillemets (erreur #1 la plus frequente)
4. VERIFIE qu'il n'y a pas de trailing commas
5. ENVOIE UNIQUEMENT le JSON brut (commence par {, termine par })

RAPPEL: Position 90 = environ ici → {"m":{"id":"...","at":"...","u":"...","v":"2.0"},"d":{"c":{"p":"...
Si erreur a cette position → c'est probablement une cle sans guillemets!

Genere maintenant le JSON TOON compact et VALIDE pour ${firstName}.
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