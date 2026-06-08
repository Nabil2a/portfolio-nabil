export type InclusivePrinciple = {
  title: string;
  description: string;
  checks: string[];
};

export const inclusivePrinciples: InclusivePrinciple[] = [
  {
    title: "Accessible au clavier",
    description: "Les parcours importants restent utilisables sans souris, avec des focus visibles.",
    checks: ["Navigation claire", "Boutons focusables", "Ordre logique"],
  },
  {
    title: "Lisible pour plus de personnes",
    description: "Contrastes solides, textes directs et composants qui restent lisibles sur mobile.",
    checks: ["Contraste élevé", "Typographie stable", "Responsive"],
  },
  {
    title: "Respect des préférences",
    description: "Le design évite les animations inutiles et garde un mode sombre confortable.",
    checks: ["Mode sombre", "Mouvement réduit", "États visibles"],
  },
  {
    title: "Formulaires plus humains",
    description: "Labels explicites, champs prévisibles et messages d'état simples à comprendre.",
    checks: ["Labels visibles", "Autocomplete", "Feedback"],
  },
];
