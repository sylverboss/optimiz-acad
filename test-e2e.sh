#!/bin/bash

# Script pour exécuter un test de bout en bout pour l'API de génération de rapport.

# --- Configuration ---
# REMPLACEZ par votre e-mail de test pour recevoir le rapport
TEST_EMAIL="aba@optimiz.co"
# REMPLACEZ par l'URL de votre application locale en cours d'exécution
API_URL="http://localhost:9003/api/generate-report-api"

# --- Données de Test ---
# Ce payload JSON simule les réponses du questionnaire en 4 étapes.
JSON_PAYLOAD=$(cat <<EOF
{
  "email": "$TEST_EMAIL",
  "firstName": "Alex",
  "selections": {
    "step1_q1": "Je préfère travailler seul ou en petit groupe.",
    "step1_q2": "Je suis plus créatif et conceptuel.",
    "step1_q3": "Je suis à l'aise avec le changement et l'incertitude.",
    "step1_q4": "Je prends des décisions basées sur des données et des faits.",
    "step2_q1": "Un environnement de travail flexible avec des horaires adaptables.",
    "step2_q2": "Un rôle avec beaucoup d'autonomie et de responsabilités.",
    "step2_q3": "Je préfère un rythme rapide avec des deadlines claires.",
    "step2_q4": "La collaboration et le travail d'équipe sont essentiels pour moi.",
    "step3_q1": "technologie",
    "step3_q2": "Résoudre des problèmes complexes.",
    "step3_q3": "Créer et innover.",
    "step3_q4": "Aider et conseiller les autres.",
    "step4_q1": "Avoir un impact positif et significatif.",
    "step4_q2": "La stabilité et la sécurité de l'emploi.",
    "step4_q3": "Un salaire élevé et des avantages financiers.",
    "step4_q4": "L'équilibre entre vie professionnelle et vie personnelle."
  },
  "ratings": {}
}
EOF
)

# --- Exécution ---
echo "🚀 Envoi de la requête de test à l'API..."
echo "URL cible : $API_URL"
echo "Email destinataire : $TEST_EMAIL"

STATUS_CODE=$(curl -s -o /dev/null -w "%{http_code}" -X POST "$API_URL" \
-H "Content-Type: application/json" \
-d "$JSON_PAYLOAD")

echo "Code de statut de la réponse de l'API : $STATUS_CODE"

if [ "$STATUS_CODE" -eq 200 ]; then
    echo "✅ Requête de test envoyée avec succès."
    echo "Veuillez vérifier la boîte de réception de $TEST_EMAIL pour le rapport."
else
    echo "❌ Une erreur est survenue lors de l'envoi de la requête."
fi

echo "Surveillez les logs de votre serveur d'application pour plus de détails et d'éventuelles erreurs."
