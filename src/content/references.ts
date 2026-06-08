export type ProfessionalReference = {
  name: string;
  role: string;
  organization: string;
  contactLabel: string;
  contactUrl: string;
};

export const professionalReferences: ProfessionalReference[] = [
  {
    name: "Anthony Gorski",
    role: "Formateur Développeur Web & Web Mobile",
    organization: "Wild Code School",
    contactLabel: "Profil LinkedIn",
    contactUrl: "https://www.linkedin.com/in/anthony-gorski/",
  },
  {
    name: "Martine Boulenger",
    role: "Formatrice en développement web, mentor et évaluatrice",
    organization: "OpenClassrooms / INEAD",
    contactLabel: "contact@cwdb.fr",
    contactUrl: "mailto:contact@cwdb.fr",
  },
];
