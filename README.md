# Optimiz Academy - Bilan de Carrière

Cette application web est un outil de bilan de carrière personnalisé conçu pour Optimiz Academy. Elle permet aux utilisateurs de répondre à une série de questions et de recevoir en retour un rapport PDF détaillé analysant leur profil professionnel, leurs forces et leurs pistes de carrière potentielles.

## Fonctionnalités Principales

-   **Questionnaire Interactif :** Un parcours utilisateur en plusieurs étapes pour collecter les informations professionnelles et personnelles.
-   **Génération de Rapport par IA :** Utilise un Large Language Model (LLM) via l'API OpenRouter pour générer une analyse complète et personnalisée au format JSON.
-   **Création de PDF à la Volée :** Convertit l'analyse JSON en un rapport PDF soigné et professionnel en utilisant `pdfmake`.
-   **Notifications par E-mail :** Envoie automatiquement le rapport généré à l'utilisateur par e-mail via l'API ZeptoMail.
-   **Design System Robuste :** Utilise des polices et des styles prédéfinis pour garantir une cohérence visuelle dans les documents générés.

## Pile Technique

-   **Framework :** [Next.js](https://nextjs.org/) (React)
-   **Styling :** [Tailwind CSS](https://tailwindcss.com/)
-   **Génération de PDF :** [pdfmake](https://pdfmake.github.io/docs/0.1/)
-   **API LLM :** [OpenRouter](https://openrouter.ai/)
-   **Service d'E-mail :** [ZeptoMail](https://www.zoho.com/zeptomail/)

## Installation

1.  **Cloner le dépôt :**
    ```bash
    git clone https://github.com/sylverboss/optimiz-acad.git
    cd optimiz-acad
    ```

2.  **Installer les dépendances :**
    ```bash
    npm install
    ```

## Configuration

Créez un fichier `.env.local` à la racine du projet et ajoutez-y les variables d'environnement suivantes :

```env
# Clé d'API pour le service OpenRouter
OPENROUTER_API_KEY="votre_clé_openrouter"

# (Optionnel) ID du modèle LLM à utiliser (par défaut: 'anthropic/claude-sonnet-4-20250514')
# OPENROUTER_MODEL_ID="deepseek/deepseek-chat-v3.1"

# Token d'API pour le service d'envoi d'e-mails ZeptoMail
ZEPTOMAIL_TOKEN="votre_token_zeptomail"

# Adresse e-mail d'envoi configurée sur ZeptoMail
ZEPTOMAIL_FROM="votre_adresse@email.com"
```

## Utilisation

1.  **Lancer le serveur de développement :**
    ```bash
    npm run dev
    ```

2.  Ouvrez votre navigateur à l'adresse [http://localhost:3000](http://localhost:3000).

3.  Suivez les étapes du questionnaire pour générer et recevoir votre rapport de carrière par e-mail.

## Tester l'envoi de rapport

Pour tester rapidement la génération et l'envoi du rapport PDF sans passer par l'interface utilisateur, vous pouvez utiliser le script de test de bout en bout fourni.

1.  **Assurez-vous que le script est exécutable :**
    ```bash
    chmod +x test-e2e.sh
    ```

2.  **Lancez le serveur de développement sur le port 9003 (utilisé par le script) :**
    ```bash
    next dev --turbopack -p 9003
    ```

3.  **Dans un autre terminal, exécutez le script de test :**
    ```bash
    ./test-e2e.sh
    ```

4.  Le script enverra une requête à l'API avec des données de test. Vérifiez la boîte de réception de l'e-mail configuré dans `test-e2e.sh` (`TEST_EMAIL`) pour recevoir le rapport.
