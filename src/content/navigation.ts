import type { RoutePath } from "../routing";

export type NavigationItem = {
  label: string;
  href: RoutePath;
};

export const navigationItems: NavigationItem[] = [
  { label: "Accueil", href: "/" },
  { label: "Compétences", href: "/stack" },
  { label: "Projets", href: "/projets" },
  { label: "Expérience", href: "/experience" },
  { label: "Accessibilité", href: "/accessibilite" },
  { label: "Contact", href: "/contact" },
];
