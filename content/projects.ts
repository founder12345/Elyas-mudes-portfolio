import { t, type Copy } from "./profile";
export const states = {
  active: t("Active", "En cours"),
  experimental: t("Experimental", "Expérimental"),
  completed: t("Completed", "Terminé"),
  paused: t("Paused", "En pause"),
  archived: t("Archived", "Archivé"),
};
export type Project = {
  slug: string;
  name: string;
  status: keyof typeof states;
  category: Copy;
  summary: Copy;
  question: Copy;
  steps: Copy[];
  details: Copy[];
  lesson: Copy;
  role?: Copy;
  tech: string[];
  demo?: string;
  repo?: string;
};
export const projects: Project[] = [
  {
    slug: "nexus",
    name: "NEXUS",
    status: "experimental",
    category: t("Multi-agent simulation", "Simulation multi-agents"),
    summary: t(
      "A simulated city for studying how individual decisions shape markets, institutions and social networks.",
      "Une ville simulée pour étudier comment les décisions individuelles façonnent les marchés, les institutions et les réseaux sociaux.",
    ),
    question: t(
      "How do local decisions add up to citywide change?",
      "Comment les décisions individuelles transforment-elles une ville ?",
    ),
    steps: [
      t("Economy & society", "Économie et société"),
      t("Agent decisions", "Décisions des agents"),
      t("Finance & information", "Finance et information"),
      t("Learning & replay", "Apprentissage et relecture"),
    ],
    details: [
      t(
        "Each citizen has a limited view of the city, a history, goals and relationships. A change in employment can affect a household’s spending. Across households, those decisions can change the conditions firms face on the next step.",
        "Chaque habitant a une vision partielle de la ville, une mémoire, des objectifs et des relations. Un changement d’emploi peut modifier les dépenses d’un foyer. À l’échelle de la ville, ces choix peuvent changer la situation des entreprises au tour suivant.",
      ),
      t(
        "In v2.5 a single worker queues updates to the shared world. Each tick updates the economy, society and politics before citizens decide what to do. An optional language model can propose actions. Deterministic rules check those proposals, and a fallback keeps the simulation running without a model.",
        "Dans la version 2.5, un seul processus de travail ordonne les mises à jour du monde partagé. À chaque tour, l’économie, la société et la politique évoluent avant que les agents ne décident. Un modèle de langage facultatif peut proposer des actions. Des règles déterministes les vérifient et permettent aussi de fonctionner sans modèle.",
      ),
      t(
        "Banking, information and learning follow. The engine records aggregate statistics and samples the world for replay. As population changes, a performance profile adjusts the decision budget and the interval between saved frames. The supervisor can checkpoint the world for recovery.",
        "Viennent ensuite les banques, l’information et l’apprentissage. Le moteur enregistre des statistiques et conserve des états pour la relecture. Le budget de décision et la fréquence des sauvegardes de relecture dépendent de la population. Le superviseur peut créer des points de reprise.",
      ),
      t(
        "The research script sets up two runs per seed for five seeds. After 360 steps it compares snapshots including employment, prices and wealth. This tests repeatability of selected outputs. Measuring throughput or validating a forecast would require separate experiments.",
        "Le script de recherche prépare deux exécutions pour chacune de cinq graines aléatoires. Après 360 étapes, il compare notamment l’emploi, les prix et les patrimoines. Ce test porte sur la répétabilité de ces résultats. Le débit et la validité des prévisions nécessiteraient des expériences distinctes.",
      ),
    ],
    lesson: t(
      "Separating a proposed action from the rules that allow it is a useful pattern in robotics. A physical robot would also need sensors, actuators and safety testing. NEXUS only simulates software agents.",
      "Séparer une proposition d’action des règles qui l’autorisent est une piste utile en robotique. Un robot physique demanderait aussi des capteurs, des actionneurs et des tests de sécurité. NEXUS simule uniquement des agents logiciels.",
    ),
    role: t(
      "I authored NEXUS, a Python simulation for exploring interactions between autonomous citizens and the institutions around them.",
      "Je suis l’auteur de NEXUS, une simulation en Python qui explore les interactions entre des agents autonomes et les institutions qui les entourent.",
    ),
    tech: ["Python", "SQLite", "WebGL 2"],
  },
  {
    slug: "sync",
    name: "Conditra Sync",
    status: "experimental",
    category: t("Local-first software", "Logiciel local"),
    summary: t(
      "A local workspace for keeping project requirements consistent across documents and AI tools.",
      "Un espace local pour garder les exigences d’un projet cohérentes entre documents et outils d’IA.",
    ),
    question: t(
      "When a brief changes, which parts of the work need review?",
      "Quand le cahier des charges évolue, que faut-il revoir ?",
    ),
    steps: [
      t("Select excerpts", "Sélection"),
      t("Approve sources", "Validation"),
      t("Track dependencies", "Dépendances"),
      t("Check revision", "Révision"),
    ],
    details: [
      t(
        "WorkState lets someone approve excerpts and attach a source to each requirement. When a file changes, the user selects its replacement, reviews differences and sees linked work that may be affected.",
        "WorkState permet de valider des extraits et de relier chaque exigence à une source. Quand un fichier change, on sélectionne son remplaçant, on examine les différences et on retrouve les tâches potentiellement concernées.",
      ),
      t(
        "A portable context package carries approved material. The checker compares explicit dates, amounts, numbers and true-or-false values. It cannot judge the meaning of an entire document.",
        "Un dossier de contexte transporte les éléments validés. Le vérificateur compare dates, montants, nombres et booléens explicites. Il ne juge pas le sens du document entier.",
      ),
      t(
        "The Quick compiler works offline without inference. In the documented evaluation, the experimental local model path fell back to Quick in six of twelve trials.",
        "Le compilateur Quick fonctionne hors ligne sans inférence. Lors de l’évaluation documentée, le mode expérimental utilisant un modèle local est revenu à Quick dans six essais sur douze.",
      ),
    ],
    lesson: t(
      "A reliable offline path gives the user a brief they can still edit when inference fails.",
      "Un mode hors ligne fiable permet de continuer à modifier les consignes même si le modèle échoue.",
    ),
    tech: ["Tauri", "Rust", "TypeScript"],
  },
  {
    slug: "signal",
    name: "SIGNAL Health",
    status: "experimental",
    category: t("Health technology", "Santé numérique"),
    summary: t(
      "A hackathon prototype for organizing symptoms and preparing for a medical appointment.",
      "Un prototype de hackathon pour organiser ses symptômes et préparer une consultation.",
    ),
    question: t(
      "How can someone explain what changed between appointments?",
      "Comment décrire les changements entre deux consultations ?",
    ),
    steps: [
      t("Body map", "Carte du corps"),
      t("Check-in", "Saisie"),
      t("Timeline", "Historique"),
      t("Report", "Rapport"),
    ],
    details: [
      t(
        "The team designed a check-in around an interactive body map. A person can locate a symptom, record changes over time and prepare a printable report using fictional data.",
        "L’équipe a conçu un suivi autour d’une carte interactive du corps. On peut situer un symptôme, suivre son évolution et préparer un rapport imprimable à partir de données fictives.",
      ),
      t(
        "The team log describes an urgent-symptom screen and a scaffold for AI summaries alongside a Supabase schema. The prototype has no clinical validation and cannot diagnose or determine the urgency of care.",
        "Le journal de l’équipe décrit un écran sur les symptômes urgents, une ébauche de résumé par IA et un schéma Supabase. Sans validation clinique, ce prototype ne peut ni diagnostiquer ni déterminer le degré d’urgence des soins.",
      ),
    ],
    lesson: t(
      "A timeline makes it easier to separate what a person recorded from what a generated summary might infer.",
      "Un historique aide à distinguer les observations saisies des déductions possibles d’un résumé généré.",
    ),
    tech: ["React", "TypeScript", "Supabase"],
  },
  {
    slug: "hidden-ads",
    name: "Hidden Ads",
    status: "experimental",
    category: t("Video discovery", "Recherche vidéo"),
    summary: t(
      "A prototype for finding customer videos that feature a product without tagging the brand.",
      "Un prototype pour repérer les vidéos de clients où un produit apparaît sans mention de la marque.",
    ),
    question: t(
      "How can brands find product appearances that a text search misses?",
      "Comment retrouver un produit quand la légende ne le mentionne pas ?",
    ),
    steps: [
      t("Video", "Vidéo"),
      t("Product match", "Produit repéré"),
      t("Review", "Examen"),
    ],
    details: [
      t(
        "At Hack the Feed, the focus was the discovery step. A customer might show a product clearly without ever naming it in the caption. The prototype explored how to surface those videos for review.",
        "À Hack the Feed, la priorité était la recherche. Un client peut montrer clairement un produit sans le nommer dans la légende. Le prototype explorait comment retrouver ces vidéos pour les examiner.",
      ),
      t(
        "Licensing is a separate product question. Before reuse, a brand would need to contact the creator and agree on the terms. The prototype covers discovery only.",
        "La licence est une question distincte. Avant toute réutilisation, la marque devrait contacter le créateur et convenir des conditions. Le prototype se limite à la recherche.",
      ),
    ],
    role: t(
      "I built and pitched the prototype with a teammate at a one-day AI video hackathon in Paris.",
      "J’ai développé et présenté le prototype avec un coéquipier lors d’un hackathon vidéo et IA d’une journée à Paris.",
    ),
    lesson: t(
      "Finding a relevant video and securing permission to use it require separate decisions.",
      "Repérer une vidéo pertinente et obtenir le droit de l’utiliser sont deux décisions distinctes.",
    ),
    tech: [],
  },
];
