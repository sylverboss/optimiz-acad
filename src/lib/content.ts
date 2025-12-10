
import { PlaceHolderImages } from "./placeholder-images";

const findImage = (id: string) => {
    const image = PlaceHolderImages.find(p => p.id === id);
    return {
        src: image?.imageUrl || '',
        alt: image?.description || '',
        aiHint: image?.imageHint || '',
    }
}

export const content = {
    meta: {
        title: "Accueil",
        description: "Transformez votre parcours professionnel avec Optimiz Academy.",
    },
    promoBanner: {
        text: "Développez vos compétences en 2026 avec une réduction limitée de 35% sur le Programme d'Optimisation Professionnelle.",
        linkText: "En savoir plus",
        linkUrl: "#",
    },
    header: {
        title: "Optimiz Academy",
        navLinks: [
            { text: "Clarifie", href: "/clarifie" },
            { text: "Optimise", href: "#" },
            { text: "Transforme ", href: "#" },
            { text: "Excelle", href: "#", specialEffect: true },
        ],
        contactButton: {
            text: "Contact",
            href: "#"
        }
    },
    hero: {
        badge: "OPTIMIZ ACADEMY",
        title: "Transformez",
        rotatingTitle: [
            "Votre Carrière",
            "Vos Compétences",
            "Vous",
        ],
        subtitle: "Naviguez le changement avec confiance et atteignez votre véritable potentiel grâce à notre accompagnement personnalisé.",
        listItems: [
            "Obtenez de la clarté sur votre parcours professionnel idéal",
            "Maîtrisez les compétences recherchées sans vous sentir dépassé",
            "Décrochez un emploi mieux rémunéré avec des conseils d'experts",
        ],
        cta: {
            title: "Commencez avec une évaluation de carrière gratuite",
            placeholder: "Votre adresse email",
            buttonText: "Débuter votre transformation",
            subtext: "✨ Gratuit • Sans engagement • Résultats immédiats",
        },
        image: {
            title: "Votre Transformation",
            subtitle: "Commence Ici",
        }
    },
    about: {
        title: "Bonjour - Je suis Ab.",
        subtitle: "Votre partenaire d'évolution de carrière",
        introduction: "J'aide les professionnels à pivoter avec confiance en fournissant des outils pratiques et un soutien d'expert continu.",
        image: findImage('about-person'),
        persona: [
            "Il y a 3 ans, j'étais en poste dans une grande boîte de la tech. <strong>Plan social massif. Ma vie bascule</strong> comme celle de centaines d'autres collègues. Moi, quarantaine d'années, une famille.",
            "Ce moment où vous vous retrouvez face à vous-même — j'aurais pu paniquer. J'aurais pu me précipiter sur n'importe quel job.",
            "Mais j'ai fait un truc différent : <strong>j'ai arrêté de courir.</strong> C'était mon 3ᵉ licenciement économique. Je me suis alors poser <strong>LA vraie question</strong> : \"C'est quoi, MON truc ? Pas celui de mes parents, pas celui qui impressionne LinkedIn. Le mien.\"",
            "Aujourd'hui, je ne cherche plus de sécurité ailleurs. <strong>Je la crée.</strong>",
            "Après avoir tout plaqué, je dirige mon agence digitale, je forme des personnes en reconversion, et je fais tout ça depuis La Réunion en partageant le process en toute transparence.",
            "Si vous êtes à cette étape charnière — licenciement récent, envie de changer, questionnement sur votre avenir — je peux vous accompagner avec ce que j'ai vraiment vécu.",
            "Ensemble, et avec l’equipe de mentor qui m'entoure, on va : <br>1. Clarifier ce que vous voulez vraiment (pas ce qu'on attend de vous) <br>2. Identifier les compétences qui vous ouvrent des portes <br>3. Construire votre nouveau parcours étape par étape",
            "La vraie question n'est pas \"Comment je trouve un job ?\"",
            "C'est : <strong>\"Qu'est-ce que JE veux vraiment faire ?\"</strong>",
            "On part de là. Ensuite, on construit le chemin pour y arriver.",
        ],
        closing: "Prêt à passer à l'action ? Parlons-en →"
    },
    painPoints: {
        title: "Est-ce vous ? Vous n'êtes pas seul.",
        challenges: [
            "Vous regardez les offres d'emploi et sentez que les rôles passionnants sont hors de portée",
            "Vous voyez l'IA transformer les industries et vous vous demandez comment transformer ce défi en avantage",
            "Vous recherchez cet équilibre parfait de compétences qui fera que les recruteurs vous remarquent",
            "Prêt pour le changement mais incertain du chemin qui mène à une vraie croissance de carrière",
            "L'idée de passer à un nouveau domaine est intimidante et vous rend anxieux",
            "Vous voulez augmenter votre potentiel de gains mais ne savez pas par où commencer"
        ]
    },
    services: {
        title: "Votre évolution de carrière <span class=\"text-primary\">commence ici</span>",
        subtitle: "Découvrez nos programmes conçus pour vous accompagner à chaque étape de votre transformation professionnelle",
        services: [
            {
                id: "service-card-1",
                icon: "Sprout",
                title: "Clarification <br />de carrière",
                badge: { text: "GRATUIT", oldPrice: "97€" },
                description: "Vous hésitez entre plusieurs chemins ? Prenez le temps de clarifier ce qui a vraiment du sens pour vous. C'est gratuit.                  ",
                features: [
                    "Rejoignez notre communauté Skool",
                    "Évaluation personnalisée de carrière",
                    "Accès bibliothèque de ressources et guides"
                ],
                buttonText: "Commencer gratuitement",
                popular: false,
            },
            {
                id: "service-card-2",
                icon: "Star",
                title: "Optimisation <br />de carrière",
                badge: { text: "PREMIUM" },
                description: "Vous savez où vous allez. Maintenant, on construit ensemble le chemin pour y arriver: CV, LinkedIn, stratégie claire. Sans tourner en rond.",
                features: [
                    "Tout de Clarification +",
                    "Session stratégique 1:1",
                    "Accompagnement personnalisé continu",
                    "Refonte CV et profil LinkedIn",
                    "Évaluation complète de personnalité (MBTI & VIA)"
                ],
                buttonText: "Optimiser ma carrière",
                popular: true,
            },
            {
                id: "service-card-3",
                icon: "Rocket",
                title: "Transformation <br />de carrière",
                badge: { text: "ELITE" },
                description: "Vous voulez être à votre compte mais ne savez pas par où commencer ? On vous guide de A à Z : positionnement, premiers clients, pricing, tout.",
                features: [
                    "Tout d'Optimisation + ",
                    "Formation complète Stratégiste Digital",
                    "Repositionnement de votre savoir-faire",
                    "Framework consultation prêt-à-l'emploi",
                    "Accès clinique digitale et réseau pro"
                ],
                buttonText: "Transformer ma carrière",
                popular: false,
            }
        ],
        cta: {
            text: "Pas sûr de quel programme choisir ?",
            linkText: "Parlons de votre situation personnelle"
        }
    },
    articles: {
        badge: "RESSOURCES OPTIMIZ ACADEMY",
        title: "Nos derniers <span class=\"text-primary\">articles de transformation</span>",
        description: "Découvrez des stratégies éprouvées pour accélérer votre évolution professionnelle et personnelle",
        articles: [
            {
                id: "issue-card-1",
                category: "DÉVELOPPEMENT PERSONNEL",
                readTime: "5 min",
                title: "Redécouvrir votre potentiel caché",
                description: "Comment identifier vos talents naturels et les transformer en compétences professionnelles recherchées. Un voyage introspectif pour révéler ce qui vous rend unique.",
                author: { name: "Optimiz Academy", avatar: findImage('author-1').src },
                image: findImage('article-1'),
            },
            {
                id: "issue-card-2",
                category: "TRANSFORMATION DE CARRIÈRE",
                readTime: "7 min",
                title: "L'art de la reconversion réussie",
                description: "Les 5 étapes essentielles pour pivoter professionnellement sans risque. Des stratégies éprouvées pour transformer votre expérience actuelle en tremplin vers votre nouvelle carrière.",
                author: { name: "Optimiz Academy", avatar: findImage('author-2').src },
                image: findImage('article-2'),
            },
            {
                id: "issue-card-3",
                category: "MINDSET",
                readTime: "6 min",
                title: "Construire une confiance inébranlable",
                description: "Techniques pratiques pour surmonter le syndrome de l'imposteur et développer une estime de soi solide. Transformez vos doutes en force motrice.",
                author: { name: "Optimiz Academy", avatar: findImage('author-3').src },
                image: findImage('article-3'),
            },
            {
                id: "issue-card-4",
                category: "COMPÉTENCES FUTURES",
                readTime: "8 min",
                title: "L'IA comme alliée de carrière",
                description: "Comment maîtriser les outils d'IA pour multiplier votre productivité et votre valeur sur le marché. Devenez indispensable dans l'économie de demain.",
                author: { name: "Optimiz Academy", avatar: findImage('author-4').src },
                image: findImage('article-4'),
            },
            {
                id: "issue-card-5",
                category: "ALIGNEMENT PERSONNEL",
                readTime: "6 min",
                title: "Définir votre vision authentique",
                description: "Un guide pour créer une vision de carrière qui résonne avec vos valeurs profondes. Alignez votre travail avec ce qui compte vraiment pour vous.",
                author: { name: "Optimiz Academy", avatar: findImage('author-5').src },
                image: findImage('article-5'),
            },
            {
                id: "issue-card-6",
                category: "STRATÉGIE SALARIALE",
                readTime: "5 min",
                title: "Négocier votre valeur avec assurance",
                description: "Les secrets pour obtenir le salaire que vous méritez. Techniques de négociation éprouvées et erreurs courantes à éviter lors des entretiens.",
                author: { name: "Optimiz Academy", avatar: findImage('author-6').src },
                image: findImage('article-6'),
            }
        ],
    },
    newsletter: {
        title: "Pas encore prêt ?",
        subtitle: "Inscrivez-vous à notre newsletter pour rester informé.",
        form: {
            firstNamePlaceholder: "Prénom",
            emailPlaceholder: "Email",
            buttonText: "S'abonner"
        },
        note: "Nous traiterons vos informations personnelles avec respect et promettons de ne pas spammer."
    },
    confirmationModal: {
        title: "Bienvenue dans la communauté !",
        description: "Merci d'avoir confirmé votre adresse e-mail. Vous êtes maintenant prêt à recevoir nos meilleures stratégies et conseils pour transformer votre carrière.",
        buttonText: "Continuer vers le site"
    },
    clarifiePage: {
        hero: {
            title: "Arrêter de chercher. Commencer à trouver.",
            subtitle: "La clarté ne se trouve pas dans le bruit du monde extérieur, mais dans le silence où l'on s'écoute vraiment. Cette page est une invitation à faire une pause."
        },
        noiseVsSilence: {
            title: "Le Bruit et le Silence",
            noise: {
                title: "Le Bruit des Autres",
                description: "Les attentes familiales, la pression sociale, les fiches de paie, les titres sur LinkedIn... Depuis des années, vous naviguez dans un océan de \"il faut\" et \"tu devrais\". Ce bruit constant finit par ressembler à votre propre voix. Mais l'est-elle vraiment ?",
                points: [
                    "Suivre un chemin tout tracé qui ne vous ressemble pas.",
                    "Comparer votre parcours à celui des autres.",
                    "Choisir la sécurité au détriment de l'alignement."
                ]
            },
            silence: {
                title: "Le Silence Intérieur",
                description: "La clarté émerge quand on ose se déconnecter. Ce n'est pas de l'égoïsme, c'est une nécessité. C'est dans cet espace que l'on peut enfin entendre cette petite voix qui sait, au fond, ce qui est juste pour nous.",
                points: [
                    "Identifier ce qui vous donne de l'énergie.",
                    "Redécouvrir vos talents naturels, pas seulement vos compétences.",
                    "Définir le succès selon vos propres termes."
                ]
            }
        },
        quote: {
            text: "Jusqu'à ce que vous rendiez l'inconscient conscient, il dirigera votre vie et vous appellerez cela le destin.",
            author: "Carl Jung"
        },
        rightQuestions: {
            title: "Les Vraies Questions",
            subtitle: "Le problème n'est pas de ne pas avoir de réponses. C'est de se poser les mauvaises questions.",
            wrong: {
                title: "Arrêtez de demander :",
                questions: [
                    "Quel métier paye bien ?",
                    "Comment obtenir une promotion rapidement ?",
                    "Qu'est-ce que je suis censé faire ?",
                    "Quel est le chemin le plus sûr ?"
                ]
            },
            right: {
                title: "Commencez à demander :",
                questions: [
                    "Quel type de problèmes j'aime résoudre ?",
                    "Quand est-ce que je me sens le plus vivant ?",
                    "Quelle contribution je veux apporter ?",
                    "A quoi ressemblerait une vie alignée pour moi ?"
                ]
            }
        },
        cta: {
            title: "La clarté n'est pas une destination, c'est un point de départ.",
            subtitle: "Prêt à faire le premier pas ? Notre évaluation de carrière gratuite est conçue pour être ce point de départ. Sans jargon, sans promesses vagues. Juste un miroir honnête.",
            buttonText: "Commencer mon évaluation gratuite",
            buttonHref: "/career-assessment",
            subtext: "Gratuit • 100% confidentiel • Sans engagement"
        }
    },
    footer: {
        brand: {
          name: "OPTIMIZ ACADEMY",
          description: "Votre partenaire carrière.",
        },
        columns: [
          {
            title: "PROGRAMMES",
            links: [
              { text: "Clarification", href: "/clarifie" },
              { text: "Optimisation", href: "#" },
              { text: "Transformation", href: "#" },
              { text: "Mentorat", href: "#" },
            ],
          },
          {
            title: "CONTACT",
            links: [
              { text: "Email", href: "mailto:contact@optimiz.academy", icon: "mail" },
              { text: "WhatsApp", href: "#", icon: "whatsapp" },
              { text: "Support", href: "#", icon: "support" },
            ],
          },
          {
            title: "SUIVEZ-NOUS",
            links: [
              { text: "LinkedIn", href: "#", icon: "linkedin" },
              { text: "YouTube", href: "#", icon: "youtube" },
              { text: "Facebook", href: "#", icon: "facebook" },
            ],
          },
        ],
        legal: {
          copyright: "© {year} Optimiz Academy • La Réunion 🇷🇪",
          links: [
            { text: "Mentions légales", href: "#" },
            { text: "CGV", href: "#" },
            { text: "Politique de confidentialité", href: "#" },
          ],
        },
      },
};
