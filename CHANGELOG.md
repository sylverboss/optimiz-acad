# Journal des Modifications

Ce fichier suit les changements majeurs apportés à l'application. Il sert de mémoire pour nos sessions de développement.

## Session du 24/11/2025

### Amélioration de la Génération de PDF et des Notifications par E-mail

-   **Refonte de la Génération de PDF :**
    -   Remplacement de la bibliothèque de génération de PDF par `pdfmake` pour un contrôle accru sur le design et la mise en page.
    -   Ajout de la police de caractères `Roboto` pour une apparence plus professionnelle.
    -   Mise en place d'un système de styles (titres, paragraphes, en-têtes) pour améliorer la lisibilité et le contraste, corrigeant les problèmes de chevauchement de texte.
    -   Implémentation d'une fonction pour nettoyer le contenu en supprimant les crochets `[]`.

-   **Mise à jour du Template d'E-mail :**
    -   Restauration et amélioration du corps de l'e-mail envoyé à l'utilisateur pour qu'il soit plus engageant et personnalisé.
    -   Utilisation d'HTML et d'emojis pour une meilleure présentation visuelle.
    -   Ajout d'un bouton d'appel à l'action clair (`Réserver ma consultation gratuite`) redirigeant vers Calendly.
    -   Personnalisation de l'e-mail avec le prénom de l'utilisateur.

-   **Gestion de Branches Git :**
    -   Synchronisation avec le dépôt distant (`git fetch`) et basculement entre différentes branches de fonctionnalités (`git checkout`).

## Session du 23/11/2025

### Amélioration majeure de la génération de rapports

-   **Implémentation d'un Contexte d'Académie :**
    -   Création du fichier `src/lib/context.ts`.
    -   Ce fichier contient un "pré-prompt" qui définit la mission, la philosophie et le ton d'Optimiz Academy. Le LLM sait maintenant qu'il agit en tant que coach pour l'académie.

-   **Création d'un Catalogue de Ressources centralisé :**
    -   Création du fichier `src/lib/resources.ts`.
    -   Ce fichier contient des listes structurées de formations, livres et outils recommandés, garantissant la pertinence et la qualité des suggestions.

-   **Mise à jour dynamique du Prompt de Rapport :**
    -   Modification majeure de `src/lib/report-prompt.ts`.
    -   Le prompt injecte désormais le contexte de l'académie et le catalogue de ressources.
    -   Le LLM a maintenant pour instruction de **sélectionner** les ressources les plus pertinentes dans les listes fournies, au lieu de les inventer, améliorant considérablement la qualité du rapport.

### Correction de Bugs et Refactoring

-   **Correction de l'API de Résumé (`/api/generate-summary`) :**
    -   Correction du modèle de LLM utilisé pour le rendre cohérent avec le reste de l'application (`deepseek/deepseek-chat-v3.1`).
    -   Remplacement du modèle en dur par une variable d'environnement (`process.env.OPENROUTER_MODEL_ID`) pour plus de flexibilité.
    -   Correction d'une erreur de build (`Module not found`) en réparant le chemin d'importation des données du quiz.

### Documentation et Suivi

-   **Création du `CHANGELOG.md` :**
    -   Création de ce fichier pour suivre les modifications et conserver l'historique de nos sessions.

-   **Création d'un `README.md` détaillé :**
    -   Analyse du projet et rédaction d'une documentation complète (description, pile technique, installation, variables d'environnement).
