// Tokens et constantes officielles Stepping Stones - Offre Agences de Voyage
export const BRAND = {
  name: 'Stepping Stones',
  subtitle: 'EXPERTISE DIGITALE & INGÉNIERIE',
  headline: "Votre agence de voyage mérite une présence digitale d'exception.",
  description:
    'Des sites web ultra-performants, conçus sur-mesure pour transformer vos visiteurs physiques et digitaux en voyageurs réguliers. Livrés clés en main en 14 jours.',
  email: 'steppingstonesdev.contact@gmail.com',
  supportEmail: 'steppingstonesdev.contact@gmail.com',
  whatsapp: '+1 263 381 3218',
  whatsappRaw: '12633813218',
  whatsappSubtext: 'Direction Technique Intercontinentale · Standards Nord-Américains',
  website: 'www.steppingstones.cloud',
  websiteUrl: 'https://www.steppingstones.cloud',
  demoUrl: 'https://parfait-voyage.vercel.app/',
  locations: ['ALGÉRIE', 'CANADA', 'FRANCE', 'MONACO', 'DUBAÏ'],
};

export const METRICS = [
  { value: '0.8s', label: 'CHARGEMENT' },
  { value: '98/100', label: 'SCORE MOBILE' },
  { value: '14j', label: 'LIVRAISON' },
  { value: '30+', label: 'CLIENTS ACTIFS' },
];

export const CORE_SERVICES = [
  {
    id: 'design',
    title: 'Design Luxe & Éditorial',
    icon: 'Sparkles',
    description:
      "Une identité visuelle d'un raffinement absolu qui inspire immédiatement confiance et fait voyager avant le départ.",
  },
  {
    id: 'seo',
    title: 'SEO & Visibilité Google',
    icon: 'Search',
    description:
      "Dominez les recherches locales dans votre wilaya pour apparaître au premier rang dès qu'un voyageur s'apprête à réserver.",
  },
  {
    id: 'mobile',
    title: 'Optimisation Mobile',
    icon: 'Smartphone',
    description:
      "Une fluidité irréprochable sur tous les types de smartphones, là où s'effectuent aujourd'hui plus de 70% des recherches de séjours.",
  },
  {
    id: 'admin',
    title: 'Tableau de Bord Admin',
    icon: 'BarChart3',
    description:
      "Gérez en toute autonomie vos offres de vols, vos réservations d'Omra et vos contenus depuis une application simplifiée.",
  },
  {
    id: 'booking',
    title: 'Tunnels de Réservation',
    icon: 'Plane',
    description:
      "Convertissez vos visiteurs grâce à des parcours d'achat fluides, explicites et totalement exempts de friction technique.",
  },
  {
    id: 'support',
    title: 'Hébergement & Support',
    icon: 'ShieldCheck',
    description:
      "Bénéficiez d'infrastructures ultra-rapides, d'une sécurité SSL haut niveau et d'une assistance technique continue.",
  },
];

export const PRICING_TIERS = [
  {
    id: 'one-page',
    title: 'LE "ONE-PAGE"',
    subtitle: 'Idéal Spécialisé Sud / Omra',
    oldPrice: '45.000 DA',
    price: '29.000 DA',
    priceNumeric: 29000,
    badge: 'OFFRE PARTENAIRE LIMITÉE',
    isRecommended: false,
    features: [
      'Architecture Single-Page dédiée',
      'Un site complet sur une seule longue page fluide.',
      'Bouton WhatsApp Direct ciblé',
      'Optimisation SEO local wilaya',
      'Déploiement rapide sous 5 jours',
    ],
  },
  {
    id: 'agence-pro',
    title: "L'AGENCE PRO",
    subtitle: 'Multi-pages + Application Admin',
    oldPrice: '85.000 DA',
    price: '55.000 DA',
    priceNumeric: 55000,
    badge: 'MEILLEUR COMPROMIS ROI',
    topBadge: 'RECOMMANDÉ',
    isRecommended: true,
    features: [
      'Site applicatif complet multi-pages',
      'Dashboard de gestion sur smartphone',
      'Interface native multilingue (Ar/Fr)',
      'Mise à jour des formules en temps réel',
      'Session de formation sur-mesure (1h)',
    ],
  },
  {
    id: 'sur-mesure',
    title: 'SUR-MESURE',
    subtitle: 'Plateforme intégrée premium',
    oldPrice: '120.000 DA',
    price: '85.000 DA',
    priceNumeric: 85000,
    badge: 'POUR STRUCTURES MAJEURES',
    isRecommended: false,
    features: [
      "Tout l'écosystème Pro inclus",
      'Moteur de pré-réservation complet',
      'Les clients bloquent leur place en ligne.',
      'Filtres complexes de destinations',
      'Maintenance prioritaire incluse (6 mois)',
    ],
  },
];

export const EXTENSIONS = [
  {
    id: 'ai-whatsapp',
    title: 'AGENT IA & WHATSAPP',
    icon: 'Bot',
    description:
      'Un bot qui qualifie vos leads et répond aux questions 24h/7j. Le Game-Changer absolu pour ne plus rater aucune vente nocturne.',
  },
  {
    id: 'epayment',
    title: 'E-PAIEMENT (CIB / EDAHABIA)',
    icon: 'CreditCard',
    description:
      'Intégration technique rare sur le marché. Permettez à vos clients de régler leurs séjours et Omra directement en ligne en dinars.',
  },
  {
    id: 'mobile-app',
    title: 'APPLICATION MOBILE NATIVE',
    icon: 'Smartphone',
    description:
      "Le summum du prestige. Votre agence sur l'App Store et Google Play, directement connectée à la même base de données.",
  },
  {
    id: 'google-domination',
    title: 'DOMINATION GOOGLE LOCAL',
    icon: 'MapPin',
    description:
      'Optimisation de votre fiche Google My Business et stratégie de récolte d’avis pour capter 100% des voyageurs de votre wilaya.',
  },
  {
    id: 'social-pilot',
    title: 'PILOTE AUTO. RÉSEAUX SOCIAUX',
    icon: 'Share2',
    description:
      'Notre IA génère et programme vos offres sur Facebook et Instagram. Vous ne perdez plus de temps à créer du contenu.',
  },
  {
    id: 'conciergerie',
    title: 'CONCIERGERIE & MAINTENANCE',
    icon: 'Headphones',
    description:
      'Mises à jour de vos offres, sécurité serveur et sauvegardes. Nous gérons la technique, vous gérez les voyages.',
  },
];

export const INFRASTRUCTURE_FEES = {
  hostingDomain: '+ 12.000 DA',
  hostingDomainPeriod: '1 an',
  maintenance: '5.000 DA / mois',
  maintenancePeriod: 'Optionnel',
  transparencyNote:
    'Les frais d’infrastructure applicative restent strictement dissociés du coût de développement initial de la plateforme.',
};

export const DEPLOYMENT_PROCESS = [
  {
    step: '1',
    name: 'Stratégie',
    description: 'Audit approfondi des flux de clients et définition de l’arborescence cible.',
  },
  {
    step: '2',
    name: 'Design',
    description: 'Création des maquettes UI/UX raffinées selon l’identité propre de votre agence.',
  },
  {
    step: '3',
    name: 'Ingénierie',
    description: 'Développement applicatif optimisé et intégration des flux de données.',
  },
  {
    step: '4',
    name: 'Lancement',
    description: 'Tests de vélocité, indexation SEO et mise en production sécurisée.',
  },
];

export const FLYER_PAGES = [
  { id: 1, title: 'Présentation & Vision', image: '/pages/page-1.png' },
  { id: 2, title: 'Solutions & Démo Directe', image: '/pages/page-2.png' },
  { id: 3, title: 'Architecture & Formules', image: '/pages/page-3.png' },
  { id: 4, title: 'Catalogue & Rentabilité', image: '/pages/page-4.png' },
  { id: 5, title: 'Contact & Portfolio', image: '/pages/page-5.png' },
];
