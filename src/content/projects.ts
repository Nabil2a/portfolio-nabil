export type ProjectCategory = "Full stack" | "Frontend";
export type ProjectIconName = "social" | "quiz" | "movies" | "portfolio";
export type ProjectVisualTone = "teal" | "coral" | "lime" | "gold";

export type PortfolioProject = {
  title: string;
  type: string;
  category: ProjectCategory;
  icon: ProjectIconName;
  visual: string;
  visualTone: ProjectVisualTone;
  summary: string;
  points: string[];
  tags: string[];
  liveUrl?: string;
  featured?: boolean;
};

export const projects: PortfolioProject[] = [
  {
    title: "Inclusiverse",
    type: "Réseau social inclusif",
    category: "Full stack",
    icon: "social",
    visual: "Social",
    visualTone: "teal",
    featured: true,
    summary:
      "Réseau social inspiré de X avec publication de posts, likes, commentaires, rôles et authentification sécurisée.",
    points: [
      "Interface React responsive et composants réutilisables.",
      "API Node.js et Express avec authentification JWT via cookies.",
      "Base MySQL pour les utilisateurs, publications et interactions.",
    ],
    tags: ["React", "Node.js", "Express", "MySQL", "JWT"],
  },
  {
    title: "Quiz des grands sorciers",
    type: "Quiz interactif",
    category: "Frontend",
    icon: "quiz",
    visual: "Quiz",
    visualTone: "coral",
    summary:
      "Quiz web autour de l'univers de Harry Potter avec questions, réponses et calcul du score.",
    points: [
      "Parcours interactif entièrement côté navigateur.",
      "Gestion des réponses et du score en JavaScript.",
      "Publication avec GitHub Pages.",
    ],
    tags: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    liveUrl: "https://charlescatto.github.io/quizProject/",
  },
  {
    title: "Watch Your Mood",
    type: "Catalogue de films",
    category: "Frontend",
    icon: "movies",
    visual: "Movies",
    visualTone: "lime",
    summary:
      "Application inspirée des plateformes de streaming qui affiche un catalogue de films depuis une API publique.",
    points: [
      "Composants React pour organiser le catalogue.",
      "Appels API et affichage dynamique des contenus.",
      "Interface responsive publiée sur Netlify.",
    ],
    tags: ["React", "JavaScript", "API REST", "CSS", "Netlify"],
    liveUrl: "https://watchyourmood.netlify.app/",
  },
  {
    title: "Portfolio interactif",
    type: "Portfolio Next.js",
    category: "Frontend",
    icon: "portfolio",
    visual: "3D Web",
    visualTone: "gold",
    summary:
      "Exploration d'un portfolio interactif construit avec Next.js, animations et éléments 3D.",
    points: [
      "Architecture Next.js et composants TypeScript.",
      "Animations avec Framer Motion et scène Three.js.",
      "Interface Tailwind CSS adaptée à plusieurs écrans.",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Three.js", "Framer Motion"],
  },
];
