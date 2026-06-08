import { PortfolioRoutes } from "./components/PortfolioRoutes";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { useMenuState } from "./hooks/useMenuState";
import { usePortfolioNavigation } from "./hooks/usePortfolioNavigation";
import { useScrolledHeader } from "./hooks/useScrolledHeader";
import { useTheme } from "./hooks/useTheme";
import type { RoutePath } from "./routing";

export function App() {
  const { currentPath, navigate } = usePortfolioNavigation();
  const { closeMenu, isMenuOpen, toggleMenu } = useMenuState();
  const isScrolled = useScrolledHeader();
  const { theme, toggleTheme } = useTheme();

  function navigateAndCloseMenu(path: RoutePath) {
    navigate(path);
    closeMenu();
  }

  return (
    <>
      <a className="skip-link" href="#contenu">
        Aller au contenu
      </a>

      <SiteHeader
        currentPath={currentPath}
        isMenuOpen={isMenuOpen}
        isScrolled={isScrolled}
        navigate={navigateAndCloseMenu}
        onMenuToggle={toggleMenu}
        onThemeToggle={toggleTheme}
        theme={theme}
      />

      <main className="route-view" id="contenu" tabIndex={-1}>
        <PortfolioRoutes currentPath={currentPath} navigate={navigateAndCloseMenu} />
      </main>

      <SiteFooter />
    </>
  );
}
