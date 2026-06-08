import { Menu, Moon, Sun, X } from "lucide-react";
import { navigationItems } from "../content/navigation";
import type { Theme } from "../hooks/useTheme";
import { profile } from "../profile";
import type { Navigate, RoutePath } from "../routing";
import { AppLink } from "./AppLink";

type SiteHeaderProps = {
  currentPath: RoutePath;
  isMenuOpen: boolean;
  isScrolled: boolean;
  navigate: Navigate;
  onMenuToggle: () => void;
  onThemeToggle: () => void;
  theme: Theme;
};

export function SiteHeader({
  currentPath,
  isMenuOpen,
  isScrolled,
  navigate,
  onMenuToggle,
  onThemeToggle,
  theme,
}: SiteHeaderProps) {
  const headerClassName = [
    "site-header",
    isScrolled || currentPath !== "/" ? "is-scrolled" : "",
    isMenuOpen ? "is-open" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={headerClassName}>
      <AppLink className="brand" href="/" navigate={navigate}>
        <span className="brand-mark">{profile.initials}</span>
        <span>{profile.name}</span>
      </AppLink>

      <nav className="site-nav" id="site-nav" aria-label="Navigation principale">
        {navigationItems.map((item) => (
          <AppLink
            className={currentPath === item.href ? "is-active" : ""}
            href={item.href}
            key={item.href}
            navigate={navigate}
          >
            {item.label}
          </AppLink>
        ))}
      </nav>

      <div className="header-controls">
        <button
          className="theme-toggle"
          type="button"
          onClick={onThemeToggle}
          aria-label={theme === "dark" ? "Activer le mode clair" : "Activer le mode sombre"}
          title={theme === "dark" ? "Mode clair" : "Mode sombre"}
        >
          {theme === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
        </button>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="site-nav"
          onClick={onMenuToggle}
        >
          {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          <span className="sr-only">Menu</span>
        </button>
      </div>
    </header>
  );
}
