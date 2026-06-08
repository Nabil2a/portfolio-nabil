import { useEffect, useState } from "react";
import { normalizePath, type RoutePath } from "../routing";

export function usePortfolioNavigation() {
  const [currentPath, setCurrentPath] = useState<RoutePath>(() =>
    normalizePath(window.location.pathname),
  );

  useEffect(() => {
    function handleBrowserNavigation() {
      setCurrentPath(normalizePath(window.location.pathname));
    }

    window.addEventListener("popstate", handleBrowserNavigation);
    return () => window.removeEventListener("popstate", handleBrowserNavigation);
  }, []);

  function navigate(nextPath: RoutePath) {
    if (nextPath === currentPath) {
      return;
    }

    window.history.pushState({}, "", nextPath);
    setCurrentPath(nextPath);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return { currentPath, navigate };
}
