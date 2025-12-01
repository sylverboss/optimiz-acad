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
        // === NIVEAU 4: Réparation itérative basée sur l'erreur === //
        let maxAttempts = 10; // Limiter le nombre de tentatives
        let currentAttempt = 0;
        let lastError = error;

        while (currentAttempt < maxAttempts) {
            const errorMatch = lastError.message.match(/position (\d+)/);

            if (!errorMatch) {
                break; // Pas de position d'erreur, on ne peut pas réparer
            }

            const errorPos = parseInt(errorMatch[1]);
            console.log(`[JSON REPAIR] Attempt ${currentAttempt + 1}/${maxAttempts} at position ${errorPos}`);

            const beforeRepair = repaired;
            repaired = repairAtPosition(repaired, errorPos);

            // Si aucune modification n'a été faite, arrêter
            if (repaired === beforeRepair) {
                console.log('[JSON REPAIR] No changes made, stopping iterations');
                break;
            }

            repairs.push(`Repair attempt ${currentAttempt + 1} at position ${errorPos}`);

            try {
                JSON.parse(repaired);
                console.log(`[JSON REPAIR] ✅ Success after ${currentAttempt + 1} attempts`);
                return {
                    success: true,
                    repaired,
                    original,
                    repairs
                };
            } catch (nextError: any) {
                lastError = nextError;
                currentAttempt++;
            }
        }

        // Échec après toutes les tentatives
        console.error('[JSON REPAIR] ❌ Failed after', currentAttempt, 'attempts');
        return {
            success: false,
            repaired,
            original,
            repairs,
            error: lastError.message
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

    // Stratégie 0: Chercher un contexte plus large autour de la position
    const contextStart = Math.max(0, position - 50);
    const contextEnd = Math.min(json.length, position + 50);
    const context = json.substring(contextStart, contextEnd);

    console.log('[JSON REPAIR] Context around position', position, ':', context);
    console.log('[JSON REPAIR] Character at position:', atPos, '(code:', atPos?.charCodeAt(0), ')');

    // Stratégie 0b: Scanner en arrière pour trouver une clé sans guillemets
    // Cela aide quand l'erreur pointe au milieu/fin d'une clé non-quotée
    let scanPos = position - 1;
    while (scanPos >= 0 && /[a-zA-Z0-9_]/.test(json[scanPos])) {
        scanPos--;
    }
    // Maintenant scanPos pointe juste avant le début potentiel d'une clé
    const potentialKeyStart = scanPos + 1;
    if (potentialKeyStart < position) {
        const beforeKey = json.substring(0, potentialKeyStart);
        const keyText = json.substring(potentialKeyStart, position + 1);
        const afterKey = json.substring(position + 1);

        // Vérifier si c'est vraiment une clé (précédé par { ou , et suivi de :)
        if ((beforeKey.trimEnd().endsWith('{') || beforeKey.trimEnd().endsWith(',')) &&
            afterKey.trimStart().startsWith(':')) {
            console.log('[JSON REPAIR] Found unquoted key via backward scan:', keyText);
            return beforeKey + '"' + keyText.trim() + '"' + afterKey;
        }
    }

    // Stratégie 1: Guillemet manquant avant :
    if (atPos === ':' && !before.trimEnd().endsWith('"')) {
        const wordMatch = before.match(/([a-zA-Z_][a-zA-Z0-9_]*)$/);
        if (wordMatch) {
            const word = wordMatch[1];
            console.log('[JSON REPAIR] Adding quotes around key:', word);
            return before.slice(0, -word.length) + '"' + word + '"' + atPos + after;
        }
    }

    // Stratégie 1b: Clé avec espaces ou caractères spéciaux sans guillemets
    const keyWithSpaceMatch = before.match(/([{,]\s*)([a-zA-Z_][a-zA-Z0-9_\s]*)$/);
    if (keyWithSpaceMatch && after.startsWith(':')) {
        const key = keyWithSpaceMatch[2].trim();
        console.log('[JSON REPAIR] Adding quotes around key with spaces:', key);
        return before.slice(0, -keyWithSpaceMatch[2].length) + '"' + key + '"' + atPos + after;
    }

    // Stratégie 1c: Détecter si on est juste après { ou , et avant un mot sans guillemets
    if ((before.trimEnd().endsWith('{') || before.trimEnd().endsWith(',')) && /^[a-zA-Z_]/.test(atPos)) {
        const keyMatch = (atPos + after).match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*:/);
        if (keyMatch) {
            const key = keyMatch[1];
            console.log('[JSON REPAIR] Found unquoted key:', key);
            return before + '"' + key + '":' + after.substring(key.length + 1);
        }
    }

    // Stratégie 2: Guillemet manquant après :
    if (before.endsWith(':') && atPos !== '"' && atPos !== '{' && atPos !== '[' && atPos !== 't' && atPos !== 'f' && atPos !== 'n' && !/\d/.test(atPos)) {
        const valueMatch = after.match(/^([^,}\]]+)/);
        if (valueMatch) {
            console.log('[JSON REPAIR] Adding quotes around value:', valueMatch[1].trim());
            return before + '"' + valueMatch[1].trim() + '"' + after.substring(valueMatch[1].length);
        }
    }

    // Stratégie 3: Clé sans guillemets (pattern complet)
    const keyMatch = json.substring(position).match(/^([a-zA-Z_][a-zA-Z0-9_]*):/);
    if (keyMatch) {
        console.log('[JSON REPAIR] Quoting key:', keyMatch[1]);
        return before + '"' + keyMatch[1] + '":' + after.substring(keyMatch[1].length + 1);
    }

    // Stratégie 4: Virgule manquante
    if ((before.endsWith('}') || before.endsWith(']') || before.endsWith('"')) &&
        (atPos === '"' || atPos === '{' || atPos === '[')) {
        console.log('[JSON REPAIR] Adding missing comma');
        return before + ',' + atPos + after;
    }

    // Stratégie 5: Caractère invalide, essayer de le sauter
    if (atPos && !/[\w"{}[\]:,\s]/.test(atPos)) {
        console.log('[JSON REPAIR] Removing invalid character:', atPos);
        return before + after;
    }

    // Pas de réparation évidente, retourner tel quel
    console.log('[JSON REPAIR] No obvious repair found at position', position);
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