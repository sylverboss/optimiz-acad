
export const assessmentContent = {
  title: "Évaluation Gratuite de Carrière",
  subtitle: "Découvrez votre profil professionnel et obtenez des recommandations personnalisées pour votre parcours de carrière.",
  meta: {
    time: "5-10 minutes",
    confidentiality: "100% confidentiel",
    report: "Rapport personnalisé"
  },
  steps: [
    {
      step: 1,
      title: "Évaluation Gratuite de Carrière",
      subtitle: "Découvrez votre profil professionnel et obtenez des recommandations personnalisées pour votre parcours de carrière.",
      questions: [
        {
          id: "q1",
          question: "Quelle est votre situation professionnelle actuelle ?",
          subtitle: "Sélectionnez l'option qui décrit le mieux votre situation.",
          type: "multiple-choice",
          options: [
            { id: "q1-o1", icon: "Briefcase", text: "En poste actuellement", description: "Je travaille mais je souhaite évoluer ou changer de carrière" },
            { id: "q1-o2", icon: "Search", text: "En recherche d'emploi", description: "Je cherche activement un nouveau poste" },
            { id: "q1-o3", icon: "GraduationCap", text: "Étudiant/Diplômé récent", description: "Je termine mes études ou viens d'obtenir mon diplôme" },
            { id: "q1-o4", icon: "Rocket", text: "Entrepreneur/Freelance", description: "Je travaille à mon compte ou lance mon entreprise" }
          ]
        },
        {
          id: "q2",
          question: "Quel est votre principal objectif de carrière ?",
          subtitle: "Choisissez l'objectif qui vous motive le plus actuellement.",
          type: "multiple-choice",
          options: [
            { id: "q2-o1", icon: "TrendingUp", text: "Augmenter mon salaire et mes avantages" },
            { id: "q2-o2", icon: "HeartHandshake", text: "Améliorer mon équilibre vie professionnelle/personnelle" },
            { id: "q2-o3", icon: "Lightbulb", text: "Développer de nouvelles compétences" },
            { id: "q2-o4", icon: "Users", text: "Évoluer vers un poste de management" },
            { id: "q2-o5", icon: "RefreshCw", text: "Changer complètement de secteur d'activité" },
            { id: "q2-o6", icon: "Rocket", text: "Lancer ma propre entreprise/activité" }

          ]
        },
        {
          id: "q3",
          question: "Dans quel domaine travaillez-vous actuellement ?",
          subtitle: "Sélectionnez le secteur qui correspond le mieux à votre expérience.",
          type: "multiple-choice",
          options: [
            { id: "q3-o1", icon: "Code", text: "Technologie" },
            { id: "q3-o2", icon: "Briefcase", text: "Finance" },
            { id: "q3-o3", icon: "Megaphone", text: "Marketing" },
            { id: "q3-o4", icon: "HeartPulse", text: "Santé" },
            { id: "q3-o5", icon: "BookOpen", text: "Éducation" },
            { id: "q3-o6", icon: "MoreHorizontal", text: "Autre" }
          ]
        }
      ],
      cta: "Commencer"
    },
    {
        step: 2,
        title: "Évaluons vos compétences",
        subtitle: "Identifiez vos forces et les domaines à développer pour optimiser votre parcours professionnel.",
        questions: [
          {
            id: "q4",
            question: "Évaluez vos compétences techniques",
            subtitle: "Notez votre niveau de maîtrise pour chaque compétence (1 = Débutant, 5 = Expert).",
            type: "rating",
            skills: [
              { id: "s1", name: "Communication écrite et orale", tag: "Essentiel" },
              { id: "s2", name: "Leadership et management d'équipe", tag: "Important" },
              { id: "s3", name: "Analyse et résolution de problèmes", tag: "Essentiel" },
              { id: "s4", name: "Gestion de projet", tag: "Important" },
              { id: "s5", name: "Maîtrise des outils numériques", tag: "Essentiel" }
            ]
          },
          {
            id: "q5",
            question: "Comment préférez-vous apprendre ?",
            subtitle: "Sélectionnez toutes les méthodes d'apprentissage qui vous motivent.",
            type: "multiple-choice-multiple",
            options: [
              { id: "q5-o1", icon: "PlaySquare", text: "Cours vidéo et webinaires" },
              { id: "q5-o2", icon: "FileText", text: "Lecture et documentation" },
              { id: "q5-o3", icon: "Briefcase", text: "Exercices pratiques" },
              { id: "q5-o4", icon: "Users", text: "Mentorat et coaching" },
              { id: "q5-o5", icon: "Users", text: "Travail en groupe" },
              { id: "q5-o6", icon: "User", text: "Auto-formation" }
            ]
          },
          {
            id: "q6",
            question: "Combien de temps pouvez-vous consacrer à votre développement professionnel ?",
            subtitle: "Choisissez la durée qui correspond à votre disponibilité actuelle.",
            type: "multiple-choice",
            options: [
              { id: "q6-o1", text: "1-2 heures par semaine", tag: "Progression graduelle" },
              { id: "q6-o2", text: "3-5 heures par semaine", tag: "Rythme soutenu" },
              { id: "q6-o3", text: "6-10 heures par semaine", tag: "Accélération intensive" },
              { id: "q6-o4", text: "Plus de 10 heures par semaine", tag: "Transformation rapide" }
            ]
          }
        ],
        cta: "Continuer",
        back_cta: "Précédent"
      },
      {
        step: 3,
        title: "Définissons vos objectifs",
        subtitle: "Clarifiez vos aspirations professionnelles pour créer un plan de développement personnalisé.",
        questions: [
            {
                id: "q7",
                question: "Quel est votre principal objectif professionnel ?",
                subtitle: "Sélectionnez l’objectif qui correspond le mieux à vos aspirations actuelles.",
                type: "multiple-choice",
                options: [
                    { id: "q7-o1", icon: "BarChart", text: "Obtenir une promotion", description: "Évoluer vers un poste à responsabilités dans votre domaine actuel" },
                    { id: "q7-o2", icon: "RefreshCw", text: "Changer de secteur d’activité", description: "Me reconvertir dans un nouveau domaine professionnel" },
                    { id: "q7-o3", icon: "GraduationCap", text: "Développer mes compétences", description: "Améliorer mes aptitudes pour être plus performant" },
                    { id: "q7-o4", icon: "Rocket", text: "Créer mon entreprise", description: "Devenir entrepreneur et lancer mon propre projet" },
                    { id: "q7-o5", icon: "HeartHandshake", text: "Améliorer mon équilibre vie-travail", description: "Trouver un meilleur équilibre entre vie professionnelle et personnelle" },
                ]
            },
            {
                id: "q8",
                question: "Dans quel délai souhaitez-vous atteindre cet objectif ?",
                subtitle: "Définissez votre horizon temporel pour établir un plan réaliste.",
                type: "multiple-choice",
                options: [
                    { id: "q8-o1", icon: "Zap", text: "3 mois", description: "Objectif urgent" },
                    { id: "q8-o2", icon: "Calendar", text: "6 mois", description: "Court terme" },
                    { id: "q8-o3", icon: "Briefcase", text: "1 an", description: "Moyen terme" },
                    { id: "q8-o4", icon: "Target", text: "2+ ans", description: "Long-terme" },
                ]
            },
            {
                id: "q9",
                question: "Quels sont vos principaux défis actuels ?",
                subtitle: "Identifiez les obstacles que vous rencontrez pour mieux les surmonter.",
                type: "multiple-choice-multiple",
                options: [
                    { id: "q9-o1", icon: "Settings", text: "Manque de compétences techniques" },
                    { id: "q9-o2", icon: "Clock", text: "Manque de temps" },
                    { id: "q9-o3", icon: "Users", text: "Réseau professionnel limité" },
                    { id: "q9-o4", icon: "Heart", text: "Manque de confiance en soi" },
                    { id: "q9-o5", icon: "MoreHorizontal", text: "Parcours professionnel flou" },
                    { id: "q9-o6", icon: "DollarSign", text: "Contraintes financières" },
                ]
            },
            {
                id: "q10",
                question: "Qu’est-ce qui vous motive le plus dans votre carrière ?",
                subtitle: "Sélectionnez vos principales sources de motivation professionnelle.",
                type: "multiple-choice",
                options: [
                    { id: "q10-o1", icon: "Globe", text: "Avoir un impact positif", tag: "Contribuer au changement" },
                    { id: "q10-o2", icon: "BarChart", text: "Progression et évolution", tag: "Développement continu" },
                    { id: "q10-o3", icon: "Trophy", text: "Reconnaissance et succès", tag: "Être valorisé" },
                    { id: "q10-o4", icon: "Star", text: "Autonomie et flexibilité", tag: "Liberté d’action" },
                    { id: "q10-o5", icon: "DollarSign", text: "Sécurité financière", tag: "Stabilité économique" },
                ]
            }
        ],
        cta: "Continuer",
        back_cta: "Précédent"
    },
    {
        step: 4,
        title: "Test de personnalité professionnelle",
        subtitle: "Découvrez votre profil psychologique pour un accompagnement parfaitement adapté à votre personnalité.",
        questions: [
            {
                id: "q11",
                question: "D’où tirez-vous votre énergie ?",
                subtitle: "Choisissez la situation qui vous ressource le mieux.",
                type: "multiple-choice",
                options: [
                    { id: "q11-o1", icon: "Users", text: "Interactions sociales", description: "Je me ressource en étant entouré de personnes, j’aime partager mes idées et travailler en équipe." },
                    { id: "q11-o2", icon: "User", text: "Moments de solitude", description: "Je me ressource dans le calme, j’aime réfléchir seul et travailler de manière autonome." },
                ]
            },
            {
                id: "q12",
                question: "Comment traitez-vous l’information ?",
                subtitle: "Sélectionnez votre approche préférée pour comprendre les situations.",
                type: "multiple-choice",
                options: [
                    { id: "q12-o1", icon: "FileText", text: "Faits concrets et détails", description: "Je me concentre sur les informations tangibles, les données précises et l’expérience pratique." },
                    { id: "q12-o2", icon: "Lightbulb", text: "Intuitions et possibilités", description: "Je privilégie les concepts, les idées nouvelles et les connexions entre les éléments." },
                ]
            },
            {
                id: "q13",
                question: "Comment prenez-vous vos décisions ?",
                subtitle: "Identifiez votre processus de prise de décision principal.",
                type: "multiple-choice",
                options: [
                    { id: "q13-o1", icon: "BarChart", text: "Logique et analyse", description: "Je base mes décisions sur l’analyse objective, les critères rationnels et la logique." },
                    { id: "q13-o2", icon: "Heart", text: "Valeurs et harmonie", description: "Je privilégie l’impact humain, les valeurs personnelles et l’harmonie dans l’équipe." },
                ]
            },
            {
                id: "q14",
                question: "Comment organisez-vous votre travail ?",
                subtitle: "Choisissez votre style de gestion des tâches et projets.",
                type: "multiple-choice",
                options: [
                    { id: "q14-o1", icon: "ClipboardList", text: "Structure et planification", description: "J’aime avoir un plan clair, des échéances définies et un environnement organisé." },
                    { id: "q14-o2", icon: "RefreshCw", text: "Flexibilité et adaptation", description: "Je préfère garder mes options ouvertes et m’adapter aux situations au fur et à mesure." },
                ]
            },
            {
                id: "q15",
                question: "Dans quel environnement êtes-vous le plus performant ?",
                subtitle: "Sélectionnez le contexte professionnel qui vous convient le mieux.",
                type: "multiple-choice",
                options: [
                    { id: "q15-o1", icon: "Users", text: "Environnement collaboratif", description: "Travail d’équipe, brainstorming, échanges fréquents." },
                    { id: "q15-o2", icon: "User", text: "Travail autonome", description: "Indépendance, concentration, projets individuels." },
                ]
            },
            {
                id: "q16",
                question: "Quel est votre style de communication préféré ?",
                subtitle: "Identifiez votre approche naturelle pour communiquer au travail.",
                type: "multiple-choice",
                options: [
                    { id: "q16-o1", icon: "Send", text: "Communication directe et factuelle", description: "J’aime aller droit au but avec des informations précises." },
                    { id: "q16-o2", icon: "MessageSquare", text: "Communication diplomatique et nuancée", description: "Je privilégie la diplomatie et prends en compte les sensibilités." },
                ]
            }
        ],
        cta: "Générez mon rapport",
        back_cta: "Précédent"
    }
  ],
  whatYouWillReceive: {
    title: "Ce que vous recevrez",
    subtitle: "Un rapport complet et personnalisé pour booster votre carrière",
    benefits: [
      {
        id: "benefit-1",
        icon: "User",
        title: "Profil de Personnalité",
        description: "Découvrez vos forces, motivations et le type d'environnement de travail qui vous convient le mieux."
      },
      {
        id: "benefit-2",
        icon: "ClipboardList",
        title: "Plan de Carrière",
        description: "Obtenez des recommandations concrètes et un plan d'action pour atteindre vos objectifs professionnels."
      },
      {
        id: "benefit-3",
        icon: "Settings",
        title: "Ressources Personnalisées",
        description: "Accédez à des outils, formations et opportunités adaptés à votre profil et vos ambitions."
      }
    ]
  }
};
