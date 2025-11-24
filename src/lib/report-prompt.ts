
import { academyContext } from './context';
import { resources } from './resources';

interface UserResponse {
    question?: string;
    answer?: string;
}

/**
 * Generates a prompt for the LLM based on user quiz responses.
 * Can generate a short prompt for a JSON summary or a long prompt for a full Markdown report.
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
        // The prompt for the JSON summary remains unchanged
        return `
        Basé sur les réponses suivantes à un quiz de personnalité, définis le profil du répondant.

        **Réponses de l'utilisateur:**
        ${userInputSummary}

        **Ta tâche:**
        Analyse ces réponses et réponds **uniquement** avec un objet JSON qui contient :
        1.  "personalityType": Le type de personnalité en 4 lettres (ex: "ENFP").
        2.  "title": Un titre descriptif pour ce profil (ex: "L'Inspirateur").
        3.  "description": Un court paragraphe qui décrit ce type de personnalité.
        4.  "strengths": Une liste de 3 points forts clés sous forme de tableau de chaînes de caractères.
        5.  "weaknesses": Une liste de 3 points d'attention ou zones de développement clés sous forme de tableau de chaînes de caractères.

        Ne fournis rien d'autre que l'objet JSON.
        `;
    }

    // Convert the resources object into a string for the prompt
    const resourcesString = `
    **CATALOGUE DE FORMATIONS OPTIMIZ ACADEMY :**
    ${resources.formations.map(f => `- ${f.title}: ${f.description}`).join('\n')}

    **BIBLIOTHÈQUE DE LIVRES RECOMMANDÉS :**
    ${resources.books.map(b => `- ${b.title} par ${b.author}: ${b.description}`).join('\n')}

    **BOÎTE À OUTILS RECOMMANDÉS :**
    ${resources.tools.map(t => `- ${t.title}: ${t.description}`).join('\n')}
    `;

    // The main prompt structure for the full report
    return `
    ${academyContext}

    **TA MISSION :**
    Tu es un expert coach de carrière pour Optimiz Academy. Ta mission est de générer un rapport de carrière complet et visuellement agréable en **Markdown structuré** pour ${firstName}. Sois professionnel, bienveillant, perspicace et utilise le tutoiement pour créer une connexion de confiance. Le rapport doit être riche, détaillé et apporter une valeur immense.

    **INFORMATIONS DU CLIENT :**
    ${userInputSummary}

    **CATALOGUE DE RESSOURCES DISPONIBLES :**
    ${resourcesString}

    **FORMAT IMPÉRATIF DU RAPPORT EN MARKDOWN :**

    ---
    ### Page 1 : Votre Profil de Carrière

    # Rapport d'Orientation pour ${firstName}

    ## 1. Introduction
    Rédige une introduction chaleureuse et personnalisée. Explique que ce rapport est le début d'une transformation de carrière passionnante et qu'il va révéler ses forces uniques.

    ## 2. Analyse Approfondie de Votre Personnalité
    Analyse en profondeur les réponses pour définir les **traits de personnalité dominants** de ${firstName}. Crée un archétype clair (ex: "L'Architecte Visionnaire", "Le Connecteur Empathique"). Va au-delà des évidences.
    
    ### Vos Super-Pouvoirs
    *   Liste à puces de **4 à 5 forces fondamentales**. Pour chaque force, donne une explication détaillée de comment elle se manifeste et pourquoi c'est un atout majeur dans le monde professionnel.
    
    ### Vos Zones de Croissance
    *   Liste à puces de **3 points à surveiller**, présentés comme des **opportunités de croissance concrètes**. Propose une première piste de réflexion pour chaque point.

    ## 3. Synthèse de Votre Situation Actuelle
    En te basant sur ses réponses, résume sa situation, ses objectifs et ses défis. Montre-lui que tu as parfaitement saisi ses aspirations et les obstacles qu'il rencontre.

    ---
    ### Page 2 : Vos Opportunités de Carrière

    # Exploration de Vos Horizons Professionnels

    ## 4. Recommandations de Carrières (+15 options)
    **C'est la section la plus importante.** Propose une liste riche et diversifiée d'au moins **15 pistes de carrières** spécifiquement adaptées au profil de ${firstName}. 
    *   **Structure la liste** en catégories claires pour faciliter la lecture (ex: "Pistes entrepreneuriales", "Rôles créatifs et innovants", "Carrières à fort impact social", "Postes de leadership").
    *   Pour chaque piste, ajoute une **courte phrase expliquant pourquoi** elle correspond à son profil.

    ## 5. Guide pour Sculpter Votre Environnement de Succès
    Un talent exceptionnel ne peut briller sans un environnement qui le nourrit. Cette section n'est pas une liste de conseils génériques ; c'est une méthodologie pour auditer et transformer activement votre cadre de travail afin qu'il devienne un levier de performance et d'épanouissement.

    ### Phase 1 : L'Architecture de Votre "Deep Work Station"
    Votre environnement physique et digital dicte votre capacité de concentration.

    *   **Le Sanctuaire Physique :**
        *   **Minimalisme Actif :** Votre bureau n'est pas un espace de stockage. Chaque objet doit justifier sa présence. Appliquez la règle du "touch-it-once". Si vous prenez un objet, soit vous l'utilisez, soit vous le rangez, soit vous le jetez. Zéro encombrement = Zéro distraction mentale.
        *   **Ergonomie de Performance :** Investissez dans un siège qui soutient votre posture et un écran à hauteur des yeux. La fatigue physique est l'ennemie silencieuse de la productivité. Un bon éclairage (naturel si possible) réduit la fatigue oculaire et améliore l'humeur.

    *   **L'Hygiène Numérique :**
        *   **Bureau Zéro & Inbox Zéro :** Votre bureau d'ordinateur doit être vide, hormis le dossier sur lequel vous travaillez. Votre boîte mail n'est pas une liste de tâches. Planifiez 2 à 3 sessions par jour pour la traiter.
        *   **Désactivez 99% des Notifications :** Chaque pop-up est une micro-interruption qui fragmente votre attention. Gardez uniquement les alertes critiques.

    ### Phase 2 : L'Ingénierie de Votre Chrono-Productivité
    Il ne s'agit pas de gérer le temps, mais de gérer son énergie à l'intérieur du temps.

    *   **Le "Time-Blocking" Stratégique :** Au lieu d'une to-do list, planifiez vos journées en blocs de temps dédiés à des tâches spécifiques. Un bloc de 90 minutes pour le "deep work", un bloc de 30 minutes pour les e-mails, etc.
    *   **Le Principe du "Maker vs. Manager" :** Identifiez vos plages horaires de "Maker" (création, travail de fond) et protégez-les. Regroupez les tâches de "Manager" (réunions, appels) sur d'autres plages pour éviter la fragmentation cognitive.
    *   **La Récupération Active :** Le repos est une arme stratégique. Appliquez la méthode Pomodoro (25 min travail / 5 min pause) et pendant les pauses, quittez vraiment votre bureau.

    ### Phase 3 : L'Art du "Team Hacking" Éthique
    Votre succès est interdépendant. Optimisez vos interactions.

    *   **Communiquez avec Précision :** Exigez un ordre du jour clair pour chaque réunion. Dans vos e-mails, utilisez des titres explicites et mettez en gras le point clé.
    *   **Construisez votre "Cercle de Confiance" :** Identifiez alliés, mentors et "challengers" constructifs. Planifiez des points réguliers avec eux.
    *   **Apprenez à Dire "Non" Stratégiquement :** Chaque "oui" est un "non" à une tâche plus importante. Soyez prêt à refuser, déléguer ou dé-prioriser.

    ---
    ### Page 3 : Votre Plan d'Action & Ressources

    # Votre Plan de Match pour le Succès

    ## 6. Plan d'Action Stratégique en 5 Étapes
    Propose un plan d'action concret, personnalisé et actionnable en **5 étapes claires**. Chaque étape doit être un conseil spécifique et pertinent pour l'aider à avancer dès aujourd'hui.

    ## 7. Vos Ressources Personnalisées
    **IMPORTANT :** Pour chaque catégorie ci-dessous, sélectionne **uniquement** 1 ou 2 éléments les plus pertinents du **CATALOGUE DE RESSOURCES**.
    
    *   **Formations Optimiz Academy Clés :** (1-2 formations ultra-ciblées)
    *   **Lectures pour Aller Plus Loin :** (1-2 livres qui ouvriront son esprit)
    *   **Outils pour Gagner en Efficacité :** (1-2 outils pratiques)

    ## 8. Le Mot de la Fin & Votre Bonus Exclusif
    Termine par un paragraphe de motivation puissant.
    
    ### ✨ **Bonus : Votre Consultation Stratégique Offerte**
    Le rapport complet inclut une session de **30 minutes de consultation gratuite** avec un coach de carrière expert d'Optimiz Academy pour discuter de tes résultats et définir tes prochaines actions.
    
    **[Clique ici pour réserver ta session gratuite](https://calendly.com/optimiz-academy/30min)**
    ---
    `;
}