export const routePaths = [
  "/",
  "/stack",
  "/projets",
  "/experience",
  "/accessibilite",
  "/contact",
] as const;

export type RoutePath = (typeof routePaths)[number];
export type Navigate = (path: RoutePath) => void;

export function normalizePath(path: string): RoutePath {
  const cleanPath = path.length > 1 ? path.replace(/\/$/, "") : path;
  return routePaths.includes(cleanPath as RoutePath) ? (cleanPath as RoutePath) : "/";
}
