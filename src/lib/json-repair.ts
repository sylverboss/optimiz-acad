/**
 * JSON Repair Utility
 * Répare automatiquement les erreurs JSON courantes générées par les LLMs
 */

export interface RepairResult {
    success: boolean;
    repaired: string;
    original: string;
    repairs: string[];
    error?: string;
}

/**
 * Répare un JSON mal formaté avec plusieurs stratégies
 */
export function repairJSON(jsonString: string): RepairResult {
    const repairs: string[] = [];
    let repaired = jsonString;
    const original = jsonString;

    try {
        // Test initial
        JSON.parse(repaired);
        return {
            success: true,
            repaired,
            original,
            repairs: ['No repairs needed - JSON was valid']
        };
    } catch (initialError) {
        // On commence les réparations
    }

    // === NIVEAU 1: Nettoyage de base === //
    
    // 1.1: Retirer les wrappers markdown
    if (repaired.includes('```')) {
        repaired = repaired.replace(/```json\s*/g, '');
        repaired = repaired.replace(/```\s*/g, '');
        repaired = repaired.trim();
        repairs.push('Removed markdown wrappers');
    }

    // 1.2: Retirer le texte avant/après le JSON
    const firstBrace = repaired.indexOf('{');
    const lastBrace = repaired.lastIndexOf('}');
    
    if (firstBrace > 0 || lastBrace < repaired.length - 1) {
        if (firstBrace !== -1 && lastBrace !== -1 && firstBrace < lastBrace) {
            repaired = repaired.substring(firstBrace, lastBrace + 1);
            repairs.push('Extracted JSON between braces');
        }
    }

    // === NIVEAU 2: Corrections structurelles === //

    // 2.0: Nettoyer les \n littéraux qui ne sont pas échappés
    const beforeLiteralNewlines = repaired;
    repaired = cleanLiteralNewlines(repaired);
    if (repaired !== beforeLiteralNewlines) {
        repairs.push('Cleaned literal \\n characters');
    }

    // 2.1: Corriger les virgules avant } ou ]
    const beforeTrailing = repaired;
    repaired = repaired.replace(/,(\s*[}\]])/g, '$1');
    if (repaired !== beforeTrailing) {
        repairs.push('Removed trailing commas');
    }

    // 2.2: Corriger les guillemets simples (clés)
    const beforeSingleQuotes = repaired;
    repaired = repaired.replace(/'([^']+?)'(\s*):/g, '"$1"$2:');
    if (repaired !== beforeSingleQuotes) {
        repairs.push('Fixed single quotes in keys');
    }

    // 2.3: Corriger les guillemets simples (valeurs string)
    const beforeValueQuotes = repaired;
    repaired = repaired.replace(/:\s*'([^']*)'/g, ': "$1"');
    if (repaired !== beforeValueQuotes) {
        repairs.push('Fixed single quotes in values');
    }

    // Test intermédiaire
    try {
        JSON.parse(repaired);
        return {
            success: true,
            repaired,
            original,
            repairs
        };
    } catch (e) {
        // Continue with more repairs
    }

    // === NIVEAU 3: Corrections avancées === //

    // 3.1: Échapper les guillemets non échappés
    repaired = escapeUnescapedQuotes(repaired);
    repairs.push('Escaped unescaped quotes');

    // 3.2: Corriger les clés sans guillemets
    repaired = repaired.replace(/([{,]\s*)([a-zA-Z_][a-zA-Z0-9_]*)(\s*):/g, '$1"$2"$3:');
    repairs.push('Quoted unquoted keys');

    // 3.3: Corriger les sauts de ligne dans les strings
    repaired = fixNewlinesInStrings(repaired);
    repairs.push('Fixed newlines in strings');

    // Test final
    try {
        JSON.parse(repaired);
        return {
            success: true,
            repaired,
            original,
            repairs
        };
    } catch (error: any) {
        // === NIVEAU 4: Réparation ciblée basée sur l'erreur === //
        const errorMatch = error.message.match(/position (\d+)/);
        
        if (errorMatch) {
            const errorPos = parseInt(errorMatch[1]);
            repaired = repairAtPosition(repaired, errorPos);
            repairs.push(`Attempted repair at position ${errorPos}`);
            
            try {
                JSON.parse(repaired);
                return {
                    success: true,
                    repaired,
                    original,
                    repairs
                };
            } catch (finalError: any) {
                return {
                    success: false,
                    repaired,
                    original,
                    repairs,
                    error: finalError.message
                };
            }
        }

        return {
            success: false,
            repaired,
            original,
            repairs,
            error: error.message
        };
    }
}

/**
 * Échappe les guillemets non échappés dans les valeurs de string
 */
function escapeUnescapedQuotes(json: string): string {
    let result = '';
    let inString = false;
    let escaped = false;

    for (let i = 0; i < json.length; i++) {
        const char = json[i];
        const prevChar = i > 0 ? json[i - 1] : '';

        if (char === '"' && !escaped) {
            if (inString) {
                // Vérifier si c'est vraiment la fin de la string
                const nextChar = i < json.length - 1 ? json[i + 1] : '';
                if (nextChar === ':' || nextChar === ',' || nextChar === '}' || nextChar === ']' || /\s/.test(nextChar)) {
                    inString = false;
                } else {
                    // C'est un guillemet au milieu de la string, l'échapper
                    result += '\\';
                }
            } else {
                // Début de string
                inString = true;
            }
        }

        result += char;
        escaped = char === '\\' && !escaped;
    }

    return result;
}

/**
 * Nettoie les séquences littérales \n qui ne sont pas correctement échappées
 * Ex: "texte\nnouvelle ligne" devient "texte\\nnouvelle ligne"
 */
function cleanLiteralNewlines(json: string): string {
    // Remplacer les vrais sauts de ligne par des espaces dans le JSON (hors strings)
    // Puis gérer les \n littéraux dans les strings
    let result = json;

    // Remplacer les sauts de ligne réels par des espaces (hors strings)
    // Ceci aide quand l'IA génère du JSON multiligne mal formaté
    result = result.replace(/\n/g, ' ');
    result = result.replace(/\r/g, '');
    result = result.replace(/\t/g, ' ');

    // Nettoyer les espaces multiples
    result = result.replace(/\s+/g, ' ');

    return result;
}

/**
 * Corrige les sauts de ligne non échappés dans les strings
 */
function fixNewlinesInStrings(json: string): string {
    // Pattern: "..." avec \n non échappé
    return json.replace(/"([^"\\]*)(\n)([^"\\]*)"/g, (match, before, newline, after) => {
        return `"${before}\\n${after}"`;
    });
}

/**
 * Tente de réparer le JSON à une position spécifique
 */
function repairAtPosition(json: string, position: number): string {
    const before = json.substring(0, position);
    const atPos = json[position];
    const after = json.substring(position + 1);

    // Stratégie 1: Guillemet manquant avant :
    if (atPos === ':' && !before.trimEnd().endsWith('"')) {
        const wordMatch = before.match(/([a-zA-Z_][a-zA-Z0-9_]*)$/);
        if (wordMatch) {
            const word = wordMatch[1];
            return before.slice(0, -word.length) + '"' + word + '"' + atPos + after;
        }
    }

    // Stratégie 2: Guillemet manquant après :
    if (before.endsWith(':') && atPos !== '"' && atPos !== '{' && atPos !== '[' && atPos !== 't' && atPos !== 'f' && atPos !== 'n' && !/\d/.test(atPos)) {
        const valueMatch = after.match(/^([^,}\]]+)/);
        if (valueMatch) {
            return before + '"' + valueMatch[1].trim() + '"' + after.substring(valueMatch[1].length);
        }
    }

    // Stratégie 3: Clé sans guillemets
    const keyMatch = json.substring(position).match(/^([a-zA-Z_][a-zA-Z0-9_]*):/);
    if (keyMatch) {
        return before + '"' + keyMatch[1] + '":' + after.substring(keyMatch[1].length + 1);
    }

    // Stratégie 4: Virgule manquante
    if ((before.endsWith('}') || before.endsWith(']') || before.endsWith('"')) && 
        (atPos === '"' || atPos === '{' || atPos === '[')) {
        return before + ',' + atPos + after;
    }

    // Pas de réparation évidente, retourner tel quel
    return json;
}

/**
 * Valide et répare un JSON, retourne le JSON parsé ou lance une erreur
 */
export function parseAndRepairJSON(jsonString: string): any {
    const result = repairJSON(jsonString);
    
    if (result.success) {
        console.log('JSON repair successful:', result.repairs);
        return JSON.parse(result.repaired);
    } else {
        console.error('JSON repair failed after attempts:', result.repairs);
        console.error('Final error:', result.error);
        console.error('Context around error:', getErrorContext(result.repaired, result.error));
        throw new Error(`JSON repair failed: ${result.error}`);
    }
}

/**
 * Extrait le contexte autour d'une erreur JSON
 */
function getErrorContext(json: string, errorMessage: string | undefined): string {
    if (!errorMessage) return 'No error message';
    
    const posMatch = errorMessage.match(/position (\d+)/);
    if (!posMatch) return errorMessage;
    
    const pos = parseInt(posMatch[1]);
    const start = Math.max(0, pos - 100);
    const end = Math.min(json.length, pos + 100);
    const context = json.substring(start, end);
    
    return `...${context}...\n${' '.repeat(Math.min(100, pos - start) + 3)}^`;
}

/**
 * Version rapide qui tente seulement les réparations de base
 */
export function quickRepairJSON(jsonString: string): string {
    let repaired = jsonString.trim();
    
    // Markdown
    repaired = repaired.replace(/```json\s*/g, '').replace(/```\s*/g, '').trim();
    
    // Extraire entre accolades
    const firstBrace = repaired.indexOf('{');
    const lastBrace = repaired.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace !== -1) {
        repaired = repaired.substring(firstBrace, lastBrace + 1);
    }
    
    // Virgules trailing
    repaired = repaired.replace(/,(\s*[}\]])/g, '$1');
    
    // Guillemets simples
    repaired = repaired.replace(/'([^']+?)'(\s*):/g, '"$1"$2:');
    repaired = repaired.replace(/:\s*'([^']*)'/g, ': "$1"');
    
    return repaired;
}