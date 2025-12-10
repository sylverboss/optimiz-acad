export const optimiseContent = {
  meta: {
    title: "Programme d'Optimisation de Carrière | Optimiz Academy",
    description: "Transformez votre carrière avec notre programme d'optimisation. Évaluation personnalisée, coaching expert et accompagnement sur-mesure."
  },

  // Landing Page Content
  landing: {
    hero: {
      badge: {
        text: "PROGRAMME D'OPTIMISATION DE CARRIÈRE",
        icon: "Sparkles"
      },
      title: "Libérez Votre",
      highlightedTitle: "Véritable Potentiel",
      subtitle: "Professionnel",
      description: "Transformez votre carrière avec notre méthode éprouvée. Des évaluations personnalisées aux actions concrètes, nous vous accompagnons vers le succès professionnel que vous méritez.",
      cta: {
        primary: {
          text: "Commencer l'évaluation gratuite",
          href: "/optimise/checkout"
        },
        secondary: {
          text: "Découvrir le programme",
          icon: "Play"
        }
      },
      visual: {
        checks: [
          "Évaluation personnalisée complète",
          "Plan d'action sur mesure",
          "Accompagnement personnalisé"
        ]
      }
    },

    stats: [
      {
        icon: "Users",
        value: "2,500+",
        label: "Carrières optimisées"
      },
      {
        icon: "Star",
        value: "87%",
        label: "Utilisateurs très satisfaits"
      },
      {
        icon: "TrendingUp",
        value: "45%",
        label: "Augmentation moyenne"
      },
      {
        icon: "Clock",
        value: "6 mois",
        label: "Délai moyen de réussite"
      }
    ],

    evaluation: {
      badge: "ÉVALUATION COMPLÈTE",
      title: "Évaluez Votre Potentiel de Carrière",
      description: "Notre évaluation complète analyse trois facettes clés de votre profil professionnel pour vous donner une vision précise de votre potentiel de croissance.",
      features: [
        {
          icon: "BarChart",
          title: "Analyse de Performance",
          description: "Évaluez vos compétences personnelles via des exercices et estimez à quel moment de croissance vous êtes",
          items: [
            "Tests de compétences 360°",
            "Evaluation de performance",
            "Estimation de croissance"
          ]
        },
        {
          icon: "Target",
          title: "Objectifs de Carrière",
          description: "Clarifiez vos ambitions professionnelles en explorant vos aspirations d'action concrète pour les atteindre",
          items: [
            "Objectifs court terme",
            "Projets internationaux",
            "Estimation de réussite"
          ]
        },
        {
          icon: "Brain",
          title: "Profil Psychologique",
          description: "Comprenez votre style de travail, vos motivations et trouvez une entreprise professionnelle",
          items: [
            "Test MBTI complet",
            "Analyse comportementale",
            "Motivation intrinsèque"
          ]
        }
      ],
      cta: {
        text: "Commencer Mon Évaluation Gratuite",
        href: "/optimise/checkout"
      }
    },

    program: {
      badge: "NOTRE MÉTHODE",
      title: "Le Programme d'Optimisation de Carrière",
      description: "Un parcours structuré en 4 étapes pour transformer votre vie et atteindre vos objectifs professionnels les plus ambitieux.",
      modules: [
        {
          icon: "Award",
          title: "Diagnostic Complet",
          description: "Nous analysons en profondeur votre activité actuelle, vos fondamentaux, votre environnement professionnel et vos aspirations pour identifier vos opportunités",
          duration: "2-3 semaines"
        },
        {
          icon: "Target",
          title: "Plan d'Action Personnalisé",
          description: "Sur la base du diagnostic, nous créons des objectifs d'action concrète et opportunités à votre profil unique",
          duration: "1 semaine"
        },
        {
          icon: "Sparkles",
          title: "Évaluation de Votre Potentiel",
          description: "Nous évaluons vos compétences, vos traits de personnalité et opportunités de croissance pour une progression structurée",
          duration: "2 semaines"
        },
        {
          icon: "Check",
          title: "Certification des Opportunités",
          description: "Vous recevez votre plan avec toutes les recommendations et opportunités concrètes pour avancer",
          duration: "Fin de parcours"
        }
      ]
    },

    testimonials: {
      badge: "TÉMOIGNAGES",
      title: "Rejoignez 2,500+ Professionnels Qui Ont Transformé Leur Carrière",
      items: [
        {
          name: "Julie M.",
          role: "Responsable RH",
          image: "👤",
          text: "Grâce à Optimiz Academy, j'ai découvert de nouvelles façons de progresser rapidement. En 3 mois, j'ai obtenu une promotion !"
        },
        {
          name: "Marc L.",
          role: "Ingénieur",
          image: "👤",
          text: "L'accompagnement personnalisé est ce qui fait toute la différence. Maintenant, je sais où je vais dans ma carrière."
        },
        {
          name: "Sarah K.",
          role: "Entrepreneure",
          image: "👤",
          text: "Un programme complet qui a transformé ma perception de ma carrière. Résultat: hausse de 45% de mon activité !"
        }
      ]
    },

    finalCta: {
      title: "Prêt à Transformer Votre Carrière ?",
      description: "Commencez votre évaluation gratuite aujourd'hui et découvrez votre véritable potentiel professionnel.",
      button: {
        text: "Commencer Maintenant",
        href: "/optimise/checkout"
      },
      subtext: "Pas de carte bancaire requise pour l'évaluation gratuite"
    }
  },

  // Checkout Page Content
  checkout: {
    meta: {
      title: "Inscription - Programme Starter | Optimiz Academy",
      description: "Inscrivez-vous au Programme Starter et commencez votre transformation professionnelle."
    },

    backButton: {
      text: "Retour",
      href: "/optimise"
    },

    personalInfo: {
      title: "Informations personnelles",
      description: "Renseignez vos informations pour accéder au programme",
      fields: {
        firstName: {
          label: "Prénom",
          placeholder: "John",
          required: true
        },
        lastName: {
          label: "Nom",
          placeholder: "Doe",
          required: true
        },
        email: {
          label: "Email professionnel",
          placeholder: "john.doe@example.com",
          required: true
        }
      }
    },

    profileSelection: {
      title: "Votre profil",
      description: "Pour mieux vous connaître, quel profil vous correspond le mieux ?",
      options: [
        {
          id: "employee",
          label: "Salarié(e) en entreprise"
        },
        {
          id: "freelance",
          label: "Freelance / Indépendant(e)"
        },
        {
          id: "manager",
          label: "Manager / Cadre"
        },
        {
          id: "entrepreneur",
          label: "Entrepreneur / Chef d'entreprise"
        }
      ]
    },

    payment: {
      title: "Méthode de paiement",
      description: "Choisissez votre mode de paiement sécurisé",
      methods: [
        {
          id: "card",
          label: "Carte bancaire",
          icon: "CreditCard",
          badge: "Recommandé",
          recommended: true
        },
        {
          id: "installments",
          label: "Paiement en 3x sans frais",
          icon: "Calendar",
          recommended: false
        }
      ],
      cardFields: {
        cardNumber: {
          label: "Numéro de carte",
          placeholder: "1234 5678 9012 3456"
        },
        expiry: {
          label: "Date d'expiration",
          placeholder: "MM/AA"
        },
        cvc: {
          label: "CVC",
          placeholder: "123"
        }
      },
      installmentInfo: {
        title: "Paiement en 3 mensualités de 165,67 €",
        schedule: [
          "1ère mensualité : Aujourd'hui (165,67 €)",
          "2e mensualité : Dans 30 jours (165,67 €)",
          "3e mensualité : Dans 60 jours (165,66 €)"
        ]
      }
    },

    securityNotice: {
      icon: "Shield",
      text: "Paiement 100% sécurisé.",
      subtext: "Vos données sont protégées et chiffrées."
    },

    orderSummary: {
      badge: {
        text: "OFFRE LIMITÉE",
        icon: "Sparkles"
      },
      discount: "-50%",
      title: "Programme Starter",
      description: "Lancez votre transformation professionnelle",
      pricing: {
        original: "994€",
        current: "497€",
        label: "Paiement unique TTC",
        installments: "ou 3x 165,67€ sans frais"
      },
      includes: {
        title: "Ce que vous recevez :",
        items: [
          "Audit de compétences 360°",
          "Plan de développement personnel (90+ pages)",
          "9 sessions de coaching (starter x3M)",
          "Accès communauté Slack (starter x3M)",
          "Accès contenus de coaching exclusifs",
          "Support prioritaire"
        ]
      },
      cta: {
        text: "Confirmer Ma Transformation",
        icon: "Lock"
      },
      guarantee: "Garantie satisfait ou remboursé 30 jours"
    },

    faq: {
      title: "Questions Fréquentes",
      items: [
        {
          question: "Comment se commence le programme ?",
          answer: "Dès votre inscription, vous recevrez accès à votre espace personnel. Vous pourrez débuter avec l'audit de compétences et planifier vos premières sessions de coaching."
        },
        {
          question: "Que se passe-t-il si je ne suis pas satisfait ?",
          answer: "Nous offrons une garantie satisfaction de 30 jours. Si vous n'êtes pas complètement satisfait, nous vous remboursons intégralement, sans condition."
        },
        {
          question: "Le programme s'adapte-t-il à mon secteur ?",
          answer: "Oui, notre méthode est conçue pour s'adapter à tous les secteurs d'activité. Chaque coaching et recommandation est personnalisée selon votre profil et vos objectifs."
        }
      ]
    },

    limitedOffer: {
      title: "⏰ Offre Limitée - Plus que 48h",
      description: "Cette offre exceptionnelle expire dans 48 heures. Ne la manquez pas !",
      countdown: {
        days: "03",
        hours: "14",
        minutes: "27",
        labels: {
          days: "Jours",
          hours: "Heures",
          minutes: "Minutes"
        }
      }
    }
  },

  // Confirmation Page Content
  confirmation: {
    meta: {
      title: "Confirmation - Bienvenue | Optimiz Academy",
      description: "Félicitations ! Votre inscription est confirmée. Découvrez les prochaines étapes."
    },

    success: {
      icon: "CheckCircle2",
      title: "Félicitations ! Votre Inscription est Confirmée",
      subtitle: "Bienvenue dans le Programme Starter à Optimiz Academy",
      badge: {
        text: "Confirmation envoyée à votre email",
        icon: "Mail"
      }
    },

    orderDetails: {
      title: "Programme Starter",
      orderNumber: "#OA-2025-00647",
      price: "497€",
      priceLabel: "Paiement unique",
      date: "8 novembre 2025",
      dateLabel: "Date d'inscription"
    },

    nextSteps: {
      title: "Prochaines Étapes",
      description: "Suivez ces étapes pour commencer votre transformation professionnelle",
      steps: [
        {
          number: 1,
          icon: "BookOpen",
          title: "Complétez Votre Évaluation",
          description: "Accédez à votre espace et complétez votre évaluation personnalisée. Durée : 15-30 min",
          action: "Commencer l'évaluation",
          color: "blue"
        },
        {
          number: 2,
          icon: "Calendar",
          title: "Planifiez Votre Coaching",
          description: "Réservez votre première session de coaching avec un expert. Sessions disponibles 7j/7",
          action: "Choisir un créneau",
          color: "green"
        },
        {
          number: 3,
          icon: "Users",
          title: "Rejoignez la Communauté",
          description: "Accédez à notre communauté Slack et connectez-vous avec d'autres professionnels",
          action: "Rejoindre Slack",
          color: "purple"
        }
      ]
    },

    programOverview: {
      title: "Votre Programme Complet",
      description: "Tout ce qui est inclus dans votre abonnement Programme Starter",
      modules: [
        {
          icon: "BookOpen",
          title: "Évaluation Complète de Carrière",
          description: "Bilan approfondi de vos compétences et opportunités de croissance",
          duration: "Disponible maintenant"
        },
        {
          icon: "Download",
          title: "Plan d'Action Personnalisé",
          description: "Stratégie sur mesure pour atteindre vos objectifs d'actions concrètes",
          duration: "Reçu sous 7 jours"
        },
        {
          icon: "Video",
          title: "9 Sessions de Coaching Expert",
          description: "Accompagnement personnalisé sur 3 mois avec un coach certifié",
          duration: "À planifier"
        },
        {
          icon: "MessageSquare",
          title: "Accès Contenus Exclusifs",
          description: "Bibliothèque de ressources et templates pour votre progression",
          duration: "Accès immédiat"
        },
        {
          icon: "Users",
          title: "Accès Communauté Slack (3M)",
          description: "Réseau de professionnels ambitieux et sessions de groupe",
          duration: "Invitation envoyée"
        },
        {
          icon: "Mail",
          title: "Support Email Prioritaire",
          description: "Assistance dédiée pour toutes vos questions",
          duration: "Actif"
        }
      ]
    },

    support: {
      title: "Besoin d'Aide ?",
      description: "Notre équipe est disponible pour vous accompagner à chaque étape",
      buttons: {
        contact: {
          text: "Contacter le support",
          icon: "Mail",
          href: "mailto:support@optimizacademy.com"
        },
        faq: {
          text: "Voir les questions fréquentes",
          href: "https://optimizacademy.com/faq"
        }
      }
    },

    contact: {
      intro: "Questions ? Contactez-nous à",
      email: "support@optimizacademy.com",
      phoneLabel: "Ou appelez-nous au",
      phone: "+33 1 23 45 67 89"
    },

    cta: {
      text: "Accéder à Mon Espace",
      href: "/career-assessment"
    }
  }
};
