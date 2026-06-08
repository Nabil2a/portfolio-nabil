export type StackCategory = {
  code: string;
  title: string;
  description: string;
  tools: string[];
};

export const stackCategories: StackCategory[] = [
  {
    code: "UI",
    title: "Frontend",
    description: "Création d'interfaces modernes, responsives et accessibles à partir de maquettes.",
    tools: [
      "HTML5, CSS3, JavaScript ES6+",
      "TypeScript, React",
      "Responsive design et accessibilité",
      "Intégration de maquettes",
    ],
  },
  {
    code: "API",
    title: "Backend",
    description: "Développement d'APIs REST, gestion de la logique serveur et authentification.",
    tools: [
      "Node.js, Express.js",
      "Création et consommation d'API REST",
      "Routes, middlewares et authentification JWT",
      "Sécurité des données et validation",
    ],
  },
  {
    code: "DB",
    title: "Base de données",
    description: "Modélisation et exploitation de bases de données relationnelles avec MySQL.",
    tools: [
      "MySQL",
      "Modélisation de données",
      "Requêtes SQL",
      "Relations entre tables et jointures",
    ],
  },
  {
    code: "DEV",
    title: "Outils & pratiques",
    description: "Outils de développement, gestion de version, CMS et organisation agile.",
    tools: [
      "Visual Studio Code",
      "Git / GitHub",
      "WordPress et Elementor",
      "Postman",
      "Méthodologie agile Scrum",
    ],
  },
];
